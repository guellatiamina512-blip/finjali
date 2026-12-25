import { useMemo, useState } from "react";
import { GitMerge, Pencil, Plus, Search, Sparkles, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { CATEGORIES } from "@/lib/menuSeed";
import { formatPrice } from "@/lib/format";
import { mergeProductAnalytics } from "@/lib/menuStore";
import ProductFormDialog from "./ProductFormDialog";
import MergeDialog from "./MergeDialog";
import PhotoAssistant from "./PhotoAssistant";

const categoryName = (id) => CATEGORIES.find((category) => category.id === id)?.name || "—";

export default function AdminProducts({ products, onChange }) {
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [merging, setMerging] = useState(null);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [assistantOpen, setAssistantOpen] = useState(false);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter((product) =>
      `${product.name} ${product.label || ""}`.toLowerCase().includes(q)
    );
  }, [products, query]);

  const save = (data) => {
    if (editing) {
      onChange(products.map((product) => (product.id === editing.id ? { ...product, ...data } : product)));
    } else {
      onChange([{ ...data, id: `p-${Date.now()}` }, ...products]);
    }
    setFormOpen(false);
    setEditing(null);
    toast.success("Carte mise à jour");
  };

  const toggleAvailable = (product) => {
    onChange(
      products.map((item) =>
        item.id === product.id ? { ...item, available: !item.available } : item
      )
    );
  };

  const confirmDelete = () => {
    if (!pendingDelete) return;
    onChange(products.filter((product) => product.id !== pendingDelete.id));
    setPendingDelete(null);
    setFormOpen(false);
    setEditing(null);
    toast.success("Article supprimé");
  };

  const confirmMerge = (targetId) => {
    if (!merging || !targetId) return;
    mergeProductAnalytics(merging.id, targetId);
    onChange(products.filter((product) => product.id !== merging.id));
    setMerging(null);
    toast.success("Articles fusionnés");
  };

  return (
    <div>
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Chercher un article"
            className="h-10 rounded-xl border-border bg-white pl-9 text-[12.5px]"
          />
        </div>
        <button
          type="button"
          onClick={() => {
            setEditing(null);
            setFormOpen(true);
          }}
          className="flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-primary px-3.5 text-[12px] font-semibold text-primary-foreground transition hover:bg-primary/90"
        >
          <Plus className="h-3.5 w-3.5" />
          Ajouter
        </button>
      </div>

      <button
        type="button"
        onClick={() => setAssistantOpen(true)}
        className="mt-2 flex h-10 w-full items-center justify-center gap-1.5 rounded-xl border border-primary/30 bg-primary/5 text-[12px] font-semibold text-primary transition hover:bg-primary/10"
      >
        <Sparkles className="h-3.5 w-3.5" />
        Assistant photos (IA)
      </button>

      <p className="mt-3 text-[10.5px] uppercase tracking-[0.16em] text-muted-foreground">
        {filtered.length} article{filtered.length > 1 ? "s" : ""}
      </p>

      <div className="mt-2 space-y-1.5">
        {filtered.map((product) => (
          <div
            key={product.id}
            className="flex items-center gap-2 rounded-xl border border-border/80 bg-white px-3 py-2.5"
          >
            <div className="min-w-0 flex-1">
              <p className="truncate text-[13px] font-medium leading-tight text-foreground">
                {product.name}
              </p>
              <p className="mt-0.5 truncate text-[10.5px] text-muted-foreground">
                {categoryName(product.categoryId)} · {formatPrice(product.price)}
                {product.featured ? " · chef" : ""}
              </p>
              {product.note ? (
                <p className="truncate text-[10px] text-primary">{product.note}</p>
              ) : null}
            </div>

            <Switch
              checked={product.available}
              onCheckedChange={() => toggleAvailable(product)}
              aria-label="Disponibilité"
            />

            <button
              type="button"
              aria-label="Modifier"
              onClick={() => {
                setEditing(product);
                setFormOpen(true);
              }}
              className="flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-secondary hover:text-foreground"
            >
              <Pencil className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              aria-label="Fusionner"
              onClick={() => setMerging(product)}
              className="flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-secondary hover:text-foreground"
            >
              <GitMerge className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              aria-label="Supprimer"
              onClick={() => setPendingDelete(product)}
              className="flex h-7 w-7 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>

      <ProductFormDialog
        open={formOpen}
        product={editing}
        onClose={() => {
          setFormOpen(false);
          setEditing(null);
        }}
        onSave={save}
        onDelete={(product) => setPendingDelete(product)}
      />

      <PhotoAssistant
        open={assistantOpen}
        onClose={() => setAssistantOpen(false)}
        products={products}
        onChange={onChange}
      />

      <MergeDialog
        key={merging?.id || "none"}
        source={merging}
        products={products}
        onClose={() => setMerging(null)}
        onMerge={confirmMerge}
      />

      <AlertDialog open={!!pendingDelete} onOpenChange={(open) => (open ? null : setPendingDelete(null))}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-[19px] font-normal">
              Supprimer cet article ?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-[12.5px]">
              « {pendingDelete?.name} » sera retiré de la carte. Cette action est définitive.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl text-[12px]">Annuler</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="rounded-xl bg-destructive text-[12px] text-destructive-foreground hover:bg-destructive/90"
            >
              Supprimer
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}