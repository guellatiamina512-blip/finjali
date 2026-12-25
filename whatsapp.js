import { formatPrice } from "./format";

export function whatsappUrl(phone, text) {
  const digits = String(phone || "").replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function singleOrderText(product, shopName = "Finjali") {
  const price = product.price > 0 ? formatPrice(product.price) : "prix à confirmer";
  return [
    `Bonjour ${shopName} 👋`,
    "Je souhaite commander :",
    `• ${product.name} — ${price}`,
    "",
    "Merci de me confirmer la disponibilité.",
  ].join("\n");
}

export function multiOrderText(items, { delivery = false, shopName = "Finjali" } = {}) {
  const lines = items.map(
    (item) =>
      `• ${item.qty} × ${item.name} — ${formatPrice(item.qty * (Number(item.price) || 0))}`
  );
  const subtotal = items.reduce(
    (sum, item) => sum + item.qty * (Number(item.price) || 0),
    0
  );
  const tail = delivery
    ? ["🛵 Livraison souhaitée — merci de confirmer les frais de livraison."]
    : ["🥡 Commande à emporter / sur place."];

  return [
    `Bonjour ${shopName} 👋`,
    "Ma commande :",
    ...lines,
    "",
    `Sous-total : ${formatPrice(subtotal)}`,
    ...tail,
  ].join("\n");
}