import { pathToFileURL } from "node:url";
import { compileRecords } from "../data/compile-records.mjs";

export function taipeiDate(now = new Date()) {
  return new Intl.DateTimeFormat("sv-SE", { timeZone: "Asia/Taipei" }).format(now);
}

export function reviewQueue(records, date = taipeiDate()) {
  if (!/^\d{4}-\d{2}-\d{2}$/u.test(date) || !Number.isFinite(Date.parse(date)) ||
      new Date(date).toISOString().slice(0, 10) !== date) throw new Error("Expected YYYY-MM-DD");
  const items = [];
  for (const { id, name, status, reviewAfter, temporaryUntil, eventTitle, sources, aiNotes } of records) {
    const due = Boolean(reviewAfter && reviewAfter <= date);
    const historical = Boolean(temporaryUntil && temporaryUntil < date);
    const missingSource = sources.length === 0;
    if (due || historical || missingSource) {
      items.push({ id, name, status, eventTitle, reviewAfter, temporaryUntil, due, historical, missingSource, aiNotes });
    }
  }
  return {
    date, due: items.filter((item) => item.due).length,
    historical: items.filter((item) => item.historical).length,
    missingSource: items.filter((item) => item.missingSource).length,
    items,
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  console.log(JSON.stringify(reviewQueue(compileRecords(), process.argv[2]), null, 2));
}
