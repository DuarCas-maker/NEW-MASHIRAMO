"use client";

import { useSearchParams } from "next/navigation";
import { Check, ClipboardCheck, Loader2 } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import { calculateBandanaSize, calculateCollarSize, calculateVestSize, type SizingResult } from "@/data/sizing";
import { submitOrderLead, type OrderLeadPayload } from "@/lib/order";
import { trackFormSubmit, trackLead } from "@/lib/tracking";
import { getUtmParams } from "@/lib/utm";
import { formatCOP } from "@/lib/utils";
import { WhatsAppButton } from "@/components/WhatsAppButton";

type OrderFormState = {
  customerName: string;
  phone: string;
  email: string;
  petName: string;
  petType: string;
  petCategory: string;
  productInterest: string;
  neck: string;
  chest: string;
  backLength: string;
  weight: string;
  collarWidth: string;
  selectedSize: string;
  colorOrStyle: string;
  city: string;
  notes: string;
  termsAccepted: boolean;
};

const initialState: OrderFormState = {
  customerName: "",
  phone: "",
  email: "",
  petName: "",
  petType: "",
  petCategory: "",
  productInterest: "",
  neck: "",
  chest: "",
  backLength: "",
  weight: "",
  collarWidth: "",
  selectedSize: "",
  colorOrStyle: "",
  city: "",
  notes: "",
  termsAccepted: false,
};

const productLabels: Record<string, string> = {
  chaleco: "Chalecos para mascotas",
  collar: "Collares personalizados",
  panoleta: "Pañoletas personalizadas",
  cafe: "Café Mashiramo",
};

function toNumber(value: string) {
  return Number.parseFloat(value.replace(",", "."));
}

function getSizingResult(form: OrderFormState): SizingResult | null {
  if (form.productInterest === "chaleco") {
    return calculateVestSize(toNumber(form.neck), toNumber(form.chest), toNumber(form.backLength));
  }

  if (form.productInterest === "collar") {
    return calculateCollarSize(form.petCategory, toNumber(form.neck), toNumber(form.collarWidth));
  }

  if (form.productInterest === "panoleta") {
    return calculateBandanaSize(form.selectedSize);
  }

  return null;
}

