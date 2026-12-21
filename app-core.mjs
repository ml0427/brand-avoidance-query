export const CONFIDENCE_LABELS = {
  high: "高可信度",
  medium: "中可信度",
  low: "低可信度",
};

export const STATUS_LABELS = {
  confirmed: "來源確認",
  watchlist: "觀察中",
  personal: "個人避買",
};

const ALLOWED_CONFIDENCES = new Set(Object.keys(CONFIDENCE_LABELS));
const ALLOWED_STATUSES = new Set(Object.keys(STATUS_LABELS));
const SEARCH_TEXT_CACHE = Symbol("searchTextCache");
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/u;

function cleanString(value) {
  if (value === null || value === undefined) {
    return "";
  }

  return String(value).replace(/\s+/g, " ").trim();
}

function normalizeChoice(value, allowedValues, fallback) {
  const normalized = normalizeText(value);
  return allowedValues.has(normalized) ? normalized : fallback;
}

function activeFilterSet(value) {
  return new Set(
    asStringArray(value)
      .map(normalizeText)
      .filter((item) => item && item !== "all"),
  );
}

function normalizeSource(value) {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    const url = cleanString(value);
    return url ? { title: "", url, date: "", note: "" } : null;
  }

  const source = {
    title: cleanString(value.title),
    url: cleanString(value.url),
    date: cleanString(value.date),
    note: cleanString(value.note),
  };

  return Object.values(source).some(Boolean) ? source : null;
}

function normalizeSources(value) {
  const values = Array.isArray(value)
    ? value
    : value === null || value === undefined
      ? []
      : [value];

  return values.map(normalizeSource).filter(Boolean);
}

export function normalizeText(value) {
  return cleanString(value).normalize("NFKC").toLowerCase();
}

export function asStringArray(value) {
  const values = Array.isArray(value)
    ? value
    : value === null || value === undefined
      ? []
      : [value];

  return values.map(cleanString).filter(Boolean);
}

export function normalizeBrand(record, index = 0) {
  const source = record && typeof record === "object" && !Array.isArray(record) ? record : {};

  const brand = {
    id: cleanString(source.id) || `brand-${index + 1}`,
    name: cleanString(source.name),
    aliases: asStringArray(source.aliases),
    country: cleanString(source.country),
    categories: asStringArray(source.categories),
    primaryCategory: cleanString(source.primaryCategory),
    tags: asStringArray(source.tags),
    eventTitle: cleanString(source.eventTitle),
    relations: asStringArray(source.relations),
    avoidReasons: asStringArray(source.avoidReasons),
    identifiers: asStringArray(source.identifiers),
    summary: cleanString(source.summary),
    aiNotes: cleanString(source.aiNotes),
    confidence: normalizeChoice(source.confidence, ALLOWED_CONFIDENCES, "low"),
    status: normalizeChoice(source.status, ALLOWED_STATUSES, "personal"),
    lastReviewed: cleanString(source.lastReviewed),
    temporaryUntil: cleanString(source.temporaryUntil),
    reviewAfter: cleanString(source.reviewAfter),
    temporaryAlertReason: cleanString(source.temporaryAlertReason),
    sources: normalizeSources(source.sources),
  };

  Object.defineProperty(brand, SEARCH_TEXT_CACHE, {
    value: buildSearchText(brand),
    enumerable: false,
  });

  return brand;
}

export function validateBrandRecord(brand) {
  if (!brand || typeof brand !== "object" || Array.isArray(brand)) {
    return ["record must be an object"];
  }

  const errors = [];

  if (!cleanString(brand.name)) {
    errors.push("name is required");
  }

  if (normalizeText(brand.status) === "confirmed" && normalizeSources(brand.sources).length === 0) {
    errors.push("confirmed records require at least one source");
  }

  for (const field of ["lastReviewed", "temporaryUntil", "reviewAfter"]) {
    const value = cleanString(brand[field]);
    if (value && !ISO_DATE_PATTERN.test(value)) {
      errors.push(`${field} must use YYYY-MM-DD`);
    }
  }

  if (cleanString(brand.temporaryUntil) && !cleanString(brand.temporaryAlertReason)) {
    errors.push("temporaryUntil requires temporaryAlertReason");
  }

  return errors;
}

