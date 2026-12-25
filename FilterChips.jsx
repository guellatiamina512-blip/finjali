import { useLang } from "@/lib/i18n";
import { FILTERS } from "@/lib/menuSeed";
import { cn } from "@/lib/utils";

export default function FilterChips({ active, onChange }) {
  const { t } = useLang();

  return (
    <div className="no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4 py-0.5">
      {FILTERS.map((filter) => {
        const isActive = active === filter.id;
        return (
          <button
            key={filter.id}
            type="button"
            onClick={() => onChange(isActive ? null : filter.id)}
            className={cn(
              "shrink-0 whitespace-nowrap rounded-full px-3 py-1 text-[10.5px] transition",
              isActive
                ? "bg-primary/10 text-primary ring-1 ring-primary/40"
                : "border border-border bg-card text-muted-foreground hover:text-foreground"
            )}
          >
            {t.filters[filter.id] || filter.label}
          </button>
        );
      })}
    </div>
  );
}