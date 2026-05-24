"use client";

import { useSearchParams } from "next/navigation";
import { ArrowLeft, Check, ChevronRight, ClipboardCheck } from "lucide-react";
import { useMemo, useState } from "react";
import { calculateBandanaSize, calculateCollarSize, calculateVestSize, type SizingResult } from "@/data/sizing";
import { formatCOP } from "@/lib/utils";

type Step = "contact" | "product" | "address";

type WizardState = {
  fullName: string;
  phone: string;
  email: string;
  petType: string;
  petName: string;
  productInterest: string;
  neck: string;
  chest: string;
  backLength: string;
  petCategory: string;
  collarWidth: string;
  selectedSize: string;
  city: string;
  locality: string;
  neighborhood: string;
  address: string;
  addressNotes: string;
};

const initialState: WizardState = {
  fullName: "",
  phone: "",
  email: "",
  petType: "",
  petName: "",
  productInterest: "",
  neck: "",
  chest: "",
  backLength: "",
  petCategory: "",
  collarWidth: "",
  selectedSize: "",
  city: "Bogotá",
  locality: "",
  neighborhood: "",
  address: "",
  addressNotes: "",
};

const petTypes = ["Perro", "Gato", "Conejo", "Tortuga", "Hámster", "Ave", "Otro"];

const localities = [
  "Usaquén",
  "Chapinero",
  "Santa Fe",
  "San Cristóbal",
  "Usme",
  "Tunjuelito",
  "Bosa",
  "Kennedy",
  "Fontibón",
  "Engativá",
  "Suba",
  "Barrios Unidos",
  "Teusaquillo",
  "Los Mártires",
  "Antonio Nariño",
  "Puente Aranda",
  "La Candelaria",
  "Rafael Uribe Uribe",
  "Ciudad Bolívar",
  "Sumapaz",
];

const productOptions = [
  { key: "chaleco", title: "Chalecos", description: "Para perros y gatos", image: "/images/product-gallery/chalecos/3.png" },
  { key: "collar", title: "Collares", description: "Varios tamaños", image: "/images/product-gallery/collares/5.png" },
  { key: "panoleta", title: "Pañoletas", description: "Unisex", image: "/images/product-gallery/panoletas/9.png" },
];

function toNumber(value: string) {
  return Number.parseFloat(value.replace(",", "."));
}

