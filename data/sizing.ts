export type SizingResult = {
  size_label: string;
  product_code: string;
  price: number;
};

const vestRanges = [
  { min_neck: 15, max_neck: 22, min_chest: 25, max_chest: 35, min_back: 15, max_back: 22, size_label: "XS", product_code: "CH-PG-XS-001", price: 45000 },
  { min_neck: 20, max_neck: 28, min_chest: 32, max_chest: 42, min_back: 20, max_back: 28, size_label: "S", product_code: "CH-PG-S-002", price: 48000 },
  { min_neck: 26, max_neck: 35, min_chest: 40, max_chest: 52, min_back: 26, max_back: 35, size_label: "M", product_code: "CH-PG-M-003", price: 52000 },
  { min_neck: 33, max_neck: 42, min_chest: 50, max_chest: 65, min_back: 33, max_back: 42, size_label: "L", product_code: "CH-PG-L-004", price: 58000 },
  { min_neck: 40, max_neck: 52, min_chest: 62, max_chest: 80, min_back: 40, max_back: 55, size_label: "XL", product_code: "CH-PG-XL-005", price: 65000 },
];

const collarRanges = [
  { pet_category: "gato_pequeno", min_neck: 15, max_neck: 22, min_width: 1, max_width: 1.5, size_label: "S", product_code: "CO-GP-S-001", price: 25000 },
  { pet_category: "gato_pequeno", min_neck: 20, max_neck: 26, min_width: 1, max_width: 1.5, size_label: "M", product_code: "CO-GP-M-002", price: 28000 },
  { pet_category: "gato_grande", min_neck: 22, max_neck: 30, min_width: 1.5, max_width: 2, size_label: "M", product_code: "CO-GG-M-003", price: 30000 },
  { pet_category: "gato_grande", min_neck: 28, max_neck: 35, min_width: 1.5, max_width: 2.5, size_label: "L", product_code: "CO-GG-L-004", price: 32000 },
  { pet_category: "perro_pequeno", min_neck: 18, max_neck: 28, min_width: 1.5, max_width: 2.5, size_label: "S", product_code: "CO-PP-S-005", price: 28000 },
  { pet_category: "perro_pequeno", min_neck: 25, max_neck: 35, min_width: 2, max_width: 3, size_label: "M", product_code: "CO-PP-M-006", price: 32000 },
  { pet_category: "perro_grande", min_neck: 32, max_neck: 45, min_width: 2.5, max_width: 4, size_label: "L", product_code: "CO-PG-L-007", price: 38000 },
  { pet_category: "perro_grande", min_neck: 42, max_neck: 60, min_width: 3, max_width: 5, size_label: "XL", product_code: "CO-PG-XL-008", price: 45000 },
];

const bandanaRanges = [
  { size_label: "S", product_code: "PA-UN-S-001", price: 21000 },
  { size_label: "M", product_code: "PA-UN-M-002", price: 24000 },
  { size_label: "L", product_code: "PA-UN-L-003", price: 28000 },
];

export function calculateVestSize(neck: number, chest: number, back: number): SizingResult | null {
  const match = vestRanges.find(
    (range) =>
      neck >= range.min_neck &&
      neck <= range.max_neck &&
      chest >= range.min_chest &&
      chest <= range.max_chest &&
      back >= range.min_back &&
      back <= range.max_back,
  );

  return match ? { size_label: match.size_label, product_code: match.product_code, price: match.price } : null;
}

export function calculateCollarSize(petCategory: string, neck: number, width: number): SizingResult | null {
  const match = collarRanges.find(
    (range) =>
      range.pet_category === petCategory &&
      neck >= range.min_neck &&
      neck <= range.max_neck &&
      width >= range.min_width &&
      width <= range.max_width,
  );

  return match ? { size_label: match.size_label, product_code: match.product_code, price: match.price } : null;
}

export function calculateBandanaSize(size: string): SizingResult | null {
  const match = bandanaRanges.find((range) => range.size_label === size);
  return match ? { size_label: match.size_label, product_code: match.product_code, price: match.price } : null;
}
