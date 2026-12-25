import { useState } from "react";
import { Loader2, Trash2, Upload } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Image } from "@/components/ui/image";
import { base44 } from "@/api/base44Client";
import { CATEGORIES } from "@/lib/menuSeed";
import { cn } from "@/lib/utils";

const TAGS = [
  { id: "hot", label: "Chaud" },
  { id: "cold", label: "Froid" },
  { id: "tea", label: "Thé" },
  { id: "snack", label: "Snack" },
  { id: "food", label: "Plat" },
];

const EMPTY = {
  name: "",
  categoryId: "cafe",
  price: 0,
  label: "",
  note: "",
  tags: [],
  available: true,
  featured: false,
  image: "",
};

export default function ProductFormDialog({ open, product, onClose, onSave, onDelete }) {
  const [form, setForm] = useState(EMPTY);
  const [uploading, setUploading] = useState(false);
  const [initialised, setInitialised] = useState(null);

  const key = open ? product?.id || "new" : null;
  if (key !== initialised) {
    setInitialised(key);
    setForm(product ? { ...EMPTY, ...product } : { ...EMPTY });
  }

  const set = (patch) => setForm((current) => ({ ...current, ...patch }));

  const toggleTag = (tag) =>
    set({
      tags: form.tags?.includes(tag)
        ? form.tags.filter((item) => item !== tag)
        : [...(form.tags || []), tag],
    });

  const upload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
      set({ image: file_url });
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  const save = () => {
    if (!form.name.trim()) return;
    onSave({
      ...form,
      name: form.name.trim(),
      price: Number(form.price) || 0,
    });
  };

  return (
    <Dialog open={open} onOpenChange={(next) => (next ? null : onClose())}>
      <DialogContent className="max-h-[88vh] overflow-y-auto rounded-2xl border-border bg-white sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display text-[20px] font-normal">
            {product ? "Modifier l'article" : "Nouvel article"}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-3.5">
          <div>
            <Label className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              Nom
            </Label>
            <Input
              value={form.name}
              onChange={(event) => set({ name: event.target.value })}
              placeholder="Cappuccino"
              className="mt-1.5 h-10 rounded-xl"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                Catégorie
              </Label>
              <Select value={form.categoryId} onValueChange={(value) => set({ categoryId: value })}>
                <SelectTrigger className="mt-1.5 h-10 rounded-xl">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((category) => (
                    <SelectItem key={category.id} value={category.id}>
                      {category.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                Prix (DA)
              </Label>
              <Input
                type="number"
                min="0"
                value={form.price}
                onChange={(event) => set({ price: event.target.value })}
                className="mt-1.5 h-10 rounded-xl"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                Marque / groupe
              </Label>
              <Input
                value={form.label || ""}
                onChange={(event) => set({ label: event.target.value })}
                placeholder="Lipton"
                className="mt-1.5 h-10 rounded-xl"
              />
            </div>
            <div>
              <Label className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                Note interne
              </Label>
              <Input
                value={form.note || ""}
                onChange={(event) => set({ note: event.target.value })}
                placeholder="Prix à confirmer"
                className="mt-1.5 h-10 rounded-xl"
              />
            </div>
          </div>

          <div>
            <Label className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              Étiquettes
            </Label>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {TAGS.map((tag) => (
                <button
                  key={tag.id}
                  type="button"
                  onClick={() => toggleTag(tag.id)}
                  className={cn(
                    "rounded-full border px-3 py-1 text-[11px] transition",
                    form.tags?.includes(tag.id)
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted-foreground hover:text-foreground"
                  )}
                >
                  {tag.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <Label className="text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
              Photo
            </Label>
            <div className="mt-1.5 flex items-center gap-2">
              <div className="h-11 w-11 shrink-0 overflow-hidden rounded-lg border border-border bg-card">
                {form.image ? (
                  <Image src={form.image} alt="" className="h-full w-full object-cover" />
                ) : null}
              </div>
              <Input
                value={form.image || ""}
                onChange={(event) => set({ image: event.target.value })}
                placeholder="URL de l'image"
                className="h-10 rounded-xl"
              />
              <label className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border text-muted-foreground hover:border-primary/50 hover:text-primary">
                {uploading ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Upload className="h-4 w-4" />
                )}
                <input type="file" accept="image/*" onChange={upload} className="hidden" />
              </label>
            </div>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-card px-3 py-2.5">
            <span className="text-[12px] text-foreground/80">Disponible sur la carte</span>
            <Switch
              checked={form.available}
              onCheckedChange={(value) => set({ available: value })}
            />
          </div>
          <div className="flex items-center justify-between rounded-xl bg-card px-3 py-2.5">
            <span className="text-[12px] text-foreground/80">Choix du chef</span>
            <Switch
              checked={form.featured}
              onCheckedChange={(value) => set({ featured: value })}
            />
          </div>
        </div>

        <DialogFooter className="mt-2 flex-row justify-between gap-2 sm:justify-between">
          {product ? (
            <button
              type="button"
              onClick={() => onDelete(product)}
              className="flex h-10 items-center gap-1.5 rounded-xl px-3 text-[12px] text-destructive transition hover:bg-destructive/10"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Supprimer
            </button>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={save}
            disabled={!form.name.trim()}
            className="flex h-10 flex-1 items-center justify-center rounded-xl bg-primary px-4 text-[12.5px] font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50 sm:flex-none"
          >
            Enregistrer
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}