import { MessageCircle, Truck, X } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { formatPrice } from "@/lib/format";
import { useLang } from "@/lib/i18n";

export default function SelectionBar({
  count,
  subtotal,
  delivery,
  onDeliveryChange,
  onSend,
  onClear,
}) {
  const { t } = useLang();
  if (!count) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 px-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
      <div className="rise-in shadow-3d mx-auto max-w-3xl rounded-[1.5rem] border border-border bg-card/95 p-3 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 min-w-8 items-center justify-center rounded-full bg-primary px-2 text-[12px] font-semibold tabular-nums text-primary-foreground">
              {count}
            </span>
            <div>
              <p className="text-[12.5px] font-medium leading-tight text-foreground">
                {count > 1 ? t.selectedMany : t.selectedOne}
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                {t.subtotal}{" "}
                <span dir="ltr" className="inline-block font-semibold text-primary">
                  {formatPrice(subtotal)}
                </span>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClear}
            aria-label={t.clear}
            className="flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition hover:bg-secondary hover:text-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-2.5 flex items-center justify-between rounded-xl bg-secondary px-3 py-2">
          <span className="flex items-center gap-2 text-[11.5px] text-foreground/80">
            <Truck className="h-3.5 w-3.5 text-primary" />
            {t.delivery}
          </span>
          <Switch checked={delivery} onCheckedChange={onDeliveryChange} />
        </div>

        <button
          type="button"
          onClick={onSend}
          className="mt-2.5 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-primary text-[13px] font-semibold tracking-wide text-primary-foreground transition hover:bg-primary/90 active:scale-[0.99]"
        >
          <MessageCircle className="h-4 w-4" />
          {t.send}
        </button>
      </div>
    </div>
  );
}