export function normalizeBrandList(records) {
  if (!Array.isArray(records)) {
    throw new TypeError("records must contain an array");
  }

  return records.map((record, index) => normalizeBrand(record, index));
}

export function collectOptions(brands, field) {
  if (!Array.isArray(brands) || !field) {
    return [];
  }

  const options = new Map();

  for (const brand of brands) {
    if (!brand || typeof brand !== "object") {
      continue;
    }

    for (const value of asStringArray(brand[field])) {
      const key = normalizeText(value);
      if (key && !options.has(key)) {
        options.set(key, value);
      }
    }
  }

  return [...options.values()].sort((left, right) => {
    const normalizedOrder = normalizeText(left).localeCompare(normalizeText(right));
    return normalizedOrder || left.localeCompare(right);
  });
}

export const IDENTIFIER_LABELS = new Set([
  "條碼", "barcode", "sku", "型號", "網域", "地址", "公開帳號", "官方網站",
]);

function searchableIdentifierText(value) {
  const cleaned = cleanString(value);

  if (!cleaned) {
    return "";
  }

  const match = cleaned.match(/^([^:：]+)[:：]\s*(.+)$/u);
  if (match && IDENTIFIER_LABELS.has(normalizeText(match[1]))) {
    return match[2];
  }

  return cleaned;
}

function buildSearchText(brand) {
  if (!brand || typeof brand !== "object") {
    return "";
  }

  return normalizeText(
    [
      brand.name,
      ...asStringArray(brand.aliases),
      ...asStringArray(brand.identifiers).map(searchableIdentifierText),
    ].join(" "),
  );
}

export function getSearchText(brand) {
  if (!brand || typeof brand !== "object") {
    return "";
  }

  return brand[SEARCH_TEXT_CACHE] ?? buildSearchText(brand);
}

export function identityTerms(record) {
  const terms = [];
  for (const field of ["name", "aliases", "identifiers"]) {
    const raw = record?.[field];
    const values = Array.isArray(raw) ? raw : raw === null || raw === undefined ? [] : [raw];
    for (const value of values) {
      if (typeof value !== "string") continue;
      const key = normalizeText(field === "identifiers" ? searchableIdentifierText(value) : value);
      if (key) terms.push({ field, value, key });
    }
  }
  return terms;
}

export function matchRecords(records, query, { mode = "exact" } = {}) {
  if (!["exact", "partial"].includes(mode)) throw new TypeError("Unknown matching mode");
  const key = normalizeText(query);
  if (!key || !Array.isArray(records)) return [];
  return records.flatMap((record) => {
    const matchedTerms = identityTerms(record)
      .filter((term) => mode === "exact" ? term.key === key : term.key.includes(key))
      .map((term) => ({ ...term, kind: mode }));
    return matchedTerms.length ? [{ recordId: record.id, record, matchedTerms }] : [];
  });
}

export function filterBrands(brands, filters = {}) {
  if (!Array.isArray(brands)) {
    return [];
  }

  const query = normalizeText(filters.query);
  const confidenceFilters = activeFilterSet(filters.confidence);
  const statusFilters = activeFilterSet(filters.status);
  const countryFilters = activeFilterSet(filters.country);
  const categoryFilters = activeFilterSet(filters.category ?? filters.categories);
  const reasonFilters = activeFilterSet(filters.reason ?? filters.avoidReason ?? filters.avoidReasons);

  return brands.filter((brand) => {
    if (!brand || typeof brand !== "object") {
      return false;
    }

    if (query && !identityTerms(brand).some((term) =>
      filters.mode === "exact" ? term.key === query : term.key.includes(query))) {
      return false;
    }

    if (confidenceFilters.size > 0 && !confidenceFilters.has(normalizeText(brand.confidence))) {
      return false;
    }

    if (statusFilters.size > 0 && !statusFilters.has(normalizeText(brand.status))) {
      return false;
    }

    if (countryFilters.size > 0 && !countryFilters.has(normalizeText(brand.country))) {
      return false;
    }

    if (
      categoryFilters.size > 0 &&
      !asStringArray(brand.categories).some((category) => categoryFilters.has(normalizeText(category)))
    ) {
      return false;
    }

    if (
      reasonFilters.size > 0 &&
      !asStringArray(brand.avoidReasons).some((reason) => reasonFilters.has(normalizeText(reason)))
    ) {
      return false;
    }

    return true;
  });
}
