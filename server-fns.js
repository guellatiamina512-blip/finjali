import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { CATEGORIES, SEED_PRODUCTS } from "@/lib/menuSeed";
import { applyPhotos } from "@/lib/productPhotos";
import { DEFAULT_PIN, DEFAULT_SETTINGS, PUBLIC_SETTING_KEYS } from "@/lib/menuDefaults";

const Product = z.object({
  id: z.string().min(1).max(80),
  name: z.string().min(1).max(160),
  price: z.number().min(0).max(1000000).optional(),
  categoryId: z.string().max(40).optional(),
  label: z.string().max(80).optional(),
  note: z.string().max(200).optional(),
  tags: z.array(z.string().max(20)).max(12).optional(),
  available: z.boolean().optional(),
  featured: z.boolean().optional(),
  image: z.string().max(600).optional(),
});

const toProduct = (row) => ({
  id: row.key,
  name: row.name,
  price: Number(row.price) || 0,
  categoryId: row.categoryId || "cafe",
  label: row.label || "",
  note: row.note || "",
  tags: row.tags || [],
  available: row.available !== false,
  featured: !!row.featured,
  image: row.image || "",
});

const toRecord = (item, position) => ({
  key: item.id,
  name: item.name,
  price: Number(item.price) || 0,
  categoryId: item.categoryId || "cafe",
  label: item.label || "",
  note: item.note || "",
  tags: item.tags || [],
  available: item.available !== false,
  featured: !!item.featured,
  image: item.image || "",
  position,
});

const publicSettings = (row) => {
  const out = {};
  PUBLIC_SETTING_KEYS.forEach((key) => {
    if (row && row[key] != null) out[key] = row[key];
  });
  return out;
};

async function pinMatches(svc, pin) {
  const rows = await svc.entities.AdminAccess.list("-created_date", 1);
  if (!rows.length) {
    await svc.entities.AdminAccess.create({ pin: DEFAULT_PIN });
    return String(pin) === DEFAULT_PIN;
  }
  return String(pin) === String(rows[0].pin || DEFAULT_PIN);
}

const CHANGED_FIELDS = [
  "name",
  "price",
  "categoryId",
  "label",
  "note",
  "available",
  "featured",
  "image",
  "position",
];

// The whole menu, seeded on first visit so the database always has the catalog.
export const getMenu = createServerFn({ method: "GET" }).handler(async ({ context }) => {
  const svc = context.getBase44().asServiceRole;

  let rows = await svc.entities.MenuItem.list("position", 500);
  if (!rows.length) {
    await svc.entities.MenuItem.bulkCreate(applyPhotos(SEED_PRODUCTS).map(toRecord));
    rows = await svc.entities.MenuItem.list("position", 500);
  }

  let settingsRows = await svc.entities.ShopSettings.list("-created_date", 1);
  if (!settingsRows.length) {
    const created = await svc.entities.ShopSettings.create({ ...DEFAULT_SETTINGS });
    settingsRows = [created];
  }

  return {
    products: rows.map(toProduct),
    settings: { ...DEFAULT_SETTINGS, ...publicSettings(settingsRows[0]) },
  };
});

export const verifyAdminPin = createServerFn({ method: "POST" })
  .validator(z.object({ pin: z.string().min(1).max(12) }))
  .handler(async ({ data, context }) => {
    const svc = context.getBase44().asServiceRole;
    return { ok: await pinMatches(svc, data.pin) };
  });

export const saveMenuItems = createServerFn({ method: "POST" })
  .validator(
    z.object({
      pin: z.string().min(1).max(12),
      items: z.array(Product).max(600),
    })
  )
  .handler(async ({ data, context }) => {
    const svc = context.getBase44().asServiceRole;
    if (!(await pinMatches(svc, data.pin))) return { ok: false, error: "pin" };

    const rows = await svc.entities.MenuItem.list("position", 500);
    const byKey = new Map(rows.map((row) => [row.key, row]));

    const creates = [];
    const updates = [];

    data.items.forEach((item, position) => {
      const record = toRecord(item, position);
      const existing = byKey.get(record.key);
      if (!existing) {
        creates.push(record);
        return;
      }
      const changed =
        CHANGED_FIELDS.some((field) => existing[field] !== record[field]) ||
        JSON.stringify(existing.tags || []) !== JSON.stringify(record.tags || []);
      if (changed) updates.push({ id: existing.id, ...record });
    });

    const keep = new Set(data.items.map((item) => item.id));
    const removeIds = rows.filter((row) => !keep.has(row.key)).map((row) => row.id);

    if (creates.length) await svc.entities.MenuItem.bulkCreate(creates);
    if (updates.length) await svc.entities.MenuItem.bulkUpdate(updates);
    if (removeIds.length) await svc.entities.MenuItem.deleteMany({ id: { $in: removeIds } });

    return { ok: true };
  });

