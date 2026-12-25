import { base44 } from "@/api/base44Client";

const seen = new Set();

// Records which products visitors actually look at, once per product per visit.
export function trackProductView(product) {
  if (!product?.id || seen.has(product.id)) return;
  seen.add(product.id);
  base44.analytics.track({
    eventName: "product_view",
    properties: {
      product: String(product.name || product.id).slice(0, 80),
      category: String(product.categoryId || "").slice(0, 40),
    },
  });
}