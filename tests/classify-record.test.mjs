import assert from "node:assert/strict";
import test from "node:test";

import { classifyRecord } from "../data/classify-record.mjs";
import { compileRecords } from "../data/compile-records.mjs";
import { riskRecords } from "../data/records/index.mjs";

const records = compileRecords();
const byId = new Map(records.map((item) => [item.id, item]));
const navigation = (item) => item.categories.filter((c) => /^(司法／|政黨／|政治／政黨名單$)/u.test(c));

test("all production records are classified without changing judicial or party navigation", () => {
  assert.equal(byId.size, riskRecords.length);
  for (const source of riskRecords) {
    const item = byId.get(source.id);
    assert.deepEqual(navigation(item), navigation(source), source.id);
    assert.ok(item.primaryCategory && item.primaryCategory !== "其他", source.id);
    assert.ok(item.tags.length && item.tags.every((tag) => typeof tag === "string" && tag.trim()), source.id);
    assert.deepEqual(item.tags, [...new Set(item.tags)], source.id);
    assert.deepEqual(classifyRecord(item), item, source.id);
  }
});

test("classification reads categories, not names or allegations, and returns independent lists", () => {
  const item = Object.freeze({
    id: "want-want-6c34-795e", name: "水神", summary: "司法／企業案件",
    categories: Object.freeze(["家電", "除濕機", "家電"]),
  });
  const output = classifyRecord(item);
  assert.notEqual(output, item);
  assert.deepEqual(output.categories, ["家電", "除濕機"]);
  assert.deepEqual(output.tags, ["家電", "除濕機"]);
  assert.notEqual(output.tags, output.categories);
  assert.equal(output.primaryCategory, "科技與數位");
  assert.deepEqual(classifyRecord({ ...item, id: "unrelated" }).categories, output.categories);
});

test("businesses and individuals are not classified by a related restaurant or political figure", () => {
  for (const [id, category] of [
    ["antai-hospital-su-ching-chuan", "醫療服務"],
    ["fu-hsu-jungliang-enterprise", "不動產／投資公司"],
    ["paris-evergreen-laurel-hotel-statement-event-personal", "旅宿／飯店"],
    ["keelung-mingren-kindergarten-child-mistreatment-personal", "教育服務"],
    ["hao-zhewei-laowang-duck-blood-statement-personal-20260924", "人物"],
    ["liao-zhixiang-doctor-user-directed-personal-20260828", "醫療／人物"],
    ["wumamii-beefnoodle-owner-dui-deferred-prosecution-personal-20260826-5433-7693-6c11", "人物"],
  ]) {
    const { categories } = byId.get(id);
    assert.ok(categories.includes(category), id);
    assert.ok(!categories.some((c) => ["餐飲旅遊", "餐飲", "生活服務", "政治／公眾人物"].includes(c)), id);
  }
});

test("split members only receive applicable product and service categories", () => {
  for (const [name, expected, excluded] of [
    ["水神", "清潔用品", "米果"], ["諾旺生醫", "生醫", "食品飲料"],
    ["旺旺仙貝", "米果", "飲料"], ["旺仔牛奶", "飲料", "米果"],
    ["築間幸福鍋物", "火鍋", "燒肉"], ["燒肉smile", "燒肉", "火鍋"],
    ["麟徳殿牛肉麵", "牛肉麵", "燒肉"], ["Cobra Golf", "高爾夫用品", "球鞋"],
    ["Wilson", "球類用品", "球鞋"], ["中茶／China Tea", "茶葉", "酒類"],
    ["容聲", "家電", "電視"], ["容聲", "家電", "投影機"],
    ["AquaTru", "濾水設備", "空氣清淨機"], ["AirDoctor", "空氣清淨機", "濾水設備"],
    ["中聯油脂", "食用油", "連鎖餐廳"], ["全聯", "通路零售", "餐飲"], ["點點心", "餐飲", "通路零售"],
  ]) {
    const item = records.find((record) => record.name === name);
    assert.ok(item?.tags.includes(expected), name);
    assert.ok(!item.categories.includes(excluded), name);
  }
  const downstream = records.filter(({ id }) => id.startsWith("chung-lian-oil-bap-downstream-alert-202607-"));
  assert.equal(downstream.length, 26);
  for (const item of downstream) {
    assert.ok(item.categories.includes("短期食安流向警示"), item.id);
    assert.ok(!item.tags.includes("通路零售") || !item.tags.includes("餐飲"), item.id);
  }
});
