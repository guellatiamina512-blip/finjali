import { useState } from "react";
import { toast } from "sonner";
import { Image as ImageIcon, Loader2, Trash2, Upload } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Image } from "@/components/ui/image";
import { base44 } from "@/api/base44Client";
import { updateAdminPin } from "@/lib/menuStore";

const FIELDS = [
  { key: "shopName", label: "Nom de l'établissement", placeholder: "Finjali" },
  { key: "tagline", label: "Sous-titre", placeholder: "Café · Pâtisserie · Restaurant" },
  { key: "whatsapp", label: "Numéro WhatsApp", placeholder: "213555000000", hint: "Indicatif pays inclus, sans espaces ni +." },
  { key: "address", label: "Adresse", placeholder: "Alger, Algérie" },
  { key: "hours", label: "Horaires", placeholder: "08h00 — 23h00" },
];

export default function AdminSettings({ settings, onChange }) {
  const [form, setForm] = useState({
    shopName: settings.shopName,
    tagline: settings.tagline,
    whatsapp: settings.whatsapp,
    address: settings.address,
    hours: settings.hours,
  });
  const [logo, setLogo] = useState(settings.logo || "");
  const [uploading, setUploading] = useState(false);
  const [pin, setPin] = useState("");
  const [pinConfirm, setPinConfirm] = useState("");
  const [saving, setSaving] = useState(false);

  const set = (patch) => setForm((current) => ({ ...current, ...patch }));

  const saveDetails = async () => {
    setSaving(true);
    try {
      await onChange({ ...form, whatsapp: form.whatsapp.replace(/[^\d]/g, ""), logo });
      toast.success("Paramètres enregistrés");
    } finally {
      setSaving(false);
    }
  };

  const uploadLogo = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const { file_url } = await base44.integrations.Core.UploadPublicFile({ file });
      setLogo(file_url);
      await onChange({ logo: file_url });
      toast.success("Logo enregistré");
    } catch {
      toast.error("Import du logo impossible");
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  };

  const removeLogo = async () => {
    setLogo("");
    await onChange({ logo: "" });
    toast.success("Logo retiré");
  };

  const savePin = async () => {
    if (!/^\d{3,6}$/.test(pin)) {
      toast.error("Le code doit contenir 3 à 6 chiffres");
      return;
    }
    if (pin !== pinConfirm) {
      toast.error("Les deux codes ne correspondent pas");
      return;
    }
    try {
      await updateAdminPin(pin);
      setPin("");
      setPinConfirm("");
      toast.success("Code d'accès mis à jour");
    } catch {
      toast.error("Modification impossible, reconnectez-vous");
    }
  };

  return (
    <div className="space-y-4">
      <div className="rounded-2xl border border-border/80 bg-white p-4">
        <p className="text-[9.5px] uppercase tracking-[0.18em] text-muted-foreground">Logo</p>
        <div className="mt-3 flex items-center gap-3">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-card">
            {logo ? (
              <Image src={logo} alt="Logo" className="h-full w-full object-contain" fittingType="fit" />
            ) : (
              <ImageIcon className="h-5 w-5 text-muted-foreground" />
            )}
          </div>
          <div className="min-w-0 flex-1">
            <label className="flex h-10 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-border text-[12px] text-foreground/75 transition hover:border-primary/50 hover:text-primary">
              {uploading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Upload className="h-3.5 w-3.5" />
              )}
              {logo ? "Remplacer le logo" : "Importer un logo"}
              <input type="file" accept="image/*" onChange={uploadLogo} className="hidden" />
            </label>
            <p className="mt-1 text-[10px] text-muted-foreground">
              Il remplace le monogramme en haut de la carte.
            </p>
          </div>
          {logo ? (
            <button
              type="button"
              onClick={removeLogo}
              aria-label="Retirer le logo"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition hover:bg-destructive/10 hover:text-destructive"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          ) : null}
        </div>
      </div>

      <div className="rounded-2xl border border-border/80 bg-white p-4">
        <p className="text-[9.5px] uppercase tracking-[0.18em] text-muted-foreground">
          Établissement
        </p>
        <div className="mt-3 space-y-3">
          {FIELDS.map((field) => (
            <div key={field.key}>
              <Label className="text-[11px] text-foreground/70">{field.label}</Label>
              <Input
                value={form[field.key]}
                onChange={(event) => set({ [field.key]: event.target.value })}
                placeholder={field.placeholder}
                className="mt-1 h-10 rounded-xl text-[12.5px]"
              />
              {field.hint ? (
                <p className="mt-1 text-[10px] text-muted-foreground">{field.hint}</p>
              ) : null}
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={saveDetails}
          disabled={saving}
          className="mt-4 flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-primary text-[12.5px] font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
          Enregistrer
        </button>
      </div>

      <div className="rounded-2xl border border-border/80 bg-white p-4">
        <p className="text-[9.5px] uppercase tracking-[0.18em] text-muted-foreground">
          Code d'accès administrateur
        </p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <div>
            <Label className="text-[11px] text-foreground/70">Nouveau code</Label>
            <Input
              value={pin}
              onChange={(event) => setPin(event.target.value.replace(/[^\d]/g, ""))}
              inputMode="numeric"
              placeholder="•••"
              className="mt-1 h-10 rounded-xl text-center tracking-[0.3em]"
            />
          </div>
          <div>
            <Label className="text-[11px] text-foreground/70">Confirmation</Label>
            <Input
              value={pinConfirm}
              onChange={(event) => setPinConfirm(event.target.value.replace(/[^\d]/g, ""))}
              inputMode="numeric"
              placeholder="•••"
              className="mt-1 h-10 rounded-xl text-center tracking-[0.3em]"
            />
          </div>
        </div>
        <button
          type="button"
          onClick={savePin}
          className="mt-3 flex h-10 w-full items-center justify-center rounded-xl border border-primary/40 text-[12.5px] font-medium text-primary transition hover:bg-primary/10"
        >
          Mettre à jour le code
        </button>
      </div>
    </div>
  );
}