function getResult(form: WizardState): SizingResult | null {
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

export function OrderWizard() {
  const searchParams = useSearchParams();
  const [step, setStep] = useState<Step>("contact");
  const [form, setForm] = useState<WizardState>({
    ...initialState,
    productInterest: searchParams.get("producto") ?? "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [hasCalculated, setHasCalculated] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const result = useMemo(() => getResult(form), [form]);

  function update<K extends keyof WizardState>(field: K, value: WizardState[K]) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  function validateContact() {
    const nextErrors: Record<string, string> = {};
    if (!form.fullName.trim()) nextErrors.fullName = "Ingresa tu nombre completo.";
    if (!form.phone.trim()) nextErrors.phone = "Ingresa tu teléfono.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) nextErrors.email = "Ingresa un email válido.";
    if (!form.petType) nextErrors.petType = "Selecciona el tipo de mascota.";
    if (!form.petName.trim()) nextErrors.petName = "Ingresa el nombre de tu mascota.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function validateProduct() {
    const nextErrors: Record<string, string> = {};
    if (!form.productInterest) nextErrors.productInterest = "Selecciona un producto.";

    if (form.productInterest === "chaleco") {
      if (!form.neck) nextErrors.neck = "Ingresa el contorno de cuello.";
      if (!form.chest) nextErrors.chest = "Ingresa el contorno de pecho.";
      if (!form.backLength) nextErrors.backLength = "Ingresa el largo del dorso.";
    }

    if (form.productInterest === "collar") {
      if (!form.petCategory) nextErrors.petCategory = "Selecciona la categoría de mascota.";
      if (!form.neck) nextErrors.neck = "Ingresa el contorno del cuello.";
      if (!form.collarWidth) nextErrors.collarWidth = "Selecciona el ancho del collar.";
    }

    if (form.productInterest === "panoleta" && !form.selectedSize) {
      nextErrors.selectedSize = "Selecciona una talla.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function validateAddress() {
    const nextErrors: Record<string, string> = {};
    if (!form.city) nextErrors.city = "Selecciona la ciudad.";
    if (!form.locality) nextErrors.locality = "Selecciona la localidad.";
    if (!form.neighborhood.trim()) nextErrors.neighborhood = "Escribe tu barrio.";
    if (!form.address.trim()) nextErrors.address = "Escribe tu dirección completa.";
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function calculateAndShowResult() {
    if (!validateProduct()) return;
    setHasCalculated(true);
  }

  function submitAddress() {
    if (!validateAddress()) return;
    console.info("Mashiramo prepared order", { ...form, result });
    setSubmitted(true);
  }

  return (
    <div className="rounded-xl border border-border bg-white p-5 shadow-card md:p-7">
      <div className="mb-6 flex items-center gap-2 text-sm font-bold text-primary">
        <ClipboardCheck className="h-5 w-5" />
        <span>Paso {step === "contact" ? "1" : step === "product" ? "2" : "3"} de 3</span>
      </div>

      {step === "contact" ? (
        <div className="grid gap-5">
          <h2 className="font-heading text-3xl font-semibold">Datos iniciales</h2>
          <Field label="Nombre completo" error={errors.fullName}>
            <input className="input" value={form.fullName} onChange={(event) => update("fullName", event.target.value)} />
          </Field>
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Teléfono" error={errors.phone}>
              <input className="input" value={form.phone} onChange={(event) => update("phone", event.target.value)} inputMode="tel" />
            </Field>
            <Field label="Email" error={errors.email}>
              <input className="input" value={form.email} onChange={(event) => update("email", event.target.value)} type="email" />
            </Field>
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Tipo de mascota" error={errors.petType}>
              <select className="input" value={form.petType} onChange={(event) => update("petType", event.target.value)}>
                <option value="">Seleccionar</option>
                {petTypes.map((petType) => (
                  <option key={petType} value={petType}>
                    {petType}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Nombre de tu mascota" error={errors.petName}>
              <input className="input" value={form.petName} onChange={(event) => update("petName", event.target.value)} />
            </Field>
          </div>
          <button
            type="button"
            className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-primary-dark"
            onClick={() => {
              if (validateContact()) setStep("product");
            }}
          >
            Continuar <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      ) : null}

      {step === "product" ? (
        <div className="grid gap-6">
          <button
            type="button"
            className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-muted-foreground transition hover:text-primary"
            onClick={() => setStep("contact")}
          >
            <ArrowLeft className="h-4 w-4" /> Volver
          </button>
          <h2 className="font-heading text-3xl font-semibold">¿Qué producto te interesa?</h2>
          <div className="grid gap-4">
            {productOptions.map((option) => (
              <button
                key={option.key}
                type="button"
                className={`flex min-h-24 items-center gap-4 rounded-xl border-2 p-4 text-left transition hover:scale-[1.01] ${
                  form.productInterest === option.key
                    ? "border-primary bg-primary/5 shadow-card"
                    : "border-border bg-white hover:border-primary/50"
                }`}
                onClick={() => {
                  update("productInterest", option.key);
                  setHasCalculated(false);
                }}
              >
                <img
                  src={option.image}
                  alt={option.title}
                  className="h-16 w-16 shrink-0 rounded-full object-cover ring-4 ring-primary/12"
                />
                <span className="min-w-0 flex-1">
                  <span className="block text-lg font-bold text-foreground">{option.title}</span>
                  <span className="mt-1 block text-sm font-medium text-muted-foreground">{option.description}</span>
                </span>
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 ${
                    form.productInterest === option.key ? "border-primary bg-primary" : "border-primary/70 bg-white"
                  }`}
                  aria-hidden="true"
                >
                  {form.productInterest === option.key ? <span className="h-2.5 w-2.5 rounded-full bg-white" /> : null}
                </span>
              </button>
            ))}
          </div>
          {errors.productInterest ? <p className="text-sm font-medium text-primary">{errors.productInterest}</p> : null}

          {form.productInterest === "chaleco" ? (
            <div className="grid gap-5 md:grid-cols-3">
              <Field label="Contorno de cuello (centímetros)" error={errors.neck}>
                <input className="input" value={form.neck} onChange={(event) => update("neck", event.target.value)} inputMode="decimal" />
              </Field>
              <Field label="Contorno de pecho (CM)" error={errors.chest}>
                <input className="input" value={form.chest} onChange={(event) => update("chest", event.target.value)} inputMode="decimal" />
              </Field>
              <Field label="Largo del dorso (CM)" error={errors.backLength}>
                <input className="input" value={form.backLength} onChange={(event) => update("backLength", event.target.value)} inputMode="decimal" />
              </Field>
            </div>
          ) : null}

          {form.productInterest === "collar" ? (
            <div className="grid gap-5 md:grid-cols-3">
              <Field label="Categoría de mascota" error={errors.petCategory}>
                <select className="input" value={form.petCategory} onChange={(event) => update("petCategory", event.target.value)}>
                  <option value="">Seleccionar</option>
                  <option value="gato_pequeno">Gato pequeño</option>
                  <option value="gato_grande">Gato grande</option>
                  <option value="perro_pequeno">Perro pequeño</option>
                  <option value="perro_grande">Perro grande</option>
                </select>
              </Field>
              <Field label="Contorno del cuello (CM)" error={errors.neck}>
                <input className="input" value={form.neck} onChange={(event) => update("neck", event.target.value)} inputMode="decimal" />
              </Field>
              <Field label="Ancho del collar" error={errors.collarWidth}>
                <select className="input" value={form.collarWidth} onChange={(event) => update("collarWidth", event.target.value)}>
                  <option value="">Seleccionar</option>
                  {["1", "1.5", "2", "2.5", "3", "4", "5"].map((width) => (
                    <option key={width} value={width}>
                      {width} cm
                    </option>
                  ))}
                </select>
              </Field>
            </div>
          ) : null}

          {form.productInterest === "panoleta" ? (
            <div className="grid gap-3 sm:grid-cols-3">
              {["S", "M", "L"].map((size) => (
                <button
                  key={size}
                  type="button"
                  className={`rounded-xl border p-5 text-center font-bold transition hover:scale-[1.02] ${
                    form.selectedSize === size ? "border-primary bg-primary text-white" : "border-border bg-secondary text-foreground"
                  }`}
                  onClick={() => update("selectedSize", size)}
                >
                  Talla {size}
                </button>
              ))}
              {errors.selectedSize ? <p className="text-sm font-medium text-primary sm:col-span-3">{errors.selectedSize}</p> : null}
            </div>
          ) : null}

          <button
            type="button"
            className="focus-ring inline-flex min-h-12 items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-primary-dark"
            onClick={calculateAndShowResult}
          >
            Calcular talla y ver precios
          </button>

          {hasCalculated ? (
            <div className="rounded-xl border border-primary/20 bg-secondary p-5">
              {result ? (
                <>
                  <p className="text-sm font-semibold text-muted-foreground">Producto ideal para {form.petName || "tu mascota"}</p>
                  <h3 className="mt-2 font-heading text-3xl font-semibold text-primary">Talla {result.size_label}</h3>
                  <p className="mt-2 text-sm font-semibold">
                    Precio estimado: {formatCOP(result.price)} · Código: {result.product_code}
                  </p>
                </>
              ) : (
                <>
                  <h3 className="font-heading text-2xl font-semibold text-primary">Necesitamos revisar tus medidas</h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    No encontramos una coincidencia automática. Puedes continuar y el equipo de Mashiramo revisará el caso.
                  </p>
                </>
              )}
              <button
                type="button"
                className="focus-ring mt-5 inline-flex min-h-12 items-center justify-center rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-primary-dark"
                onClick={() => setStep("address")}
              >
                Continuar con la compra
              </button>
            </div>
          ) : null}
        </div>
      ) : null}

      {step === "address" ? (
        <div className="grid gap-5">
          <h2 className="font-heading text-3xl font-semibold">Datos de dirección</h2>
          <div className="grid gap-5 md:grid-cols-2">
            <Field label="Ciudad" error={errors.city}>
              <select className="input" value={form.city} onChange={(event) => update("city", event.target.value)}>
                <option value="Bogotá">Bogotá</option>
              </select>
            </Field>
            <Field label="Localidad" error={errors.locality}>
              <select className="input" value={form.locality} onChange={(event) => update("locality", event.target.value)}>
                <option value="">Seleccionar</option>
                {localities.map((locality) => (
                  <option key={locality} value={locality}>
                    {locality}
                  </option>
                ))}
              </select>
            </Field>
          </div>
          <Field label="Escribe tu barrio" error={errors.neighborhood}>
            <input className="input" value={form.neighborhood} onChange={(event) => update("neighborhood", event.target.value)} />
          </Field>
          <Field label="Escribe tu dirección completa" error={errors.address}>
            <input className="input" value={form.address} onChange={(event) => update("address", event.target.value)} />
          </Field>
          <Field label="Indicaciones adicionales">
            <textarea
              className="input min-h-28 resize-y"
              value={form.addressNotes}
              onChange={(event) => update("addressNotes", event.target.value)}
              placeholder="Apartamento, conjunto, torre, casa, número interior o referencias de entrega."
            />
          </Field>
          {submitted ? (
            <div className="rounded-xl bg-secondary p-5 text-sm font-semibold text-primary">
              Pedido preparado. El siguiente paso será conectar este flujo al canal final de compra.
            </div>
          ) : null}
          <button
            type="button"
            className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-primary-dark"
            onClick={submitAddress}
          >
            <Check className="h-4 w-4" /> Guardar datos del pedido
          </button>
        </div>
      ) : null}
    </div>
  );
}

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <label className="grid gap-2 text-sm font-semibold text-foreground">
      {label}
      {children}
      {error ? <span className="text-xs font-medium text-primary">{error}</span> : null}
    </label>
  );
}
