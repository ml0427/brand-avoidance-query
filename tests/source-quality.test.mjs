import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { compileRecords } from "../data/compile-records.mjs";
import { splitRecord } from "../data/split-record.mjs";
import { identityTerms, matchRecords } from "../app-core.mjs";
import { checkRegistration, validateRecords } from "../scripts/validate-brand-records.mjs";
import { reviewQueue, taipeiDate } from "../scripts/review-queue.mjs";

const records = compileRecords();
const exact = (query) => matchRecords(records, query).map((hit) => hit.recordId);

test("every literal is unique per record; alternate spelling, handle, and homonyms survive", () => {
  for (const item of records) {
    const values = identityTerms(item).map((term) => term.value);
    assert.equal(values.length, new Set(values).size, item.id);
  }
  assert.deepEqual(exact("鄭才暐"), exact("@cheapaoe"));
  assert(exact("Cheap").includes("cheap-zheng-caiwei-public-figure-personal"));
  assert.equal(exact("傅崐萁").length, 2);
  assert.deepEqual(exact("銀兔湯咖喱信義店"), exact("銀兔湯咖哩 信義店"));
  assert.deepEqual(exact("悠旅生活 鮮榨柳橙汁 300mL"), ["yolu-jamei-fresh-orange-juice-china-pulp-personal"]);
  assert.deepEqual(exact("鮮榨柳橙汁"), []);
  assert(matchRecords(records, "鮮榨柳橙汁", { mode: "partial" }).length > 0);
});

test("context, distributor and third-party names are not entity keys", () => {
  for (const [subject, other] of [
    ["田方倫", "李柏毅"], ["田方倫", "中國國民黨"], ["巧克熊", "重慶享其油脂有限公司"],
    ["榮亮實業", "傅崐萁"], ["安泰醫院", "蘇清泉"], ["龍德上師", "fazang.org"],
    ["TAIWANIZE", "黃嘉華"], ["郭再欽", "學甲爐碴案"], ["木可公關行銷", "柯文哲"],
  ]) {
    const ids = exact(subject);
    assert(ids.length, subject);
    assert(!exact(other).some((id) => ids.includes(id)), other);
  }
  for (const name of ["聖東營造", "超鉞科技"]) {
    const item = records.find((i) => i.name === name);
    assert(!item.categories.some((tag) => tag.startsWith("司法／")));
  }
  const bar = records.find((i) => i.name === "Alchemy Bar");
  assert.equal(bar.primaryCategory, "餐飲");
  assert(bar.categories.includes("司法／人物案件"));
});

test("unregistered source files and conflicting category assignments fail closed", async (t) => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "brand-registration-"));
  t.after(() => fs.rmSync(directory, { force: true, recursive: true }));
  fs.writeFileSync(path.join(directory, "forgotten.mjs"), 'export const records = [{ id: "forgotten" }];');
  await assert.rejects(checkRegistration(directory, []), /Unregistered/);
  const a = { name: "甲", id: "a", identifiers: ["乙"] };
  const b = { name: "乙", id: "b" };
  const result = validateRecords([a, b].map((item) => ({ ...records[0], ...item })), { defaultSmoke: false });
  assert(result.errors.some((err) => err.check === "identity-metadata"));
  const group = { id: "test", categories: [], memberCategories: [[["食品飲料"], ["甲"]]] };
  const members = ["甲", "乙"].map((name) => ({ name, summary: name }));
  assert.throws(() => splitRecord(group, members), /Missing member categories/);
  assert.throws(() => splitRecord(group, [members[0], members[0]]), /ambiguous/);
  assert.throws(() => splitRecord(group, [{ ...members[0], categories: ["餐飲"] }, members[1]]), /overridden/);
});

test("guard against mislabeled keys, event leakage, and missing attribution", () => {
  for (const fields of [
    { identifiers: ["Instagram：@handle"] }, { aliases: ["鮮榨柳橙汁"] },
    { eventTitle: "案名", aliases: ["案名"] }, { relations: ["供應商甲"], identifiers: ["供應商甲"] },
    { status: "watchlist", sources: [], avoidReasons: ["觀察"] },
  ]) {
    const result = validateRecords([{ ...records[0], ...fields }], { defaultSmoke: false });
    assert(!result.ok);
  }
});

test("Taipei deadlines are inclusive and do not silently close, extend or upgrade alerts", () => {
  assert.equal(taipeiDate(new Date("2026-08-31T16:00:00Z")), "2026-09-01");
  const items = records.filter((item) => item.id.startsWith("chung-lian-oil-bap-downstream-alert-202607-"));
  assert.equal(reviewQueue(items, "2026-07-20").due, 26);
  assert.equal(reviewQueue(items, "2026-08-31").historical, 0);
  assert.equal(reviewQueue(items, "2026-09-01").historical, 26);
  assert.throws(() => reviewQueue(items, "2026-02-29"), /YYYY/);
  const charged = items.filter((i) => i.sources.some((s) => s.url.includes("1429734/post")));
  assert.deepEqual(charged.map((i) => i.name).sort(), ["中聯油脂", "福壽實業", "福懋油脂", "泰山企業"].sort());
  const retail = items.find((i) => i.name === "全聯");
  assert.equal(retail.status, "watchlist");
  assert.match(retail.summary, /市政店/);
  assert(!records.find((i) => i.name.includes("國際機能") && i.temporaryUntil)
    .sources.some((s) => s.url.includes("202610020056")));
});
