import { useSyncExternalStore } from "react";

const KEY = "finjali:lang";

const DICT = {
  fr: {
    brand: "Finjali",
    tagline: "Café · Pâtisserie · Restaurant",
    heroLine: "Chaque tasse raconte une histoire",
    menu: "La carte",
    search: "Rechercher un produit…",
    picks: "Choix du Chef",
    picksSub: "Sélection",
    all: "Tout",
    filters: {
      cold: "Froid",
      hot: "Chaud",
      tea: "Thé",
      snack: "Snacks",
      under300: "Moins de 300 DA",
    },
    items: (n) => `${n} article${n > 1 ? "s" : ""}`,
    add: "Ajouter",
    order: "Commander via WhatsApp",
    unavailable: "Indisponible",
    onRequest: "Prix sur demande",
    longPress: "appui long pour sélectionner plusieurs articles",
    multi: "Sélection multiple",
    selectedOne: "article sélectionné",
    selectedMany: "articles sélectionnés",
    subtotal: "Sous-total",
    delivery: "Je souhaite la livraison",
    send: "Envoyer la commande sur WhatsApp",
    clear: "Vider la sélection",
    empty: "Aucun résultat",
    emptyHint: "Essayez un autre mot ou changez de catégorie.",
    reset: "Réinitialiser la recherche",
    thanks: "Merci de votre visite",
    write: "Nous écrire sur WhatsApp",
    prices: "Prix en dinars algériens",
  },
  ar: {
    brand: "فنجالي",
    tagline: "مقهى · حلويات · مطعم",
    heroLine: "فنجان يحكي قصة",
    menu: "القائمة",
    search: "ابحث عن منتج…",
    picks: "اختيارات الشيف",
    picksSub: "اختيار",
    all: "الكل",
    filters: {
      cold: "بارد",
      hot: "ساخن",
      tea: "شاي",
      snack: "وجبات خفيفة",
      under300: "أقل من 300",
    },
    items: (n) => `${n} منتج`,
    add: "أضف",
    order: "اطلب عبر واتساب",
    unavailable: "غير متوفر",
    onRequest: "السعر عند الطلب",
    longPress: "اضغط مطولاً لاختيار عدة منتجات",
    multi: "اختيار متعدد",
    selectedOne: "منتج محدد",
    selectedMany: "منتجات محددة",
    subtotal: "المجموع",
    delivery: "أريد التوصيل",
    send: "أرسل الطلب عبر واتساب",
    clear: "إلغاء",
    empty: "لا توجد نتائج",
    emptyHint: "جرّب كلمة أخرى أو غيّر القسم.",
    reset: "إعادة البحث",
    thanks: "شكراً لزيارتكم",
    write: "راسلنا على واتساب",
    prices: "الأسعار بالدينار الجزائري",
  },
};

let lang = "fr";
const listeners = new Set();

const stored = () => {
  try {
    return window.localStorage.getItem(KEY) === "ar" ? "ar" : "fr";
  } catch {
    return "fr";
  }
};

function apply() {
  const el = document.documentElement;
  el.lang = lang;
  el.dir = lang === "ar" ? "rtl" : "ltr";
}

export function initLang() {
  lang = stored();
  apply();
}

export function setLang(next) {
  lang = next === "ar" ? "ar" : "fr";
  try {
    window.localStorage.setItem(KEY, lang);
  } catch {
    /* ignore */
  }
  apply();
  listeners.forEach((fn) => fn());
}

const subscribe = (fn) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

export function useLang() {
  const current = useSyncExternalStore(subscribe, () => lang, () => "fr");
  return {
    lang: current,
    dir: current === "ar" ? "rtl" : "ltr",
    setLang,
    t: DICT[current],
  };
}

export const LANGS = [
  { id: "fr", label: "FR" },
  { id: "ar", label: "AR" },
];