export const saveShopSettings = createServerFn({ method: "POST" })
  .validator(
    z.object({
      pin: z.string().min(1).max(12),
      patch: z
        .object({
          shopName: z.string().max(80).optional(),
          shopNameAr: z.string().max(80).optional(),
          tagline: z.string().max(120).optional(),
          whatsapp: z.string().max(20).optional(),
          address: z.string().max(160).optional(),
          hours: z.string().max(80).optional(),
          logo: z.string().max(600).optional(),
        })
        .strict(),
    })
  )
  .handler(async ({ data, context }) => {
    const svc = context.getBase44().asServiceRole;
    if (!(await pinMatches(svc, data.pin))) return { ok: false, error: "pin" };

    const rows = await svc.entities.ShopSettings.list("-created_date", 1);
    const patch = publicSettings(data.patch);

    if (!rows.length) {
      const created = await svc.entities.ShopSettings.create({ ...DEFAULT_SETTINGS, ...patch });
      return { ok: true, settings: { ...DEFAULT_SETTINGS, ...publicSettings(created) } };
    }

    const updated = await svc.entities.ShopSettings.update(rows[0].id, patch);
    return { ok: true, settings: { ...DEFAULT_SETTINGS, ...publicSettings(updated) } };
  });

// AI helper for the admin photo assistant: identifies each uploaded photo and
// proposes the product it belongs to (or a new product).
export const analyzeProductPhotos = createServerFn({ method: "POST" })
  .validator(
    z.object({
      pin: z.string().min(1).max(12),
      imageUrls: z.array(z.string().min(1).max(600)).min(1).max(8),
      products: z
        .array(
          z.object({
            id: z.string().max(80),
            name: z.string().max(160),
            categoryId: z.string().max(40).optional(),
          })
        )
        .max(400),
    })
  )
  .handler(async ({ data, context }) => {
    const svc = context.getBase44().asServiceRole;
    if (!(await pinMatches(svc, data.pin))) return { ok: false, error: "pin" };

    const catalog = data.products
      .map((item) => `${item.id} | ${item.name} | ${item.categoryId || ""}`)
      .join("\n");
    const categories = CATEGORIES.map((category) => `${category.id} (${category.name})`).join(", ");

    const analyze = async (url, index) => {
      try {
        const answer = await svc.integrations.Core.InvokeLLM({
          prompt: `Tu ranges les photos de la carte d'un café-restaurant nommé Finjali.
La photo jointe montre un article du menu (boisson, pâtisserie, plat, burger, etc.).
Articles déjà présents (id | nom | catégorie) :
${catalog}

Réponds uniquement en JSON :
- product_id : l'id exact d'un article de la liste qui correspond clairement à la photo (même famille de produit). Chaîne vide si aucun ne correspond vraiment.
- suggested_name : nom court en français du produit visible sur la photo.
- suggested_category : un id parmi ${categories}.
- suggested_price : prix en DA si tu peux l'estimer, sinon 0.
- confidence : entre 0 et 1.`,
          file_urls: [url],
          response_json_schema: {
            type: "object",
            properties: {
              product_id: { type: "string" },
              suggested_name: { type: "string" },
              suggested_category: { type: "string" },
              suggested_price: { type: "number" },
              confidence: { type: "number" },
            },
            required: ["product_id", "suggested_name", "suggested_category"],
          },
          model: "gemini_3_flash",
        });
        return { index, url, ...(answer || {}) };
      } catch {
        return { index, url, product_id: "", suggested_name: "", suggested_category: "cafe" };
      }
    };

    const matches = await Promise.all(data.imageUrls.map(analyze));
    return { ok: true, matches };
  });

export const changeAdminPin = createServerFn({ method: "POST" })
  .validator(
    z.object({
      pin: z.string().min(1).max(12),
      newPin: z.string().regex(/^\d{3,6}$/),
    })
  )
  .handler(async ({ data, context }) => {
    const svc = context.getBase44().asServiceRole;
    if (!(await pinMatches(svc, data.pin))) return { ok: false, error: "pin" };

    const rows = await svc.entities.AdminAccess.list("-created_date", 1);
    if (rows.length) await svc.entities.AdminAccess.update(rows[0].id, { pin: data.newPin });
    else await svc.entities.AdminAccess.create({ pin: data.newPin });

    return { ok: true };
  });