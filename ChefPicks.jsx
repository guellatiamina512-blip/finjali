import { Image } from "@/components/ui/image";
import { formatPrice } from "@/lib/format";
import { CATEGORIES } from "@/lib/menuSeed";
import { useLang } from "@/lib/i18n";

const categoryName = (id) => CATEGORIES.find((c) => c.id === id)?.name || "";

export default function ChefPicks({ products, onAdd }) {
  const { t } = useLang();
  if (!products.length) return null;

  return (
    <section className="pt-6">
      <div className="mb-3 flex items-baseline justify-between px-4">
        <div>
          <p className="text-[9.5px] uppercase tracking-[0.3em] text-primary">{t.picksSub}</p>
          <h2 className="mt-1 font-display text-[22px] font-semibold italic leading-none text-foreground">
            {t.picks}
          </h2>
        </div>
      </div>

      <div className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1">
        {products.map((product) => (
          <button
            key={product.id}
            type="button"
            onClick={() => onAdd(product)}
            className="shadow-3d group w-[148px] shrink-0 snap-start overflow-hidden rounded-[1.2rem] border border-border/70 bg-card text-left transition hover:border-primary/40"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <Image
                src={product.image || CATEGORIES.find((c) => c.id === product.categoryId)?.image}
                alt={product.name}
                className="cine-img h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />
              <span
                dir="ltr"
                className="absolute end-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-extrabold tabular-nums text-primary ring-1 ring-primary/20 backdrop-blur [unicode-bidi:isolate] dark:bg-black/70 dark:text-primary"
              >
                {product.price > 0 ? formatPrice(product.price) : t.onRequest}
              </span>
              <div className="absolute inset-x-2.5 bottom-1.5">
                <p dir="auto" className="truncate font-display text-[13px] font-semibold italic leading-tight text-foreground">
                  {product.name}
                </p>
              </div>
            </div>
            <p className="truncate px-2.5 pb-2 pt-1 text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
              {categoryName(product.categoryId)}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
}