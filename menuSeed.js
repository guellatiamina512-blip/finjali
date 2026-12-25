// Seed catalog for Finjali. Prices in DA (Algerian dinar).
// This is the source of truth used until the owner edits the menu in the admin panel.

const IMG = {
  coffee:
    "https://media.base44.com/images/public/6b2e52e5dbd616fea57640ca/3e1c5b8bc1036fe8cbdc6daf33cd098e_generated_image.png",
  tea:
    "https://media.base44.com/images/public/6b2e52e5dbd616fea57640ca/c370617f24dfe2a649d4db69edd85c1a_generated_image.png",
  juice:
    "https://media.base44.com/images/public/6b2e52e5dbd616fea57640ca/a8395079bd29c5e09bd36dff2c03c905_generated_image.png",
  shake:
    "https://media.base44.com/images/public/6b2e52e5dbd616fea57640ca/e2a70190610e59566af11662eec07a93_generated_image.png",
  pastry:
    "https://media.base44.com/images/public/6b2e52e5dbd616fea57640ca/cf24389bdc5d7ac9108538dda301caa9_generated_image.png",
  viennoiserie:
    "https://media.base44.com/images/public/6b2e52e5dbd616fea57640ca/dee795988211b1c685ccc38c5bf35261_generated_image.png",
  plates:
    "https://media.base44.com/images/public/6b2e52e5dbd616fea57640ca/7c7699237f2cf8f67114557ed129f5d6_generated_image.png",
  burger:
    "https://media.base44.com/images/public/6b2e52e5dbd616fea57640ca/5f0f3da7b245a13dec1caa2ba6e11214_generated_image.png",
  caps:
    "https://media.base44.com/images/public/6b2e52e5dbd616fea57640ca/6491fd320134135bae10f436ccafb91e_generated_image.png",
  tacos:
    "https://media.base44.com/images/public/6b2e52e5dbd616fea57640ca/31624e6af657c08e932e53529b4ef691_generated_image.png",
  sandwich:
    "https://media.base44.com/images/public/6b2e52e5dbd616fea57640ca/80b5cc0beb68ebd0ed3d4e6191f51b86_generated_image.png",
};

export const CATEGORIES = [
  { id: "cafe", name: "Café & Espresso", nameAr: "قهوة", image: IMG.coffee },
  { id: "caps", name: "illy · Jacobs · CAPS", nameAr: "إيلي · جاكوبس · كابس", image: IMG.caps },
  { id: "the", name: "Thé & Infusions", nameAr: "شاي وأعشاب", image: IMG.tea },
  { id: "jus", name: "Jus & Boissons fraîches", nameAr: "عصائر", image: IMG.juice },
  { id: "shakes", name: "Milkshakes, Mojitos & Cocktails", nameAr: "ميلك شيك وموهيتو", image: IMG.shake },
  { id: "patisserie", name: "Pâtisserie", nameAr: "حلويات", image: IMG.pastry },
  { id: "viennoiserie", name: "Viennoiserie", nameAr: "معجنات", image: IMG.viennoiserie },
  { id: "plats", name: "Plats", nameAr: "أطباق", image: IMG.plates },
  { id: "tacos", name: "Tacos", nameAr: "تاكوس", image: IMG.tacos },
  { id: "sandwichs", name: "Sandwichs & Frites", nameAr: "ساندويتش", image: IMG.sandwich },
  { id: "burgers", name: "Burgers", nameAr: "برغر", image: IMG.burger },
];

export const SEED_IMAGE = IMG.coffee;

export const HERO_IMAGE =
  "https://media.base44.com/images/public/6b2e52e5dbd616fea57640ca/1ff96f58b4f1b2dd6d63378682e4134e_generated_image.png";

// Cinematic 3D espresso pour used as the hero background video.
export const HERO_VIDEO =
  "https://media.base44.com/videos/public/6b2e52e5dbd616fea57640ca/45dd135ad80f46573be337c4bd5a1799_Hero_3D_coffee.mp4";

let seq = 0;
const p = (name, price, categoryId, extra = {}) => ({
  id: `p${++seq}`,
  name,
  price,
  categoryId,
  label: "",
  note: "",
  tags: [],
  available: true,
  featured: false,
  image: "",
  ...extra,
});

