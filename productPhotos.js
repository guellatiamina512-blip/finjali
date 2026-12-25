// Editorial photography for the menu. Unsplash CDN links (verified), cropped 4:5
// to match the product cards. A category can hold several photos so the grid
// stays varied instead of repeating one image.
const u = (id) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=640&h=800&q=80`;

const COFFEE = [
  "1509042239860-f550ce710b93",
  "1495474472287-4d71bcdd2085",
  "1461023058943-07fcbe16d735",
  "1541167760496-1628856ab772",
  "1447933601403-0c6688de566e",
  "1511920170033-f8396924c348",
  "1554118811-1e0d58224f24",
  "1442512595331-e89e73853f31",
  "1503481766315-7a586b20f66d",
].map(u);

const TEA = ["1544787219-7f47ccb76574", "1571934811356-5cc061b6821f", "1597318181409-cf64d0b5d8a2"].map(u);

const JUICE = [
  "1600271886742-f049cd451bba",
  "1613478223719-2ab802602423",
  "1546173159-315724a31696",
].map(u);

const SHAKE = ["1572490122747-3968b75cc699", "1553787499-6f9133860278"].map(u);

const PASTRY = [
  "1578985545062-69928b1d9587",
  "1565958011703-44f9829ba187",
  "1551024506-0bccd828d307",
  "1486427944299-d1955d23e34d",
].map(u);

const VIENNOISERIE = [
  "1555507036-ab1f4038808a",
  "1509440159596-0249088772ff",
  "1525351484163-7529414344d8",
].map(u);

const PLATES = ["1552332386-f8dd00dc2f85", "1550547660-d9450f859349", "1565299585323-38d6b0865b47"].map(u);

const SANDWICH = [
  "1550547660-d9450f859349",
  "1525351484163-7529414344d8",
  "1571091718767-18b5b1457add",
].map(u);

const BURGER = [
  "1568901346375-23c9450c58cd",
  "1571091718767-18b5b1457add",
  "1550547660-d9450f859349",
].map(u);

export const PHOTO_POOLS = {
  cafe: COFFEE,
  caps: COFFEE,
  the: TEA,
  jus: JUICE,
  shakes: SHAKE,
  patisserie: PASTRY,
  viennoiserie: VIENNOISERIE,
  plats: PLATES,
  tacos: PLATES,
  sandwichs: SANDWICH,
  burgers: BURGER,
};

// Fills a photo on every product that has none, rotating within its category.
export function applyPhotos(products) {
  const seen = {};
  return products.map((product) => {
    if (product.image) return product;
    const pool = PHOTO_POOLS[product.categoryId] || COFFEE;
    const index = seen[product.categoryId] || 0;
    seen[product.categoryId] = index + 1;
    return { ...product, image: pool[index % pool.length] };
  });
}