import { DEFAULT_SETTINGS } from "./menuDefaults";
import { applyPhotos } from "./productPhotos";
import {
  changeAdminPin,
  getMenu,
  saveMenuItems,
  saveShopSettings,
  verifyAdminPin,
} from "./server-fns";

export { DEFAULT_SETTINGS };

const PIN_KEY = "finjali.admin.pin";
const ANALYTICS_KEY = "finjali.analytics.v1";
const VISIT_KEY = "finjali.visit";

/* ------------------------------------------------------------------- session */

export function getAdminPin() {
  try {
    return window.sessionStorage.getItem(PIN_KEY) || "";
  } catch {
    return "";
  }
}

function setAdminPin(pin) {
  try {
    window.sessionStorage.setItem(PIN_KEY, pin);
  } catch {
    /* ignore */
  }
}

export function clearAdminPin() {
  try {
    window.sessionStorage.removeItem(PIN_KEY);
  } catch {
    /* ignore */
  }
}

export async function unlockAdmin(pin) {
  const result = await verifyAdminPin({ data: { pin } });
  if (result?.ok) {
    setAdminPin(pin);
    return true;
  }
  return false;
}

export async function updateAdminPin(newPin) {
  const result = await changeAdminPin({ data: { pin: getAdminPin(), newPin } });
  if (!result?.ok) throw new Error("pin");
  setAdminPin(newPin);
  return true;
}

/* ------------------------------------------------------- shared menu (server) */

let cache = {
  products: [],
  settings: { ...DEFAULT_SETTINGS },
  loaded: false,
};

export function getProducts() {
  return cache.products;
}

export function getSettings() {
  return cache.settings;
}

export function isMenuLoaded() {
  return cache.loaded;
}

// Loads the menu from the database; every device sees the same catalog.
export async function loadMenu() {
  const data = await getMenu();
  cache = {
    products: applyPhotos(data?.products || []),
    settings: { ...DEFAULT_SETTINGS, ...(data?.settings || {}) },
    loaded: true,
  };
  return cache;
}

export async function saveProducts(products) {
  cache.products = products;
  const result = await saveMenuItems({ data: { pin: getAdminPin(), items: products } });
  if (!result?.ok) throw new Error(result?.error || "save_failed");
  return products;
}

export async function saveSettings(patch) {
  const result = await saveShopSettings({ data: { pin: getAdminPin(), patch } });
  if (!result?.ok) throw new Error(result?.error || "save_failed");
  cache.settings = { ...DEFAULT_SETTINGS, ...(result.settings || cache.settings) };
  return cache.settings;
}

/* ----------------------------------------------------------------- analytics */

const canStore = () => typeof window !== "undefined" && !!window.localStorage;

function read(key, fallback) {
  if (!canStore()) return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function write(key, value) {
  if (!canStore()) return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or blocked */
  }
}

export function todayKey() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

const emptyAnalytics = () => ({
  visits: {},
  clicks: { single: 0, multi: 0 },
  productRequests: {},
  deliveryRequests: 0,
  orders: 0,
});

export function getAnalytics() {
  const stored = read(ANALYTICS_KEY, {});
  return {
    ...emptyAnalytics(),
    ...stored,
    visits: { ...(stored.visits || {}) },
    clicks: { ...emptyAnalytics().clicks, ...(stored.clicks || {}) },
    productRequests: { ...(stored.productRequests || {}) },
  };
}

export function resetAnalytics() {
  write(ANALYTICS_KEY, emptyAnalytics());
}

export function trackVisit() {
  if (typeof window === "undefined") return;
  const day = todayKey();
  try {
    if (window.sessionStorage.getItem(VISIT_KEY) === day) return;
    window.sessionStorage.setItem(VISIT_KEY, day);
  } catch {
    /* ignore */
  }
  const analytics = getAnalytics();
  analytics.visits[day] = (analytics.visits[day] || 0) + 1;
  write(ANALYTICS_KEY, analytics);
}

export function trackWhatsApp({ mode, items = [] }) {
  const analytics = getAnalytics();
  analytics.clicks[mode] = (analytics.clicks[mode] || 0) + 1;
  if (mode === "multi") analytics.orders += 1;
  items.forEach((item) => {
    const qty = item.qty || 1;
    analytics.productRequests[item.id] = (analytics.productRequests[item.id] || 0) + qty;
  });
  write(ANALYTICS_KEY, analytics);
}

export function mergeProductAnalytics(sourceId, targetId) {
  const analytics = getAnalytics();
  const moved = analytics.productRequests[sourceId] || 0;
  if (moved) {
    analytics.productRequests[targetId] = (analytics.productRequests[targetId] || 0) + moved;
  }
  delete analytics.productRequests[sourceId];
  write(ANALYTICS_KEY, analytics);
}

export function trackDeliveryRequest() {
  const analytics = getAnalytics();
  analytics.deliveryRequests += 1;
  write(ANALYTICS_KEY, analytics);
}