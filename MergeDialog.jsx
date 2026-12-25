import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CATEGORIES } from "@/lib/menuSeed";
import { formatPrice } from "@/lib/format";

export default function MergeDialog({ source, products, onClose, onMerge }) {
  const [targetId, setTargetId] = useState("");
  const candidates = source
    ? products.filter(
        (product) => product.id !== source.id && product.categoryId === source.categoryId
      )
    : [];

  return (
    <Dialog open={!!source} onOpenChange={(open) => (open ? null : onClose())}>
      <DialogContent className="rounded-2xl sm:max-w-sm">
        <DialogHeader>
          <DialogTitle className="font-display text-[19px] font-normal">
            Fusionner « {source?.name} »
          </DialogTitle>
          <DialogDescription className="text-[12px] leading-relaxed">
            L'article sera supprimé et son historique de demandes transféré vers l'article
            choisi. Utile pour les doublons et les variantes de prix.
          </DialogDescription>
        </DialogHeader>

        <Select value={targetId} onValueChange={setTargetId}>
          <SelectTrigger className="h-10 rounded-xl">
            <SelectValue placeholder="Choisir l'article cible" />
          </SelectTrigger>
          <SelectContent>
            {candidates.map((product) => (
              <SelectItem key={product.id} value={product.id}>
                {product.name} — {formatPrice(product.price)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <p className="text-[10.5px] text-muted-foreground">
          {candidates.length
            ? `Catégorie : ${CATEGORIES.find((c) => c.id === source?.categoryId)?.name}`
            : "Aucun autre article dans cette catégorie."}
        </p>

        <button
          type="button"
          disabled={!targetId}
          onClick={() => onMerge(targetId)}
          className="mt-1 flex h-10 w-full items-center justify-center rounded-xl bg-primary text-[12.5px] font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50"
        >
          Fusionner
        </button>
      </DialogContent>
    </Dialog>
  );
}