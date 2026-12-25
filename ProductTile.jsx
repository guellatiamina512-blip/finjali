import { useEffect, useRef } from "react";
import { MessageCircle, Minus, Plus } from "lucide-react";
import { Image } from "@/components/ui/image";
import { useLang } from "@/lib/i18n";
import { formatPrice } from "@/lib/format";
import { trackProductView } from "@/lib/track";
import { cn } from "@/lib/utils";

export default function ProductTile({
  product,
  qty = 0,
  selectionMode,
  onToggle,
  onLongPress,
  onOrder,
  onQty,
}) {
  const { t } = useLang();
  const timer = useRef(null);
  const fired = useRef(false);
  const tile = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    const node = tile.current;
    if (!node || typeof IntersectionObserver === "undefined") return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          trackProductView(product);
          observer.disconnect();
        });
      },
      { threshold: 0.5 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [product.id]);

  const begin = () => {
    fired.current = false;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      fired.current = true;
      onLongPress(product);
    }, 420);
  };

  const end = () => clearTimeout(timer.current);

  const handleClick = () => {
    if (fired.current) {
      fired.current = false;
      return;
    }
    if (selectionMode) onToggle(product);
  };

  const stop = (event) => event.stopPropagation();

  return (
    <div
      ref={tile}
      role="button"
      tabIndex={0}
      onClick={handleClick}
      onPointerDown={begin}
      onPointerUp={end}
      onPointerLeave={end}
      onPointerCancel={end}
      onKeyDown={(event) => {
        if (event.key === "Enter" && selectionMode) onToggle(product);
      }}
      className={cn(
        "shadow-3d group relative flex select-none flex-col overflow-hidden rounded-[1.4rem] border bg-card transition",
        qty > 0 ? "border-primary ring-1 ring-primary/30" : "border-border/70",
        !product.available && "opacity-60"
      )}
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
        {product.image ? (
          <Image
            src={product.image}
            alt={product.name}
            className="cine-img h-full w-full object-cover transition duration-700 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="arabic font-display text-[26px] leading-none text-primary/20">
              فنجالي
            </span>
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-card via-card/10 to-transparent" />

        <span
          dir="ltr"
          className="absolute end-2 top-2 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-extrabold tabular-nums text-primary shadow-lg ring-1 ring-primary/20 backdrop-blur [unicode-bidi:isolate] dark:bg-black/70 dark:text-primary"
        >
          {product.price > 0 ? formatPrice(product.price) : t.onRequest}
        </span>

        <div className="absolute inset-x-3 bottom-2">
          <h3 dir="auto" className="font-display text-[16px] font-semibold italic leading-[1.1] text-foreground">
            {product.name}
          </h3>
        </div>
      </div>

      <div className="flex items-center justify-between gap-1.5 px-2.5 pb-2.5 pt-1.5">
        <span className="min-w-0 truncate text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
          {!product.available ? t.unavailable : product.label}
        </span>

        {qty > 0 ? (
          <div
            className="flex shrink-0 items-center gap-0.5 rounded-full border border-primary/30 bg-background px-1 py-0.5"
            onPointerDown={stop}
            onClick={stop}
          >
            <button
              type="button"
              aria-label="Retirer un"
              onClick={() => onQty(product, -1)}
              className="flex h-6 w-6 items-center justify-center rounded-full text-primary transition hover:bg-secondary"
            >
              <Minus className="h-3 w-3" />
            </button>
            <span className="w-4 text-center text-[12px] font-semibold tabular-nums text-foreground">
              {qty}
            </span>
            <button
              type="button"
              aria-label="Ajouter un"
              onClick={() => onQty(product, 1)}
              className="flex h-6 w-6 items-center justify-center rounded-full text-primary transition hover:bg-secondary"
            >
              <Plus className="h-3 w-3" />
            </button>
          </div>
        ) : (
          <button
            type="button"
            aria-label={t.add}
            disabled={!product.available}
            onPointerDown={stop}
            onClick={(event) => {
              stop(event);
              onLongPress(product);
            }}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-background text-primary transition hover:bg-primary hover:text-primary-foreground disabled:opacity-40"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
        )}

        <button
          type="button"
          aria-label={`${t.order} — ${product.name}`}
          disabled={!product.available}
          onPointerDown={stop}
          onClick={(event) => {
            stop(event);
            onOrder(product);
          }}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-background text-foreground/60 transition hover:border-primary hover:bg-primary hover:text-primary-foreground disabled:opacity-40"
        >
          <MessageCircle className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}