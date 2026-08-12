export type Product = {
  id: string;
  name: string;
  description: string;
  priceCents: number;
  currency: "aud";
};

export const PRODUCTS: Product[] = [
  {
    id: "calm-landing-kit",
    name: "Calm Landing Kit",
    description: "Ready-to-use landing page copy + layout notes for therapy and wellness offers.",
    priceCents: 2900,
    currency: "aud",
  },
  {
    id: "founder-notion-os",
    name: "Founder Notion OS",
    description: "Simple operating system for tracking offers, clients, and weekly cash goals.",
    priceCents: 4900,
    currency: "aud",
  },
  {
    id: "sausage-therapy-starter",
    name: "Sausage Therapy Starter Pack",
    description: "Session structure prompts, client welcome notes, and gentle marketing templates.",
    priceCents: 3900,
    currency: "aud",
  },
];

export function getProduct(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}

export function formatMoney(cents: number, currency = "AUD") {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency,
  }).format(cents / 100);
}
