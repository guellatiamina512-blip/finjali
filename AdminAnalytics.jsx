import { useState } from "react";
import { getAnalytics, todayKey } from "@/lib/menuStore";
import { formatDayLabel, lastDays } from "@/lib/format";

function Stat({ label, value, hint }) {
  return (
    <div className="rounded-2xl border border-border/80 bg-white px-3.5 py-3">
      <p className="text-[9.5px] uppercase tracking-[0.18em] text-muted-foreground">{label}</p>
      <p className="mt-1.5 font-display text-[24px] leading-none text-foreground tabular-nums">
        {value}
      </p>
      {hint ? <p className="mt-1 text-[10px] text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

export default function AdminAnalytics({ products }) {
  const [analytics] = useState(() => getAnalytics());
  const days = lastDays(7);
  const visits = days.map((day) => analytics.visits[day] || 0);
  const max = Math.max(1, ...visits);
  const weekTotal = visits.reduce((sum, value) => sum + value, 0);
  const today = analytics.visits[todayKey()] || 0;
  const clicks = analytics.clicks || { single: 0, multi: 0 };
  const orders = analytics.orders || 0;
  const deliveryRate = orders
    ? Math.round(((analytics.deliveryRequests || 0) / orders) * 100)
    : 0;

  const top = Object.entries(analytics.productRequests || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([id, count]) => ({
      name: products.find((product) => product.id === id)?.name || "Article supprimé",
      count,
    }));
  const topMax = top[0]?.count || 1;

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-2">
        <Stat label="Visites aujourd'hui" value={today} hint="Une par session" />
        <Stat label="Visites 7 jours" value={weekTotal} />
        <Stat label="Commandes WhatsApp" value={clicks.single + clicks.multi} hint="1 clic = 1 envoi" />
        <Stat label="Sélections multiples" value={clicks.multi} hint={`${clicks.single} envois directs`} />
        <Stat label="Commandes groupées" value={orders} />
        <Stat label="Livraison demandée" value={`${deliveryRate}%`} hint={`${analytics.deliveryRequests || 0} demandes`} />
      </div>

      <div className="rounded-2xl border border-border/80 bg-white p-4">
        <p className="text-[9.5px] uppercase tracking-[0.18em] text-muted-foreground">
          Visites des 7 derniers jours
        </p>
        <div className="mt-4 flex h-28 items-end gap-1.5">
          {visits.map((value, index) => (
            <div key={days[index]} className="flex flex-1 flex-col items-center gap-1.5">
              <span className="text-[9px] tabular-nums text-muted-foreground">{value || ""}</span>
              <div
                className="w-full rounded-t-md bg-primary/80"
                style={{ height: `${Math.max(3, (value / max) * 88)}px` }}
              />
              <span className="text-[9px] text-muted-foreground">{formatDayLabel(days[index])}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-border/80 bg-white p-4">
        <p className="text-[9.5px] uppercase tracking-[0.18em] text-muted-foreground">
          Articles les plus demandés
        </p>
        {top.length ? (
          <div className="mt-3 space-y-2.5">
            {top.map((item) => (
              <div key={item.name}>
                <div className="flex items-baseline justify-between text-[11.5px]">
                  <span className="truncate pr-2 text-foreground/85">{item.name}</span>
                  <span className="shrink-0 font-semibold tabular-nums text-primary">
                    {item.count}
                  </span>
                </div>
                <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-secondary">
                  <div
                    className="h-full rounded-full bg-primary/70"
                    style={{ width: `${(item.count / topMax) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="mt-3 text-[11.5px] text-muted-foreground">
            Aucune commande enregistrée pour le moment.
          </p>
        )}
      </div>

      <p className="px-1 text-[10px] leading-relaxed text-muted-foreground">
        Les statistiques sont enregistrées sur cet appareil. Elles restent disponibles après
        fermeture du navigateur et peuvent être remises à zéro depuis l'onglet Données.
      </p>
    </div>
  );
}