export const SEED_PRODUCTS = [
  // Café & Espresso
  p("Espresso", 100, "cafe", { tags: ["hot"] }),
  p("Café au lait", 150, "cafe", { tags: ["hot"] }),
  p("Caps", 150, "cafe", { tags: ["hot"] }),
  p("Arabica", 200, "cafe", { tags: ["hot"] }),
  p("Lait au chocolat", 200, "cafe", { tags: ["hot"] }),
  p("Americano", 250, "cafe", { tags: ["hot"] }),
  p("Cappuccino", 250, "cafe", { tags: ["hot"], featured: true }),
  p("Latte", 250, "cafe", { tags: ["hot"] }),
  p("Flat White", 250, "cafe", { tags: ["hot"] }),
  p("Café L'OR", 250, "cafe", { tags: ["hot"] }),
  p("Nespresso Capsule", 250, "cafe", { tags: ["hot"] }),
  p("Affogato", 300, "cafe", { tags: ["cold"] }),
  p("Iced Latte", 350, "cafe", { tags: ["cold"] }),
  p("Iced Coffee", 350, "cafe", { tags: ["cold"] }),
  p("Mocha", 400, "cafe", { tags: ["hot"] }),
  p("Macchiato", 400, "cafe", { tags: ["hot"] }),
  p("Raf Coffee", 400, "cafe", { tags: ["hot"], featured: true }),
  p("Frappé", 400, "cafe", { tags: ["cold"], featured: true }),
  p("Frappuccino", 400, "cafe", { tags: ["cold"] }),
  p("Chocolat Chaud", 500, "cafe", { tags: ["hot"] }),
  p("Strawberry Iced Latte", 0, "cafe", { tags: ["cold"], note: "Prix à confirmer" }),
  p("Iced Banana Latte", 0, "cafe", { tags: ["cold"], note: "Prix à confirmer" }),

  // illy
  p("illy Forte", 250, "caps", { tags: ["hot"], label: "illy" }),
  p("illy Classico", 250, "caps", { tags: ["hot"], label: "illy" }),
  p("illy Intenso", 250, "caps", { tags: ["hot"], label: "illy" }),

  // Jacobs
  p("Jacobs Cappuccino Milka Choco", 350, "caps", { tags: ["hot"], label: "Jacobs" }),

  // CAPS
  p("CAPS Alu 09", 150, "caps", { tags: ["hot"], label: "CAPS" }),
  p("CAPS Alu 10", 150, "caps", { tags: ["hot"], label: "CAPS" }),
  p("CAPS Alu 11", 150, "caps", { tags: ["hot"], label: "CAPS" }),
  p("CAPS Gourmand Cardamome", 200, "caps", { tags: ["hot"], label: "CAPS" }),
  p("CAPS Gourmand Amande Amère", 200, "caps", { tags: ["hot"], label: "CAPS" }),

  // Thé & Infusions
  p("Thé vert Menthe intense", 150, "the", { tags: ["hot", "tea"], label: "Lipton" }),
  p("Earl Grey", 150, "the", { tags: ["hot", "tea"], label: "Lipton" }),
  p("Thé noir Fruits rouges", 150, "the", { tags: ["hot", "tea"], label: "Lipton" }),
  p("Thé vert Myrtille & Mûre", 150, "the", { tags: ["hot", "tea"], label: "Lipton" }),
  p("Thé Lipton", 150, "the", { tags: ["hot", "tea"], label: "Lipton" }),
  p("Thé vert Hibiscus Framboise", 150, "the", { tags: ["hot", "tea"], label: "Lipton" }),
  p("Thé noir Pêche Mangue", 150, "the", { tags: ["hot", "tea"], label: "Lipton" }),
  p("Thé noir Citron", 150, "the", { tags: ["hot", "tea"], label: "Lipton" }),
  p("Rooibos Vanille Caramel", 150, "the", { tags: ["hot", "tea"], label: "Lipton" }),
  p("Thé noir Vanille Caramel", 150, "the", { tags: ["hot", "tea"], label: "Lipton" }),
  p("Pêche Abricot & Thym", 150, "the", { tags: ["hot", "tea"], label: "Elephant" }),
  p("Pure Relaxation", 150, "the", { tags: ["hot", "tea"], label: "Elephant" }),
  p("Myrtille Mûre Cassis Vanille", 150, "the", { tags: ["hot", "tea"], label: "Elephant" }),
  p("Gingembre Citron Bio", 150, "the", { tags: ["hot", "tea"], label: "Elephant" }),
  p("Pomme Cannelle & Figue", 150, "the", { tags: ["hot", "tea"], label: "Elephant" }),
  p("Nuit Tranquille Miel", 150, "the", { tags: ["hot", "tea"], label: "Elephant" }),
  p("Thym", 150, "the", { tags: ["hot", "tea"], label: "Kabir" }),
  p("Gingembre Miel", 150, "the", { tags: ["hot", "tea"], label: "Kabir" }),
  p("Cappuccino Chocolat", 200, "the", { tags: ["hot", "tea"], label: "Maxwell House" }),
  p("Fine Mousse", 200, "the", { tags: ["hot", "tea"], label: "Maxwell House" }),
  p("Cappuccino Classique", 200, "the", { tags: ["hot", "tea"], label: "Maxwell House" }),
  p("Qualité Filtre", 200, "the", { tags: ["hot", "tea"], label: "Maxwell House" }),
  p("Menthe Pouliot", 100, "the", { tags: ["hot", "tea"], label: "Thé Vitale" }),
  p("Verveine", 100, "the", { tags: ["hot", "tea"], label: "Thé Vitale" }),
  p("Camomille", 100, "the", { tags: ["hot", "tea"], label: "Thé Vitale" }),
  p("Origan", 100, "the", { tags: ["hot", "tea"], label: "Thé Vitale" }),
  p("Fenouil", 100, "the", { tags: ["hot", "tea"], label: "Thé Vitale" }),
  p("Thé Maison", 100, "the", { tags: ["hot", "tea"], label: "Thé Vitale" }),
  p("Chaï Indien", 100, "the", { tags: ["hot", "tea"], label: "Thé Vitale" }),
  p("Fruits de la Forêt", 100, "the", { tags: ["hot", "tea"], label: "Thé Vitale" }),
  p("Gingembre Citron", 100, "the", { tags: ["hot", "tea"], label: "Thé Vitale" }),
  p("Caramel", 100, "the", { tags: ["hot", "tea"], label: "Thé Vitale" }),
  p("Mangue Curcuma Citron vert", 150, "the", { tags: ["hot", "tea"], label: "Twinings" }),
  p("Vanille Miel", 150, "the", { tags: ["hot", "tea"], label: "Twinings" }),
  p("Thé vert Pêche Mangue", 150, "the", { tags: ["hot", "tea"], label: "Twinings" }),
  p("Thé de Ceylan Scotland", 150, "the", { tags: ["hot", "tea"], label: "Twinings" }),
  p("Original Earl Grey", 150, "the", { tags: ["hot", "tea"], label: "Twinings" }),
  p("Thé vert Framboise Passion", 150, "the", { tags: ["hot", "tea"], label: "Twinings" }),

  // Jus & Boissons fraîches
  p("Eau minérale PM", 50, "jus", { tags: ["cold"], label: "Boissons fraîches" }),
  p("Eau minérale GM", 100, "jus", { tags: ["cold"], label: "Boissons fraîches" }),
  p("Ifruit", 100, "jus", { tags: ["cold"], label: "Boissons fraîches" }),
  p("Jus Rami", 100, "jus", {
    tags: ["cold"],
    label: "Boissons fraîches",
    note: "Doublon possible — 150 DA ailleurs",
  }),
  p("Jus Rouiba", 100, "jus", { tags: ["cold"], label: "Boissons fraîches" }),
  p("Vichi", 100, "jus", { tags: ["cold"], label: "Boissons fraîches" }),
  p("Jus Fruity", 100, "jus", { tags: ["cold"], label: "Boissons fraîches" }),
  p("Orangina", 150, "jus", { tags: ["cold"], label: "Boissons fraîches" }),
  p("Coca 1L", 200, "jus", { tags: ["cold"], label: "Boissons fraîches" }),
  p("Hamoud 1L", 200, "jus", { tags: ["cold"], label: "Boissons fraîches" }),
  p("Canette Jus Nature", 250, "jus", { tags: ["cold"], label: "Boissons fraîches" }),
  p("Mogu Mogu", 600, "jus", { tags: ["cold"], label: "Boissons fraîches" }),
  p("Diabolo Vichi", 150, "jus", { tags: ["cold"], label: "Jus pressé naturel" }),
  p("Jus Grenade", 500, "jus", { tags: ["cold"], label: "Jus pressé naturel" }),
  p("Citronnade Maison", 500, "jus", { tags: ["cold"], label: "Jus pressé naturel" }),
  p("Jus Pressé Orange", 500, "jus", {
    tags: ["cold"],
    label: "Jus pressé naturel",
    featured: true,
  }),
  p("Jus Mangue", 1000, "jus", { tags: ["cold"], label: "Jus pressé naturel" }),
  p("Jus Pressé Banane", 600, "jus", { tags: ["cold"], label: "Jus pressé naturel" }),

  // Milkshakes, Mojitos & Cocktails
  p("Milkshake Solo", 500, "shakes", { tags: ["cold"], label: "Milkshakes" }),
  p("Milkshake Mix", 600, "shakes", { tags: ["cold"], label: "Milkshakes" }),
  p("Mojito Classic ou Mixte", 450, "shakes", { tags: ["cold"], label: "Mojitos" }),
  p("Golden Izem", 500, "shakes", { tags: ["cold"], label: "Mojitos" }),
  p("Dark Black Coca", 500, "shakes", { tags: ["cold"], label: "Mojitos" }),
  p("Mojito Passion", 500, "shakes", { tags: ["cold"], label: "Mojitos" }),
  p("Red Fraise / Fruits Rouges", 500, "shakes", { tags: ["cold"], label: "Mojitos" }),
  p("Energy RedBull", 900, "shakes", { tags: ["cold"], label: "Mojitos" }),
  p("Bora Bora", 600, "shakes", { tags: ["cold"], label: "Cocktails & Mocktails" }),
  p("Pink Lady", 600, "shakes", { tags: ["cold"], label: "Cocktails & Mocktails" }),
  p("Piña Colada", 600, "shakes", { tags: ["cold"], label: "Cocktails & Mocktails" }),
  p("Pêche Passion", 600, "shakes", { tags: ["cold"], label: "Cocktails & Mocktails" }),
  p("Cocktail Fruits de Saison", 600, "shakes", {
    tags: ["cold"],
    label: "Cocktails & Mocktails",
  }),
  p("Mocktail du Chef", 600, "shakes", { tags: ["cold"], label: "Cocktails & Mocktails" }),

  // Pâtisserie
  p("Mille-feuille", 150, "patisserie", { tags: ["snack"] }),
  p("Fondant Chocolat", 200, "patisserie", { tags: ["snack"] }),
  p("Tiramisu Classique", 350, "patisserie", { tags: ["snack"], featured: true }),
  p("Tarte aux Fruits", 300, "patisserie", { tags: ["snack"] }),
  p("Snickers", 300, "patisserie", { tags: ["snack"] }),
  p("Noisette", 300, "patisserie", { tags: ["snack"] }),
  p("Vanille 100%", 300, "patisserie", { tags: ["snack"] }),
  p("Cheesecake Framboise", 450, "patisserie", { tags: ["snack"] }),
  p("Cheesecake Chocolat", 450, "patisserie", { tags: ["snack"] }),
  p("Cheesecake Spéculoos", 450, "patisserie", { tags: ["snack"] }),
  p("Cheesecake Pistache", 450, "patisserie", { tags: ["snack"] }),
  p("Pâtisserie Tentation", 450, "patisserie", { tags: ["snack"] }),
  p("Trompe-l'œil", 600, "patisserie", { tags: ["snack"] }),
  p("Cookies", 400, "patisserie", {
    tags: ["snack"],
    note: "Variantes 450 / 500 DA à vérifier",
  }),

  // Viennoiserie
  p("Croissant", 50, "viennoiserie", { tags: ["snack"] }),
  p("Petit Pain", 50, "viennoiserie", { tags: ["snack"] }),
  p("Pain Suisse", 100, "viennoiserie", { tags: ["snack"] }),
  p("Choux / Chausson", 100, "viennoiserie", { tags: ["snack"] }),
  p("Petit Pain Nutella", 150, "viennoiserie", { tags: ["snack"] }),
  p("Nutella Croissant", 200, "viennoiserie", { tags: ["snack"] }),
  p("Croissant Finjali", 250, "viennoiserie", { tags: ["snack"], featured: true }),
  p("Petit Pain Finjali", 250, "viennoiserie", { tags: ["snack"] }),
  p("Petit Pain Morjan", 100, "viennoiserie", { tags: ["snack"] }),
  p("Croissant Morjan", 100, "viennoiserie", { tags: ["snack"] }),

  // Plats
  p("Poulet Mariné", 750, "plats", { tags: ["food"] }),
  p("Poulet Grillé", 750, "plats", { tags: ["food"], featured: true }),
  p("Poulet Crispy", 800, "plats", { tags: ["food"] }),
  p("Viande", 900, "plats", { tags: ["food"] }),
  p("Merguez", 900, "plats", { tags: ["food"] }),
  p("Poulet à la Crème", 1000, "plats", { tags: ["food"] }),
  p("Supplément Cheddar", 200, "plats", { tags: ["food"] }),

  // Tacos
  p("Tacos Poulet", 500, "tacos", { tags: ["food", "snack"] }),
  p("Tacos Viande", 550, "tacos", { tags: ["food", "snack"] }),
  p("Tacos Mexicain", 600, "tacos", { tags: ["food", "snack"] }),
  p("Tacos Mixte", 800, "tacos", { tags: ["food", "snack"] }),

  // Sandwichs & Frites
  p("Œuf", 50, "sandwichs", { tags: ["snack"] }),
  p("Barquette de Frites", 150, "sandwichs", { tags: ["snack"] }),
  p("Frites Fromagères", 200, "sandwichs", { tags: ["snack"] }),
  p("Vol-au-vent", 250, "sandwichs", { tags: ["snack"] }),
  p("Croissant Salé", 350, "sandwichs", { tags: ["snack"] }),
  p("Sandwich Poulet", 400, "sandwichs", { tags: ["snack"] }),
  p("Sandwich Royal", 400, "sandwichs", { tags: ["snack"] }),
  p("Sandwich Viande", 500, "sandwichs", { tags: ["snack"] }),
  p("Sandwich Merguez", 600, "sandwichs", { tags: ["snack"] }),
  p("Sandwich Mixte", 650, "sandwichs", { tags: ["snack"] }),
  p("Poutine Poulet", 700, "sandwichs", { tags: ["food", "snack"] }),
  p("Poutine Viande Hachée", 800, "sandwichs", { tags: ["food", "snack"] }),
  p("Poutine Mixte", 1000, "sandwichs", { tags: ["food", "snack"] }),

  // Burgers
  p("3 Fromages", 550, "burgers", { tags: ["food", "snack"] }),
  p("Crispy", 600, "burgers", { tags: ["food", "snack"] }),
  p("Burger du Chef", 600, "burgers", { tags: ["food", "snack"], featured: true }),
  p("Classic", 480, "burgers", { tags: ["food", "snack"], note: "À confirmer" }),
  p("Double Cheese", 650, "burgers", { tags: ["food", "snack"], note: "À confirmer" }),
  p("Chicken Burger", 550, "burgers", { tags: ["food", "snack"], note: "À confirmer" }),
  p("Bacon Burger", 700, "burgers", { tags: ["food", "snack"], note: "À confirmer" }),
  p("Big Finjali", 800, "burgers", { tags: ["food", "snack"], note: "À confirmer" }),
  p("Spicy Burger", 600, "burgers", { tags: ["food", "snack"], note: "À confirmer" }),
];

export const FILTERS = [
  { id: "cold", label: "Froid", labelAr: "بارد" },
  { id: "hot", label: "Chaud", labelAr: "ساخن" },
  { id: "tea", label: "Thé", labelAr: "شاي" },
  { id: "snack", label: "Snacks", labelAr: "وجبات خفيفة" },
  { id: "under300", label: "Moins de 300 DA", labelAr: "أقل من 300" },
];

export const CATEGORY_IMAGE = (id) =>
  CATEGORIES.find((c) => c.id === id)?.image || SEED_IMAGE;