export function OrderForm() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<OrderFormState>({
    ...initialState,
    productInterest: searchParams.get("producto") ?? "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const sizingResult = useMemo(() => getSizingResult(form), [form]);

  const measurementSummary = [
    form.neck && `Cuello: ${form.neck} cm`,
    form.chest && `Pecho: ${form.chest} cm`,
    form.backLength && `Lomo: ${form.backLength} cm`,
    form.collarWidth && `Ancho collar: ${form.collarWidth} cm`,
    form.weight && `Peso: ${form.weight} kg`,
    sizingResult && `Talla sugerida: ${sizingResult.size_label}`,
  ]
    .filter(Boolean)
    .join(" | ");

  function updateField<K extends keyof OrderFormState>(field: K, value: OrderFormState[K]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function validate() {
    const nextErrors: Record<string, string> = {};
    if (!form.customerName.trim()) nextErrors.customerName = "Ingresa el nombre del cliente.";
    if (!form.phone.trim()) nextErrors.phone = "Ingresa un WhatsApp de contacto.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = "Ingresa un correo válido.";
    if (!form.petName.trim()) nextErrors.petName = "Ingresa el nombre de tu mascota.";
    if (!form.petType) nextErrors.petType = "Selecciona el tipo de mascota.";
    if (!form.productInterest) nextErrors.productInterest = "Selecciona un producto.";
    if (!form.city.trim()) nextErrors.city = "Ingresa tu ciudad.";
    if (!form.termsAccepted) nextErrors.termsAccepted = "Debes aceptar el tratamiento de datos.";

    if (form.productInterest === "chaleco") {
      if (!form.neck) nextErrors.neck = "Ingresa el contorno de cuello.";
      if (!form.chest) nextErrors.chest = "Ingresa el contorno de pecho.";
      if (!form.backLength) nextErrors.backLength = "Ingresa el largo del lomo.";
    }

    if (form.productInterest === "collar") {
      if (!form.petCategory) nextErrors.petCategory = "Selecciona la categoría de mascota.";
      if (!form.neck) nextErrors.neck = "Ingresa el contorno de cuello.";
      if (!form.collarWidth) nextErrors.collarWidth = "Ingresa el ancho del collar.";
    }

    if (form.productInterest === "panoleta" && !form.selectedSize) {
      nextErrors.selectedSize = "Selecciona una talla.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function createPayload(): OrderLeadPayload {
    const utms = getUtmParams(searchParams);

    return {
      source: "website",
      form_type: "order_form",
      customer_name: form.customerName,
      phone: form.phone,
      email: form.email,
      pet_name: form.petName,
      pet_type: form.petType,
      product_interest: productLabels[form.productInterest] ?? form.productInterest,
      measurements: {
        neck: form.neck,
        chest: form.chest,
        back_length: form.backLength,
        weight: form.weight,
        suggested_size: sizingResult?.size_label ?? form.selectedSize,
      },
      color_or_style: form.colorOrStyle,
      city: form.city,
      notes: form.notes,
      terms_accepted: form.termsAccepted,
      ...utms,
    };
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    const payload = createPayload();
    await submitOrderLead(payload);
    trackLead("order_form");
    trackFormSubmit("order_form");
    setSubmitted(true);
    setIsSubmitting(false);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-8">
      <div className="grid gap-5 rounded-xl border border-border bg-white p-5 shadow-card md:grid-cols-2">
        <Field label="Nombre del cliente" error={errors.customerName}>
          <input value={form.customerName} onChange={(event) => updateField("customerName", event.target.value)} className="input" />
        </Field>
        <Field label="WhatsApp" error={errors.phone}>
          <input value={form.phone} onChange={(event) => updateField("phone", event.target.value)} className="input" inputMode="tel" />
        </Field>
        <Field label="Correo electrónico" error={errors.email}>
          <input value={form.email} onChange={(event) => updateField("email", event.target.value)} className="input" type="email" />
        </Field>
        <Field label="Ciudad" error={errors.city}>
          <input value={form.city} onChange={(event) => updateField("city", event.target.value)} className="input" />
        </Field>
        <Field label="Nombre de la mascota" error={errors.petName}>
          <input value={form.petName} onChange={(event) => updateField("petName", event.target.value)} className="input" />
        </Field>
        <Field label="Tipo de mascota" error={errors.petType}>
          <select value={form.petType} onChange={(event) => updateField("petType", event.target.value)} className="input">
            <option value="">Seleccionar</option>
            <option value="perro">Perro</option>
            <option value="gato">Gato</option>
            <option value="otro">Otro</option>
          </select>
        </Field>
      </div>

      <div className="grid gap-5 rounded-xl border border-border bg-white p-5 shadow-card md:grid-cols-2">
        <Field label="Producto de interés" error={errors.productInterest}>
          <select value={form.productInterest} onChange={(event) => updateField("productInterest", event.target.value)} className="input">
            <option value="">Seleccionar</option>
            <option value="collar">Collares personalizados</option>
            <option value="chaleco">Chalecos para mascotas</option>
            <option value="panoleta">Pañoletas personalizadas</option>
            <option value="cafe">Café Mashiramo</option>
          </select>
        </Field>
        <Field label="Color o estilo deseado">
          <input value={form.colorOrStyle} onChange={(event) => updateField("colorOrStyle", event.target.value)} className="input" />
        </Field>

        {form.productInterest === "collar" ? (
          <Field label="Categoría para collar" error={errors.petCategory}>
            <select value={form.petCategory} onChange={(event) => updateField("petCategory", event.target.value)} className="input">
              <option value="">Seleccionar</option>
              <option value="gato_pequeno">Gato pequeño</option>
              <option value="gato_grande">Gato grande</option>
              <option value="perro_pequeno">Perro pequeño</option>
              <option value="perro_grande">Perro grande</option>
            </select>
          </Field>
        ) : null}

        {form.productInterest === "panoleta" ? (
          <Field label="Talla" error={errors.selectedSize}>
            <select value={form.selectedSize} onChange={(event) => updateField("selectedSize", event.target.value)} className="input">
              <option value="">Seleccionar</option>
              <option value="S">Talla S</option>
              <option value="M">Talla M</option>
              <option value="L">Talla L</option>
            </select>
          </Field>
        ) : null}

        {(form.productInterest === "chaleco" || form.productInterest === "collar") ? (
          <Field label="Contorno de cuello (cm)" error={errors.neck}>
            <input value={form.neck} onChange={(event) => updateField("neck", event.target.value)} className="input" inputMode="decimal" />
          </Field>
        ) : null}

        {form.productInterest === "chaleco" ? (
          <>
            <Field label="Contorno de pecho (cm)" error={errors.chest}>
              <input value={form.chest} onChange={(event) => updateField("chest", event.target.value)} className="input" inputMode="decimal" />
            </Field>
            <Field label="Largo del lomo (cm)" error={errors.backLength}>
              <input value={form.backLength} onChange={(event) => updateField("backLength", event.target.value)} className="input" inputMode="decimal" />
            </Field>
          </>
        ) : null}

        {form.productInterest === "collar" ? (
          <Field label="Ancho del collar (cm)" error={errors.collarWidth}>
            <input value={form.collarWidth} onChange={(event) => updateField("collarWidth", event.target.value)} className="input" inputMode="decimal" />
          </Field>
        ) : null}

        <Field label="Peso aproximado (kg)">
          <input value={form.weight} onChange={(event) => updateField("weight", event.target.value)} className="input" inputMode="decimal" />
        </Field>
        <Field label="Observaciones">
          <textarea value={form.notes} onChange={(event) => updateField("notes", event.target.value)} className="input min-h-28 resize-y md:col-span-2" />
        </Field>
      </div>

      <div className="rounded-xl border border-border bg-secondary p-5">
        <div className="flex items-center gap-2 text-primary">
          <ClipboardCheck className="h-5 w-5" />
          <h3 className="font-heading text-2xl font-semibold">Resumen del pedido</h3>
        </div>
        <dl className="mt-5 grid gap-3 text-sm md:grid-cols-2">
          <SummaryItem label="Producto" value={productLabels[form.productInterest] ?? "Sin seleccionar"} />
          <SummaryItem label="Mascota" value={form.petName || "Pendiente"} />
          <SummaryItem label="Medidas" value={measurementSummary || "Pendientes"} />
          <SummaryItem label="Contacto" value={form.phone || "Pendiente"} />
          {sizingResult ? <SummaryItem label="Resultado" value={`${sizingResult.size_label} · ${formatCOP(sizingResult.price)} · ${sizingResult.product_code}`} /> : null}
        </dl>
        {form.productInterest && form.productInterest !== "cafe" && !sizingResult ? (
          <p className="mt-4 rounded-xl bg-white p-4 text-sm text-muted-foreground">
            Si las medidas no coinciden con una talla automática, puedes enviar el pedido igual para recibir asesoría por WhatsApp.
          </p>
        ) : null}
      </div>

      <label className="flex items-start gap-3 text-sm text-muted-foreground">
        <input
          type="checkbox"
          checked={form.termsAccepted}
          onChange={(event) => updateField("termsAccepted", event.target.checked)}
          className="mt-1 h-4 w-4 accent-primary"
        />
        <span>Acepto el tratamiento de datos para que Mashiramo pueda contactarme sobre mi pedido.</span>
      </label>
      {errors.termsAccepted ? <p className="-mt-5 text-sm font-medium text-primary">{errors.termsAccepted}</p> : null}

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={isSubmitting}
          className="focus-ring inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:scale-105 hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4" />}
          {submitted ? "Pedido preparado" : "Enviar pedido"}
        </button>
        <WhatsAppButton
          context="order-form"
          className="flex-1"
          summary={{
            customerName: form.customerName,
            petName: form.petName,
            product: productLabels[form.productInterest],
            measurements: measurementSummary,
            city: form.city,
            notes: form.notes,
          }}
        />
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-foreground">
      {label}
      {children}
      {error ? <span className="text-xs font-medium text-primary">{error}</span> : null}
    </label>
  );
}

function SummaryItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-white p-4">
      <dt className="text-xs font-bold uppercase tracking-[0.16em] text-primary">{label}</dt>
      <dd className="mt-2 text-sm font-medium text-foreground">{value}</dd>
    </div>
  );
}
