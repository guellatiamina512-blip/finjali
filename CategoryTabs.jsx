import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export default function CategoryTabs({ categories, active, onChange }) {
  const { t } = useLang();
  const base =
    "shrink-0 whitespace-nowrap rounded-full px-3.5 py-[7px] text-[11.5px] font-medium transition-colors duration-200";

  return (
    <div className="no-scrollbar -mx-4 flex gap-1.5 overflow-x-auto px-4 py-0.5">
      <button
        type="button"
        onClick={() => onChange("all")}
        className={cn(
          base,
          active === "all"
            ? "bg-primary text-primary-foreground shadow-sm"
            : "border border-border bg-card text-muted-foreground hover:text-foreground"
        )}
      >
        {t.all}
      </button>
      {categories.map((category) => (
        <button
          key={category.id}
          type="button"
          onClick={() => onChange(category.id)}
          className={cn(
            base,
            active === category.id
              ? "bg-primary text-primary-foreground shadow-sm"
              : "border border-border bg-card text-muted-foreground hover:text-foreground"
          )}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}