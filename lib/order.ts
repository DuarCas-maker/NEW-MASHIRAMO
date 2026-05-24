import type { UtmPayload } from "@/lib/utm";

export type OrderLeadPayload = {
  source: "website";
  form_type: "order_form";
  customer_name: string;
  phone: string;
  email: string;
  pet_name: string;
  pet_type: string;
  product_interest: string;
  measurements: {
    neck: string;
    chest: string;
    back_length: string;
    weight: string;
    suggested_size: string;
  };
  color_or_style: string;
  city: string;
  notes: string;
  terms_accepted: boolean;
} & UtmPayload;

export async function submitOrderLead(payload: OrderLeadPayload) {
  console.info("Prepared Mashiramo order lead payload", payload);
  return {
    ok: true,
    payload,
  };
}
