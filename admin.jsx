import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Lock } from "lucide-react";
import PinGate from "@/components/admin/PinGate";
import AdminProducts from "@/components/admin/AdminProducts";
import AdminAnalytics from "@/components/admin/AdminAnalytics";
import AdminSettings from "@/components/admin/AdminSettings";
import AdminData from "@/components/admin/AdminData";
import { toast } from "sonner";
import {
  DEFAULT_SETTINGS,
  clearAdminPin,
  getAdminPin,
  getProducts,
  getSettings,
  loadMenu,
  saveProducts,
  saveSettings,
  unlockAdmin,
} from "@/lib/menuStore";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin")({
  ssr: false,
  component: AdminPage,
  head: () => ({
    meta: [
      { title: "Administration — Finjali" },
      { name: "robots", content: "noindex" },
    ],
  }),
});

const TABS = [
  { id: "produits", label: "Produits" },
  { id: "stats", label: "Statistiques" },
  { id: "settings", label: "Paramètres" },
  { id: "data", label: "Données" },
];

function AdminPage() {
  const [unlocked, setUnlocked] = useState(false);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [products, setProducts] = useState([]);
  const [tab, setTab] = useState("produits");

  useEffect(() => {
    if (getAdminPin()) setUnlocked(true);
    loadMenu()
      .then((menu) => {
        setSettings(menu.settings);
        setProducts(menu.products);
      })
      .catch(() => {
        setSettings(getSettings());
        setProducts(getProducts());
      });
  }, []);

  const updateProducts = (list) => {
    setProducts(list);
    saveProducts(list).catch(() => toast.error("Enregistrement impossible"));
  };

  const updateSettings = async (patch) => {
    try {
      setSettings(await saveSettings(patch));
    } catch {
      toast.error("Enregistrement impossible");
    }
  };

  const unlock = async (pin) => {
    const ok = await unlockAdmin(pin);
    if (ok) setUnlocked(true);
    return ok;
  };

  const lock = () => {
    clearAdminPin();
    setUnlocked(false);
  };

  if (!unlocked) {
    return (
      <PinGate
        onUnlock={unlock}
        onBack={() => {
          window.location.href = "/";
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 border-b border-border/70 bg-background/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-4 pb-2.5 pt-3">
          <div>
            <p className="text-[9px] uppercase tracking-[0.3em] text-primary">Finjali</p>
            <h1 className="font-display text-[19px] leading-tight text-foreground">
              Administration
            </h1>
          </div>
          <div className="flex items-center gap-1.5">
            <Link
              to="/"
              className="flex items-center gap-1.5 rounded-full border border-border bg-white px-3 py-1.5 text-[11px] text-foreground/70 transition hover:border-primary/50 hover:text-primary"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Carte
            </Link>
            <button
              type="button"
              onClick={lock}
              aria-label="Verrouiller"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border bg-white text-muted-foreground transition hover:border-primary/50 hover:text-primary"
            >
              <Lock className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="no-scrollbar mx-auto flex max-w-3xl gap-1.5 overflow-x-auto px-4 pb-3">
          {TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={cn(
                "shrink-0 rounded-full px-3.5 py-[7px] text-[11.5px] font-medium transition",
                tab === item.id
                  ? "bg-foreground text-background"
                  : "border border-border/80 bg-white text-foreground/65 hover:text-foreground"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-4">
        {tab === "produits" ? (
          <AdminProducts products={products} onChange={updateProducts} />
        ) : null}
        {tab === "stats" ? <AdminAnalytics products={products} /> : null}
        {tab === "settings" ? (
          <AdminSettings settings={settings} onChange={updateSettings} />
        ) : null}
        {tab === "data" ? <AdminData products={products} onReplace={updateProducts} /> : null}
      </main>

      <div className="pb-10" />
    </div>
  );
}