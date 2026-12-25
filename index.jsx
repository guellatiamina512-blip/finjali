import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { ListChecks, Search, Sparkles, X } from "lucide-react";
import { toast } from "sonner";
import Hero from "@/components/menu/Hero";
import TopBar from "@/components/menu/TopBar";
import ChefPicks from "@/components/menu/ChefPicks";
import CategoryTabs from "@/components/menu/CategoryTabs";
import FilterChips from "@/components/menu/FilterChips";
import ProductTile from "@/components/menu/ProductTile";
import SelectionBar from "@/components/menu/SelectionBar";
import MenuFooter from "@/components/menu/MenuFooter";
import { Image } from "@/components/ui/image";
import { CATEGORIES, SEED_PRODUCTS } from "@/lib/menuSeed";
import {
  DEFAULT_SETTINGS,
  loadMenu,
  trackDeliveryRequest,
  trackVisit,
  trackWhatsApp,
} from "@/lib/menuStore";
import { applyPhotos } from "@/lib/productPhotos";
import { initLang, useLang } from "@/lib/i18n";
import { initTheme } from "@/lib/theme";
import { multiOrderText, singleOrderText, whatsappUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  component: MenuPage,
  head: () => ({
    meta: [
      { title: "Finjali فنجالي — Café, Pâtisserie & Restaurant Menu" },
      {
        name: "description",
        content:
          "Découvrez le menu Finjali : cafés, thés, jus pressés, mojitos, pâtisseries, tacos et burgers. Commandez directement sur WhatsApp.",
      },
      { name: "theme-color", content: "#FFFFFF" },
    ],
  }),
});

