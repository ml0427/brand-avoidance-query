const primaryByCategory = new Map();
for (const [primary, categories] of [
  ["人物與政治", ["人物", "人物／公司治理", "人物／政治", "人物／社群帳號", "人物／藝文",
    "醫療／人物", "教育／人物", "運動／人物", "政治／公眾人物", "政治／政黨名單", "政治／政黨", "政治／團體", "公眾人物／個人避開"]],
  ["食品飲料", ["食品飲料", "食品", "食品／飲料／烘焙禮盒"]],
  ["餐飲", ["餐飲", "餐飲旅遊", "餐飲／壽喜燒"]],
  ["交通與旅遊", ["旅遊", "旅宿／飯店", "住宿／旅宿", "物流／即時配送／App 服務", "車輛交通", "商用車", "遊艇", "汽車", "巴士", "輪胎"]],
  ["科技與數位", ["科技／通訊資安", "App／數位服務", "資訊服務", "資安", "家電智慧家庭", "家電", "智慧家電", "家電／電子／電工用品", "3C 配件"]],
  ["媒體與娛樂", ["媒體娛樂", "娛樂／休閒", "運動休閒", "運動休閒／親子娛樂"]],
  ["生活與消費", ["服飾生活", "服飾", "鞋靴", "精品", "運動服飾", "運動用品", "居家生活", "口腔用品", "清潔用品", "美妝／保健／生活零售", "通路零售"]],
  ["企業與服務", ["公司／品牌", "不動產／投資公司", "金融服務", "生活服務", "教育服務", "醫療服務", "醫療器材", "醫藥", "生醫", "工業設備", "宗教／命理服務"]],
  ["組織與公益", ["環境倡議／公民團體", "宗教／公益團體", "公益團體", "公益倡議", "民間組織", "體育／協會治理"]],
]) {
  for (const category of categories) primaryByCategory.set(category, primary);
}

function primaryFor(categories) {
  // A related case remains navigable without reclassifying a business as a person.
  if (categories.some((value) => value.startsWith("司法／"))) {
    for (const kind of ["餐飲", "公司／品牌", "App／數位服務", "運動休閒"]) {
      if (categories.includes(kind)) return primaryByCategory.get(kind);
    }
    return "司法案件";
  }
  if (categories.includes("公眾人物／個人避開")) return "人物與政治";
  for (const category of categories) {
    if (primaryByCategory.has(category)) return primaryByCategory.get(category);
  }
  return "其他";
}

const preferenceLabels = new Set(["個人避開", "暫時個人避雷", "政治價值／個人選擇"]);

export function classifyRecord(item) {
  const categories = [...new Set(item.categories)];
  const primaryCategory = primaryFor(categories);
  const tags = categories.filter((value) => !preferenceLabels.has(value));
  return { ...item, categories, primaryCategory, tags };
}
