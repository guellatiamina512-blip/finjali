const COLUMNS = [
  "id",
  "name",
  "categoryId",
  "price",
  "label",
  "note",
  "tags",
  "available",
  "featured",
  "image",
];

const escapeCell = (value) => {
  const text = value == null ? "" : String(value);
  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text;
};

export function toCsv(products) {
  const rows = products.map((product) =>
    COLUMNS.map((column) =>
      escapeCell(column === "tags" ? (product.tags || []).join("|") : product[column])
    ).join(",")
  );
  return [COLUMNS.join(","), ...rows].join("\n");
}

export function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;

  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (quoted) {
      if (char === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 1;
        } else {
          quoted = false;
        }
      } else {
        field += char;
      }
    } else if (char === '"') {
      quoted = true;
    } else if (char === ",") {
      row.push(field);
      field = "";
    } else if (char === "\n") {
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else if (char !== "\r") {
      field += char;
    }
  }
  if (field.length || row.length) {
    row.push(field);
    rows.push(row);
  }

  const header = (rows.shift() || []).map((cell) => cell.trim());
  return rows
    .filter((cells) => cells.some((cell) => cell.trim() !== ""))
    .map((cells) => {
      const record = {};
      header.forEach((key, index) => {
        record[key] = cells[index] ?? "";
      });
      return record;
    });
}

export function rowsToProducts(rows) {
  return rows
    .filter((row) => row.name)
    .map((row, index) => ({
      id: row.id || `import-${Date.now()}-${index}`,
      name: String(row.name).trim(),
      categoryId: row.categoryId || "cafe",
      price: Number(row.price) || 0,
      label: row.label || "",
      note: row.note || "",
      tags: String(row.tags || "")
        .split("|")
        .map((tag) => tag.trim())
        .filter(Boolean),
      available: String(row.available) !== "false",
      featured: String(row.featured) === "true",
      image: row.image || "",
    }));
}