function MenuPage() {
  const { t } = useLang();
  const [products, setProducts] = useState(SEED_PRODUCTS);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState("all");
  const [filter, setFilter] = useState(null);
  const [selected, setSelected] = useState({});
  const [selectionMode, setSelectionMode] = useState(false);
  const [delivery, setDelivery] = useState(false);

  useEffect(() => {
    initLang();
    initTheme();
    trackVisit();
    loadMenu()
      .then((menu) => {
        setProducts(menu.products);
        setSettings(menu.settings);
      })
      .catch(() => setProducts(applyPhotos(SEED_PRODUCTS.map((item) => ({ ...item })))));
  }, []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((product) => {
      if (activeCat !== "all" && product.categoryId !== activeCat) return false;
      if (q) {
        const haystack = `${product.name} ${product.label || ""} ${product.note || ""}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (filter === "under300" && !(product.price > 0 && product.price < 300)) return false;
      if (filter && filter !== "under300" && !(product.tags || []).includes(filter)) return false;
      return true;
    });
  }, [products, activeCat, query, filter]);

  const groups = useMemo(
    () =>
      CATEGORIES.filter((category) => activeCat === "all" || category.id === activeCat)
        .map((category) => ({
          ...category,
          items: visible.filter((product) => product.categoryId === category.id),
        }))
        .filter((group) => group.items.length > 0),
    [visible, activeCat]
  );

  const featured = useMemo(
    () => products.filter((product) => product.featured && product.available).slice(0, 8),
    [products]
  );

  const selectedItems = useMemo(
    () =>
      products
        .filter((product) => selected[product.id])
        .map((product) => ({ ...product, qty: selected[product.id] })),
    [products, selected]
  );

  const count = selectedItems.reduce((sum, item) => sum + item.qty, 0);
  const subtotal = selectedItems.reduce(
    (sum, item) => sum + item.qty * (Number(item.price) || 0),
    0
  );

  const addToSelection = (product) => {
    setSelectionMode(true);
    setSelected((prev) => ({ ...prev, [product.id]: (prev[product.id] || 0) + 1 }));
  };

  const toggle = (product) => {
    setSelectionMode(true);
    setSelected((prev) => {
      const next = { ...prev };
      if (next[product.id]) delete next[product.id];
      else next[product.id] = 1;
      return next;
    });
  };

  const changeQty = (product, delta) => {
    const next = { ...selected };
    const qty = (next[product.id] || 0) + delta;
    if (qty <= 0) delete next[product.id];
    else next[product.id] = qty;
    setSelected(next);
    if (!Object.keys(next).length) setSelectionMode(false);
  };

  const clearSelection = () => {
    setSelected({});
    setSelectionMode(false);
    setDelivery(false);
  };

  const orderSingle = (product) => {
    trackWhatsApp({ mode: "single", items: [{ id: product.id, qty: 1 }] });
    window.open(
      whatsappUrl(settings.whatsapp, singleOrderText(product, settings.shopName)),
      "_blank",
      "noopener,noreferrer"
    );
  };

  const sendOrder = () => {
    if (!selectedItems.length) return;
    trackWhatsApp({ mode: "multi", items: selectedItems });
    if (delivery) trackDeliveryRequest();
    window.open(
      whatsappUrl(
        settings.whatsapp,
        multiOrderText(selectedItems, { delivery, shopName: settings.shopName })
      ),
      "_blank",
      "noopener,noreferrer"
    );
    toast.success("Votre commande est prête dans WhatsApp");
    clearSelection();
  };

  const pickCategory = (id) => {
    setActiveCat(id);
    const anchor = document.getElementById("menu-top");
    if (anchor) anchor.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className={cn("min-h-screen bg-background", count > 0 ? "pb-44" : "pb-0")}>
      <Hero
        logo={settings.logo}
        onBrowse={() => {
          const anchor = document.getElementById("menu-top");
          if (anchor) anchor.scrollIntoView({ behavior: "smooth", block: "start" });
        }}
      />

      <div
        id="menu-top"
        className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-xl"
      >
        <TopBar />
        <div className="mx-auto max-w-3xl px-4 pb-3 pt-2.5">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={t.search}
                aria-label={t.search}
                className="h-10 w-full rounded-full border border-border bg-card pl-10 pr-9 text-[13px] text-foreground placeholder:text-muted-foreground/80 focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-primary/15"
              />
              {query ? (
                <button
                  type="button"
                  aria-label={t.clear}
                  onClick={() => setQuery("")}
                  className="absolute right-2.5 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground hover:bg-secondary"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : null}
            </div>
            <button
              type="button"
              aria-label={t.multi}
              onClick={() => setSelectionMode((value) => !value)}
              className={cn(
                "flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition",
                selectionMode
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border bg-card text-foreground/60 hover:border-primary/50 hover:text-primary"
              )}
            >
              <ListChecks className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-2.5">
            <CategoryTabs categories={CATEGORIES} active={activeCat} onChange={pickCategory} />
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-3xl">
        <ChefPicks products={featured} onAdd={addToSelection} />

        <div className="px-4 pt-5">
          <FilterChips active={filter} onChange={setFilter} />
          <p className="mt-2.5 flex items-center gap-1.5 text-[10px] text-muted-foreground/85">
            <Sparkles className="h-3 w-3 text-primary/70" />
            {t.longPress}
          </p>
        </div>

        <div className="mt-6 space-y-10 px-4">
          {groups.map((group) => (
            <section key={group.id} id={`cat-${group.id}`} className="scroll-mt-44">
              <div className="mb-3 flex items-center justify-between gap-3 border-b border-border pb-2">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl ring-1 ring-primary/40">
                    <Image
                      src={group.image}
                      alt={group.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <h2 className="truncate font-display text-[22px] font-semibold italic leading-tight text-foreground">
                    {group.name}
                  </h2>
                </div>
                <span className="shrink-0 text-[9.5px] uppercase tracking-[0.18em] text-muted-foreground">
                  {t.items(group.items.length)}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {group.items.map((product) => (
                  <ProductTile
                    key={product.id}
                    product={product}
                    qty={selected[product.id] || 0}
                    selectionMode={selectionMode}
                    onToggle={toggle}
                    onLongPress={addToSelection}
                    onOrder={orderSingle}
                    onQty={changeQty}
                  />
                ))}
              </div>
            </section>
          ))}

          {groups.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-[20px] font-semibold italic text-foreground">
                {t.empty}
              </p>
              <p className="mt-2 text-[13px] text-muted-foreground">{t.emptyHint}</p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setFilter(null);
                  setActiveCat("all");
                }}
                className="mt-5 rounded-full border border-border px-4 py-2 text-[11.5px] text-foreground/70 transition hover:border-primary/50 hover:text-primary"
              >
                {t.reset}
              </button>
            </div>
          ) : null}
        </div>
      </div>

      <MenuFooter settings={settings} />

      <SelectionBar
        count={count}
        subtotal={subtotal}
        delivery={delivery}
        onDeliveryChange={setDelivery}
        onSend={sendOrder}
        onClear={clearSelection}
      />
    </div>
  );
}