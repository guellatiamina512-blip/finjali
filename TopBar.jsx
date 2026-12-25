import { Moon, Sun } from "lucide-react";
import { LANGS, useLang } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

export default function TopBar() {
  const { lang, setLang } = useLang();
  const { theme, toggle } = useTheme();

  return (
    <div className="mx-auto flex max-w-3xl items-center justify-between px-4 pt-4">
      <div className="flex items-baseline gap-2">
        <span className="arabic text-[16px] leading-none text-primary">فنجالي</span>
        <span className="font-display text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          Finjali
        </span>
      </div>

      <div className="flex items-center gap-1.5">
        <div className="flex items-center rounded-full border border-border bg-card p-0.5">
          {LANGS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLang(item.id)}
              aria-pressed={lang === item.id}
              className={cn(
                "rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide transition",
                lang === item.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={toggle}
          aria-label={theme === "dark" ? "Light mode" : "Dark mode"}
          className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition hover:text-primary"
        >
          {theme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
        </button>
      </div>
    </div>
  );
}