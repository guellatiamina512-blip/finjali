import { useState } from "react";
import { Loader2, Sparkles, Upload } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Image } from "@/components/ui/image";
import { base44 } from "@/api/base44Client";
import { analyzeProductPhotos } from "@/lib/server-fns";
import { getAdminPin } from "@/lib/menuStore";
import { CATEGORIES } from "@/lib/menuSeed";

const NEW = "new";

export default function PhotoAssistant({ open, onClose, products, onChange }) {
  const [items, setItems] = useState([]);
  const [busy, setBusy] = useState(false);
  const [step, setStep] = useState("");

  const reset = () => {
    setItems([]);
    setBusy(false);
    setStep("");
  };

  const close = () => {
    if (busy) return;
    reset();
    onClose();
  };

  const pick = (event) => {
    const files = Array.from(event.target.files || []).slice(0, 12);
    if (!files.length) return;
    setItems(
      files.map((file) => ({
        file,
        preview: URL.createObjectURL(file),
        url: "",
        target: "",
        name: "",
        categoryId: "cafe",
      }))
    );
    event.target.value = "";
  };

  const setItem = (index, patch) =>
    setItems((current) => current.map((item, i) => (i === index ? { ...item, ...patch } : item)));

  const analyze = async () => {
    const pin = getAdminPin();
    if (!pin) {
      toast.error("Reconnectez-vous à l'administration");
      return;
    }
    setBusy(true);
    try {
      const uploaded = [];
      for (let i = 0; i < items.length; i += 1) {
        setStep(`Envoi de la photo ${i + 1} / ${items.length}`);
        const { file_url } = await base44.integrations.Core.UploadPublicFile({ file: items[i].file });
        uploaded.push({ ...items[i], url: file_url });
      }
      setItems(uploaded);

      const matches = [];
      for (let start = 0; start < uploaded.length; start += 8) {
        setStep("Reconnaissance des produits…");
        const answer = await analyzeProductPhotos({
          data: {
            pin,
            imageUrls: uploaded.slice(start, start + 8).map((item) => item.url),
            products: products.map((product) => ({
              id: product.id,
              name: product.name,
              categoryId: product.categoryId,
            })),
          },
        });
        if (!answer?.ok) throw new Error(answer?.error || "analyse");
        (answer.matches || []).forEach((match) => matches.push({ ...match, offset: start }));
      }

      setItems(
        uploaded.map((item, i) => {
          const match = matches.find((entry) => entry.offset + entry.index === i) || {};
          const known = products.some((product) => product.id === match.product_id);
          return {
            ...item,
            target: known ? match.product_id : NEW,
            name: match.suggested_name || "",
            categoryId: CATEGORIES.some((category) => category.id === match.suggested_category)
              ? match.suggested_category
              : "cafe",
          };
        })
      );
      setStep("");
    } catch {
      toast.error("Analyse impossible, réessayez");
      setStep("");
    } finally {
      setBusy(false);
    }
  };

  const apply = () => {
    const next = [...products];
    let linked = 0;
    let added = 0;

    items.forEach((item, i) => {
      if (!item.url || !item.target) return;
      if (item.target === NEW) {
        next.unshift({
          id: `p-${Date.now()}-${i}`,
          name: (item.name || "Nouvel article").trim(),
          price: 0,
          categoryId: item.categoryId || "cafe",
          label: "",
          note: "Ajouté par l'assistant photo",
          tags: [],
          available: true,
          featured: false,
          image: item.url,
        });
        added += 1;
        return;
      }
      const index = next.findIndex((product) => product.id === item.target);
      if (index >= 0) {
        next[index] = { ...next[index], image: item.url };
        linked += 1;
      }
    });

    onChange(next);
    toast.success(
      `${linked} photo(s) associée(s)${added ? ` · ${added} article(s) créé(s)` : ""}`
    );
    reset();
    onClose();
  };

  const ready = items.length > 0 && items.every((item) => item.url && item.target);

  return (
    <Dialog open={open} onOpenChange={(next) => (next ? null : close())}>
      <DialogContent className="max-h-[88vh] overflow-y-auto rounded-2xl border-border bg-white sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display text-[20px] font-normal">
            Assistant photos
          </DialogTitle>
        </DialogHeader>

        {!items.length ? (
          <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-primary/40 bg-primary/5 px-4 py-10 text-center transition hover:bg-primary/10">
            <Sparkles className="h-5 w-5 text-primary" />
            <span className="text-[12.5px] font-semibold text-foreground">
              Choisir les photos des produits
            </span>
            <span className="max-w-[280px] text-[11px] text-muted-foreground">
              Jusqu'à 12 photos. L'assistant reconnaît chaque produit et le range dans la carte.
            </span>
            <span className="mt-1 flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-[11px] font-semibold text-primary-foreground">
              <Upload className="h-3.5 w-3.5" />
              Ajouter des photos
            </span>
            <input type="file" accept="image/*" multiple onChange={pick} className="hidden" />
          </label>
        ) : (
          <div className="space-y-2">
            {items.map((item, index) => (
              <div
                key={`${item.preview}-${index}`}
                className="flex items-start gap-2 rounded-xl border border-border/80 bg-white p-2"
              >
                <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-border bg-card">
                  <Image src={item.url || item.preview} alt="" className="h-full w-full object-cover" />
                </div>
                <div className="min-w-0 flex-1 space-y-1.5">
                  <Select
                    value={item.target || undefined}
                    onValueChange={(value) => setItem(index, { target: value })}
                    disabled={busy || !item.url}
                  >
                    <SelectTrigger className="h-9 rounded-lg text-[12px]">
                      <SelectValue placeholder="En attente d'analyse" />
                    </SelectTrigger>
                    <SelectContent className="max-h-64">
                      <SelectItem value={NEW}>＋ Nouvel article</SelectItem>
                      {products.map((product) => (
                        <SelectItem key={product.id} value={product.id}>
                          {product.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {item.target === NEW ? (
                    <div className="flex gap-1.5">
                      <Input
                        value={item.name}
                        onChange={(event) => setItem(index, { name: event.target.value })}
                        placeholder="Nom de l'article"
                        className="h-8 rounded-lg text-[12px]"
                      />
                      <Select
                        value={item.categoryId}
                        onValueChange={(value) => setItem(index, { categoryId: value })}
                      >
                        <SelectTrigger className="h-8 w-[132px] shrink-0 rounded-lg text-[11px]">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="max-h-64">
                          {CATEGORIES.map((category) => (
                            <SelectItem key={category.id} value={category.id}>
                              {category.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  ) : null}
                </div>
              </div>
            ))}
            {!busy ? (
              <label className="flex cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-dashed border-border py-2 text-[11.5px] text-muted-foreground hover:text-foreground">
                <Upload className="h-3.5 w-3.5" />
                Remplacer la sélection
                <input type="file" accept="image/*" multiple onChange={pick} className="hidden" />
              </label>
            ) : null}
          </div>
        )}

        {step ? (
          <p className="flex items-center gap-1.5 text-[11.5px] text-primary">
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
            {step}
          </p>
        ) : null}

        <DialogFooter className="mt-2 flex-row justify-end gap-2">
          <button
            type="button"
            onClick={close}
            disabled={busy}
            className="h-10 rounded-xl px-3 text-[12px] text-muted-foreground transition hover:text-foreground disabled:opacity-50"
          >
            Annuler
          </button>
          {ready ? (
            <button
              type="button"
              onClick={apply}
              disabled={busy || !ready}
              className="flex h-10 items-center gap-1.5 rounded-xl bg-primary px-4 text-[12.5px] font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50"
            >
              Appliquer à la carte
            </button>
          ) : (
            <button
              type="button"
              onClick={analyze}
              disabled={busy || !items.length}
              className="flex h-10 items-center gap-1.5 rounded-xl bg-primary px-4 text-[12.5px] font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50"
            >
              {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
              Analyser
            </button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}