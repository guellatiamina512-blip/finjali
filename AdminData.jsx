import { useRef } from "react";
import { toast } from "sonner";
import { Download, RotateCcw, Upload } from "lucide-react";
import { SEED_PRODUCTS } from "@/lib/menuSeed";
import { parseCsv, rowsToProducts, toCsv } from "@/lib/menuCsv";
import { resetAnalytics } from "@/lib/menuStore";

function download(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

const stamp = () => new Date().toISOString().slice(0, 10);

export default function AdminData({ products, onReplace }) {
  const fileRef = useRef(null);

  const exportJson = () =>
    download(`finjali-carte-${stamp()}.json`, JSON.stringify(products, null, 2), "application/json");

  const exportCsv = () =>
    download(`finjali-carte-${stamp()}.csv`, toCsv(products), "text/csv;charset=utf-8");

  const importFile = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      let next = [];
      if (file.name.toLowerCase().endsWith(".csv")) {
        next = rowsToProducts(parseCsv(text));
      } else {
        const parsed = JSON.parse(text);
        if (!Array.isArray(parsed)) throw new Error("format");
        next = rowsToProducts(parsed);
      }
      if (!next.length) throw new Error("empty");
      onReplace(next);
      toast.success(`${next.length} articles importés`);
    } catch {
      toast.error("Fichier illisible. Utilisez un export Finjali (JSON ou CSV).");
    } finally {
      event.target.value = "";
    }
  };

  const resetMenu = () => {
    onReplace(SEED_PRODUCTS.map((product) => ({ ...product })));
    toast.success("Carte d'origine restaurée");
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-border/80 bg-white p-4">
        <p className="text-[9.5px] uppercase tracking-[0.18em] text-muted-foreground">
          Sauvegarde
        </p>
        <p className="mt-2 text-[11.5px] leading-relaxed text-muted-foreground">
          Exportez la carte complète pour l'archiver ou la transférer sur un autre appareil.
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={exportJson}
            className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-border text-[12px] text-foreground/75 transition hover:border-primary/50 hover:text-primary"
          >
            <Download className="h-3.5 w-3.5" />
            JSON
          </button>
          <button
            type="button"
            onClick={exportCsv}
            className="flex h-10 items-center justify-center gap-1.5 rounded-xl border border-border text-[12px] text-foreground/75 transition hover:border-primary/50 hover:text-primary"
          >
            <Download className="h-3.5 w-3.5" />
            CSV
          </button>
        </div>

        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="mt-2 flex h-10 w-full items-center justify-center gap-1.5 rounded-xl bg-primary text-[12.5px] font-semibold text-primary-foreground transition hover:bg-primary/90"
        >
          <Upload className="h-3.5 w-3.5" />
          Importer un fichier
        </button>
        <input
          ref={fileRef}
          type="file"
          accept=".json,.csv,application/json,text/csv"
          onChange={importFile}
          className="hidden"
        />
        <p className="mt-2 text-[10px] text-muted-foreground">
          L'import remplace la carte actuelle. Exportez d'abord pour garder une copie.
        </p>
      </div>

      <div className="rounded-2xl border border-border/80 bg-white p-4">
        <p className="text-[9.5px] uppercase tracking-[0.18em] text-muted-foreground">
          Remise à zéro
        </p>
        <button
          type="button"
          onClick={() => {
            resetAnalytics();
            toast.success("Statistiques effacées");
          }}
          className="mt-3 flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-border text-[12px] text-foreground/75 transition hover:border-primary/50 hover:text-primary"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Effacer les statistiques
        </button>
        <button
          type="button"
          onClick={resetMenu}
          className="mt-2 flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-destructive/30 text-[12px] text-destructive transition hover:bg-destructive/10"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Restaurer la carte d'origine
        </button>
      </div>
    </div>
  );
}