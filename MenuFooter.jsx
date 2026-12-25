import { Link } from "@tanstack/react-router";
import { Clock, MapPin, MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/whatsapp";
import { useLang } from "@/lib/i18n";

export default function MenuFooter({ settings }) {
  const { t } = useLang();

  return (
    <footer className="mt-14 border-t border-border bg-card/50 px-6 pb-10 pt-12">
      <div className="mx-auto max-w-3xl text-center">
        <p className="arabic font-display text-[26px] leading-none text-primary">فنجالي</p>
        <p className="mt-2 text-[10px] uppercase tracking-[0.34em] text-muted-foreground">
          {settings.shopName}
        </p>
        <p className="arabic mt-3 text-[12px] text-muted-foreground">{t.thanks}</p>

        <div className="mt-6 flex flex-col items-center gap-1.5 text-[12px] text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-primary/80" />
            {settings.hours}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-primary/80" />
            {settings.address}
          </span>
        </div>

        <a
          href={whatsappUrl(settings.whatsapp, `Bonjour ${settings.shopName} 👋`)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary/40 px-5 py-2.5 text-[11.5px] font-medium text-primary transition hover:bg-primary hover:text-primary-foreground"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          {t.write}
        </a>

        <p className="mt-8 text-[10px] tracking-wide text-muted-foreground/70">{t.prices}</p>

        <div className="mt-9">
          <Link
            to="/admin"
            className="text-[9.5px] uppercase tracking-[0.24em] text-muted-foreground/35 transition hover:text-primary"
          >
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}