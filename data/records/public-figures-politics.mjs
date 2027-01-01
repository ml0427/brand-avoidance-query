import {
  bis2019,
  cosmedChinaOriginOralCareSkuAliases20260628,
  dod1260h2026,
  euBevDuties,
  fccCoveredList,
  kmtCouncilListAliases20260626,
  kmtCurrentPublicFigureAliases,
  longTermMainlandChinaEntertainmentAliases,
  record,
  sasacCentralEnterprises,
  source,
  taiwanHighRiskApps,
  tppCouncilListAliases20260626,
  tppCurrentPublicFigureAliases,
  treeProtectionPublicFigureAliases,
} from "../record-helpers.mjs";

import { splitRecord } from "../split-record.mjs";

const writerListSources = [
      source("人民日報環球人物 - 陳映真，死不悔改的統一派", "https://paper.people.com.cn/hqrw/html/2016-12/06/content_1759284.htm", "2016-12-06", "中國官媒報導陳映真作家身分、中國統一聯盟與統派脈絡。"),
      source("中評社 - 藍博洲談歷史與統一", "https://hk.crntt.com/crn-webapp/touch/detail.jsp?coluid=97&docid=105575257&kindid=2938", "2019-10-31", "中評社專訪整理藍博洲作家身分、夏潮與中國統一聯盟副主席等經歷。"),
      source("海峽評論 - 王曉波從白色和紅色的交融中走來", "https://haixia-info.com/articles/12681", "查核日 2026-06-30", "海峽評論整理王曉波為海峽評論創辦人、中國統一聯盟發起人之一及副主席之一。"),
      source("VOA - 對李敖言論的中方取舍和海外評說", "https://www.voachinese.com/a/a-21-w2005-10-02-voa59-58429797/1085492.html", "2005-10-02", "報導李敖作家／政治人物身分、主張中國與台灣統一，同時記錄其批判中共言論作為 caveat。"),
      source("監察院 - 郭冠英明確違反職務忠誠依法提起彈劾", "https://www.cy.gov.tw/News_Content.aspx?n=124&s=3091", "2009-07-21", "監察院資料記錄郭冠英疑以范蘭欽等筆名發表相關言論並坦承使用筆名。"),
      source("觀察雜誌 - 發行人介紹", "https://www.observer-taipei.com/abouts/abouts-3", "查核日 2026-06-30", "觀察雜誌列紀欣為中國統一聯盟副主席／主席、統一聯盟黨創黨主席、發行人兼總編輯，並列多本著作。"),
      source("中評社 - 王丰：國民黨產從孫革命之始可分六階段", "https://hk.crntt.com/doc/93_9970_104329759_1.html", "2016-07-28", "中評社稱王丰為台灣民國史作家並整理其著作與媒體經歷。"),
      source("中評社 - 王丰：台胞要回到堂堂正正的中國人道路上", "https://hk.crntt.com/doc/275_16875_106998157_1_1102200331.html", "2024-11-02", "中評社報導王丰以中國時報董事長兼發行人身分於兩岸媒體人峰會發言，呈現促統／中國認同立場。"),
      source("福建日報 - 台灣統一聯盟黨新主席戚嘉林", "https://www.fjdaily.com/app/content/2021-04/19/content_996806.html", "2021-04-19", "轉載海峽導報報導戚嘉林接任統一聯盟黨主席及和平統一立場。"),
    ];

const laborRosterSources = [
      source(
        "使用者明確指定－勞動黨所有公開人物個人避雷",
        "",
        "2026-09-10",
        "使用者在既有勞動黨／吳榮元紀錄之外，明確要求『勞動黨 所有人避雷』。此來源只支持個人避雷決定與範圍要求；人物姓名、職務及名冊完整性另以司法院法人登記公告確認。",
      ),
      source(
        "司法院－法人登記公告：勞動黨法人變更登記（第10屆中央委員／中央監察委員）",
        "https://www.judicial.gov.tw/tw/cp-144-906067-33ef6-1.html",
        "2023-07-19／查核日 2026-09-10",
        "臺灣士林地方法院官方公告記載，勞動黨於2023-07-18完成法人變更登記，並逐一列出第10屆主席1名、副主席2名、中央常務委員6名、中央委員16名、中央監察主任委員1名及中央監察委員6名，共32個不重複姓名；本紀錄依公告原文收錄。公告可證明該次法人變更登記及所列職務，不證明每人目前仍在任、具有相同個人立場或涉及任何違法。",
      ),
      source(
        "內政部政黨資訊網－勞動黨",
        "https://party.moi.gov.tw/PartyMainContent.aspx?n=16100&sms=13073&s=29",
        "查核日 2026-09-10",
        "內政部頁面列政黨名稱勞動黨、狀態一般、負責人吳榮元，並列最近法人變更登記日期2023-07-18；用於確認政黨仍為現存登記政黨及最新法人變更時間，不提供一般黨員完整名單。",
      ),
    ];

const smallPartySources = [
      source("內政部政黨資訊網 - 統一聯盟黨", "https://party.moi.gov.tw/PartyMainContent.aspx?n=16100&sms=13073&s=412", "查核日 2026-06-30", "內政部現存政黨登記頁列統一聯盟黨，政黨狀態一般、負責人王永。"),
      source("觀察雜誌 - 發行人介紹", "https://www.observer-taipei.com/abouts/abouts-3", "查核日 2026-06-30", "觀察雜誌列紀欣曾任中國統一聯盟副主席／主席、統一聯盟黨創黨主席，支撐統一聯盟黨脈絡。"),
      source("福建日報 - 台灣統一聯盟黨新主席戚嘉林", "https://www.fjdaily.com/app/content/2021-04/19/content_996806.html", "2021-04-19", "轉載海峽導報報導戚嘉林接任統一聯盟黨主席及和平統一立場。"),
      source("內政部政黨資訊網 - 中國和平統一黨", "https://party.moi.gov.tw/PartyMainContent.aspx?n=16100&sms=13073&s=375", "查核日 2026-06-30", "內政部現存政黨登記頁列中國和平統一黨，政黨狀態一般、負責人張茂鈺。"),
      source("內政部政黨資訊網 - 中華愛國同心黨", "https://party.moi.gov.tw/PartyMainContent.aspx?n=16100&sms=13073&s=398", "查核日 2026-06-30", "內政部現存政黨登記頁列中華愛國同心黨，政黨狀態一般、負責人顧希君。"),
      source("內政部政黨資訊網 - 天宙和平統一家庭黨", "https://party.moi.gov.tw/PartyMainContent.aspx?n=16100&sms=13073&s=316", "查核日 2026-06-30", "內政部現存政黨登記頁列天宙和平統一家庭黨，政黨狀態一般、負責人林聖峰，並提供章程下載。"),
      source("內政部政黨資訊網 - 商工統一促進會", "https://party.moi.gov.tw/PartyMainContent.aspx?n=16100&sms=13073&s=571", "查核日 2026-06-30", "內政部現存政黨登記頁列商工統一促進會，政黨狀態一般、負責人曾建祥，並提供章程下載。"),
    ];

const panBluePartySources = [
      source("內政部政黨資訊網 - 親民黨", "https://party.moi.gov.tw/PartyMainContent.aspx?n=16100&sms=13073&s=149", "查核日 2026-06-30", "內政部現存政黨登記頁列親民黨，政黨狀態一般、負責人宋楚瑜。"),
      source("內政部政黨資訊網 - 無黨團結聯盟", "https://party.moi.gov.tw/PartyMainContent.aspx?n=16100&sms=13073&s=165", "查核日 2026-06-30", "內政部現存政黨登記頁列無黨團結聯盟，政黨狀態一般、負責人林炳坤。"),
      source("內政部政黨資訊網 - 中國青年黨", "https://party.moi.gov.tw/PartyMainContent.aspx?n=16100&sms=13073&s=3", "查核日 2026-06-30", "內政部現存政黨登記頁列中國青年黨，政黨狀態一般、負責人林意珊。"),
      source("維基百科 - 泛藍聯盟", "https://zh.wikipedia.org/wiki/%E6%B3%9B%E8%97%8D%E8%81%AF%E7%9B%9F", "查核日 2026-06-30", "公開百科整理泛藍聯盟成員與親民黨、新黨、無黨團結聯盟等政治分類；作輔助來源。"),
      source("維基百科 - 親民黨", "https://zh.wikipedia.org/wiki/%E8%A6%AA%E6%B0%91%E9%BB%A8", "查核日 2026-06-30", "輔助核對親民黨由宋楚瑜等人創立及泛藍脈絡。"),
    ];

const entertainerListSources = [
        {
            "title": "中央社 - 台灣藝人近年親中表態一覽",
            "url": "https://www.cna.com.tw/news/acn/202505160135.aspx",
            "date": "2025-05-16",
            "note": "整理在中國發展台灣藝人轉發涉台政治文宣與陸委會查處脈絡；此來源支撐部分姓名與中國市場政治動員風險。"
        },
        {
            "title": "中央社 - 台灣藝人賀中共建政76年 陸委會籲珍惜民主自由",
            "url": "https://www.cna.com.tw/news/acn/202510010230.aspx",
            "date": "2025-10-01",
            "note": "報導多名在中國大陸發展台灣藝人轉發中共官媒建政文宣。"
        },
        {
            "title": "聯合報 - 王耀慶消失台灣15年，2011年轉往中國大陸發展",
            "url": "https://stars.udn.com/star/story/10090/9410075",
            "date": "2026-03-29",
            "note": "報導王耀慶 2011 年轉往中國大陸發展並多年未在台灣推出影視作品。"
        }
    ];

const directorDuoSources = [
      source("第35屆金曲獎流行音樂類入圍名單", "https://tavis.tw/gma/35th/GMA/Nomination.htm", "查核日 2026-06-28", "官方入圍名單列 POPO J〈GOOD LOOKING〉入圍最佳 MV 獎，導演為自動鮪魚、亞歷三小。"),
      source("維基百科 - 第35屆金曲獎", "https://zh.wikipedia.org/wiki/%E7%AC%AC35%E5%B1%86%E9%87%91%E6%9B%B2%E7%8D%8E", "查核日 2026-06-28", "條目整理最佳 MV 獎入圍名單，列自動鮪魚（林子恩）、亞歷三小（陳瀚文）。"),
      source("維基百科 - 第36屆金曲獎", "https://zh.wikipedia.org/wiki/%E7%AC%AC36%E5%B1%86%E9%87%91%E6%9B%B2%E7%8D%8E", "查核日 2026-06-28", "條目整理自動鮪魚以〈基礎憂鬱〉入圍第36屆金曲獎最佳 MV 獎；此來源補強自動鮪魚公開創作者身分。"),
    ];

const mediaScreenshotSources = [
      source("使用者提供截圖 - 轉載中國假新聞之台灣網媒一覽表", "", "2026-08-07", "圖片可見標題『轉載中國假新聞之台灣網媒一覽表』，表格列出 1–21 號網媒、登記公司與所在地；圖片文字另稱原有 23 個網媒、其中 18 個設立在台中市。證據檔：`evidence/user-submissions/2026-08-07-taiwan-media-china-fake-news-list.png`；SHA-256：`032c2c7699cd616041927255b7929bcdea7da28dcbe81a53d275059e50ea2267`。此來源支撐圖片可見文字與使用者指定個人避雷，不獨立證明圖片中的假新聞、股權、控制、違法或官方結論。"),
      source("Facebook 公開文字版 - 台中專門散佈中國假消息、假新聞媒體公司", "https://www.facebook.com/groups/Hownews/posts/2046684372530287/", "2025-08-19", "公開貼文列出其中 12 個媒體及指動傳播科技有限公司；僅作圖片模糊字樣的輔助辨識與來源交叉參照，不獨立證明圖片新增的其他媒體或貼文中的指控。"),
      source("使用者提供截圖 - 台灣媒體中國色彩圖卡", "", "2026-07-08", "截圖可見聯合報系、東森新聞 ETTV、TVBS、ETtoday 等媒體 logo，文字稱『具有中國色彩（中資介入）的台灣媒體』與『新聞製造業者』；此來源只支撐使用者提供線索與個人避開，不獨立證明股權、法律或主管機關結論。"),
    ];

const cuppSources = [
      source("內政部 - 決議向憲法法庭聲請中華統一促進黨違憲解散", "https://www.moi.gov.tw/News_Content.aspx?n=4&s=324493", "2025-01-02", "內政部說明統促黨國安與組織性犯罪風險，並決議聲請違憲解散。"),
      source("人民政協網 - 張安樂的新使命：為統一培養紅色力量", "https://www.rmzxw.com.cn/c/2019-11-02/2456545.shtml?n2m=1", "2019-11-02", "中國統戰媒體報導張安樂與統促黨促統活動。"),
      source("中國新聞網 - 張安樂稱和平統一是台灣未來唯一出路", "https://www.chinanews.com.cn/tw/2013/08-27/5208987.shtml", "2013-08-27", "中國媒體報導張安樂公開促統立場。"),
    ];

const concentricSources = [
      source("中央社 - 愛國同心會涉違反滲透法 主席不起訴、2被告通緝中", "https://www.cna.com.tw/news/asoc/202207050065.aspx", "2022-07-05", "報導愛國同心會反滲透法案件不起訴與通緝狀態。"),
      source("中央社 - 愛國同心會張秀葉涉賄選 最高法院判3年5月定讞", "https://www.cna.com.tw/news/asoc/202207250067.aspx", "2022-07-25", "報導張秀葉賄選案件定讞。"),
      source("中央社 - 國台辦回應愛國同心會案", "https://www.cna.com.tw/news/acn/202207060313.aspx", "2022-07-06", "報導國台辦對愛國同心會相關案件的回應。"),
    ];

const wuLaborSources = [
      source("台盟中央 - 人物：他在台灣曾被判死刑，卻仍高舉統一大旗", "https://www.taimeng.org.cn/hxla/bdjj/202109/t20210902_397247.html", "2021-09-02", "中國台盟報導吳榮元與勞動黨政治主張。"),
      source("新華澳報 - 訪台灣勞動黨主席吳榮元", "https://www.waou.com.mo/2023/06/10/%E7%8F%BE%E5%9C%A8%E6%98%AF%E5%8F%B0%E7%81%A3%E4%BA%BA%E8%87%AA%E6%95%91%E7%9A%84%E9%87%8D%E8%A6%81%E6%99%82%E5%88%BB-%E8%A8%AA%E5%8F%B0%E7%81%A3%E5%8B%9E%E5%8B%95%E9%BB%A8%E4%B8%BB/", "2023-06-10", "澳門媒體訪問吳榮元兩岸政治主張。"),
      source("兩岸犇報 - 吳榮元：反戰謀和平統一理所當然", "https://chaiwanbenpost.net/article/%E5%8B%9E%E5%8B%95%E9%BB%A8%E4%B8%BB%E5%B8%AD%E5%90%B3%E6%A6%AE%E5%85%83%EF%BC%9A%E5%8F%8D%E6%88%B0%E8%AC%80%E5%92%8C%E5%B9%B3%E7%B5%B1%E4%B8%80%E7%90%86%E6%89%80%E7%95%B6%E7%84%B6%EF%BC%8C%E8%87%A7%E5%B9%BC%E4%BF%A0%E6%B2%92%E6%9C%89%E9%8C%AF/4142", "2022-09-02", "勞動黨相關媒體刊登吳榮元和平統一論述。"),
    ];

const linDewangSources = [
      source("中央社 - 台共產黨主席收中共資助滲透 北檢起訴", "https://www.cna.com.tw/news/asoc/202310030063.aspx", "2023-10-03", "報導檢方起訴指控脈絡，非最終定罪。"),
      source("中央社 - 台共產黨正、副主席被控收中資介選 一審判無罪", "https://www.cna.com.tw/news/asoc/202506090275.aspx", "2025-06-09", "報導林德旺等一審無罪，案件可上訴。"),
      source("澎湃新聞 - 台灣人民共產黨成立", "https://www.thepaper.cn/newsDetail_forward_1611672?hotComm=true", "2017-02-06", "中國媒體報導台灣人民共產黨成立與兩岸和平主張。"),
    ];

const newPartySources = [
      source("中央社 - 新黨一國兩制台灣方案 主張和平統一國號中國", "https://www.cna.com.tw/news/aipl/201908170206.aspx", "2019-08-17", "中央社報導新黨方案與郁慕明公開主張。"),
      source("國台辦 - 汪洋會見郁慕明率領的台灣各界人士代表團", "https://www.gwytb.gov.cn/m/szyw/201905/t20190530_12169241.htm", "2019-05-29", "國台辦報導中國全國政協主席會見郁慕明等人。"),
      source("中國日報 - 台灣新黨前主席郁慕明：國家統一才能揚眉吐氣", "https://cn.chinadaily.com.cn/a/202401/10/WS659e3f40a310af3247ffb7a9.html", "2024-01-10", "中國官媒報導郁慕明促統立場。"),
    ];

const agencia2025Annual = (note) => source(
  "Agencia Comercial Spirits Ltd：2025 年度 20-F 年報",
  "https://www.sec.gov/Archives/edgar/data/2060016/000121390026050040/ea0286788-20f_agencia.htm",
  "2026-04-30",
  note,
);

const agenciaAugustBoard = (note) => source(
  "Agencia Comercial Spirits Ltd：8 月 6-K（執行董事辭任與董事會組成）",
  "https://www.sec.gov/Archives/edgar/data/2060016/000121390026092806/ea0303151-6k_agencia.htm",
  "2026-08",
  note,
);

const agenciaNovemberStatement = (note) => source(
  "Agencia Comercial Spirits Ltd：6-K 附件 99.1（公司回應）",
  "https://www.sec.gov/Archives/edgar/data/2060016/000121390026124306/ea031368301ex99-1.htm",
  "2026-11-27",
  note,
);

const agenciaTaiwanName = source(
  "Agencia Comercial Spirits Ltd：F-1 附件 5.2（台灣子公司法律意見書）",
  "https://www.sec.gov/Archives/edgar/data/2060016/000121390026069554/ea029288801ex5-2.htm",
  "2026-06-17",
  "律師意見書正文列 Agencia Comercial Co., Ltd. 為依台灣法律設立的間接子公司。中文名稱「品香文化股份有限公司」另依經濟部公示表所載公司名及出進口廠商英文名對位；意見書不作人事登記或監管認定。",
);

export const records = [
  record({
    id: "hsu-chia-jui-boai-personal-20270101",
    name: "許家睿",
    aliases: [],
    identifiers: [],
    country: "台灣",
    categories: ["人物", "里長"],
    avoidReasons: ["車禍後唾液快篩呈安非他命類陽性，已達個人避開門檻"],
    status: "personal",
    confidence: "high",
    summary: "基隆市仁愛區博愛里長許家睿於 2026 年 12 月 31 日開車擦撞小貨車後，警方的唾液快篩呈安非他命類陽性。個人據此避開，不代表毒駕已獲法院認定。",
    sources: [
      source("聯合報｜游明煌報導基隆博愛里長車禍後的快篩及檢方處理", "https://udn.com/news/story/7328/9974884", "2027-01-01", "報導具名指出許家睿的職務及警方快篩結果。基隆地檢署主任檢察官陳柏文說明，許通過警方測試觀察，當時難認有不能安全駕駛的情形，檢方諭知以 6 萬元交保。"),
    ],
    lastReviewed: "2027-01-01",
    aiNotes: "僅指本案博愛里長。信心指身分與快篩結果的報導依據，不把快篩當成確認檢驗，也不據此推定肇事原因或有罪。",
  }),
  record({
    id: "tu-tzu-chen-personal-20270101",
    name: "杜紫宸",
    aliases: [],
    identifiers: [],
    country: "台灣",
    categories: ["人物", "產業研究者"],
    avoidReasons: ["不認同他對開放陸資入股與台灣 IC 產業存續的判斷"],
    status: "personal",
    confidence: "high",
    summary: "杜紫宸在 2016 年談台灣 IC 設計業的人才流失風險時，警告若不開放陸資入股，台灣 IC 產業恐在 2025 年消失。個人不認同這項預測，選擇避開他。",
    sources: [
      source("工商時報｜杜紫宸：若禁陸資入股 台IC業 2025年恐消失", "https://ieknet.iek.org.tw/ieknews/news_open.aspx?nsl_id=ed7747695aed4fdc8667a663ca8a6104", "2016-06-08", "工研院 IEK 產業情報網收錄黃欣的報導。時任工研院知識經濟與競爭力研究中心主任杜紫宸於 6 月 7 日以聯發科爭取中國 5G 市場為例，談及陸資入股、人才外流和 IC 設計業前景。"),
      source("台灣半導體產業協會｜TSIA 2025Q4 及全年 IC 產業動態觀察與展望暨專題研討會", "https://www.tsia.org.tw/api/DownloadPage?pageID=880#page=13", "2027-01-01", "日期為查閱日。會務報導引述工研院產科國際所統計，2025 年第四季台灣 IC 設計業產值為新台幣 3,540 億元，年增 6.1%。"),
      source("新頭殼｜林家豪報導杜紫宸回應十年前的預測", "https://newtalk.tw/news/view/2026-01-02/1012787", "2026-01-02", "報導轉述杜紫宸承認預測未實現，但認為產業風險只是延後顯現。"),
    ],
    lastReviewed: "2027-01-01",
    aiNotes: "僅指報導中的發言人。保留預測的前提，不把對 IC 設計業的憂慮改寫成台積電將消失，不由產值反推政策因果或個人動機。",
  }),
  record({
    id: "shi-xiu-hua-udn-personal-20261229",
    name: "石秀華",
    aliases: [],
    identifiers: [],
    country: "台灣",
    categories: ["人物", "記者"],
    avoidReasons: ["使用者指定個人避開這篇報導的署名記者"],
    status: "personal",
    confidence: "high",
    summary: "個人避開《聯合報》記者石秀華。該記者署名的高雄林園車禍報導在標題及首段提到這是市長賴瑞隆上任後的首起死亡車禍，文中也說肇因與責任尚待釐清。",
    sources: [
      source("聯合報－賴瑞隆上任後高雄傳首起死亡車禍 2騎士相撞1男跌入水溝涵洞死亡", "https://udn.com/news/story/7320/9966848", "2026-12-28", "18:09 高雄即時報導署名記者石秀華。標題與首段以市長上任為時間點，末段談新市府的道安治理；未認定市長上任是事故原因。"),
    ],
    lastReviewed: "2026-12-29",
    aiNotes: "僅限該篇署名記者，不含整家媒體、轉貼者或報導中人物。署名不能證明由誰決定標題，不推論記者動機。",
  }),
  record({
    id: "hsu-yung-ming-personal-20261226",
    name: "徐永明",
    aliases: [],
    identifiers: [],
    country: "台灣",
    categories: ["政治／公眾人物"],
    eventTitle: "徐永明申請加入民眾黨及司法改革主張",
    avoidReasons: ["個人避開徐永明本人，未另述具體理由"],
    status: "personal",
    confidence: "high",
    summary: "個人避開對象僅限時代力量前主席、前立委徐永明。他於 2026 年 12 月 26 日表示已完成台灣民眾黨線上入黨申請，並將推動司法改革列為首要目標。另就 SOGO 經營權案，徐永明二審改判無罪，檢方已上訴。一審判的是期約賄賂，並明載他未收受賄款。",
    sources: [
      source("NOWnews 今日新聞崔至雲－徐永明宣布加入民眾黨！揭黃國昌親自邀請 曝重返政壇原因", "https://www.nownews.com/news/6903773", "2026-12-26", "報導引述徐永明本人對線上申請及司法改革目標的說明。申請不等於黨籍已核准生效。"),
      source("臺灣臺北地方法院－109年度原矚重訴字第1號蘇震清等貪污等案件新聞稿", "https://www.judicial.gov.tw/tw/cp-1888-671739-def84-1.html", "2022-07-06", "一審判決結論第六項為不違背職務期約賄賂罪，量刑理由明載徐永明未收受賄款。"),
      source("公視新聞網吳思嬋－立委集體收賄案二審宣判 陳超明、徐永明獲改判無罪", "https://news.pts.org.tw/article/823474", "2026-08-21", "報導核對時代力量前主席徐永明的身分及二審改判無罪的日期。"),
      source("中央社劉世怡－立委涉貪案陳超明徐永明無罪 高檢署上訴三審", "https://www.cna.com.tw/news/asoc/202610180054.aspx", "2026-10-18", "據報導，二審認為證據不足以證明政治獻金與協辦公聽會有對價關係，也無法證明期約賄賂合意。高檢署表示已就徐永明部分提起上訴。"),
    ],
    aiNotes: "截圖的轉貼評論不是本人陳述，也不代表使用者的避開理由。只以徐永明全名查詢，不推論其他黨籍。截至 2026-12-26 未查得本案徐永明部分的三審結果，不列為有罪定讞。",
    lastReviewed: "2026-12-26",
  }),
  record({
    id: "chou-wan-lai-personal-20261226",
    name: "周萬來",
    aliases: [],
    identifiers: [],
    country: "台灣",
    categories: ["政治／公眾人物"],
    eventTitle: "立法院赴中考察費與加班費資料質詢",
    avoidReasons: ["使用者指定個人避開周萬來，未另述具體理由"],
    status: "personal",
    confidence: "high",
    summary: "個人避開對象僅限立法院第 11 屆秘書長周萬來。2026 年 5 月 28 日，陳培瑜詢問傅崐萁赴中是否使用立法院考察費。追問機票上的目的地時，周萬來表示未徵得委員同意，不便提供。另一段問答中，他承諾一週內提供的是加班費統計。",
    sources: [
      source("立法院全球資訊網－秘書長", "https://www.ly.gov.tw/Pages/Detail.aspx?nodeid=122&pid=3", "查核日 2026-12-26", "第 11 屆秘書長頁面列名周萬來，僅供身分與職務核對。"),
      source("立法院 iVOD－陳培瑜質詢逐字紀錄（169673）", "https://ivod.ly.gov.tw/Demand/Speech/169673", "2026-05-28", "周萬來說明委員個人國際事務費及索資處理原則，未就該趟赴中是否報帳給出肯定或否定答覆。後段追問 2024、2025 年資料是在談加班費；周萬來區分一般加班費統計與僅因延會增加的費用。"),
      source("國會在幹嘛－陳培瑜質詢周萬來、張裕榮：赴中考察費用、延會支出、加班費資料", "https://openlawmaker.org/s/169673", "2026-05-28", "依會議資訊核對日期、場次為第 11 屆第 5 會期司法及法制委員會第 15 次全體委員會議。答詢內容以立法院逐字紀錄為準。"),
      source("民視新聞網楊軒－周萬來對延會加班費一問三不知　陳培瑜開轟:預算書哪來的", "https://www.ftvnews.com.tw/news/detail/2026528W0410", "2026-05-28", "交叉確認質詢日期、雙方身分與加班費議題，不採標題評語作為事實認定。"),
    ],
    aiNotes: "只以周萬來全名查詢。質詢是背景，不代填個人避開的動機。未以社群 AI 回覆或截圖字幕認定實際核銷、違法或包庇，亦未查證後續交付情形。",
    lastReviewed: "2026-12-26",
  }),
  record({
    id: "chen-yi-keelung-personal-20261225",
    name: "陳宜",
    aliases: [],
    identifiers: [],
    country: "台灣",
    categories: ["政治／公眾人物", "市議員"],
    eventTitle: "基隆市第21屆議長選舉投票及退黨聲明",
    avoidReasons: ["以民進黨籍當選後，未依黨團決議投票，議長票投給國民黨人選，投票後才宣布退黨"],
    status: "personal",
    confidence: "high",
    summary: "陳宜以民進黨籍當選基隆市信義區市議員。2026 年 12 月 25 日就職當天，她未依黨團決議投票，議長票投給國民黨推出的連恩典，副議長第一輪投給自己，投票結束後才宣布退出民進黨。使用者因此選擇避開陳宜本人。",
    sources: [
      source("基隆市選舉委員會－基隆市議會第21屆議員選舉候選人姓名號次抽籤結果一覽表", "https://web.cec.gov.tw/api/file/efe74705-3231-4466-b9fb-44b78f8d78c2.pdf", "2026-10-27", "第 1 頁列第二選舉區 3 號陳宜，推薦政黨為民主進步黨。此表只證明參選身分。"),
      source("中華日報郭基生－換血幅度大 市議員老將20席 新人12席", "https://www.cdns.com.tw/articles/1498165", "2026-11-29", "當選名單將陳宜列於基隆市第二選區（信義區），標註民進黨。"),
      source("民視新聞網林韋慈－快新聞／才剛上任宣誓！這民進黨市議員議會跑票　臉書閃電宣布退黨", "https://www.ftvnews.com.tw/news/detail/2026C25W0283", "2026-12-25", "報導分列議長票、副議長首輪票及選後聲明的順序。聲明稱依個人認同投票，原文未點名，投票對象依報導核對。"),
      source("聯合報游明煌－影／綠相挺藍敏煌、蔡旺璉當選基隆正副議長 陳宜跑票宣布退出民進黨", "https://udn.com/news/story/125082/9962242?from=udn-ch1_breaknews-1-cate1-news", "2026-12-25", "核對黨團決議支持無黨籍藍敏煌、蔡旺璉，以及陳宜的投票對象和退黨聲明。"),
    ],
    aiNotes: "只記投票與公開宣布退黨的先後，不推定黨籍異動生效時間、個別選民投票原因或本人動機。僅限基隆市信義區議員陳宜，不及其他同名者、政黨或其他議員。",
    lastReviewed: "2026-12-25",
  }),
  record({
    id: "agcc-tsai-yi-yang-personal-20261128",
    name: "蔡易揚",
    aliases: ["Tsai Yi-Yang", "Tsai Yi Yang"],
    identifiers: [],
    country: "",
    categories: ["人物／公司治理"],
    avoidReasons: ["使用者依蔡易揚擔任 AGCC 創辦人、執行長兼執行董事並負責整體營運，選擇個人避開"],
    confidence: "medium",
    status: "personal",
    summary: "使用者因蔡易揚是上市母公司 Agencia Comercial Spirits Ltd（AGCC）的創辦人、執行長兼執行董事，並負責整體業務管理，選擇個人避開他。這是依管理職務作出的個人選擇，不表示他親自經辦特定交易或有違法行為。",
    sources: [
      agencia2025Annual("管理層名單列 Tsai Yi-Yang 為執行董事及執行長；履歷以 Tsai Yi Yang 稱創辦人並負責公司整體業務，也列其在台灣子公司的總經理職務，用於身分對位。"),
      agenciaAugustBoard("8 月公告仍列蔡易揚為執行董事，簽署欄以 Tsai Yi Yang 列董事及執行長。"),
      agenciaTaiwanName,
      source(
        "經濟部商工登記公示資料查詢：品香文化股份有限公司",
        "",
        "查核日 2026-11-28",
        "經濟部公示表在董監事欄列蔡易揚為品香文化股份有限公司董事，出進口廠商英文名為 AGENCIA COMERCIAL CO., LTD；只作中文姓名與子公司身分對位。個別登記網址含公司識別號，不列網址。",
      ),
    ],
    aiNotes: "中文姓名依品香文化股份有限公司登記的董事姓名與年報所列同一台灣子公司管理職務對位。只收蔡易揚本人；母公司及子公司是不同法人。SEC EDGAR 文件為公司提交資料，不是 SEC 認定本人參與任何特定交易。",
    lastReviewed: "2026-11-28",
  }),
  record({
    id: "agcc-li-qiang-personal-20261128",
    name: "李強",
    aliases: ["Li Qiang"],
    identifiers: [],
    country: "",
    categories: ["人物／公司治理"],
    avoidReasons: ["使用者依 AGCC 董事長李強的董事職務及公司所述資料中心業務監督角色，選擇個人避開"],
    confidence: "medium",
    status: "personal",
    summary: "使用者選擇個人避開的李強，是上市母公司 Agencia Comercial Spirits Ltd（AGCC）的董事長兼執行董事。公司在 2026-11-27 的公告中表示他監督 AGCC 資料中心業務發展；20-F 另列他於該年報出具時兼任 Ricloud AI Inc. 資料中心主管。這些職務不證明他親自核准或執行特定交易，也不適用於其他同名者。",
    sources: [
      agencia2025Annual("管理層履歷列 Li Qiang 為 AGCC 董事長兼執行董事及 Ricloud AI Inc. 資料中心主管。"),
      source(
        "Agencia Comercial Spirits Ltd：F-1（關係人交易附註）",
        "https://www.sec.gov/Archives/edgar/data/2060016/000121390026069554/ea0292888-f1_agencia.htm",
        "2026-06-17",
        "關係人交易附註明列裕興科技主席兼執行董事 Li Qiang 同時擔任 AGCC 董事長兼執行董事。公司區分 Ricloud Corp. 與 Ricloud AI Inc.；此處只採其任職交集與身分，不將兩法人合併或認定本人負有個別交易責任。",
      ),
      source(
        "裕興科技投資控股：2025 年度中文年報（港交所刊載）",
        "https://www1.hkexnews.hk/listedco/listconews/gem/2026/0422/2026042200922_c.pdf",
        "2026-04-22",
        "裕興中文年報第 31 頁載主席姓名李強，以同一職務與 AGCC 的 F-1 核對中文姓名。",
      ),
      agenciaNovemberStatement("公司回應明載李強監督 AGCC 資料中心業務發展；公司就供貨合規所述為公司說法，並非監管認定或個人交易證據。"),
    ],
    aiNotes: "僅指可由 AGCC 董事長及裕興科技主席身分對位的本人。姓名精準命中不表示其他同名者是同一人；董事長及資料中心職務不等於對個別交易知情、批准或執行。",
    lastReviewed: "2026-11-28",
  }),
  record({
    id: "agcc-liu-shihao-personal-20261128",
    name: "劉始豪",
    aliases: ["Liu Shihao"],
    identifiers: [],
    country: "",
    categories: ["人物／公司治理"],
    avoidReasons: ["使用者依劉始豪擔任 AGCC 財務長的職務，選擇個人避開"],
    confidence: "medium",
    status: "personal",
    summary: "使用者因劉始豪擔任上市母公司 Agencia Comercial Spirits Ltd（AGCC）的財務長（CFO），選擇個人避開他。公司 8 月公告記載他於 2026-08-22 辭去執行董事並續任財務長；11 月 27 日的文件對董事頭銜記載不一，因此現職只列財務長，不判定是否復任董事，也不推定他經辦特定交易。",
    sources: [
      agencia2025Annual("年報列劉始豪為執行董事兼財務長；履歷列德泰新能源集團及 Windmill Group 的執行董事經歷，用於與港交所資料對位。董事職務的變動另見 8 月公告。"),
      source(
        "德泰新能源集團：2021／22 中期報告（港交所刊載）",
        "https://www.hkexnews.hk/listedco/listconews/sehk/2022/0315/2022031500848.pdf",
        "2022-03-15",
        "雙語報告第 73 頁列 Liu Shihao／劉始豪及 Windmill Group（海鑫集團）的任職，用於確認中文姓名，不是 AGCC 現職來源。",
      ),
      agenciaAugustBoard("公司公告劉始豪辭任執行董事，2026-08-22 生效，並確認財務長職務不中斷。"),
      source(
        "Agencia Comercial Spirits Ltd：11 月 27 日 6-K 主文（簽署欄）",
        "https://www.sec.gov/Archives/edgar/data/2060016/000121390026124306/ea0313683-6k_agencia.htm",
        "2026-11-27",
        "簽署欄列 Director and Chief Financial Officer；董事頭銜與 8 月公告不一致，不單憑簽署欄判定復任。",
      ),
      agenciaNovemberStatement("11 月 27 日同日附件引述劉始豪時只列財務長。"),
    ],
    aiNotes: "個人避開的依據是財務長職務。8 月辭任是公司公告所載的歷史事項，不由 11 月簽署欄推定當前仍任或已復任董事；財務長身分不證明個人經辦特定交易或違法。",
    lastReviewed: "2026-11-28",
  }),
  record({
    id: "agcc-lee-li-mei-personal-20261128",
    name: "李麗美",
    aliases: ["Lee Li Mei"],
    identifiers: [],
    country: "",
    categories: ["人物／公司治理"],
    avoidReasons: ["使用者依李麗美是 AGCC 台灣子公司品香文化股份有限公司的登記代表人，選擇個人避開"],
    confidence: "medium",
    status: "personal",
    summary: "使用者因李麗美是 AGCC 台灣子公司品香文化股份有限公司的登記代表人，選擇個人避開她。這裡指的是子公司登記職務，不是母公司代表職務，也不表示她參與母公司任何特定交易。",
    sources: [
      source(
        "經濟部商工行政服務：臺中市 114 年 12 月公司變更登記清冊",
        "https://serv.gcis.nat.gov.tw/pub/cmpy/reportAction.do?fileName=376590000Achange11412.pdf&method=report&reportClass=cmpyCity&subPath=11412",
        "2025-12",
        "清冊第 77 頁的 2025-12-19 核准變更列記載品香文化股份有限公司的代表人為李麗美。清冊只支持代表人欄，不支持董事長、母公司職務或個別交易參與。",
      ),
      agenciaTaiwanName,
      agencia2025Annual("公司沿革於同一台灣子公司的重組段落列出 Lee Li Mei，只用於英文姓名對位，不用以確認登記職務。"),
    ],
    aiNotes: "僅指品香文化股份有限公司登記代表人本人，不及其他同名者。母公司與子公司職務不得互換，不將代表人登記視為特定交易的簽署或執行證明。",
    lastReviewed: "2026-11-28",
  }),
  record({
    id: "agcc-lee-su-jung-personal-20261128",
    name: "李素溶",
    aliases: ["Lee Su-Jung"],
    identifiers: [],
    country: "",
    categories: ["人物／公司治理"],
    avoidReasons: ["使用者依李素溶擔任 AGCC 獨立董事的治理角色，選擇個人避開"],
    confidence: "medium",
    status: "personal",
    summary: "使用者因李素溶擔任上市母公司 Agencia Comercial Spirits Ltd（AGCC）的獨立董事，選擇個人避開她。公司 2026 年 8 月公告也列她為薪酬委員會主席；這是治理職務，不表示參與日常經營或個別交易。",
    sources: [
      agencia2025Annual("管理層履歷列 Lee Su-Jung 為獨立董事，並載其國際烈酒評審及大中華區首位女性 Keeper of the Quaich 的經歷，用於對位中文姓名。"),
      source(
        "鏡週刊－鈹刻貿易 CEO 李素溶專訪（呂明潔）",
        "https://www.mirrormedia.mg/story/20220414bus001",
        "2022-04-22",
        "具名專訪列李素溶為國際烈酒評審及華人首位女性 Keeper，與 AGCC 年報履歷對位；此訪談不證明 AGCC 董事職務或個別交易。",
      ),
      agenciaAugustBoard("公告列 Lee Su-Jung 為獨立董事，並列其當時擔任薪酬委員會主席。"),
    ],
    aiNotes: "只收本人及已知獨立董事身分，不由薪酬委員會職務推定對個別交易知情、表決、經辦或違法。",
    lastReviewed: "2026-11-28",
  }),
  record({
    id: "agcc-tian-yiding-personal-20261128",
    name: "Tian Yiding",
    aliases: [],
    identifiers: [],
    country: "",
    categories: ["人物／公司治理"],
    avoidReasons: ["使用者依 Tian Yiding 擔任 AGCC 獨立董事的治理角色，選擇個人避開"],
    confidence: "medium",
    status: "personal",
    summary: "使用者因 Tian Yiding 擔任上市母公司 Agencia Comercial Spirits Ltd（AGCC）的獨立董事，選擇個人避開他。公司 2026 年 8 月公告將他列為審計、薪酬、提名與公司治理委員會的成員；不據此推定他參與日常經營或個別交易。",
    sources: [
      agencia2025Annual("管理層名單列 Tian Yiding 為獨立董事。"),
      agenciaAugustBoard("公告列 Tian Yiding 為獨立董事及三個委員會成員。"),
    ],
    aiNotes: "只收本人及已知獨立董事身分。委員會名單不是個別議案的出席、表決或經辦紀錄；採公司披露的英文姓名，不自行翻譯中文名。",
    lastReviewed: "2026-11-28",
  }),
  record({
    id: "agcc-li-cheuk-hang-personal-20261128",
    name: "Li Cheuk Hang",
    aliases: [],
    identifiers: [],
    country: "",
    categories: ["人物／公司治理"],
    avoidReasons: ["使用者依 Li Cheuk Hang 擔任 AGCC 獨立董事的治理角色，選擇個人避開"],
    confidence: "medium",
    status: "personal",
    summary: "使用者因 Li Cheuk Hang 擔任上市母公司 Agencia Comercial Spirits Ltd（AGCC）的獨立董事，選擇個人避開他。公司 2026 年 8 月公告也列他為審計委員會主席；這是治理職務，不表示參與日常經營或個別交易。",
    sources: [
      agencia2025Annual("管理層名單列 Li Cheuk Hang 為獨立董事。"),
      agenciaAugustBoard("公告列 Li Cheuk Hang 為獨立董事，並列其當時擔任審計委員會主席。"),
    ],
    aiNotes: "只收本人及已知獨立董事身分。審計委員會主席職務不等於個別交易的審查或表決紀錄；採公司披露的英文姓名，不自行翻譯中文名。",
    lastReviewed: "2026-11-28",
  }),
  record({
    id: "agcc-john-robert-fiore-personal-20261128",
    name: "John Robert Fiore",
    aliases: [],
    identifiers: [],
    country: "",
    categories: ["人物／公司治理"],
    avoidReasons: ["使用者依 John Robert Fiore 擔任 AGCC 獨立董事的治理角色，選擇個人避開"],
    confidence: "medium",
    status: "personal",
    summary: "使用者因 John Robert Fiore 擔任上市母公司 Agencia Comercial Spirits Ltd（AGCC）的獨立董事，選擇個人避開他。公司 2026 年 8 月公告也列他為提名與公司治理委員會主席；這是治理職務，不表示參與日常經營或個別交易。",
    sources: [
      agencia2025Annual("管理層名單列 John Robert Fiore 為獨立董事。"),
      agenciaAugustBoard("公告列 John Robert Fiore 為獨立董事，並列其當時擔任提名與公司治理委員會主席。"),
    ],
    aiNotes: "只收本人及已知獨立董事身分。不由提名與公司治理委員會職務推定具體經營或交易行為；採公司披露的英文姓名，不自行翻譯中文名。",
    lastReviewed: "2026-11-28",
  }),
  record({
    id: "chou-hsiao-yun-anti-infiltration-indictment-personal-20261126",
    name: "周曉芸",
    aliases: [],
    identifiers: [],
    country: "",
    categories: ["人物／政治"],
    avoidReasons: ["使用者因新北地檢署於2026-11-20就周曉芸涉嫌接受中方資助及網軍支援競選、提供臺灣民眾照片供製作假帳號提起公訴，而選擇個人避開"],
    confidence: "medium",
    status: "personal",
    summary:
      "使用者因新北地檢署於2026-11-20就周曉芸涉嫌接受中方資助及網軍支援競選、提供臺灣民眾照片供製作假帳號提起公訴，而選擇個人避開。上述是檢方主張，不是法院認定。據聯合報報導，周曉芸否認接受境外指示或收受境外資金從事選舉，並表示不接受假帳號及網軍相關指控。未取得能證明同案有罪的法院判決。",
    sources: [
      source(
        "臺灣新北地方檢察署－桃園市議員候選人涉反滲透法等案偵結起訴新聞稿",
        "https://www.pcc.moj.gov.tw/media/461398/115-11-20%E6%96%B0%E5%8C%97%E6%AA%A2%E5%81%B5%E8%BE%A6%E6%A1%83%E5%9C%92%E5%B8%82%E6%9F%90%E8%AD%B0%E5%93%A1%E5%80%99%E9%81%B8%E4%BA%BA%E6%B6%89%E9%81%95%E5%8F%8D%E5%8F%8D%E6%BB%B2%E9%80%8F%E6%B3%95%E7%AD%89%E6%A1%88%E4%BB%B6%E5%81%B5%E7%B5%90%E8%B5%B7%E8%A8%B4%E6%96%B0%E8%81%9E%E7%A8%BF.pdf",
        "2026-11-20",
        "新聞稿宣布提起公訴，以『周○芸』稱呼被告；本紀錄只採其就反滲透法及個人資料保護法部分所載的起訴程序與檢方主張。這是檢方新聞稿，不是起訴書或法院判決。",
      ),
      source(
        "聯合報－周曉芸候選身分與同案起訴（蔣永佑）",
        "https://udn.com/vote2026/story/7321/9891708",
        "2026-11-20",
        "蔣永佑16:35報導，正文以完整姓名指認桃園市議員候選人周曉芸並報導新北地檢署同案起訴，據此與檢方新聞稿的『周○芸』對位。具名報導用於確認身分與同案程序，不證明指控屬實。",
      ),
      source(
        "聯合報－周曉芸對起訴的回應（陳俊智）",
        "https://udn.com/news/amp/story/7321/9892135",
        "2026-11-20",
        "陳俊智20:43報導引述周曉芸否認接受境外指示或收受境外資金從事選舉，並表示不接受假帳號及網軍相關指控；這是具名媒體引述，不是本人聲明原帖。",
      ),
    ],
    aiNotes:
      "personal是使用者的個人選擇；medium反映起訴程序、身分對位及有來源的本人回應，不表示檢方主張已證實。僅收周曉芸本人及上述起訴範圍，僅本人姓名作搜尋鍵。",
    lastReviewed: "2026-11-26",
  }),
  record({
    id: "du-wen-ching-chung-tung-chin-endorsement-personal-20261125",
    name: "杜文卿",
    aliases: [],
    identifiers: [],
    country: "",
    categories: ["人物／政治"],
    avoidReasons: ["使用者因杜文卿選前公開表態支持鍾東錦而選擇個人避開"],
    confidence: "medium",
    status: "personal",
    summary:
      "使用者因杜文卿選前公開表態支持鍾東錦而選擇個人避開。據中央社報導，時為苗栗縣第三選區縣議員候選人的杜文卿，在苑裡一場公開說明會上表示縣長選票要投給鍾東錦；他後來受訪稱這是一時氣話，並表示收回發言。收錄僅限杜文卿本人與這次公開表態。",
    sources: [
      source(
        "喊縣長投鍾東錦遭民進黨除名　杜文卿：一時氣話",
        "https://www.cna.com.tw/news/aipl/202611240188.aspx",
        "2026-11-24",
        "中央社記者管瑞平、王揚宇報導，16:06發布、18:16更新。正文記載杜文卿以苗栗縣第三選區（通霄、苑裡）縣議員候選人身分出席苑裡一場地方說明會，公開表示縣長選票要投給鍾東錦，後續受訪稱是一時氣話並表示收回。報導另載民進黨苗栗縣黨部評議委員會決議除名；這是地方黨部的決議，不代表中央最終處理結果或現行黨籍。",
      ),
    ],
    aiNotes:
      "personal是使用者的個人選擇；medium反映具名媒體對身分及發言的報導。公開表態不等於實際投票，也不據此判定長期政治立場。地方黨部處理不是個人避雷的理由；不擴及其他人或政黨。僅本人姓名作搜尋鍵。",
    lastReviewed: "2026-11-25",
  }),
  record({
    id: "yao-hui-chen-reservoir-post-personal-20261119",
    name: "姚惠珍",
    aliases: [],
    identifiers: [],
    country: "",
    categories: ["人物／政治"],
    avoidReasons: ["使用者因姚惠珍以『草菅人命』評論水庫光電與環評的這則貼文而選擇個人避開"],
    confidence: "medium",
    status: "personal",
    summary:
      "使用者因姚惠珍以「草菅人命」評論水庫光電與環評的這則貼文而選擇個人避開。她於2026-11-18在Facebook公開專頁發文，稱「沒環評實測就先在水庫蓋光電板」。這是她在貼文中的說法，並非經本紀錄核實的工程事實；這段未具名水庫、市長或工程。收錄僅限姚惠珍本人及這次發言。",
    sources: [
      source(
        "姚惠珍 Facebook 公開專頁（2026-11-18 貼文）",
        "https://www.facebook.com/%E5%A7%9A%E6%83%A0%E7%8F%8D-100044321895047/",
        "2026-11-18",
        "主控實讀專頁顯示的貼文正文；頁面顯示作者姚惠珍、時間2026年11月18日星期三上午9:32。所列為含該貼文的專頁網址，未取得單則貼文永久連結。來源僅支持發言歸屬，不證實環評或工程情況。",
      ),
    ],
    aiNotes:
      "personal是使用者的個人選擇；medium只反映發言歸屬。未查核環評或設置情況，不將貼文當作有人傷亡、違法或任何對第三人的指控的證據，也不判定發言真假。不納圖片、留言、轉貼或其他人物；僅本人姓名作搜尋鍵。",
    lastReviewed: "2026-11-19",
  }),
  record({
    id: "duan-shu-wen-violent-crime-history-personal-20261118",
    name: "段樹文",
    aliases: [],
    identifiers: [],
    country: "",
    categories: ["人物／政治"],
    avoidReasons: ["使用者因段樹文曾名列十大槍擊要犯，以及具名媒體記載的殺人案判刑紀錄，選擇個人避開"],
    confidence: "medium",
    status: "personal",
    summary:
      "使用者因段樹文曾名列十大槍擊要犯，以及具名媒體記載的殺人案判刑紀錄，選擇個人避開。中央社具名採訪報導他曾列名，他本人在受訪時談過往服刑。曾列名是歷史紀錄，不表示現時通緝。《關鍵評論網》2018年選舉專題記載其殺人案判無期徒刑定讞；刑度及定讞均依該媒體記載，未取得同案裁判全文、裁判案號或確切定讞日期。收錄僅限段樹文本人。",
    sources: [
      source(
        "中央社－段樹文將遞補桃市議員 槍擊要犯更生人翻轉生命",
        "https://www.cna.com.tw/news/firstnews/202006110234.aspx",
        "2020-06-11",
        "記者吳睿騏，17:31發布、17:46更新。正文將當時桃園八德選區無黨籍遞補人段樹文與受訪本人對位，記載他曾名列十大槍擊要犯，並引述他回顧過往服刑。只支持歷史列名及受訪自述，不用服刑自述推定特定案件的刑度、確定日期或現時通緝。",
      ),
      source(
        "關鍵評論網－中選會沒告訴你的：六都議員「暗」公報（桃園）",
        "https://election.thenewslens.com/2018/html/article-1-6-4-taoyuan.html",
        "2018",
        "2018年選舉專題，整理：羊正鈺、李秉芳；未核實精確刊日。段樹文條目記載殺人／無期徒刑定讞；僅採該項媒體記載，並非裁判原文。未取得同案裁判全文、裁判案號或確切定讞日期。",
      ),
    ],
    aiNotes:
      "僅記使用者對段樹文本人的個人避開選擇；歷史列名不是現時通緝，媒體所載刑度與定讞也不等於已取得法院主文核實。檔案目錄中的檢方偵案號不作裁判案號，不能用來確認與媒體條目是同案。不納另案或候選資格，不將本紀錄歸於其他人。只有本人姓名作搜尋鍵，來源、職稱及理由不索引。",
    lastReviewed: "2026-11-18",
  }),
  record({
    id: "ku-chen-feng-minor-sexual-conduct-personal-20261117",
    name: "古振豐",
    aliases: [],
    identifiers: [],
    country: "",
    categories: ["人物／政治"],
    avoidReasons: ["使用者因古振豐自承與未成年人發生性行為觸法而選擇個人避開"],
    confidence: "medium",
    status: "personal",
    summary:
      "使用者因古振豐自承與未成年人發生性行為觸法而選擇個人避開。自由時報2026-11-17具名採訪引述他表示，只有妨害性自主部分判刑確定並已執行完畢；他另否認毒品、殺人及致死相關指控，稱其他指控已判無罪。上述判刑、執行及無罪範圍均歸屬本人自述；本次未取得本刑案軍事裁判、精確法律罪名、刑度及定讞日期，不稱官方已核實前科，也不把餵毒致死當成確認事實。收錄範圍僅本人。",
    sources: [
      source(
        "自由時報－選前​遭爆曾涉女高中生餵毒案 古振豐出面駁斥涉毒且已判無罪",
        "https://news.ltn.com.tw/news/politics/breakingnews/5643745",
        "2026-11-17",
        "記者鄭淑婷／桃園報導，原站JSON-LD發布及更新時間2026-11-17T15:19:43+08:00。研究worker以browser DOM innerText及JSON-LD實讀原站，session ku-chen-feng-case-20261117 laneW；本writer與主控讀回私有source-packet-03.json，不冒稱親開原站。報導將古振豐本人與當時桃園市楊梅區議員候選角色及本次受訪回應橋接，記其自承與未成年前女友性行為觸法，並引述他稱只有妨害性自主部分判刑確定、已執行完畢，其他指控已判無罪，否認毒品及殺人等犯罪。此為具名新聞引述本人說法，不是官方裁判原件或本研究獨立核實有罪／無罪；未獨立讀其Facebook原始聲明。標題以packet正文文章本題為準，不採瀏覽器title的emoji修飾；標題中的餵毒案不作已確認事實。",
      ),
    ],
    aiNotes:
      "承接持續避雷對話新圖的personal intake，非本輪明示文字授權；重大指控經具名可信來源後只收本人自承行為及判刑自述的最小personal／medium。必要有利後續保留：本人否認毒品、殺人及致死相關指控，稱其他指控已判無罪；未取得本刑案有罪或無罪裁判，不推定全案所有罪定讞，不稱清白或沒有前科，也不以選舉資格審查作無罪證明。未取得裁判不等於裁判不存在。餵毒致死、殺人、遺棄、強迫墮胎、獨立墮胎罪、毒品有罪或觀察勒戒前科均不作本次收錄理由或查詢鍵。僅本人姓名作搜尋鍵；職稱、政黨、罪名、理由及媒體不是aliases或identifiers。新聞職稱及黨籍只屬報導當時身分，不擴其他政治人物、親友或政黨。原圖private-only，不辨臉、不複製或裁圖入repo、不公開、不新增public-evidence，不保存受害者資訊；不重啟已暫停司法批次或買區。",
    lastReviewed: "2026-11-17",
  }),
  record({
    "id": "bai-xin-ru-political-remarks-personal-20261117",
    "name": "白馨儒",
    "aliases": ["白白"],
    "identifiers": [],
    "country": "",
    "categories": ["人物／藝文"],
    "avoidReasons": ["使用者對白馨儒本次政治環境評論選擇個人避開"],
    "confidence": "medium",
    "status": "personal",
    "summary": "使用者對白馨儒本次以質疑施政即可能遭圍剿、貼標籤描述台灣政治環境的表態選擇個人避開。三立娛樂星聞2026-11-16具名報導記載，藝名白白的白馨儒今年5月已宣布退出加入14年的民進黨，近日在社群長文提出上述看法；這是她的政治環境判斷，不是本卡確認政黨確實系統性圍剿。報導亦記她主張民主應容納不同意見、允許人民監督政府，並希望政府改善社會問題、接受監督。本卡僅記本人本次表態與使用者個人選擇，不把11月報導日期當退黨日期。",
    "sources": [
      source(
        "三立娛樂星聞－女星宣布退出民進黨　發長文批台灣社會現況：質疑政策就會被圍剿",
        "https://star.setn.com/news/1939978",
        "2026-11-16",
        "編輯林品妤／綜合報導，頁面時間2026/11/16 20:45。本輪writer以browser_exec隔離session bai-xin-ru-source-20261117讀取原站document.body.innerText完整可見正文；主控可讀回私有來源packet及必要脈絡節錄，不冒稱主控親開原文。正文將女星白白橋接為白馨儒，記她今年5月宣布退黨、近日社群長文認為質疑施政可能遭圍剿或貼標籤，並保留容納異議、人民監督政府及改善社會問題的主張。未獨立讀Facebook原帖，非原帖直接讀證；同文未載撤回或更正，不等於從未撤回或道歉，未全網掃描。原文僅核到5月，不採未核5月底日期。"
      )
    ],
    "aiNotes": "personal僅表示使用者依本次政治環境評論選擇個人避開，medium依具名新聞引述而非Facebook原帖讀證。使用者在持續避雷對話傳新聞轉貼圖，依AGENTS圖片personal intake收錄；原圖由主控只讀可見文字，writer不辨臉、不公開、不複製或裁圖入repo，不新增public-evidence。外層帳號mercyke002不是本人已核帳號或alias；外層以羅大佑比較的評論未歸屬本人，不新增白馨儒聲援羅大佑或認同婚育言論的主張。她提及的社會案件不是她的刑案，本次不研究案件結果、不擴案中人物、親友、其他藝人或政黨。不推定她的中國人身分、中資／中共關係、轉藍、新黨籍、選票或沒有政治立場；不把選人不選黨改寫為沒有政治立場。僅本人姓名及已核藝名作搜尋鍵，理由、媒體、轉貼者與他人不作鍵。原始Facebook、更正及後續回應仍有未核缺口。",
    "lastReviewed": "2026-11-17"
  }),
  record({
    "id": "ma-you-hsing-lo-ta-yu-support-personal-20261116",
    "name": "馬幼興",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": ["人物／藝文"],
    "avoidReasons": ["使用者對馬幼興本次公開聲援羅大佑的表態選擇個人避開"],
    "confidence": "medium",
    "status": "personal",
    "summary": "使用者不接受馬幼興在羅大佑以有無子女評斷是否關心下一代引發爭議後公開聲援，選擇個人避開。聯合報2026-11-10報導引述羅大佑以自己有子女作對比，認為沒有子女的政治人物對下一代想得較少；NOWnews2026-11-13報導將這波婚育／下一代爭議與馬幼興於11月12日晚間在Threads表態支持羅大佑相連，並記載他主張台灣應容納不同聲音。本卡只記馬幼興本次聲援，不推定他逐句認同羅大佑的發言。",
    "sources": [
      source(
        "NOWnews今日新聞－繼盧學叡再+1！馬幼興挺羅大佑發聲：台灣不能只有一種聲音",
        "https://www.nownews.com/news/6891979",
        "2026-11-13",
        "記者趙浩雲／綜合報導，2026-11-13 10:26:08發布、11:13:46更新。初次收錄writer以browser DOM親讀正文，主控交接讀回來源artifact；本輪脈絡補正writer只讀回已核packet與正文節錄，未重開原頁。節錄先交代羅大佑質疑沒有子女者是否為下一代著想所引發的爭議，再記載馬幼興11月12日晚間聲援並引述『這一局我挺音樂教父 羅大佑』。未獨立讀到Threads永久帖或聽原音；同文保留沒有子女仍關心下一代的相反回應，未載馬幼興撤回，不等於從未撤回或道歉。"
      ),
      source(
        "羅大佑酸料不夠的人才拿補助！扯蔡英文沒子女：對下一代不會想太多",
        "https://stars.udn.com/star/story/10091/9869971",
        "2026-11-10",
        "事件背景，承接既有羅大佑卡已核報導。聯合報記者林士傑／即時報導，頁面發布時間18:43；既有紀錄註明主控當時透過browser DOM實讀正文並保存必要節錄，本輪writer僅讀回該既有紀錄，未重開新聞或聽原音。報導引述羅大佑以自己有子女對比沒有子女的政治人物，認為後者對下一代想得較少。只證羅大佑發言，不證馬幼興逐句認同；不採同篇補助爭議或其他政治指控，也不把沒有子女擴寫為沒有結婚。"
      )
    ],
    "aiNotes": "personal僅表示使用者不接受馬幼興在羅大佑婚育／下一代爭議後公開聲援而選擇個人避開，medium依具名媒體引述、非原帖讀證。NOWnews已核正文節錄將爭議前因與馬幼興本次聲援相連；羅大佑原發言背景承接既有recordId lo-ta-yu-parenthood-remarks-personal-20261111，另附該卡聯合報原報導來源，不改羅大佑既有卡，也不聲稱已建立可點的內部超連結。本輪writer讀回已核來源artifact及既有紀錄，未重開原頁、獨立讀Threads永久帖或聽原音。不將羅大佑的婚育言論或每句話歸給馬幼興，不推定其貶抑無子女者、黨籍、選票或犯罪，不擴家人或其他藝人。姓名以外的理由、婚育、下一代、媒體、職稱與他人不作搜尋鍵；未全網掃描更正或道歉。原圖只作私有intake，不公開。",
    "lastReviewed": "2026-11-16"
  }),
  record({
    "id": "peace-initiative-20261112-person-e4b881e5ae88e4b8ad",
    "name": "丁守中",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
      "政治／公眾人物"
    ],
    "avoidReasons": [
      "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開。公開具名報導記載丁守中於2026-11-12到場參與「紀念國父誕辰暨兩岸和平倡議大會」。",
    "sources": [
      {
        "title": "中央社 - 關中、丁守中推兩岸和平倡議　反對戰爭與對抗",
        "url": "https://www.cna.com.tw/news/aipl/202611120135.aspx",
        "date": "2026-11-12",
        "note": "劉冠廷2026-11-12 13:08發布、14:02更新的具名報導，支持丁守中當日參與／到場；只記出席，不將倡議全文或他人發言當成本人逐項表態。"
      },
      {
        "title": "Newtalk新聞 - 逾280學者連署兩岸和平倡議籲重啟兩岸對話 王金平、丁渝洲等大咖也到場",
        "url": "https://newtalk.tw/news/view/2026-11-12/1070669",
        "date": "2026-11-12",
        "note": "李宣萱2026-11-12 12:37現場報導，正文具名列丁守中出席／在場；僅據此記到場，不推定每人親口支持相同口號或他人的政治方案。"
      }
    ],
    "aiNotes": "personal 僅表示使用者個人選擇，不是司法或犯罪認定。僅記本人的已證參與角色，不把邱進益的十年計畫、2036一國兩制說法或現場口號歸給所有人，也不宣稱每人親口支持同一口號。本次僅核16名到場及2名僅有發起證據者，未取得260人或其他報導總數的完整名冊，不稱全體完成。 來源為研究子代理實讀後保存的原站正文／刊載頁材料，本writer依交接artifact核對，不冒稱親自開頁。姓名搜尋鍵僅本人姓名及已橋接變體；理由、活動、政黨、職稱、媒體、地點、記者、轉貼者及其他人不作搜尋鍵。",
    "lastReviewed": "2026-11-13"
  }),
  record({
    "id": "peace-initiative-20261112-person-e9979ce4b8ad",
    "name": "關中",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
      "政治／公眾人物"
    ],
    "avoidReasons": [
      "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開。公開具名報導記載關中於2026-11-12到場參與「紀念國父誕辰暨兩岸和平倡議大會」。",
    "sources": [
      {
        "title": "中央社 - 關中、丁守中推兩岸和平倡議　反對戰爭與對抗",
        "url": "https://www.cna.com.tw/news/aipl/202611120135.aspx",
        "date": "2026-11-12",
        "note": "劉冠廷2026-11-12 13:08發布、14:02更新的具名報導，支持關中當日參與／到場；只記出席，不將倡議全文或他人發言當成本人逐項表態。"
      },
      {
        "title": "Newtalk新聞 - 逾280學者連署兩岸和平倡議籲重啟兩岸對話 王金平、丁渝洲等大咖也到場",
        "url": "https://newtalk.tw/news/view/2026-11-12/1070669",
        "date": "2026-11-12",
        "note": "李宣萱2026-11-12 12:37現場報導，正文具名列關中出席／在場；僅據此記到場，不推定每人親口支持相同口號或他人的政治方案。"
      }
    ],
    "aiNotes": "personal 僅表示使用者個人選擇，不是司法或犯罪認定。僅記本人的已證參與角色，不把邱進益的十年計畫、2036一國兩制說法或現場口號歸給所有人，也不宣稱每人親口支持同一口號。本次僅核16名到場及2名僅有發起證據者，未取得260人或其他報導總數的完整名冊，不稱全體完成。 來源為研究子代理實讀後保存的原站正文／刊載頁材料，本writer依交接artifact核對，不冒稱親自開頁。姓名搜尋鍵僅本人姓名及已橋接變體；理由、活動、政黨、職稱、媒體、地點、記者、轉貼者及其他人不作搜尋鍵。",
    "lastReviewed": "2026-11-13"
  }),
  record({
    "id": "peace-initiative-20261112-person-e78e8be98791e5b9b3",
    "name": "王金平",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
      "政治／公眾人物"
    ],
    "avoidReasons": [
      "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開。公開具名報導記載王金平於2026-11-12到場參與「紀念國父誕辰暨兩岸和平倡議大會」。",
    "sources": [
      {
        "title": "中央社 - 關中、丁守中推兩岸和平倡議　反對戰爭與對抗",
        "url": "https://www.cna.com.tw/news/aipl/202611120135.aspx",
        "date": "2026-11-12",
        "note": "劉冠廷2026-11-12 13:08發布、14:02更新的具名報導，支持王金平當日參與／到場；只記出席，不將倡議全文或他人發言當成本人逐項表態。"
      },
      {
        "title": "Newtalk新聞 - 逾280學者連署兩岸和平倡議籲重啟兩岸對話 王金平、丁渝洲等大咖也到場",
        "url": "https://newtalk.tw/news/view/2026-11-12/1070669",
        "date": "2026-11-12",
        "note": "李宣萱2026-11-12 12:37現場報導，正文具名列王金平出席／在場；僅據此記到場，不推定每人親口支持相同口號或他人的政治方案。"
      }
    ],
    "aiNotes": "personal 僅表示使用者個人選擇，不是司法或犯罪認定。僅記本人的已證參與角色，不把邱進益的十年計畫、2036一國兩制說法或現場口號歸給所有人，也不宣稱每人親口支持同一口號。本次僅核16名到場及2名僅有發起證據者，未取得260人或其他報導總數的完整名冊，不稱全體完成。 來源為研究子代理實讀後保存的原站正文／刊載頁材料，本writer依交接artifact核對，不冒稱親自開頁。姓名搜尋鍵僅本人姓名及已橋接變體；理由、活動、政黨、職稱、媒體、地點、記者、轉貼者及其他人不作搜尋鍵。",
    "lastReviewed": "2026-11-13"
  }),
  record({
    "id": "peace-initiative-20261112-person-e999b3e586b2",
    "name": "陳冲",
    "aliases": [
      "陳沖"
    ],
    "identifiers": [],
    "country": "",
    "categories": [
      "政治／公眾人物"
    ],
    "avoidReasons": [
      "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開。公開具名報導記載陳冲於2026-11-12到場參與「紀念國父誕辰暨兩岸和平倡議大會」。",
    "sources": [
      {
        "title": "中央社 - 關中、丁守中推兩岸和平倡議　反對戰爭與對抗",
        "url": "https://www.cna.com.tw/news/aipl/202611120135.aspx",
        "date": "2026-11-12",
        "note": "劉冠廷2026-11-12 13:08發布、14:02更新的具名報導，支持陳冲當日參與／到場；只記出席，不將倡議全文或他人發言當成本人逐項表態。同事件中以「前行政院長陳冲」列名，與預告使用同字、部分現場報導使用「陳沖」的職務及事件直接對位，僅作姓名變體。"
      },
      {
        "title": "台灣中評網 - 台260位專家學者連署發起兩岸和平倡議",
        "url": "https://www.crntt.tw/doc/docDetailCreate.jsp?coluid=46&docid=160287097&kindid=0",
        "date": "2026-11-10",
        "note": "2026-11-10 11:03:36報導使用「前行政院長陳沖」，與中央社同事件「前行政院長陳冲」直接對位，僅支撐姓名變體及報導列名發起，不用本來源證11/12到場，不採其政治評論作本人表態。"
      },
      {
        "title": "Newtalk新聞 - 逾280學者連署兩岸和平倡議籲重啟兩岸對話 王金平、丁渝洲等大咖也到場",
        "url": "https://newtalk.tw/news/view/2026-11-12/1070669",
        "date": "2026-11-12",
        "note": "李宣萱2026-11-12 12:37現場報導，正文具名列陳冲出席／在場；僅據此記到場，不推定每人親口支持相同口號或他人的政治方案。"
      }
    ],
    "aiNotes": "personal 僅表示使用者個人選擇，不是司法或犯罪認定。僅記本人的已證參與角色，不把邱進益的十年計畫、2036一國兩制說法或現場口號歸給所有人，也不宣稱每人親口支持同一口號。本次僅核16名到場及2名僅有發起證據者，未取得260人或其他報導總數的完整名冊，不稱全體完成。 來源為研究子代理實讀後保存的原站正文／刊載頁材料，本writer依交接artifact核對，不冒稱親自開頁。姓名搜尋鍵僅本人姓名及已橋接變體；理由、活動、政黨、職稱、媒體、地點、記者、轉貼者及其他人不作搜尋鍵。",
    "lastReviewed": "2026-11-13"
  }),
  record({
    "id": "peace-initiative-20261112-person-e89887e8b5b7",
    "name": "蘇起",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
      "政治／公眾人物"
    ],
    "avoidReasons": [
      "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開。公開具名報導記載蘇起於2026-11-12到場參與「紀念國父誕辰暨兩岸和平倡議大會」。",
    "sources": [
      {
        "title": "中央社 - 關中、丁守中推兩岸和平倡議　反對戰爭與對抗",
        "url": "https://www.cna.com.tw/news/aipl/202611120135.aspx",
        "date": "2026-11-12",
        "note": "劉冠廷2026-11-12 13:08發布、14:02更新的具名報導，支持蘇起當日參與／到場；只記出席，不將倡議全文或他人發言當成本人逐項表態。"
      },
      {
        "title": "Newtalk新聞 - 逾280學者連署兩岸和平倡議籲重啟兩岸對話 王金平、丁渝洲等大咖也到場",
        "url": "https://newtalk.tw/news/view/2026-11-12/1070669",
        "date": "2026-11-12",
        "note": "李宣萱2026-11-12 12:37現場報導，正文具名列蘇起出席／在場；僅據此記到場，不推定每人親口支持相同口號或他人的政治方案。"
      }
    ],
    "aiNotes": "personal 僅表示使用者個人選擇，不是司法或犯罪認定。僅記本人的已證參與角色，不把邱進益的十年計畫、2036一國兩制說法或現場口號歸給所有人，也不宣稱每人親口支持同一口號。本次僅核16名到場及2名僅有發起證據者，未取得260人或其他報導總數的完整名冊，不稱全體完成。 來源為研究子代理實讀後保存的原站正文／刊載頁材料，本writer依交接artifact核對，不冒稱親自開頁。姓名搜尋鍵僅本人姓名及已橋接變體；理由、活動、政黨、職稱、媒體、地點、記者、轉貼者及其他人不作搜尋鍵。",
    "lastReviewed": "2026-11-13"
  }),
  record({
    "id": "peace-initiative-20261112-person-e69e97e6b0b8e6a882",
    "name": "林永樂",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
      "政治／公眾人物"
    ],
    "avoidReasons": [
      "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開。公開具名報導記載林永樂於2026-11-12到場參與「紀念國父誕辰暨兩岸和平倡議大會」。",
    "sources": [
      {
        "title": "樂聯網／蕃新聞 - 關中、丁守中、陳沖等兩百逾人共同發起「兩岸和平倡議」",
        "url": "https://n.yam.com/Article/20261112420341",
        "date": "2026-11-12",
        "note": "記者虞煥榮現場報導攝影，蕃新聞刊載樂聯網稿，2026-11-12 17:45發布、19:15更新。現場報導正文具名列林永樂於同場參與，僅取到場事實，不額外擴寫發言內容。"
      }
    ],
    "aiNotes": "personal 僅表示使用者個人選擇，不是司法或犯罪認定。僅記本人的已證參與角色，不把邱進益的十年計畫、2036一國兩制說法或現場口號歸給所有人，也不宣稱每人親口支持同一口號。本次僅核16名到場及2名僅有發起證據者，未取得260人或其他報導總數的完整名冊，不稱全體完成。 來源為研究子代理實讀後保存的原站正文／刊載頁材料，本writer依交接artifact核對，不冒稱親自開頁。姓名搜尋鍵僅本人姓名及已橋接變體；理由、活動、政黨、職稱、媒體、地點、記者、轉貼者及其他人不作搜尋鍵。",
    "lastReviewed": "2026-11-13"
  }),
  record({
    "id": "peace-initiative-20261112-person-e999b3e98eaee6b998",
    "name": "陳鎮湘",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
      "政治／公眾人物"
    ],
    "avoidReasons": [
      "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開。公開具名報導記載陳鎮湘於2026-11-12到場參與「紀念國父誕辰暨兩岸和平倡議大會」。",
    "sources": [
      {
        "title": "樂聯網／蕃新聞 - 關中、丁守中、陳沖等兩百逾人共同發起「兩岸和平倡議」",
        "url": "https://n.yam.com/Article/20261112420341",
        "date": "2026-11-12",
        "note": "記者虞煥榮現場報導攝影，蕃新聞刊載樂聯網稿，2026-11-12 17:45發布、19:15更新。現場報導正文具名列陳鎮湘於同場參與，僅取到場事實，不額外擴寫發言內容。"
      }
    ],
    "aiNotes": "personal 僅表示使用者個人選擇，不是司法或犯罪認定。僅記本人的已證參與角色，不把邱進益的十年計畫、2036一國兩制說法或現場口號歸給所有人，也不宣稱每人親口支持同一口號。本次僅核16名到場及2名僅有發起證據者，未取得260人或其他報導總數的完整名冊，不稱全體完成。 來源為研究子代理實讀後保存的原站正文／刊載頁材料，本writer依交接artifact核對，不冒稱親自開頁。姓名搜尋鍵僅本人姓名及已橋接變體；理由、活動、政黨、職稱、媒體、地點、記者、轉貼者及其他人不作搜尋鍵。",
    "lastReviewed": "2026-11-13"
  }),
  record({
    "id": "peace-initiative-20261112-person-e982b1e980b2e79b8a",
    "name": "邱進益",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
      "政治／公眾人物"
    ],
    "avoidReasons": [
      "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開。公開具名報導記載邱進益於2026-11-12到場參與「紀念國父誕辰暨兩岸和平倡議大會」。",
    "sources": [
      {
        "title": "樂聯網／蕃新聞 - 關中、丁守中、陳沖等兩百逾人共同發起「兩岸和平倡議」",
        "url": "https://n.yam.com/Article/20261112420341",
        "date": "2026-11-12",
        "note": "記者虞煥榮現場報導攝影，蕃新聞刊載樂聯網稿，2026-11-12 17:45發布、19:15更新。現場報導正文具名列邱進益於同場參與，僅取到場事實，不額外擴寫發言內容。"
      }
    ],
    "aiNotes": "personal 僅表示使用者個人選擇，不是司法或犯罪認定。僅記本人的已證參與角色，不把邱進益的十年計畫、2036一國兩制說法或現場口號歸給所有人，也不宣稱每人親口支持同一口號。本次僅核16名到場及2名僅有發起證據者，未取得260人或其他報導總數的完整名冊，不稱全體完成。 來源為研究子代理實讀後保存的原站正文／刊載頁材料，本writer依交接artifact核對，不冒稱親自開頁。姓名搜尋鍵僅本人姓名及已橋接變體；理由、活動、政黨、職稱、媒體、地點、記者、轉貼者及其他人不作搜尋鍵。",
    "lastReviewed": "2026-11-13"
  }),
  record({
    "id": "peace-initiative-20261112-person-e590b3e5bf97e68f9a",
    "name": "吳志揚",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
      "政治／公眾人物"
    ],
    "avoidReasons": [
      "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開。公開具名報導記載吳志揚於2026-11-12到場參與「紀念國父誕辰暨兩岸和平倡議大會」。",
    "sources": [
      {
        "title": "中央社 - 關中、丁守中推兩岸和平倡議　反對戰爭與對抗",
        "url": "https://www.cna.com.tw/news/aipl/202611120135.aspx",
        "date": "2026-11-12",
        "note": "劉冠廷2026-11-12 13:08發布、14:02更新的具名報導，支持吳志揚當日參與／到場；只記出席，不將倡議全文或他人發言當成本人逐項表態。"
      }
    ],
    "aiNotes": "personal 僅表示使用者個人選擇，不是司法或犯罪認定。僅記本人的已證參與角色，不把邱進益的十年計畫、2036一國兩制說法或現場口號歸給所有人，也不宣稱每人親口支持同一口號。本次僅核16名到場及2名僅有發起證據者，未取得260人或其他報導總數的完整名冊，不稱全體完成。 來源為研究子代理實讀後保存的原站正文／刊載頁材料，本writer依交接artifact核對，不冒稱親自開頁。姓名搜尋鍵僅本人姓名及已橋接變體；理由、活動、政黨、職稱、媒體、地點、記者、轉貼者及其他人不作搜尋鍵。",
    "lastReviewed": "2026-11-13"
  }),
  record({
    "id": "peace-initiative-20261112-person-e6bd98e7b6ade5a4a7",
    "name": "潘維大",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
      "政治／公眾人物"
    ],
    "avoidReasons": [
      "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開。公開具名報導記載潘維大於2026-11-12到場參與「紀念國父誕辰暨兩岸和平倡議大會」。",
    "sources": [
      {
        "title": "樂聯網／蕃新聞 - 關中、丁守中、陳沖等兩百逾人共同發起「兩岸和平倡議」",
        "url": "https://n.yam.com/Article/20261112420341",
        "date": "2026-11-12",
        "note": "記者虞煥榮現場報導攝影，蕃新聞刊載樂聯網稿，2026-11-12 17:45發布、19:15更新。現場報導正文具名列潘維大於同場參與，僅取到場事實，不額外擴寫發言內容。"
      }
    ],
    "aiNotes": "personal 僅表示使用者個人選擇，不是司法或犯罪認定。僅記本人的已證參與角色，不把邱進益的十年計畫、2036一國兩制說法或現場口號歸給所有人，也不宣稱每人親口支持同一口號。本次僅核16名到場及2名僅有發起證據者，未取得260人或其他報導總數的完整名冊，不稱全體完成。 來源為研究子代理實讀後保存的原站正文／刊載頁材料，本writer依交接artifact核對，不冒稱親自開頁。姓名搜尋鍵僅本人姓名及已橋接變體；理由、活動、政黨、職稱、媒體、地點、記者、轉貼者及其他人不作搜尋鍵。",
    "lastReviewed": "2026-11-13"
  }),
  record({
    "id": "peace-initiative-20261112-person-e69d8ee58b9de5b3af",
    "name": "李勝峯",
    "aliases": [
      "李勝峰"
    ],
    "identifiers": [],
    "country": "",
    "categories": [
      "政治／公眾人物"
    ],
    "avoidReasons": [
      "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開。公開具名報導記載李勝峯於2026-11-12到場參與「紀念國父誕辰暨兩岸和平倡議大會」。",
    "sources": [
      {
        "title": "樂聯網／蕃新聞 - 關中、丁守中、陳沖等兩百逾人共同發起「兩岸和平倡議」",
        "url": "https://n.yam.com/Article/20261112420341",
        "date": "2026-11-12",
        "note": "記者虞煥榮現場報導攝影，蕃新聞刊載樂聯網稿，2026-11-12 17:45發布、19:15更新。現場報導正文具名列李勝峯於同場參與，僅取到場事實，不額外擴寫發言內容。現場稿用「李勝峯」，同場活動預告列「新黨副主席李勝峰」，姓名及角色直接對位；保留原字，僅將李勝峰作同人姓名變體，不增人物。"
      },
      {
        "title": "愛傳媒／蕃新聞 - 兩岸和平倡議大會登場　提4主張、籲共商兩岸最終政治安排",
        "url": "https://n.yam.com/Article/20261112278019",
        "date": "2026-11-12",
        "note": "2026-11-12 09:38發布、09:55更新的活動前預告，列發起人各領域代表「新黨副主席李勝峰」及預定致詞；只作李勝峰／現場稿李勝峯的姓名與角色對位，不能單憑預告證到場。"
      }
    ],
    "aiNotes": "personal 僅表示使用者個人選擇，不是司法或犯罪認定。僅記本人的已證參與角色，不把邱進益的十年計畫、2036一國兩制說法或現場口號歸給所有人，也不宣稱每人親口支持同一口號。本次僅核16名到場及2名僅有發起證據者，未取得260人或其他報導總數的完整名冊，不稱全體完成。 來源為研究子代理實讀後保存的原站正文／刊載頁材料，本writer依交接artifact核對，不冒稱親自開頁。姓名搜尋鍵僅本人姓名及已橋接變體；理由、活動、政黨、職稱、媒體、地點、記者、轉貼者及其他人不作搜尋鍵。",
    "lastReviewed": "2026-11-13"
  }),
  record({
    "id": "peace-initiative-20261112-person-e8b699e9ba97e99bb2",
    "name": "趙麗雲",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
      "政治／公眾人物"
    ],
    "avoidReasons": [
      "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開。公開具名報導記載趙麗雲於2026-11-12到場參與「紀念國父誕辰暨兩岸和平倡議大會」。",
    "sources": [
      {
        "title": "樂聯網／蕃新聞 - 關中、丁守中、陳沖等兩百逾人共同發起「兩岸和平倡議」",
        "url": "https://n.yam.com/Article/20261112420341",
        "date": "2026-11-12",
        "note": "記者虞煥榮現場報導攝影，蕃新聞刊載樂聯網稿，2026-11-12 17:45發布、19:15更新。現場報導正文具名列趙麗雲於同場參與，僅取到場事實，不額外擴寫發言內容。"
      }
    ],
    "aiNotes": "personal 僅表示使用者個人選擇，不是司法或犯罪認定。僅記本人的已證參與角色，不把邱進益的十年計畫、2036一國兩制說法或現場口號歸給所有人，也不宣稱每人親口支持同一口號。本次僅核16名到場及2名僅有發起證據者，未取得260人或其他報導總數的完整名冊，不稱全體完成。 來源為研究子代理實讀後保存的原站正文／刊載頁材料，本writer依交接artifact核對，不冒稱親自開頁。姓名搜尋鍵僅本人姓名及已橋接變體；理由、活動、政黨、職稱、媒體、地點、記者、轉貼者及其他人不作搜尋鍵。",
    "lastReviewed": "2026-11-13"
  }),
  record({
    "id": "peace-initiative-20261112-person-e99bb7e580a9",
    "name": "雷倩",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
      "政治／公眾人物"
    ],
    "avoidReasons": [
      "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開。公開具名報導記載雷倩於2026-11-12到場參與「紀念國父誕辰暨兩岸和平倡議大會」。",
    "sources": [
      {
        "title": "中央社 - 關中、丁守中推兩岸和平倡議　反對戰爭與對抗",
        "url": "https://www.cna.com.tw/news/aipl/202611120135.aspx",
        "date": "2026-11-12",
        "note": "劉冠廷2026-11-12 13:08發布、14:02更新的具名報導，支持雷倩當日參與／到場；只記出席，不將倡議全文或他人發言當成本人逐項表態。"
      }
    ],
    "aiNotes": "personal 僅表示使用者個人選擇，不是司法或犯罪認定。僅記本人的已證參與角色，不把邱進益的十年計畫、2036一國兩制說法或現場口號歸給所有人，也不宣稱每人親口支持同一口號。本次僅核16名到場及2名僅有發起證據者，未取得260人或其他報導總數的完整名冊，不稱全體完成。 來源為研究子代理實讀後保存的原站正文／刊載頁材料，本writer依交接artifact核對，不冒稱親自開頁。姓名搜尋鍵僅本人姓名及已橋接變體；理由、活動、政黨、職稱、媒體、地點、記者、轉貼者及其他人不作搜尋鍵。",
    "lastReviewed": "2026-11-13"
  }),
  record({
    "id": "peace-initiative-20261112-person-e89887e980b2e5bcb7",
    "name": "蘇進強",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
      "政治／公眾人物"
    ],
    "avoidReasons": [
      "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開。公開具名報導記載蘇進強於2026-11-12到場參與「紀念國父誕辰暨兩岸和平倡議大會」。",
    "sources": [
      {
        "title": "Newtalk新聞 - 逾280學者連署兩岸和平倡議籲重啟兩岸對話 王金平、丁渝洲等大咖也到場",
        "url": "https://newtalk.tw/news/view/2026-11-12/1070669",
        "date": "2026-11-12",
        "note": "李宣萱2026-11-12 12:37現場報導，正文具名列蘇進強出席／在場；僅據此記到場，不推定每人親口支持相同口號或他人的政治方案。"
      }
    ],
    "aiNotes": "personal 僅表示使用者個人選擇，不是司法或犯罪認定。僅記本人的已證參與角色，不把邱進益的十年計畫、2036一國兩制說法或現場口號歸給所有人，也不宣稱每人親口支持同一口號。本次僅核16名到場及2名僅有發起證據者，未取得260人或其他報導總數的完整名冊，不稱全體完成。 來源為研究子代理實讀後保存的原站正文／刊載頁材料，本writer依交接artifact核對，不冒稱親自開頁。姓名搜尋鍵僅本人姓名及已橋接變體；理由、活動、政黨、職稱、媒體、地點、記者、轉貼者及其他人不作搜尋鍵。",
    "lastReviewed": "2026-11-13"
  }),
  record({
    "id": "peace-initiative-20261112-person-e4b881e6b89de6b4b2",
    "name": "丁渝洲",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
      "政治／公眾人物"
    ],
    "avoidReasons": [
      "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開。公開具名報導記載丁渝洲於2026-11-12到場參與「紀念國父誕辰暨兩岸和平倡議大會」。",
    "sources": [
      {
        "title": "Newtalk新聞 - 逾280學者連署兩岸和平倡議籲重啟兩岸對話 王金平、丁渝洲等大咖也到場",
        "url": "https://newtalk.tw/news/view/2026-11-12/1070669",
        "date": "2026-11-12",
        "note": "李宣萱2026-11-12 12:37現場報導，正文具名列丁渝洲出席／在場；僅據此記到場，不推定每人親口支持相同口號或他人的政治方案。"
      }
    ],
    "aiNotes": "personal 僅表示使用者個人選擇，不是司法或犯罪認定。僅記本人的已證參與角色，不把邱進益的十年計畫、2036一國兩制說法或現場口號歸給所有人，也不宣稱每人親口支持同一口號。本次僅核16名到場及2名僅有發起證據者，未取得260人或其他報導總數的完整名冊，不稱全體完成。 來源為研究子代理實讀後保存的原站正文／刊載頁材料，本writer依交接artifact核對，不冒稱親自開頁。姓名搜尋鍵僅本人姓名及已橋接變體；理由、活動、政黨、職稱、媒體、地點、記者、轉貼者及其他人不作搜尋鍵。",
    "lastReviewed": "2026-11-13"
  }),
  record({
    "id": "peace-initiative-20261112-person-e6af9be6b2bbe59c8b",
    "name": "毛治國",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
      "政治／公眾人物"
    ],
    "avoidReasons": [
      "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開"
    ],
    "confidence": "low",
    "status": "personal",
    "summary": "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開。2026-11-10中評社報導將毛治國列為「兩岸和平倡議」共同發起者；未核本人簽署或2026-11-12出席。",
    "sources": [
      {
        "title": "台灣中評網 - 台260位專家學者連署發起兩岸和平倡議",
        "url": "https://www.crntt.tw/doc/docDetailCreate.jsp?coluid=46&docid=160287097&kindid=0",
        "date": "2026-11-10",
        "note": "中評社台北2026-11-10 11:03:36報導列前行政院長毛治國與丁守中等共同發起兩岸和平倡議。這是該報導列名，非獨立取得本人簽署或官方完整名冊；未核本人簽署或2026-11-12出席，不採同文政治評論作本人發言。"
      }
    ],
    "aiNotes": "personal 僅表示使用者個人選擇，不是司法或犯罪認定。僅記本人的已證參與角色，不把邱進益的十年計畫、2036一國兩制說法或現場口號歸給所有人，也不宣稱每人親口支持同一口號。本次僅核16名到場及2名僅有發起證據者，未取得260人或其他報導總數的完整名冊，不稱全體完成。 來源為研究子代理實讀後保存的原站正文／刊載頁材料，本writer依交接artifact核對，不冒稱親自開頁。姓名搜尋鍵僅本人姓名及已橋接變體；理由、活動、政黨、職稱、媒體、地點、記者、轉貼者及其他人不作搜尋鍵。",
    "lastReviewed": "2026-11-13"
  }),
  record({
    "id": "peace-initiative-20261112-person-e5b8a5e58c96e6b091",
    "name": "帥化民",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
      "政治／公眾人物"
    ],
    "avoidReasons": [
      "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開"
    ],
    "confidence": "low",
    "status": "personal",
    "summary": "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開。2026-11-12受邀媒體長直播的公開AI字幕、說明欄發言流程與畫面職銜交叉對位，支持帥化民當日到場並實際發言；原活動前預告另列其為發起人各領域代表及預定致詞者。",
    "sources": [
      {
        "title": "愛傳媒／蕃新聞 - 兩岸和平倡議大會登場　提4主張、籲共商兩岸最終政治安排",
        "url": "https://n.yam.com/Article/20261112278019",
        "date": "2026-11-12",
        "note": "2026-11-12 09:38發布、09:55更新，正文稱今日10點將舉行成立大會，為活動前預告；列「發起人各領域代表」帥化民及預定致詞。只能證被列發起代表和預定致詞，未證2026-11-12實際到場或致詞。"
      },
      {
        "title": "蘇恆政經觀察／台灣關鍵論壇 - 兩岸和平倡議大會現場長直播（帥化民發言段）",
        "url": "https://www.youtube.com/watch?v=Js4t4GJxAUE&t=5859s",
        "date": "2026-11-12",
        "note": "研究子代理實讀原片metadata與926段公開轉錄稿，另下載原媒體及1080p指定片段抽幀視讀；writer讀回保存的報告、metadata及字幕，未親自開頁或聽原音。發布者為蘇恆政經觀察／台灣關鍵論壇，說明欄自載野禮傳媒受邀直播，非主辦者官方名冊。字幕明載AI生成，1:37:39將姓名誤作「帥化武」；以說明欄流程明列帥化民理事長，對位1:37:48主持介紹及畫面可讀的前立委／國防管理學院院長／國家安全促進協會理事長職銜。1:37:55接續發言至1:42:51主持感謝帥將軍，抽樣畫面可見站立持麥，合併支持本人實際發言／到場。投影片姓名標題不在取景內，不稱畫面直接讀到姓名；未辨識人臉、未做原音聽證，不把字幕錯字列為別名。只採角色事實，不擴張具體政治表態或全員出席。"
      }
    ],
    "aiNotes": "personal 僅表示使用者個人選擇，不是司法或犯罪認定。僅補強帥化民於2026-11-12本場大會實際發言／到場，不把邱進益的十年計畫、2036一國兩制說法或現場口號歸給本人，也不宣稱每人親口支持同一口號。原愛傳媒來源保留活動前預告性質；實際角色依新增長直播的metadata、公開AI字幕、可見職銜及流程合併對位，不以預告單獨證明到場。字幕「帥化武」為錯字，不作alias；未聽原音、不辨臉，confidence仍維持low。既有18名收錄對象中17名已核到場，毛治國仍僅有發起相關證據、未核到場；未取得260人、逾280人或另稱278人的完整名冊，不稱全體完成。來源為研究子代理實讀後保存材料，本writer依交接artifact核對，不冒稱親自開頁。姓名搜尋鍵僅本人原有姓名；理由、活動、政黨、職稱、媒體、地點、記者、轉貼者、字幕錯字及其他人不作搜尋鍵。",
    "lastReviewed": "2026-11-13"
  }),
  {
    id: "lo-ta-yu-parenthood-remarks-personal-20261111",
    name: "羅大佑",
    aliases: ["罗大佑"],
    identifiers: [],
    country: "",
    categories: ["人物／藝文"],
    avoidReasons: ["使用者不接受以有無子女評斷是否關心下一代的發言，選擇個人避開"],
    confidence: "medium",
    status: "personal",
    lastReviewed: "2026-11-11",
    summary: "使用者不接受羅大佑以有無子女評斷政治人物是否關心下一代，明確選擇個人避開。聯合報2026年11月10日報導，他在唐湘龍主持的飛碟早餐談到蔡英文、蕭美琴、陳菊沒有子女及賴清德兒子赴美後，對比自己有子女，表示這些人對下一代想得較少。範圍僅羅大佑本人與本次發言，不延伸其他人、機構或法律責任。",
    sources: [
      source(
        "羅大佑酸料不夠的人才拿補助！扯蔡英文沒子女：對下一代不會想太多",
        "https://stars.udn.com/star/story/10091/9869971",
        "2026-11-10",
        "聯合報記者林士傑／即時報導，頁面發布時間18:43；主控已透過browser DOM實讀正文並保存必要節錄。報導直接引述他將自己有子女、較關心下一代，與前述政治人物作對比。此來源是具名媒體引述，不冒稱主控完成原音聽打；新聞支持的是沒有子女相關表達，不能擴寫成他逐字宣稱陳菊沒有結婚。未納入同篇其他政治指控、補助爭議或其他報導內容。",
      ),
      source(
        "【我不是喜歡羅大佑！我是尊敬！】專訪：音樂教父｜羅大佑 2026.11.10《飛碟早餐 唐湘龍時間》",
        "https://player.soundon.fm/p/6450f257-c5c6-4421-9ab8-6f05df5f4e56/episodes/54e6d8a5-0f5e-4d99-a9f0-81cafb986743",
        "2026-11-10",
        "飛碟聯播網／飛碟電台自行發布的單集；主控實讀官方播放器標題、發布者、日期及主持人，並與Apple Podcasts同一集資訊核對。只支持原始訪談的身分與單集來源，不作爭議段落的獨立逐字驗證；尚未定位原音秒數、取得字幕或完成聽證。未核的YouTube候選不作來源。",
      ),
    ],
    aiNotes: "2026-11-11使用者在取得相關具名報導引述與原始節目連結後明示避雷。personal是使用者對本次表達的價值選擇，非違法、犯罪、動機或歧視的司法認定。只以羅大佑及繁簡姓名變體搜尋；蔡英文、蕭美琴、陳菊、賴清德、唐湘龍、節目、媒體、婚育或下一代等不作本卡實體鍵，也不連帶其親友、機構或其他合作對象。未收錄圖卡關於陳菊未婚原因、死刑、遺書或受難經歷的說法，依使用者要求不延伸查證。未完成後續更正／道歉全網掃描，不宣稱從未道歉；媒體引述與原音尚未逐段聽證的界線分開保留。原圖僅私有雜湊，不公開截圖、頭像或無關回覆。",
  },
  {
    id: "licing-editor-personal-20261110",
    name: "李青",
    aliases: ["licing.editor"],
    identifiers: [],
    country: "",
    categories: ["人物／社群帳號"],
    avoidReasons: ["使用者看本次圖片線索後，明示個人避開圖示剪輯帳號"],
    confidence: "low",
    status: "personal",
    lastReviewed: "2026-11-10",
    summary: "使用者看本次圖片線索後，明示個人避開李青／licing.editor剪輯帳號。第一方作品網站僅支撐李青及短影音剪輯身分的自述；另一圖回覆尚未完成同人及原帖核對，不能歸屬本人。範圍不擴及客戶、VTubers、發問者、合作者或同名者。",
    sources: [
      source(
        "使用者明示個人避開／可見profile截圖",
        "",
        "2026-11-10",
        "使用者在知悉圖片帳號尚未完成同人橋接後，明示『不用 直接避雷』；只支持個人避開圖示李青／licing.editor帳號，不證明另一圖回覆出自本人。李青僅為公開顯示名，不是真名認證。第一張原圖SHA-256：77ae580ebe7a625a17ad30660ec7a83b410e8a46e33c173638df0135e05e03e4；僅供私有原圖完整性核對，不公開原圖或裁圖，不保存聯絡資訊及無關個資。",
      ),
      source(
        "首頁｜李青 Riaoi 短影音剪輯師",
        "https://licingeditor.netlify.app/",
        "查核日 2026-11-10",
        "先前research子代理透過browser實讀網站；主控從已完成工具log讀回title與部分正文，可見LICING、李青、VTUBER短影音剪輯師及剪輯經驗自述。本來源只支持公開顯示名與短影音剪輯身分的第一方自述，不代表其本人是VTuber；未完整核對作品、社群連結、發言或資格，也不支撐另一圖回覆歸屬、法律定性或言論意圖。",
      ),
    ],
    aiNotes: "僅收第一張圖的李青／licing.editor帳號；公開顯示名不是真名認證。personal為使用者選擇，low保留來源及同人核對限制；不合併另一圖回覆帳號、不另建第二卡，不將未橋接回覆或其意圖與法律評價歸於本人。只用姓名及handle搜尋，不以職業、作品網站、理由或其他人作搜尋鍵。依使用者指示停止研究，不擴及客戶、VTubers、發問者、合作者或同名者。",
  },
  {
    id: "lin-chu-chuan-pushing-microphone-personal-20261110",
    name: "林主全",
    aliases: [],
    identifiers: [],
    country: "",
    categories: ["政治／公眾人物"],
    avoidReasons: ["使用者個人避開", "不接受媒體所載推擠住戶、搶麥阻止反映問題"],
    confidence: "medium",
    status: "personal",
    summary: "使用者因媒體所載林主全推擠住戶、搶麥阻止反映問題而指定只將林主全本人列入個人避雷。東森新聞報導2026年11月7日上午台中大里中新里競總成立活動，女住戶指舞台、帳篷擋住社區大門及車道而上台抗議，並明述穿民政顧問背心男子搶麥過程推了女子一把，具名為林主全；TVBS同一事件報導對推人採疑似措辭。本筆未獨立查核路權或申請內容。民政顧問僅為媒體所載職稱，未證官方聘任、現職公務員或黨籍；這是個人避雷，不是犯罪、定讞或前科紀錄，不擴及其他人、政黨、合照者或同名者。",
    sources: [
      source(
        "東森新聞－里長候選人總部成立 女突衝台搶麥開嗆",
        "https://m3.news.ebc.net.tw/news/politics/579841",
        "2026-11-09",
        "署名東森新聞，頁面未列個別記者；發布2026-11-09 14:25（UTC+8）。讀取者主控已實讀正文，writer依source-packet.json讀回，不冒稱writer親開原頁。報導具名橋接林主全與搶麥行為，明述過程推了女子一把，並載事後道歉；道歉不作減免個人避雷的理由。路權及申請內容未獨立查核。媒體身分描述不證官方聘任、現職公務員或黨籍；完整原串／原片未取得，未作完整影像驗證。",
      ),
      source(
        "TVBS－影音／里長競總成立大會搭舞台造勢　白衣女「衝台搶麥」怒控擋路遭推",
        "https://news.tvbs.com.tw/local/4048082",
        "2026-11-09",
        "記者羅喬薰；責任編輯新聞中心；發布2026-11-09 18:06、更新23:19（UTC+8）。讀取者主控已實讀正文，writer依source-packet.json讀回。具名橋接民政顧問林主全與11月7日活動的制止、搶麥行為，對推人採疑似措辭，不與東森明述推一把混為兩家均確定推人。報導有載事後道歉，不作減免個人避雷的理由；路權及申請內容未獨立查核。完整原串／原片未取得，不推定犯罪、傷害成立、有罪定讞或前科。",
      ),
    ],
    aiNotes: "只限媒體具名之林主全本人；姓名為唯一搜尋鍵，aliases／identifiers／country空，不加入職稱、地名、事件、媒體、理由、政黨或他人姓名。依使用者指示不在摘要重述自我辯解，不將使用者不採信升為已客觀證實說謊；保留東森明述推一把與TVBS疑似推人的措辭差異，來源註記極短記錄報導有載事後道歉，不作減免個人避雷的理由。路權未獨立查核；未取得官方聘任資料、黨籍資料、完整原串或完整原片，不新增政黨或司法分類，不外推合照者、活動他人或同名者。這不是犯罪、定讞或前科紀錄。原圖含無關資訊，只私有保留雜湊，不複製或公開圖像，不新增public-evidence。",
    lastReviewed: "2026-11-10",
  },
  record({
    id: "chen-chu-yin-public-identity-election-personal-20261107",
    name: "陳竹音",
    aliases: ["陈竹音"],
    identifiers: [],
    country: "",
    categories: ["政治／公眾人物", "政黨／勞動黨"],
    avoidReasons: ["使用者個人避開", "使用者不接受其公開中國認同及曾表明申請中國戶籍、放棄台灣健保的立場"],
    confidence: "medium",
    status: "personal",
    summary:
      "使用者依本次圖片線索，因不接受陳竹音公開中國認同及曾表明申請中國戶籍、放棄台灣健保的立場，指定陳竹音本人個人避開。TVBS廖子盼2022-02-07報導轉引其當日微博申請大陸戶籍、放棄台灣健保的表態；2026-09-16陳竹音署名投書亦公開表示中國認同及依中華民國身分、法律參選。鏡新聞2026-09-07報導她以勞動黨身分登記參選新北市第11選區（汐止、金山、萬里），這是該報導時點的參選資訊，不表示本輪已取得選委會名冊或資格審定。保留必要後續：鏡新聞載她否認曾領中國居民身分證或實際取得中國戶籍；公視同日受訪亦載她承認過去有該發言，但稱後來沒有申請。上述均為公開表態及媒體所載本人說法，本輪未取得國籍、戶籍、健保或候選資格行政資料，不寫成已入籍、已退出健保、已領居民身分證、已被註銷台灣戶籍或不具參選資格。本人署名投書另否認中共代理人及接受指揮、委託或資助；本卡不作這些指控的認定。只限本人，不新增政黨其他成員、家人、轉貼者或留言者。",
    sources: [
      source(
        "TVBS－昔翻臉劉樂妍！陳竹音宣布「放棄健保」入籍大陸：我的驕傲",
        "https://news.tvbs.com.tw/entertainment/1709843",
        "2022-02-07 23:15發布；2022-02-08 12:15更新（UTC+8）",
        "編輯廖子盼具名報導。研究者及主控均實際讀原站正文、署名與發布／更新時間；本卡只採2022-02-07微博表態的媒體引述，表示其曾公開宣稱著手申請大陸戶籍、放棄台灣健保及中國認同，不將標題簡寫解讀成行政手續已辦成。微博原帖本輪未取得；家庭、其他藝人及旁支經歷全數不採，也不由文內居住證轉述推定取得居民身分證或國籍。",
      ),
      source(
        "鏡新聞－昔喊「入籍中國」如今選新北議員　陳竹音澄清：想過不等於已取得",
        "https://www.mnews.tw/story/20260907nm012",
        "2026-09-07 11:04（UTC+8）",
        "記者曹嘉琪具名報導。研究者實讀正文；主控另直接讀該頁導言、時間並讀回研究必要節錄。報導載勞動黨、新北市第11選區（汐止、金山、萬里）登記參選，並醒目保留本人澄清未領中國居民身分證、未實際取得中國戶籍，以及希望取得與法律上已取得不同。政黨分類只依此來源時點，不保證即時或未來黨籍，不倒推2022年表態時黨籍，不表示其他黨員責任或資格已審定。未定位使用者截圖那一支鏡新聞影音，不能把本篇冒充同一支原片。",
      ),
      source(
        "自由評論網－陳竹音署名投書：回應〈「陳竹音，妳是否為中共代理人？」——這是質問，不是定罪〉",
        "https://talk.ltn.com.tw/article/breakingnews/5575483",
        "2026-09-16 13:30（UTC+8）",
        "頁面以『◎陳竹音』署名；研究者及主控均實讀正文。只支持其公開中國認同、承認曾希望取得中國身分，以及自述使用中華民國身分依法參選的立場；同時保留她否認中共代理人、指揮、委託或資助，以及未有中國居民身分證、護照的說法。這是署名自述／答辯，不是本專案獨立證明行政身分或相關指控成立／不成立；不將她的憲政解釋改寫為本專案法律結論。",
      ),
      source(
        "公視新聞－九合一大選1.9萬人完成登記 26參選人具陸配身分",
        "https://news.pts.org.tw/article/825844",
        "2026-09-07 13:16發布；14:31更新（UTC+8）",
        "呂玠鋆、謝其文具名綜合報導，研究者及主控均實讀正文。只採陳竹音本人受訪承認過去有相關發言、但稱後來沒有申請的必要後續，以及媒體所載新北市第11選區登記資訊；不把她對所在省政策的說明當已獨立核實。報導中的陸配統計及其他參選人不是她的身分類別證明或本卡目標，中選會受訪表示依法審查也不是本輪已取得資格審定結果。",
      ),
    ],
    aiNotes:
      "持續避雷收件中的無文字圖片承接personal授權，只新增陳竹音獨立卡；不因入籍或健保行政缺口否定使用者對已核公開立場的個人選擇。來源以具名媒體及本人署名投書支撐，歷史表態與2026否認已取得／稱未申請的後續並列，不把入籍意願、台灣居民居住證、社保卡、居民身分證或護照混為一談。未取得官方名冊／資格裁定，不展開無關國籍法律程序，也不稱目前仍未審定；只明示本輪未取得。中國認同及申請意願為核心理由；不認定中共代理、受資助、違法參選或隱藏動機。只以陳竹音及繁簡同名陈竹音作搜尋鍵，country／identifiers空；政黨、選區、地名、職業、健保、入籍、媒體與其他人名均不作alias。政黨分類僅來源2026-09-07時點，不代表即時黨籍或政黨責任。原圖只核SHA-256，第三方文字裁圖私存profile且不公開；截圖原串及內嵌原片未定位，不把轉貼者文字當本人逐字發言，不保存無關留言、新聞人物照片或網球內容。本輪沒有重啟既暫停的司法任務或任何排程。",
    lastReviewed: "2026-11-07",
  }),
  record({
    id: "hung-sheng-hsiang-stamp888888-personal-20261106",
    name: "洪聖翔",
    aliases: ["stamp888888"],
    identifiers: [],
    country: "",
    categories: ["人物／社群帳號"],
    avoidReasons: ["使用者個人避開", "使用者不接受本次貼文將政治支持、輕生與救護情境連用的表達"],
    confidence: "medium",
    status: "personal",
    summary:
      "使用者依本次公開貼文的表達，指定顯示姓名洪聖翔、帳號stamp888888的本人／公開帳號個人避開；核心理由是使用者不接受其將政治支持、輕生與救護情境連用，認為具有嘲諷意味。公開profile呈現該姓名與handle，只橋接帳號自我呈現，不認證法定身分、帳號控制權、職稱或履歷。帳號於2026-11-05 22:18:57（台北）發表緊急通知，對拿到洋流帶者提及1128當晚、親友關懷、輕生與救護情境；同串22:58:08續文為『支持沈伯洋按這裡』。2026-11-06 13:22:15另有作者補充，談抗壓、親友陪伴、信心及行車安全，保留這些上下文，不把全部文字改寫為已證實鼓動自傷或威脅。洋流帶具體指涉、1128年份及真實傷害事件均未核；不推定作者意圖、黨籍、支持對象、違法或犯罪。有限未登入視野未見明確道歉或撤回，不等於從未道歉。範圍只限本帳號所呈現的洪聖翔，不連帶房仲品牌、機構、同名他人、沈伯洋或任何支持者。",
    sources: [
      source(
        "Threads－洪聖翔／stamp888888公開profile",
        "https://www.threads.com/@stamp888888",
        "查核日2026-11-06；簡介發布／修改時間未核",
        "研究者實際讀取未登入公開DOM，並保存僅含洪聖翔與stamp888888的必要文字，主控讀回該artifact；只支持同頁姓名與handle自我呈現。藍勾不當法定身分、控制權或履歷認證；不收電話、LINE、學經歷或房仲／軍職主張，不把這些自述關聯機構納入避雷。",
      ),
      source(
        "Threads－stamp888888緊急通知原帖（自傷情境不重現具體措辭）",
        "https://www.threads.com/@stamp888888/post/DfXOtJuI6KY",
        "2026-11-05 22:18:57（UTC+8）；UTC 2026-11-05T14:18:57.000Z",
        "研究者從真實a[href]定位原帖並讀取完整正文，主控亦直接開啟原頁讀取正文及time[datetime]。原帖與使用者截圖核心文字相符，涉及1128當晚、親友關懷、輕生與救護情境；不重現自傷具體措辭。只證此公開表達，不證實任何傷害、洋流帶指涉、1128年份、行為意圖或法律責任；截圖1/2不是原頁可見徽記，串接關係由原帖與續文實際連結對讀。",
      ),
      source(
        "Threads－stamp888888同串續文：支持沈伯洋按這裡",
        "https://www.threads.com/@stamp888888/post/DfXTMOco26q",
        "2026-11-05 22:58:08（UTC+8）；UTC 2026-11-05T14:58:08.000Z",
        "研究者與主控均實際讀取續文頁正文及time[datetime]，必要完整短句為『支持沈伯洋按這裡』；研究者核對與前文的真實href串接。只作本次文字的政治語境，不認定作者真實支持或反對對象、點擊後結果，不將沈伯洋或支持者納為本卡目標。",
      ),
      source(
        "Threads－stamp888888後續補充：抗壓、陪伴與行車安全",
        "https://www.threads.com/@stamp888888/post/DfY2FLpI5bB",
        "2026-11-06 13:22:15（UTC+8）；UTC 2026-11-06T05:22:15.000Z",
        "研究者與主控均實際讀取作者後續文字及時間；內容談抗壓、請親友陪伴、信心及當選之夜行車安全。保留原作者的關懷／安全措辭，不當成已道歉、已撤回或完整澄清，也不把有限可見回覆推為從未道歉。頁面存在登入查看更多回覆限制，未遍歷全部回覆及編輯／刪文歷史。",
      ),
    ],
    aiNotes:
      "使用者明示『避雷』，只建立姓名／帳號對應的最小personal／medium；評價是使用者對本次文字表達的個人選擇，不是客觀違法、心理狀態、鼓動自傷或已發生傷害的認定。原帖、續文及後續補充均經研究者live DOM核對，主控另直接讀取三原頁與時間；profile姓名橋接由研究者保存的必要文字artifact讀回，不冒稱主控已直接開啟profile。不猜洋流帶指涉或1128年份，不把其自介房仲／軍職背景擴為機構責任，不擴查整人爭議。只以洪聖翔和stamp888888作搜尋鍵；理由詞、沈伯洋、洋流、1128、救護車、職稱、房仲品牌、電話與LINE皆不入搜尋欄。原圖含聯絡資料，僅核SHA-256、不複製原圖，必要帳號及主文裁圖去除整段自介後私存當前profile task，保留原生RGBA像素／檔案雜湊且不公開，不改public-evidence。",
    lastReviewed: "2026-11-06",
  }),
  record({
    id: "chen-sheng-election-comments-personal-20261106",
    name: "陳昇",
    aliases: [],
    identifiers: [],
    country: "",
    categories: ["媒體／娛樂／公眾人物"],
    avoidReasons: ["使用者個人避開", "使用者不接受本次言論所呈現的政治冷感與公共責任態度"],
    confidence: "medium",
    status: "personal",
    summary:
      "使用者因不接受歌手陳昇本次言論所呈現的政治冷感與公共責任態度，指定陳昇本人個人避開。中央社王心妤2026-11-04具名報導，陳昇在跨年演唱會記者會及會後受訪時自述從未投票，提及曾看好的候選人過幾年後令他失望，且會自我提醒少說話；同篇亦記錄他抱怨選舉造勢提早半年至一年展開、聲音吵鬧，以及選後看板、旗幟無人處理，並感嘆疲憊、想逃離。保留這些造勢與善後脈絡，不將抱怨一概改寫為反民主。『從未投票』只是媒體所載本人自述，未獨立核實終生投票紀錄；自我提醒少說話不等同自稱沒有政治立場。這是使用者的個人價值判斷，不推定其實際選票、黨籍、支持對象、隱藏動機、違法或已決定離台。範圍僅陳昇本人，不擴及樂團成員、家人、公司、活動或轉貼者。",
    sources: [
      source(
        "中央社－陳昇跨年開唱陪粉絲 自稱不談政治「世界不缺我的聲音」",
        "https://www.cna.com.tw/news/amov/202611040256.aspx",
        "2026-11-04 17:13發布；18:46更新（UTC+8）；查核日2026-11-06",
        "記者王心妤具名記者會報導。主控以驗證憑證鏈及主機名稱的HTTPS直接取得並閱讀原站正文，日期及署名對位；研究代理亦獨立取得正文。只支持2026-11-04本人受訪自述、失望理由、自我提醒少說話，以及對提早造勢、吵鬧和選後看板／旗幟善後的抱怨；不認證其一生投票史或逐地驗證選後環境。未取得完整原始影音，不當逐字實錄或完整政治立場證明。",
      ),
    ],
    aiNotes:
      "使用者提供ETtoday圖卡明示『避雷』後要求補處理漏接訊息；本卡依可歸屬的中央社具名正文建立最小personal／medium，沒有將圖卡、外層Threads評論或留言當成陳昇原話。核心個人理由為使用者不接受本次政治冷感及公共責任態度；不冒稱本人自稱沒有政治立場、不推定支持政黨、不擴查其他爭議。主控實際讀取中央社正文；研究代理另讀ETtoday，但本卡不依未由主控重現的ETtoday細節擴張理由。medium是媒體支持窄幅受訪言論的證據層級，不是違法或隱藏立場的機率。搜尋僅穩定藝名陳昇，aliases、identifiers及country留空；不把政黨、節目、活動、造勢、投票、評論者或來源機關變成搜尋鍵。原圖只於amagi-line內部保存及核SHA-256，不公開照片、裁圖或新聞全文；未全面查遍後續回應，不宣稱從未澄清或更正。",
    lastReviewed: "2026-11-06",
  }),
  record({
    id: "liao-yi-kun-personal-election-20261029",
    name: "廖宜琨",
    aliases: [], identifiers: [], country: "台灣",
    categories: ["政治／公眾人物"],
    avoidReasons: ["使用者個人避開", "使用者依本次涉賄選報導個人避開"],
    confidence: "medium", status: "personal",
    summary: "使用者就本次新聞指定廖宜琨本人個人避開。中央社2026-10-29晚間報導，其疑涉免費磨菜刀、餐會賄選案，新北地院裁定50萬元交保，限制住居、出境及出海；本人表示這些是長期常態性服務活動，尊重司法並相信司法會還他清白。這是涉案報導與程序，不是犯罪已證或有罪定讞。",
    sources: [
      source("公視新聞－宜蘭正神名黨宴請選民涉賄選 黨主席訊後15萬元交保", "https://news.pts.org.tw/article/833430", "2026-10-29", "陳冠勳、林敬倫具名報導廖宜琨涉免費磨菜刀、餐會賄選及檢方聲押。此為較早程序；較晚中央社報導已裁定交保，不可寫成仍羈押。"),
      source("中央社－提供磨菜刀涉賄選50萬交保　新北議員廖宜琨：常態性活動", "https://www.cna.com.tw/news/asoc/202610290346.aspx", "2026-10-29", "曹亞沿、黃旭昇具名報導，20:21更新版本記錄新北地院裁定廖宜琨50萬元交保，限制住居、出境及出海；本人稱長期常態性活動、秉持服務精神，相信司法會還清白。採此較晚程序，不沿用公視較早聲押文字為現況；報導不等於有罪判決。"),
    ],
    aiNotes: "僅本次案與本人personal，不擴及其他候選人、政黨或服務處成員。研究代理以Python urllib取得正文，writer親讀保存report與兩篇正文並核SHA-256，未自行直接open；medium只指具名媒體支持所列窄幅事實，不是有罪機率。保留本人常態服務及清白說法；沒有核實定讞。搜尋只放本人姓名，不納職稱、其他人、政黨、磨菜刀或賄選。",
    lastReviewed: "2026-10-30",
  }),
  record({
    id: "hsu-chia-hao-personal-election-20261029",
    name: "許家豪",
    aliases: [], identifiers: [], country: "台灣",
    categories: ["政治／公眾人物"],
    avoidReasons: ["使用者個人避開", "使用者依本次涉賄選報導個人避開"],
    confidence: "medium", status: "personal",
    summary: "使用者就本次新聞指定許家豪本人個人避開。公視2026-10-29具名報導其為廖宜琨服務處主任，涉本次賄選案遭檢方聲押禁見。中央社同日晚間報導同案服務處主任許男經法院裁定10萬元交保、限制住居；該篇僅列姓氏，以同案同職角色對讀，未獨立具名橋接許家豪，不將較早聲押寫成仍遭羈押。這是涉案報導，不是犯罪已證或有罪定讞。",
    sources: [
      source("公視新聞－宜蘭正神名黨宴請選民涉賄選 黨主席訊後15萬元交保", "https://news.pts.org.tw/article/833430", "2026-10-29", "陳冠勳、林敬倫具名報導明列廖宜琨及其服務處主任許家豪訊後遭檢方聲押禁見；此為具名身分及較早偵查程序證據，不是法院已裁定羈押。"),
      source("中央社－提供磨菜刀涉賄選50萬交保　新北議員廖宜琨：常態性活動", "https://www.cna.com.tw/news/asoc/202610290346.aspx", "2026-10-29", "曹亞沿、黃旭昇具名報導同案服務處主任許男10萬元交保、限制住居。正文只稱許男，未具許家豪全名；僅以同案同職角色對讀較晚程序，不冒稱中央社具名證實許家豪已交保，也不聲稱本人仍羈押。"),
    ],
    aiNotes: "具名可歸屬身分由公視支持；中央社許男與公視許家豪之間仍有全名橋接缺口，較晚程序只作同案同職對讀，不能稱完全獨立核身。研究代理以Python urllib取文，writer親讀report及兩正文並核SHA-256，未自行直接open。medium只採具名公視窄幅事實，並非有罪機率；未查定讞，不擴其他人。搜尋只用許家豪，不以許男、廖宜琨、主任、賄選為alias或identifier。",
    lastReviewed: "2026-10-30",
  }),
  record({
    id: "hsu-jung-te-personal-election-20261029",
    name: "許榮德",
    aliases: [], identifiers: [], country: "台灣",
    categories: ["政治／公眾人物"],
    avoidReasons: ["使用者個人避開", "使用者依本次餐會涉賄選報導個人避開"],
    confidence: "medium", status: "personal",
    summary: "使用者就本次新聞指定許榮德本人個人避開。公視與中央社2026-10-29報導正神名黨餐會涉賄選案，主席許榮德訊後15萬元交保。此為涉案報導與偵查程序，不是犯罪已證或有罪定讞，不推定其他黨員涉案。",
    sources: [
      source("公視新聞－宜蘭正神名黨宴請選民涉賄選 黨主席訊後15萬元交保", "https://news.pts.org.tw/article/833430", "2026-10-29", "陳冠勳、林敬倫具名報導正神名黨餐會涉賄選，主席許榮德訊後15萬元交保。只支持本次案所載角色、指控與程序，不證定罪。"),
      source("中央社－涉嫌餐會期約賄選　正神名黨主席與3參選人交保", "https://www.cna.com.tw/news/aloc/202610290234.aspx", "2026-10-29", "沈如峰具名報導正神名黨遭檢舉涉嫌假借餐會賄選，黨主席許榮德15萬元交保。此篇有具主席全名；非有罪判決或其他黨員的共同責任認定。"),
    ],
    aiNotes: "本次僅許榮德本人personal／medium，政黨與另三候選人各獨立卡、互不alias。研究代理Python urllib取文，writer親讀report及兩正文並核SHA-256，未自行直接open；媒體所載交保不等於犯罪已證，未核定讞，不擴其他案。搜尋只放本人姓名，不納黨名、主席、其他人或案件詞。",
    lastReviewed: "2026-10-30",
  }),
  record({
    id: "ho-chia-hsin-personal-election-20261029",
    name: "何加忻",
    aliases: [], identifiers: [], country: "台灣",
    categories: ["政治／公眾人物"],
    avoidReasons: ["使用者個人避開", "使用者依本次餐會涉賄選報導個人避開"],
    confidence: "medium", status: "personal",
    summary: "使用者就本次新聞指定何加忻本人個人避開。公視2026-10-29具名列其為正神名黨提名宜蘭市縣議員候選人，並報導本次餐會涉賄選案其餘該黨候選人各10萬元交保。中央社同案僅列何姓縣議員參選人，不是獨立全名證據。此為涉案報導，不是犯罪已證或有罪定讞。",
    sources: [
      source("公視新聞－宜蘭正神名黨宴請選民涉賄選 黨主席訊後15萬元交保", "https://news.pts.org.tw/article/833430", "2026-10-29", "陳冠勳、林敬倫具名報導列何加忻為正神名黨提名宜蘭市縣議員候選人，同段記錄主席15萬元、其餘該黨候選人10萬元交保；依同段名單及程序對讀，不是定罪。"),
      source("中央社－涉嫌餐會期約賄選　正神名黨主席與3參選人交保", "https://www.cna.com.tw/news/aloc/202610290234.aspx", "2026-10-29", "沈如峰具名報導何姓縣議員參選人涉餐會賄選、10萬元交保；僅姓氏與同案同職相符，不冒稱此篇具何加忻全名。"),
    ],
    aiNotes: "本人具名及候選角色依公視，中央社只補同案何姓角色及程序，不能作獨立全名橋接。研究代理Python urllib取文，writer親讀report與兩正文並核SHA-256，未自行直接open。僅本次個人personal／medium，不是犯罪已證或定讞，不擴其他黨員；搜尋只放本人姓名，不納黨名、職稱、他人或案件詞。",
    lastReviewed: "2026-10-30",
  }),
  record({
    id: "lin-yao-ming-personal-election-20261029",
    name: "林耀明",
    aliases: [], identifiers: [], country: "台灣",
    categories: ["政治／公眾人物"],
    avoidReasons: ["使用者個人避開", "使用者依本次餐會涉賄選報導個人避開"],
    confidence: "medium", status: "personal",
    summary: "使用者就本次新聞指定林耀明本人個人避開。公視2026-10-29具名列其為正神名黨提名宜蘭市菜園里長候選人，並報導本次餐會涉賄選案其餘該黨候選人各10萬元交保。中央社同案僅列林姓里長參選人，不是獨立全名證據。此為涉案報導，不是犯罪已證或有罪定讞。",
    sources: [
      source("公視新聞－宜蘭正神名黨宴請選民涉賄選 黨主席訊後15萬元交保", "https://news.pts.org.tw/article/833430", "2026-10-29", "陳冠勳、林敬倫具名報導列林耀明為正神名黨提名宜蘭市菜園里長候選人，同段記錄主席15萬元、其餘該黨候選人10萬元交保；依同段名單及程序對讀，不是定罪。"),
      source("中央社－涉嫌餐會期約賄選　正神名黨主席與3參選人交保", "https://www.cna.com.tw/news/aloc/202610290234.aspx", "2026-10-29", "沈如峰具名報導林姓里長參選人涉餐會賄選、10萬元交保；僅姓氏與同案同職相符，不冒稱此篇具林耀明全名。"),
    ],
    aiNotes: "本人具名及候選角色依公視，中央社只補同案林姓角色及程序，不能作獨立全名橋接。研究代理Python urllib取文，writer親讀report與兩正文並核SHA-256，未自行直接open。僅本次個人personal／medium，不是犯罪已證或定讞，不擴其他黨員；搜尋只放本人姓名，不納黨名、職稱、他人或案件詞。",
    lastReviewed: "2026-10-30",
  }),
  record({
    id: "chen-po-hsu-personal-election-20261029",
    name: "陳柏旭",
    aliases: [], identifiers: [], country: "台灣",
    categories: ["政治／公眾人物"],
    avoidReasons: ["使用者個人避開", "使用者依本次餐會涉賄選報導個人避開"],
    confidence: "medium", status: "personal",
    summary: "使用者就本次新聞指定陳柏旭本人個人避開。公視2026-10-29在正神名黨提名名單具名列員山鄉中華村長陳柏旭，並報導本次餐會涉賄選案其餘該黨候選人各10萬元交保；只採本次參選脈絡，不額外確認是否現任。中央社同案僅列陳姓村長參選人，不是獨立全名證據。此為涉案報導，不是犯罪已證或有罪定讞。",
    sources: [
      source("公視新聞－宜蘭正神名黨宴請選民涉賄選 黨主席訊後15萬元交保", "https://news.pts.org.tw/article/833430", "2026-10-29", "陳冠勳、林敬倫具名報導在提名段落列員山鄉中華村長陳柏旭，同段記錄主席15萬元、其餘該黨候選人10萬元交保；只支持本次提名參選脈絡，不另推其現任身分或有罪。"),
      source("中央社－涉嫌餐會期約賄選　正神名黨主席與3參選人交保", "https://www.cna.com.tw/news/aloc/202610290234.aspx", "2026-10-29", "沈如峰具名報導員山鄉陳姓村長參選人涉餐會賄選、10萬元交保；僅姓氏與同案同職相符，不冒稱此篇具陳柏旭全名。"),
    ],
    aiNotes: "本人具名及本次提名參選脈絡依公視，公視原文用村長但不額外核認現任；中央社只補同案陳姓角色及程序，不是獨立全名橋接。研究代理Python urllib取文，writer親讀report與兩正文並核SHA-256，未自行直接open。僅本人本次personal／medium，不是定罪或定讞，不擴其他黨員；搜尋只放本人姓名，不納黨名、村名、職稱、他人或案件詞。",
    lastReviewed: "2026-10-30",
  }),
  record({
    id: "cheng-shen-ming-party-personal-election-20261029",
    name: "正神名黨",
    aliases: [], identifiers: [], country: "台灣",
    categories: ["政治／政黨人物名單"],
    avoidReasons: ["使用者個人避開", "使用者依本次餐會涉賄選報導個人避開該組織"],
    confidence: "medium", status: "personal",
    summary: "使用者就本次新聞指定正神名黨組織本身個人避開。公視與中央社2026-10-29報導該黨遭檢舉疑假借黨員大會餐會宴請非黨員選民助選，主席及3名候選人訊後交保。此為涉案報導，不是犯罪已證或有罪定讞；不宣稱全體黨員涉案、知情或負共同法律責任。",
    sources: [
      source("公視新聞－宜蘭正神名黨宴請選民涉賄選 黨主席訊後15萬元交保", "https://news.pts.org.tw/article/833430", "2026-10-29", "陳冠勳、林敬倫具名報導正神名黨遭檢舉疑假借黨員大會餐會宴請非黨員選民，主席15萬元及其餘該黨候選人10萬元交保。媒體所載指控與程序不等於政黨或全體黨員犯罪已證。"),
      source("中央社－涉嫌餐會期約賄選　正神名黨主席與3參選人交保", "https://www.cna.com.tw/news/aloc/202610290234.aspx", "2026-10-29", "沈如峰具名報導正神名黨涉嫌假借餐會賄選、主席及3名參選人交保；只支持本次案及所列程序，不證其他黨員涉案或全組織共同法律責任。"),
    ],
    aiNotes: "獨立組織personal／medium卡，不把主席或候選人當alias，也不把組織列為他人alias；一般黨員不納入本次收錄。研究代理Python urllib取文，writer親讀report與兩正文並核SHA-256，未自行直接open。個人避開不等於有罪判斷、政黨已受判決或全員涉案；未核定讞。搜尋只放穩定黨名，不納職稱、人物姓名或案件詞；不擴其他政黨及背景人物。",
    lastReviewed: "2026-10-30",
  }),
  record({
    id: "tsai-shih-ping-personal-20261027",
    name: "蔡詩萍",
    aliases: [],
    identifiers: [],
    country: "",
    categories: ["政治／個人避開"],
    avoidReasons: ["使用者個人避開"],
    confidence: "medium",
    status: "personal",
    summary: "使用者指定蔡詩萍本人為個人避開對象；本次未指定具體事件或理由。2026年10月27日查取的臺北市政府文化局原始首長介紹列其姓名、職稱「局長」及任職單位「臺北市政府文化局」，僅作身分辨識；不是部長。這是使用者個人選擇，不代表違法、犯罪或特定爭議已證實，亦不擴及機關、同事、政黨或家屬。",
    sources: [
      {
        title: "臺北市政府文化局 -首長介紹-蔡詩萍",
        url: "https://culture.gov.taipei/News_Content_Leader.aspx?n=80926E98DB1784C7&s=8F0972C8F4B799BC&sms=7CAF6BD4D3E48630",
        date: "查取日 2026-10-27",
        note: "官方原始首長介紹明列姓名蔡詩萍、職稱局長及任職單位臺北市政府文化局；不是臺北市政府新聞稿，只核名冊所列身分職務，不作爭議或避雷理由證據。研究者以Python urllib HTTPS GET及HTMLParser實取頁面可見正文，writer讀回official-profile-page.txt、official-profile-identity.txt與研究報告，不冒稱writer或主控直接open。2026-10-27是查取日，不是發布日；頁列資料更新113-10-24、資料檢視115-10-07，與頁尾全站更新分開。未另核人事任免令，不保證網頁零延遲。"
      }
    ],
    aiNotes: "使用者原話『蔡詩萍 好像是什麼部長 避雷』明示本人個人避開；未指定具體事件或理由，不代補政治、爭議或道德理由。官方首長頁只作姓名及文化局局長身分橋接，不是犯罪、政黨、動機或事件證明；personal／medium只反映身分可歸屬與使用者指定，不表示未給理由獲證實。本人獨立卡，搜尋僅繁體姓名，aliases／identifiers／country空；不另加職稱、機關、地名、政黨、他人或事件鍵，不擴及機關、同事、政黨及家屬。研究者urllib及HTMLParser實取、writer讀回正文，不是writer或主控直接open。2026-10-27為查取日，未另核人事任免令，保留頁面更新時滯可能。公開僅官方URL及必要身分摘要，不公開圖片、研究全文或無關個資。",
    lastReviewed: "2026-10-27"
  }),
  record({
    id: "zhao-zheng-ping-personal-20261023",
    name: "趙正平",
    aliases: [],
    identifiers: [],
    country: "",
    categories: ["政治／個人避開"],
    avoidReasons: ["使用者個人避開", "候選人差異與公共責任的政治效果判斷"],
    confidence: "medium",
    status: "personal",
    summary: "使用者不接受以兩名候選人半斤八兩、政治文化爛等說法淡化差異與公共責任，依趙正平本次受訪內容選擇對本人個人避開；這是使用者對政治效果的個人判斷，不是其實際支持對象的事實認定。娛樂星聞／三立新聞網記者蔡維歆2026年10月23日具名報導，歸述他認為沈伯洋、蔣萬安兩名候選人目前半斤八兩，並引述他批評「這政治文化真的爛得要死」。報導也保留其各別評論：認為沈伯洋政見像話術、執行力有待商榷，稱蔣萬安延續柯文哲，並以一個很會講、一個去做事作比較；這些是其評論，不是本專案認證候選人表現。另據受訪自述，他已20年未投票，因家族從事八大行業、陳水扁上任掃黃後受影響，馬英九延續而不再投票，包括總統也不想投；此段只作其自述背景，不是個人避開的唯一理由，不獨立認證實際投票史，也不推本人經營、家族犯罪或涉黑。「藍綠一樣爛」不是本來源所載的本人逐字原話，政治冷漠是記者敘事，不改成他自稱沒有政治立場。僅依這篇具名報導，第一方完整受訪影音及後續回應未核，不推暗挺蔣、實際選票或完整政治立場；只限本人，不擴及評論者、補充圖影片講者、候選人、政黨或家屬。",
    sources: [
      {
        title: "獨家／挺沈伯洋還蔣萬安？趙正平「公開表態拒投票」開轟：政治爛死了",
        url: "https://star.setn.com/news/1926996",
        date: "2026-10-23",
        note: "娛樂星聞／三立新聞網記者蔡維歆具名報導，歸述趙正平認為兩名候選人半斤八兩，引述其批評政治文化，並分別記載他對沈伯洋政見與執行力、蔣萬安延續柯文哲的評論。另轉述20年未投票、家族從事八大及受掃黃影響、馬英九延續而不投的本人自述，不證實際投票史或本人營業、犯罪與涉黑。半斤八兩是報導歸述，不把藍綠一樣爛當逐字引言；政治冷漠是記者敘事，不等於本人自稱沒有政治立場。頁面顯示2026/10/23 07:59與metadata的Z標記衝突，只採日期，不硬換時區。研究者Python urllib HTTPS GET實取正文，writer讀回source-article.txt與source-packet；不是writer或主控直接open，也非已核完整原片。"
      }
    ],
    aiNotes: "承接持續避雷對話的無字圖片intake及使用者糾正不必重複授權後的續作，不把最新反問當成新授權，也不冒稱使用者逐字明示姓名或講過完整理由摘要。主因為使用者不接受淡化候選人差異與公共責任的政治效果；不收窄為僅因家族八大。personal／medium只表示可歸因的具名媒體報導與個人避開，不認證其實際選票、隱藏支持對象或完整立場。只趙正平本人，搜尋只有繁體姓名，aliases／identifiers／country空；第三人、政黨、平台、事件與理由不作鍵。補充三圖只表達使用者判準，不當趙本人發言證據，不核G6、29%或0%民調、不新增講者。未取得第一方完整受訪影音，有限單一來源不代表已核後續或從未澄清。公開僅新聞URL及必要摘要，不公開使用者圖片、HTML、研究全文、非必要個資，不查台灣公司稅籍或旁查家族。",
    lastReviewed: "2026-10-23"
  }),
  record({
    "id": "bai-shi-jie-bastien-ratat-personal-20261022",
    "name": "白士傑",
    "aliases": [
      "白士杰",
      "士杰",
      "Bastien Ratat"
    ],
    "identifiers": [],
    "country": "",
    "categories": [
      "政治／個人避開"
    ],
    "avoidReasons": [
      "使用者個人避開",
      "協會領導角色與台灣稱謂文宣的個人價值判斷"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "使用者不接受白士傑所領導協會的官方台北展覽文宣，以「中国台湾」及「宝岛台湾重归中国」框架描述台灣，依其主任角色關聯選擇對本人個人避開。世界回聲官網團隊頁列「白士杰／主任」；2026年5月5日點新聞轉載大公報記者賀鵬飛報導，具名寫白士傑（Bastien Ratat）及世界回聲會長，作為姓名與組織角色橋接。官方活動頁預告2026年10月23日在台北舉辦「法国人眼中的日本侵华」展，寫有「1895年日本强占中国台湾」及「1945年10月25日宝岛台湾重归中国」。這是協會頁面文案，未證實由白士傑親自撰寫或親口逐字發言；主任職務不是所有團隊成員共同責任的證明。2026年10月22日查核時展覽尚未舉行，活動日不是網頁發布日；官方兩頁公開發布時間未核。只限本人，不擴及松松、其他成員、協會、轉貼者或場所。",
    "sources": [
      {
        "title": "关于世界回声",
        "url": "https://echoes-of-the-world.org/about",
        "date": "查取日 2026-10-22",
        "note": "協會自有官網團隊頁明列白士杰、主任；只支持其公開組織角色，不證本人親寫全部文案或原片人像同人。主控以真實browser取得完整載入後DOM與HTML，writer讀回official-about.txt；頁面無可核公開發布時間，copyright不是發文日。"
      },
      {
        "title": "法国人眼中的日本侵华",
        "url": "https://echoes-of-the-world.org/events/5a1eda78-1d9f-4e02-8636-921a2474a2f1",
        "date": "查取日 2026-10-22",
        "note": "協會官方活動頁預告2026-10-23在台北展出，使用1895年日本强占中国台湾、1945年10月25日宝岛台湾重归中国的表述。只歸屬協會文宣，非已核白士傑親筆或親口發言。查核日尚未舉行，活動日期非發布日期；公開發布時間未核。主控真實browser讀取完整載入DOM與HTML，writer讀回official-event.txt。"
      },
      {
        "title": "塵封80年鐵證重見天日 法國外交檔案逐日記錄南京大屠殺暴行",
        "url": "https://www.dotdotnews.com/a/202605/05/AP69f94399e4b09ea233145cc4.html",
        "date": "2026-05-05",
        "note": "點新聞2026.05.05 09:10刊載的大公報記者賀鵬飛報導，正文明列白士傑（Bastien Ratat）並稱世界回聲會長，只作姓名與角色橋接，不證本次展覽由本人親自撰寫或發言。主控Python urllib HTTPS GET實取正文，writer讀回named-media.txt；媒體發布日不是台北展覽日期。"
      }
    ],
    "aiNotes": "使用者明示授權找出這外國人避雷，依官網白士杰主任與具名媒體白士傑（Bastien Ratat）橋接建立本人personal／medium卡，不做人臉認證。士杰承接使用者稱呼；松松不是他的alias，不另列松松或其他對象。個人理由是協會領導角色與官方台灣稱謂文宣的價值判斷，不是親筆、親口或完整政治立場已證。原片、原Threads永久連結與鏡頭人物同人未核；中國台北、台灣省台北市、五星旗、收錢、受指揮、違法統戰、洗腦及入境規定未核，不當事實。有限查核不代表從未更正。搜尋僅白士傑、白士杰、士杰、Bastien Ratat，country與identifiers空，理由、組織、活動、網址、政治詞不作鍵。公開只三來源URL，原圖、Facebook含無關個資的材料及研究全文只留內部，不公開、不新增圖片或台灣公司稅籍與個資。",
    "lastReviewed": "2026-10-22"
  }),
  record({
    id: "chen-chang-hui-personal-20261022",
    name: "陳昌輝",
    aliases: [],
    identifiers: [],
    country: "",
    categories: ["政治／個人避開"],
    avoidReasons: ["使用者個人避開", "競選口號看板的個人價值判斷"],
    confidence: "medium",
    status: "personal",
    summary: "使用者依本次圖片intake的個人價值判斷，不接受陳昌輝以「我要買票」作為競選宣傳主標，選擇對本人個人避開，不是認定實際賄選。2026年8月9日聯合報萬于甄、自由時報王姝琇及8月11日Newtalk黃博郎報導，均具名連結陳昌輝與相關競選看板及本人解釋。Newtalk引述本人：「我要買的是希望，不是賄選；我要買的是台南更好的未來！」其所述看板訴求包括台南人的人情味、台南超越高雄進步、超越政黨而人民第一、沒有詐騙與煙毒害的治安模範區，以及沒有惡意檢舉裁罰、人身更安全與交通流暢。這些是本人政治訴求，不是本專案已核實的台南現況。報導當時稱他為前台聯台南市黨部主委、宣布以無黨籍身分參選台南北區與中西區第八選區市議員，僅是歷史媒體身分，不證今日黨籍、正式登記、現職或當選。截圖這一面看板的全部小字、具體設置者及設置日未核，不宣稱就是8月報導的其中一面；範圍只限本人，不擴及政黨、家屬、轉貼者或畫面中的店家。",
    sources: [
      {
        title: "台南第八選區市議員選情升溫 無黨籍陳昌輝「我要買票」看板掀話題",
        url: "https://udn.com/news/story/124652/9680139",
        date: "2026-08-09",
        note: "聯合報，記者萬于甄／台南即時報導。具名報導陳昌輝掛出「我要買票」競選看板、當時宣布以無黨籍參選，並引述他稱要買的是希望、不是賄選，是台南更好的未來；假鈔是報導所述看板的象徵意象，不推本次截圖也有或實際發放真鈔。本文僅預告11日將舉行記者會，不能由此稱已舉行。研究者Python urllib HTTPS GET實取帶from查詢參數的正文，頁面og:url橋接此canonical URL；writer讀回source-1正文，不冒稱直接open原頁或完整原始影音已核。"
      },
      {
        title: "公然掛看板買票？陳昌輝「出奇招」再戰台南市議員",
        url: "https://news.ltn.com.tw/news/politics/breakingnews/5533593",
        date: "2026-08-09",
        note: "自由時報，記者王姝琇／台南報導。具名橋接陳昌輝、相關看板及當時宣布參選的身分；轉述他以人情味、超越高雄進步、超越政黨人民第一、無詐騙與煙毒害的治安、無惡意檢舉裁罰與安全順暢交通解釋口號，並稱要買的是希望、台南更好的未來。政策訴求不當市政現況已獲認證；不證本次截圖特定一面看板的全部小字與設置日。研究者Python urllib實取，writer讀回source-7正文。"
      },
      {
        title: "居然有人公然掛看板「買票」？ 議員參選人買「台南進步」選票引側目",
        url: "https://newtalk.tw/news/view/2026-08-11/1052662",
        date: "2026-08-11",
        note: "Newtalk，黃博郎綜合報導。正文稱今11日舉行記者會；所引完整看板訴求涵蓋人情味、超越高雄進步、超越政黨人民第一、沒有詐騙與煙毒害的治安模範區、沒有惡意檢舉裁罰及人身安全與交通流暢，並引述「我要買的是希望，不是賄選；我要買的是台南更好的未來！」報導所述假鈔僅藝術意象，不當賄選或真鈔交換證據。這是媒體轉述本人說明，不改成買選民信任、無政治立場、道歉或撤回；未直接核完整原始影音。研究者Python urllib實取，writer讀回source-6正文。"
      }
    ],
    aiNotes: "持續避雷收錄對話中的無字圖片intake，不稱使用者口頭明示或提出賄選指控。personal／medium僅使用者對競選主標的價值判斷及具名媒體可歸屬的窄幅事實，不認定違法、犯罪或完整政治立場。保留本人希望與台南更好未來的解釋及相關政策意思；8月9日預告與8月11日已開記者會分源處理，不稱從未更正。三媒體日期均是發布日，不是收件日或本圖拍攝／設置日。原Threads主文有metadata橋接，但機器時間、完整媒體組數及是否混有影片未核，不由相對時間倒算；原帖留內部，不列公開來源。只公開三媒體URL，不公開原圖、裁圖、研究HTML或全文、電話與QR。搜尋僅陳昌輝，aliases／identifiers／country空，不將口號、賄選、黨籍、選區、平台、其他人或店家作鍵。",
    lastReviewed: "2026-10-22"
  }),
  record({
    id: "peng-chia-chia-personal-20261022",
    name: "澎恰恰",
    aliases: [],
    identifiers: [],
    country: "",
    categories: ["政治／個人避開"],
    avoidReasons: ["使用者個人避開", "參與兩岸活動宣傳的個人價值判斷"],
    confidence: "medium",
    status: "personal",
    summary: "使用者依本次圖片intake的個人價值判斷，不接受澎恰恰參與「海峽兩岸電商科技文化節」宣傳並引導鎖定「中國台灣網」，選擇對本人個人避開。TVBS黃盈容與壹新聞報導其拍攝相關宣傳影片；行為依媒體報導歸因，並非已直接核實完整原片。TVBS轉述本人澄清：「中國台灣網」是網站，涉及兩岸電商科技文化交流，這只是一段開幕祝賀，去掉「網」字就變成完全不相關的事、一字之差會改變意思。保留此澄清，不改寫為其直接主張「中國台灣」、自稱沒有政治立場，或完整政治認同已獲確認。拍攝及首發日期、本人原社群永久連結與機器時間、完整原片本輪未取得；報導日不是事件日。範圍僅本人，不擴及家屬、作品、網站、活動或相關機構；不推報酬、動機、受雇關係、主辦方官方性或犯罪。",
    sources: [
      {
        title: "拍宣傳片提「中國台灣網」！ 澎恰恰急解釋：只是網站名",
        url: "https://www.nexttv.com.tw/NextTV/News/Home/Entertainment/2026-10-21/2502262.html",
        date: "2026-10-21",
        note: "壹新聞，編輯中心（JSON-LD為壹電視編輯中心），2026-10-21T16:50:35+08:00發布與更新，非簡名杉具名文字稿。正文報導澎恰恰受邀拍攝兩岸電商科技文化節宣傳影片、台詞出現中國台灣網，並轉述其稱這是網站、省略網字會改變意思的澄清。只支持媒體所載行為及澄清，不證完整政治認同、拍攝日或主辦方官方性。研究者Python requests與BeautifulSoup實取，writer讀回source-1正文；未播放影片，非writer或主控直接open原頁。"
      },
      {
        title: "澎恰恰祝賀「中國台灣網」遭出征　無奈「只是一個字的差別」捲認同風波！",
        url: "https://news.tvbs.com.tw/entertainment/4038869",
        date: "2026-10-20",
        note: "TVBS，記者黃盈容，2026-10-20T19:52:29+08:00發布與更新。報導拍攝海峽兩岸電商科技文化節宣傳片、台詞最後請大家鎖定中國台灣網，並引述本人稱這是兩岸電商科技文化交流的網站、只是開幕祝賀，去掉網字就變成完全不相關的事，並稱不是想解釋什麼、只是一字之差會有多大。文中今20日發文僅為媒體轉述日期，非本人平台機器時間；未取得本人原帖或完整原片，不採旁支債務、金額、報酬與動機。研究者Python requests與BeautifulSoup實取，writer讀回source-2正文，不冒稱直接核本人原文或完整遍歷後續。"
      }
    ],
    aiNotes: "持續避雷對話中的無字圖片intake，收錄目標是澎恰恰本人；不寫成使用者口頭明示避雷或因還債收錢而避開。兩媒體同藝名橋接拍片與本人澄清，只採穩定藝名，不猜本名或彭恰恰等別字alias。personal／medium是使用者個人價值選擇，不是政治認同、違法或犯罪已證。原Threads僅metadata與標題橋接，正文、原片及時間未核，不列公開來源；有限研究不代表從未更正。搜尋僅澎恰恰，aliases／identifiers／country空，媒體、網站、活動、平台、其他人物及理由詞均不作鍵。只公開兩篇媒體URL，不公開原圖、裁圖、影音、研究HTML或全文。",
    lastReviewed: "2026-10-22"
  }),
  record({
    id: "luo-yan-ling-personal-20261021",
    name: "駱燕玲",
    aliases: [],
    identifiers: [],
    country: "",
    categories: ["政治／個人避開"],
    avoidReasons: ["使用者個人避開", "退出民進黨並決定加入國民黨的政治選擇"],
    confidence: "medium",
    status: "personal",
    summary: "使用者基於駱燕玲宣布退出民進黨、決定加入國民黨的政治選擇，選擇對本人個人避開。2026年10月20日東台灣新聞網張柏東及聯合報王思慧報導轉載其退黨與決定加入中國國民黨的聲明；國民黨花蓮縣黨部表示接受入黨申請、將依規定辦理，未核中央核准或黨籍生效。她稱無法認同民進黨縣黨部支持理念不同的人選；聯合報另載她表示對張峻個人沒有意見、與游淑貞關係很好，並載民進黨花蓮縣黨部主委陳景豊否認強制要求黨員支持特定人選、稱她誤會了。雙方說法均保留，不裁定誰的說法已獲證實。僅本人政治選擇的個人價值判斷，不推對價、欺騙、犯罪或違法，不擴及政黨、其他人物、鄉公所或家屬。",
    sources: [
      {
        title: "超級震撼彈｜駱燕玲拒絕支持張峻，毅然脫離民進黨加入國民黨！",
        url: "https://etaiwan.news/2026/10/20/%e8%b6%85%e7%b4%9a%e9%9c%87%e6%92%bc%e5%bd%88%ef%bd%9c%e9%a7%b1%e7%87%95%e7%8e%b2%e6%8b%92%e7%b5%95%e6%94%af%e6%8c%81%e5%bc%b5%e5%b3%bb%ef%bc%8c%e6%af%85%e7%84%b6%e8%84%ab%e9%9b%a2%e6%b0%91%e9%80%b2/",
        date: "2026-10-20",
        note: "東台灣新聞網，張柏東；15:46:42發布、20:16:39更新（+08:00）。轉載本人退出民進黨、決定加入國民黨的三點聲明，及國民黨花蓮縣黨部接受申請、將辦理程序的聲明。記者敘事稱19日宣布退出，所載本人聲明則稱今日20日正式退出，保留日序差異，不選定無爭議退黨日。不沿用文中張峻職稱；未播放嵌入影音，未取得第一方聲明原頁，不稱完整影音或黨籍核准已核。研究者Python requests與BeautifulSoup實取，writer讀回original-article正文。"
      },
      {
        title: "不認同民進黨挺不同理念人選 秀林鄉代會主席駱燕玲轉投國民黨",
        url: "https://udn.com/vote2026/story/7328/9826867",
        date: "2026-10-20",
        note: "聯合報，記者王思慧／花蓮，18:52（+08:00）。報導本人退黨與決定加入國民黨、國民黨部接受申請待程序；另記本人對張峻個人沒有意見、與游淑貞關係很好。保留陳景豊否認強制支持誰、會議僅徵詢意見並稱她誤會的相反說法，不當本人撤回退黨或任一方獲客觀裁決。研究者Python requests與BeautifulSoup實取，writer讀回正文；非原始錄音，有限搜尋不代表全面窮盡後續。"
      },
      {
        title: "花蓮縣秀林鄉公所全球資訊網－本屆代表",
        url: "https://www.shlin.gov.tw/cp.aspx?n=40841",
        date: "2026-10-21",
        note: "查取日；官方本屆代表頁列駱燕玲主席，只橋接花蓮縣秀林鄉民代表會身分，不證黨籍、候選資格或已排除人事異動。頁內無可確認本文日期或任期，頁尾本站更新115-10-20不是本頁更新日。研究者Python requests與BeautifulSoup實取，因憑證鏈錯誤僅此官方域以verify=False重取；writer讀回正文，保留此取用限制。"
      }
    ],
    aiNotes: "使用者在提供內嵌新聞圖片後明示「避雷」，目標是駱燕玲本人，不是外層musiclin_1107。personal／medium限已歸屬的政治選擇與使用者個人避開，不替使用者發明偽善動機或更強罪名。公開媒體URL已足，不公開原圖、裁圖或研究全文。兩篇報導轉載聲明不是已開本人或黨部第一方原頁；黨部接受申請不等於中央已核准。保留退黨日序差異、本人限定與民進黨部否認；官方名冊僅身分橋接。搜尋僅駱燕玲，aliases／identifiers／country空，職稱、地點、政黨、第三人與理由均不另作鍵。",
    lastReviewed: "2026-10-21"
  }),
  record({
  "id": "huang-hong-xuan-personal-20261021",
  "name": "黃宏軒",
  "aliases": [
    "xuan_0814"
  ],
  "identifiers": [],
  "country": "",
  "categories": [
    "政治／個人避開"
  ],
  "avoidReasons": [
    "使用者個人避開",
    "選舉政治資訊與公共責任的價值判斷"
  ],
  "confidence": "medium",
  "status": "personal",
  "summary": "使用者不接受以「擾民」「喋喋不休」形容選舉政治資訊，也不接受以不針對立場的澄清免除公共責任，決定對黃宏軒本人個人避開；這是使用者的效果與價值判斷，不是其支持特定政黨的證明。ETtoday孟育民報導上述原帖用語；原帖永久連結與精確發文時間本輪未取得。本人於2026年10月20日澄清並表達歉意，稱只是社群使用感受、「並沒有針對任何立場」，且自述約十分鐘後刪文。此句不等於自稱沒有政治立場；其戶籍變更與無投票資格僅為本人自述，未外部核實。不推黨籍、實際選票、暗中支持或違法，不擴及經紀公司、作品或家屬。",
  "sources": [
    {
      "title": "黃宏軒 Xuan（@xuan_0814） • Threads，暢所欲言",
      "url": "https://www.threads.com/@xuan_0814",
      "date": "2026-10-21",
      "note": "查取日；同頁公開顯示黃宏軒 Xuan與xuan_0814，只作公開名稱與帳號橋接，不是法定姓名鑑定。研究者browser DOM實取，writer讀回artifact正文，非writer或主控直接open。"
    },
    {
      "title": "xuan_0814本人澄清與歉意回覆",
      "url": "https://www.threads.com/@xuan_0814/post/DetnSvPH2bQ",
      "date": "2026-10-20",
      "note": "本人回覆機器時間2026-10-20T10:25:41.000Z，即台北18:25:41；前一個時間屬parent，未套用。本人對措詞致歉，稱政治推送讓其感到壓迫、只是社群使用感受，並稱「並沒有針對任何立場」；不是自稱沒有政治立場。約十分鐘刪文、變更戶籍與這次無投票資格均僅自述，未外部核實。研究者browser DOM實取，writer讀回正文；未完整遍歷回覆，不稱從未更正。"
    },
    {
      "title": "黃宏軒嫌選舉新聞「擾民」遭炎上！急刪文道歉了　自曝無投票資格",
      "url": "https://star.ettoday.net/news/3258187",
      "date": "2026-10-21",
      "note": "ETtoday星光雲，記者孟育民／台北報導；07:29發布（+08:00），07:29:05更新。報導原帖抱怨政治新聞推送，以「擾民」「喋喋不休」形容相關資訊，並報導刪文及道歉。原帖內容歸因此具名報導，不冒稱取得第一方完整原帖；原帖永久連結與精確發文時間未取得，報導日不是原帖日期。研究者browser DOM實取，writer讀回article正文。"
    }
  ],
  "aiNotes": "使用者原話「沒政治立場就是支持比較爛的人啊」及「直接避雷」構成本人個人避開授權；前句是使用者價值判斷，不當黃本人原話或實際支持對象證據。本人原句是「並沒有針對任何立場」，不套自稱無政治立場規則。personal／medium只承載已歸屬公開言論與具名媒體窄幅報導；保留本人歉意、刪文及社群使用感受澄清。未核投票資格，不推黨籍、選票、動機或犯罪。搜尋只姓名與xuan_0814，country／identifiers空，無職稱、理由、政黨或第三人鍵；不擴公司、作品、家屬，不公開原圖、裁圖或研究DOM。",
  "lastReviewed": "2026-10-21"
}),
  record({
    "id": "chien-shih-chiang-personal-20261019",
    "name": "簡士強",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
        "政治／個人避開"
    ],
    "avoidReasons": [
        "使用者個人避開",
        "具名媒體聲援與回嗆爭議"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "依具名媒體報導的聲援與回嗆爭議，使用者對簡士強本人個人避開；保留2026年7月8日道歉。新頭殼詹家威綜合報導主要轉述張育萌對簡士強聲援佀廣洋及以女兒是否從事AV女優反問網友的批評；本輪未直接取得原始Facebook留言或錄音。三立陳又瑞綜合報導刊登其道歉全文，包含對情緒言行可能造成困擾或傷害致歉，並稱家屬遭攻擊；後者僅聲明主張，未獨立核實。10月原帖另列其姓名，不由此確認照片活動日期、出席或支持。公所第3屆里長表列豐林里簡士強，頁內更新2022-12-29，未獨立核2026異動。僅個人價值選擇，非犯罪、性騷擾或司法認定，其他五人不承擔此發言爭議。",
    "sources": [
        {
            "title": "hmmmmm8891原帖：六位里別與姓名列名",
            "url": "https://www.threads.com/@hmmmmm8891/post/Deo1hLHGgMg",
            "date": "2026-10-18",
            "note": "發文者正文列「豐林里簡士強」；是第三人列名，不是本人自述。主帖機器時間2026-10-18T13:53:47.000Z，即台北21:53:47。僅支持原帖文字及使用者個人避開理由，支持／出席尚未獨立核實；不採發文者「挺霸凌」或辱詞為客觀定論，不由照片認人或推活動日期。研究者browser DOM實取，writer讀回artifact正文；未完整遍歷回覆，不稱從未澄清。"
        },
        {
            "title": "桃園市桃園區公所-聯絡資訊",
            "url": "https://www.tao.tycg.gov.tw/cp.aspx?n=6329",
            "date": "2022-12-29",
            "note": "第3屆里長表列豐林里／簡士強，頁內更新2022-12-29，查取日2026-10-19。只作姓名與里別的官方名錄橋接，未獨立核2026人事異動、精確任期或截圖時角色；不證支持、出席或參與爭議。writer讀回研究packet及官方HTML表列，不冒稱自行或主控直接open，不保存聯絡資訊。"
        },
        {
            "title": "新頭殼：佀廣洋為霸凌認錯 桃園里長護航竟嗆別人當AV女優 他怒轟：這哪門子道歉啊？",
            "url": "https://newtalk.tw/news/view/2026-07-08/1045843",
            "date": "2026-07-08",
            "note": "詹家威綜合報導，顯示07:08、未明標時區，不硬轉UTC；主要轉述張育萌對簡士強聲援佀廣洋及回嗆「你女兒會去當AV女優嗎？」的批評。只有媒體轉述，不冒稱直接取得Facebook原留言、本人完整上下文或齋齋通話錄音；不把他人指控或評論當司法認定。writer讀回研究者browser DOM正文。"
        },
        {
            "title": "三立新聞網：挺佀廣洋惹火上身！桃園里長嗆網友「女兒當女優？」　被炎上道歉了",
            "url": "https://www.setn.com/news/1869266",
            "date": "2026-07-08",
            "note": "編輯陳又瑞綜合報導，顯示17:16發布、18:11更新；機器欄位+00:00與顯示慣例衝突，不硬轉精確UTC。報導簡士強聲援與回嗆，並刊7月8日道歉全文：對情緒言行可能造成他人困擾或傷害致歉、表示反省並接受批評；其稱家屬遭攻擊僅是聲明主張，不獨立認證。未直接取得Facebook原聲明，不能稱從未道歉。writer讀回研究者實取fresh-media-2.txt主文與聲明全文。"
        },
        {
            "title": "使用者提供截圖 - 簡士強社群留言畫面",
            "url": "",
            "date": "2026-07-07",
            "note": "使用者提供截圖／OCR 線索顯示畫面頂端為簡士強帳號，留言串中該帳號以作者身分回覆 Craig Wang；回覆內容涉及對對方家人的貶抑性性別／職業相關問句。此來源僅作為使用者個人避開的補充截圖脈絡，不作留言真實帳號歸屬、官方身分、法律違規、性騷擾或其他事實定論。"
        }
    ],
    "aiNotes": "使用者類別授權「這群避雷」，姓名歸因圖片文字及原帖，不改稱使用者逐名指定。每位獨立personal卡；官方表只作姓名里別橋接、未核2026異動，原帖是第三人列名，支持／出席尚未獨立核實。未認臉、未將照片日期或活動支持寫成已核；未完整遍歷回覆，不稱從未澄清。不公開原圖、研究圖或HTML。搜尋僅canonical姓名，aliases／identifiers／country空，里別、職稱、事件、平台、其他人不作鍵。 簡士強是既有共用卡成員拆出，非新增避雷人物；承接舊專屬截圖來源與個人理由。medium僅具名媒體支持的窄幅報導事實，不是已證犯罪；新頭殼主要轉述張育萌，三立保存7月8日道歉及家屬受攻擊之聲明主張，未直接取得FB原件或錄音。媒體內容不得套給其餘五人。",
    "lastReviewed": "2026-10-19"
}),
  record({
    "id": "chang-yu-hua-personal-20261019",
    "name": "張玉華",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
        "政治／個人避開"
    ],
    "avoidReasons": [
        "使用者個人避開",
        "原帖列名的個人避開選擇"
    ],
    "confidence": "low",
    "status": "personal",
    "summary": "原帖列名與使用者個人避開；支持／出席尚未獨立核實。原帖發文者將張玉華列為龍壽里對象，使用者以「這群避雷」授權依這批名單作個人避開，並非逐名口頭指定。公所第3屆里長表可橋接姓名與里別，但頁內更新2022-12-29，未獨立確認2026異動。此卡不認定本人支持霸凌、親自出席照片活動、違法或犯罪，不外溢其他人物、居民或機構。",
    "sources": [
        {
            "title": "hmmmmm8891原帖：六位里別與姓名列名",
            "url": "https://www.threads.com/@hmmmmm8891/post/Deo1hLHGgMg",
            "date": "2026-10-18",
            "note": "發文者正文列「龍壽里張玉華」；是第三人列名，不是本人自述。主帖機器時間2026-10-18T13:53:47.000Z，即台北21:53:47。僅支持原帖文字及使用者個人避開理由，支持／出席尚未獨立核實；不採發文者「挺霸凌」或辱詞為客觀定論，不由照片認人或推活動日期。研究者browser DOM實取，writer讀回artifact正文；未完整遍歷回覆，不稱從未澄清。"
        },
        {
            "title": "桃園市桃園區公所-聯絡資訊",
            "url": "https://www.tao.tycg.gov.tw/cp.aspx?n=6329",
            "date": "2022-12-29",
            "note": "第3屆里長表列龍壽里／張玉華，頁內更新2022-12-29，查取日2026-10-19。只作姓名與里別的官方名錄橋接，未獨立核2026人事異動、精確任期或截圖時角色；不證支持、出席或參與爭議。writer讀回研究packet及官方HTML表列，不冒稱自行或主控直接open，不保存聯絡資訊。"
        }
    ],
    "aiNotes": "使用者類別授權「這群避雷」，姓名歸因圖片文字及原帖，不改稱使用者逐名指定。每位獨立personal卡；官方表只作姓名里別橋接、未核2026異動，原帖是第三人列名，支持／出席尚未獨立核實。未認臉、未將照片日期或活動支持寫成已核；未完整遍歷回覆，不稱從未澄清。不公開原圖、研究圖或HTML。搜尋僅canonical姓名，aliases／identifiers／country空，里別、職稱、事件、平台、其他人不作鍵。",
    "lastReviewed": "2026-10-19"
}),
  record({
    "id": "cheng-hsi-yuan-personal-20261019",
    "name": "鄭西元",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
        "政治／個人避開"
    ],
    "avoidReasons": [
        "使用者個人避開",
        "原帖列名的個人避開選擇"
    ],
    "confidence": "low",
    "status": "personal",
    "summary": "原帖列名與使用者個人避開；支持／出席尚未獨立核實。原帖發文者將鄭西元列為福安里對象，使用者以「這群避雷」授權依這批名單作個人避開，並非逐名口頭指定。公所第3屆里長表可橋接姓名與里別，但頁內更新2022-12-29，未獨立確認2026異動。此卡不認定本人支持霸凌、親自出席照片活動、違法或犯罪，不外溢其他人物、居民或機構。",
    "sources": [
        {
            "title": "hmmmmm8891原帖：六位里別與姓名列名",
            "url": "https://www.threads.com/@hmmmmm8891/post/Deo1hLHGgMg",
            "date": "2026-10-18",
            "note": "發文者正文列「福安里鄭西元」；是第三人列名，不是本人自述。主帖機器時間2026-10-18T13:53:47.000Z，即台北21:53:47。僅支持原帖文字及使用者個人避開理由，支持／出席尚未獨立核實；不採發文者「挺霸凌」或辱詞為客觀定論，不由照片認人或推活動日期。研究者browser DOM實取，writer讀回artifact正文；未完整遍歷回覆，不稱從未澄清。"
        },
        {
            "title": "桃園市桃園區公所-聯絡資訊",
            "url": "https://www.tao.tycg.gov.tw/cp.aspx?n=6329",
            "date": "2022-12-29",
            "note": "第3屆里長表列福安里／鄭西元，頁內更新2022-12-29，查取日2026-10-19。只作姓名與里別的官方名錄橋接，未獨立核2026人事異動、精確任期或截圖時角色；不證支持、出席或參與爭議。writer讀回研究packet及官方HTML表列，不冒稱自行或主控直接open，不保存聯絡資訊。"
        }
    ],
    "aiNotes": "使用者類別授權「這群避雷」，姓名歸因圖片文字及原帖，不改稱使用者逐名指定。每位獨立personal卡；官方表只作姓名里別橋接、未核2026異動，原帖是第三人列名，支持／出席尚未獨立核實。未認臉、未將照片日期或活動支持寫成已核；未完整遍歷回覆，不稱從未澄清。不公開原圖、研究圖或HTML。搜尋僅canonical姓名，aliases／identifiers／country空，里別、職稱、事件、平台、其他人不作鍵。",
    "lastReviewed": "2026-10-19"
}),
  record({
    "id": "wei-chia-wen-personal-20261019",
    "name": "衛佳文",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
        "政治／個人避開"
    ],
    "avoidReasons": [
        "使用者個人避開",
        "原帖列名的個人避開選擇"
    ],
    "confidence": "low",
    "status": "personal",
    "summary": "原帖列名與使用者個人避開；支持／出席尚未獨立核實。原帖發文者將衛佳文列為北埔里對象，使用者以「這群避雷」授權依這批名單作個人避開，並非逐名口頭指定。公所第3屆里長表可橋接姓名與里別，但頁內更新2022-12-29，未獨立確認2026異動。此卡不認定本人支持霸凌、親自出席照片活動、違法或犯罪，不外溢其他人物、居民或機構。",
    "sources": [
        {
            "title": "hmmmmm8891原帖：六位里別與姓名列名",
            "url": "https://www.threads.com/@hmmmmm8891/post/Deo1hLHGgMg",
            "date": "2026-10-18",
            "note": "發文者正文列「北埔里衛佳文」；是第三人列名，不是本人自述。主帖機器時間2026-10-18T13:53:47.000Z，即台北21:53:47。僅支持原帖文字及使用者個人避開理由，支持／出席尚未獨立核實；不採發文者「挺霸凌」或辱詞為客觀定論，不由照片認人或推活動日期。研究者browser DOM實取，writer讀回artifact正文；未完整遍歷回覆，不稱從未澄清。"
        },
        {
            "title": "桃園市桃園區公所-聯絡資訊",
            "url": "https://www.tao.tycg.gov.tw/cp.aspx?n=6329",
            "date": "2022-12-29",
            "note": "第3屆里長表列北埔里／衛佳文，頁內更新2022-12-29，查取日2026-10-19。只作姓名與里別的官方名錄橋接，未獨立核2026人事異動、精確任期或截圖時角色；不證支持、出席或參與爭議。writer讀回研究packet及官方HTML表列，不冒稱自行或主控直接open，不保存聯絡資訊。"
        }
    ],
    "aiNotes": "使用者類別授權「這群避雷」，姓名歸因圖片文字及原帖，不改稱使用者逐名指定。每位獨立personal卡；官方表只作姓名里別橋接、未核2026異動，原帖是第三人列名，支持／出席尚未獨立核實。未認臉、未將照片日期或活動支持寫成已核；未完整遍歷回覆，不稱從未澄清。不公開原圖、研究圖或HTML。搜尋僅canonical姓名，aliases／identifiers／country空，里別、職稱、事件、平台、其他人不作鍵。",
    "lastReviewed": "2026-10-19"
}),
  record({
    "id": "hsiao-ai-yuan-personal-20261019",
    "name": "蕭愛圓",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
        "政治／個人避開"
    ],
    "avoidReasons": [
        "使用者個人避開",
        "原帖列名的個人避開選擇"
    ],
    "confidence": "low",
    "status": "personal",
    "summary": "原帖列名與使用者個人避開；支持／出席尚未獨立核實。原帖發文者將蕭愛圓列為龍岡里對象，使用者以「這群避雷」授權依這批名單作個人避開，並非逐名口頭指定。公所第3屆里長表可橋接姓名與里別，但頁內更新2022-12-29，未獨立確認2026異動。此卡不認定本人支持霸凌、親自出席照片活動、違法或犯罪，不外溢其他人物、居民或機構。",
    "sources": [
        {
            "title": "hmmmmm8891原帖：六位里別與姓名列名",
            "url": "https://www.threads.com/@hmmmmm8891/post/Deo1hLHGgMg",
            "date": "2026-10-18",
            "note": "發文者正文列「龍岡里蕭愛圓」；是第三人列名，不是本人自述。主帖機器時間2026-10-18T13:53:47.000Z，即台北21:53:47。僅支持原帖文字及使用者個人避開理由，支持／出席尚未獨立核實；不採發文者「挺霸凌」或辱詞為客觀定論，不由照片認人或推活動日期。研究者browser DOM實取，writer讀回artifact正文；未完整遍歷回覆，不稱從未澄清。"
        },
        {
            "title": "桃園市桃園區公所-聯絡資訊",
            "url": "https://www.tao.tycg.gov.tw/cp.aspx?n=6329",
            "date": "2022-12-29",
            "note": "第3屆里長表列龍岡里／蕭愛圓，頁內更新2022-12-29，查取日2026-10-19。只作姓名與里別的官方名錄橋接，未獨立核2026人事異動、精確任期或截圖時角色；不證支持、出席或參與爭議。writer讀回研究packet及官方HTML表列，不冒稱自行或主控直接open，不保存聯絡資訊。"
        }
    ],
    "aiNotes": "使用者類別授權「這群避雷」，姓名歸因圖片文字及原帖，不改稱使用者逐名指定。每位獨立personal卡；官方表只作姓名里別橋接、未核2026異動，原帖是第三人列名，支持／出席尚未獨立核實。未認臉、未將照片日期或活動支持寫成已核；未完整遍歷回覆，不稱從未澄清。不公開原圖、研究圖或HTML。搜尋僅canonical姓名，aliases／identifiers／country空，里別、職稱、事件、平台、其他人不作鍵。",
    "lastReviewed": "2026-10-19"
}),
  record({
    "id": "ting-jou-chun-personal-20261019",
    "name": "丁柔淳",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
        "政治／個人避開"
    ],
    "avoidReasons": [
        "使用者個人避開",
        "原帖列名的個人避開選擇"
    ],
    "confidence": "low",
    "status": "personal",
    "summary": "原帖列名與使用者個人避開；支持／出席尚未獨立核實。原帖發文者將丁柔淳列為寶慶里對象，使用者以「這群避雷」授權依這批名單作個人避開，並非逐名口頭指定。公所第3屆里長表可橋接姓名與里別，但頁內更新2022-12-29，未獨立確認2026異動。此卡不認定本人支持霸凌、親自出席照片活動、違法或犯罪，不外溢其他人物、居民或機構。",
    "sources": [
        {
            "title": "hmmmmm8891原帖：六位里別與姓名列名",
            "url": "https://www.threads.com/@hmmmmm8891/post/Deo1hLHGgMg",
            "date": "2026-10-18",
            "note": "發文者正文列「寶慶里丁柔淳」；是第三人列名，不是本人自述。主帖機器時間2026-10-18T13:53:47.000Z，即台北21:53:47。僅支持原帖文字及使用者個人避開理由，支持／出席尚未獨立核實；不採發文者「挺霸凌」或辱詞為客觀定論，不由照片認人或推活動日期。研究者browser DOM實取，writer讀回artifact正文；未完整遍歷回覆，不稱從未澄清。"
        },
        {
            "title": "桃園市桃園區公所-聯絡資訊",
            "url": "https://www.tao.tycg.gov.tw/cp.aspx?n=6329",
            "date": "2022-12-29",
            "note": "第3屆里長表列寶慶里／丁柔淳，頁內更新2022-12-29，查取日2026-10-19。只作姓名與里別的官方名錄橋接，未獨立核2026人事異動、精確任期或截圖時角色；不證支持、出席或參與爭議。writer讀回研究packet及官方HTML表列，不冒稱自行或主控直接open，不保存聯絡資訊。"
        }
    ],
    "aiNotes": "使用者類別授權「這群避雷」，姓名歸因圖片文字及原帖，不改稱使用者逐名指定。每位獨立personal卡；官方表只作姓名里別橋接、未核2026異動，原帖是第三人列名，支持／出席尚未獨立核實。未認臉、未將照片日期或活動支持寫成已核；未完整遍歷回覆，不稱從未澄清。不公開原圖、研究圖或HTML。搜尋僅canonical姓名，aliases／identifiers／country空，里別、職稱、事件、平台、其他人不作鍵。",
    "lastReviewed": "2026-10-19"
}),

  record({
    id: "kao-chih-cheng-personal-20261019",
    name: "高至成",
    aliases: [],
    identifiers: [],
    country: "",
    categories: ["司法／公眾人物案件"],
    avoidReasons: ["使用者個人避開", "已確認兒童傷害致死有罪確定"],
    confidence: "high",
    status: "personal",
    summary: "高至成因成年人故意對兒童犯傷害致人於死罪，有期徒刑7年6月之有罪判決已確定；刑度依一審主文、二審理由及2023年後續官方裁定。最高法院107年度台上字第2107號主文為上訴駁回，但理由一轉述刑度為7年2月，與前述文書衝突；未取得更正裁定，不稱改判或自行認定筆誤。使用者依此選擇對高至成本人個人避開。官方認定2014年7月8日持塑膠拍子揮打受託照顧的未滿2歲兒童，致其翌日死亡；認定有傷害故意、無殺人故意，不是殺人罪定讞。最高法院判決日期為2018年6月28日，精確判決確定日未取得。2023年3月29日裁定假釋中付保護管束，不代表2026年仍受管束。具名媒體將本案與宣布參選鼎西里里長的高至成橋接；本輪未核官方候選登記、資格或黨籍，不擴及家屬、其他人或地方居民。",
    sources: [
      {
        title: "臺灣高雄地方法院104年度訴字第639號刑事判決",
        url: "https://judgment.judicial.gov.tw/FJUD/data.aspx?ty=JD&id=KSDM%2c104%2c%e8%a8%b4%2c639%2c20161229%2c1&ot=in",
        date: "2016-12-29",
        note: "當事人欄具名高至成；主文為成年人故意對兒童犯傷害致人於死罪，處有期徒刑7年6月。事實認定2014年7月8日持塑膠拍子揮打受託照顧的未滿2歲兒童，翌日死亡；理由認定有傷害故意而無殺人故意。僅此一審文件不單獨證明判決已確定。研究者以真實browser DOM實取全文，writer讀回正文，不冒稱自行或主控直接open。"
      },
      {
        title: "臺灣高等法院高雄分院106年度上訴字第236號刑事判決",
        url: "https://judgment.judicial.gov.tw/FJUD/data.aspx?ty=JD&id=KSHM%2c106%2c%e4%b8%8a%e8%a8%b4%2c236%2c20170906%2c1&ot=in",
        date: "2017-09-06",
        note: "上訴人即被告欄具名高至成，明載不服104年度訴字第639號一審判決；主文上訴駁回，理由四記載原審量處7年6月並認量刑允當，保留傷害故意、無殺人故意的區別。研究者browser DOM實取全文，writer讀回；非只據同名推定，也不以二審單獨宣稱確定。"
      },
      {
        title: "最高法院107年度台上字第2107號刑事判決",
        url: "https://judgment.judicial.gov.tw/FJUD/data.aspx?ty=JD&id=TPSM%2c107%2c%e5%8f%b0%e4%b8%8a%2c2107%2c20180628%2c1&ot=in",
        date: "2018-06-28",
        note: "上訴人欄具名高至成，連結106年度上訴字第236號；主文上訴駁回，理由四認上訴違背法律上之程式。理由一卻轉述原刑度為7年2月，與一審主文、二審理由及2023年裁定的7年6月衝突；未取得更正裁定，不解讀成改判或擅稱筆誤。判決日為2018年6月28日；7月2日僅正本證明日期，精確判決確定日未取得。研究者browser DOM實取全文，writer讀回。"
      },
      {
        title: "臺灣高等法院高雄分院112年度聲保字第55號刑事裁定",
        url: "https://judgment.judicial.gov.tw/FJUD/data.aspx?ty=JD&id=KSHM%2c112%2c%e8%81%b2%e4%bf%9d%2c55%2c20230329%2c1&ot=in",
        date: "2023-03-29",
        note: "受刑人欄具名高至成；理由一明載傷害致死判7年6月，經二、三審上訴駁回，確定後移送執行。理由二審核執行指揮書、二審判決等認聲請正當；主文裁定假釋中付保護管束，期間禁止對兒童及少年實施特定不法侵害。支持本案有罪確定及刑度，但未載精確確定日；不證目前管束仍持續、精確出獄日或服滿刑期。研究者browser DOM實取全文，writer讀回。"
      },
      {
        title: "聯合報：曾持「愛的小手」打死2歲童！他出獄選高雄里長 網怒了",
        url: "https://udn.com/vote2026/story/7327/9818294",
        date: "2026-10-16",
        note: "記者郭韋綺具名報導高至成宣布參選鼎西里里長，並明確連結2014年7月8日兒童傷害致死案、7年6月及最高法院駁回上訴；只作媒體身分橋接與參選消息，不當官方候選登記或資格審定。研究者browser DOM實取全文，writer讀回；不採網友評價、鄰居態度或外溢家屬責任。"
      },
      {
        title: "知新聞：里長參選人爆曾虐童入獄！打死2歲童遭判囚7年半　鄰居、社會局這樣說",
        url: "https://www.knews.com.tw/news/5961D95D39E1878528C251FB78A501BC",
        date: "2026-10-15",
        note: "記者王勇超具名採訪與看板圖說將鼎西里參選人高至成與本案橋接，非官方候選登記。導言寫2018年事件，正文另寫2014年7月8日；三審日期寫2018年7月，與官方2018年6月28日不一致，事件日與判決日採官方，不把7月2日正本日期當確定日。報導截至截稿未獲本人回應不等於承認。研究者browser DOM實取全文，writer讀回；Yahoo同稿不另計獨立來源。"
      }
    ],
    aiNotes: "依持續避雷收錄對話的圖片intake及獨立可歸屬來源，建立最小personal／high本人卡；high限具名媒體同人橋接及官方有罪確定事實，不消除文書衝突或擴張為候選資格判定。四官方文書當事人欄均明文高至成；兩組具名媒體橋接鼎西里參選人與2014年本案，不靠人臉或純同名。一審7年6月、二審駁回及2023年裁定記載7年6月經二三審駁回確定後執行；三審理由一7年2月原樣保留，不稱改判、不擅定筆誤。精確判決確定日未取得，2018年6月28日只作三審判決日，7月2日只正本證明日。2023年付保護管束為歷史裁定，未核目前持續狀態、官方候選登記、資格與黨籍。認定傷害故意而無殺人故意，不稱殺人罪；不擴家屬、地方、政黨或其他人，不放被害人姓名、和解金或不必要背景。沿用研究者browser DOM全文，writer讀回六份正文及研究packet，不冒稱主控直接open。搜尋只高至成，aliases／identifiers／country空；不公開使用者原圖、研究圖或HTML。",
    lastReviewed: "2026-10-19"
  }),
  record({
    id: "isaac-llin-reply-personal-20261019",
    name: "林忠裕",
    aliases: ["isaac.llin"],
    identifiers: [],
    country: "",
    categories: ["人物"],
    avoidReasons: ["使用者個人避開", "不接受針對他人識字與教育的貶抑回覆"],
    confidence: "low",
    status: "personal",
    summary: "姓名與帳號是否為同一人尚未驗證：林忠裕為發文者對isaac.llin的指認，未確認同人，也未證明不是本人。使用者知悉此缺口，仍指定納入姓名及帳號作個人避開備忘。已核實isaac.llin在公開回覆中以「你不識字」及「沒有受過義務教育和家庭教育」貶抑他人的表達；不把該帳號發言當成林忠裕本人已確認的行為。這是個人價值選擇，不是違法、犯罪、已提告或黨派認定；不擴及任職單位或其他同名者。",
    sources: [
      {
        title: "isaac.llin公開帳號個人頁",
        url: "https://www.threads.com/@isaac.llin",
        date: "查核日 2026-10-19",
        note: "研究者isaac-research以browser DOM實取公開個人頁正文，可確認handle為isaac.llin；writer讀回source-packet正文，不冒稱自行直接open。頁面未提供可採的實際姓名及職務橋接，不從自介符號推職業。只作帳號識別，不採其他發文；標題為客觀描述。"
      },
      {
        title: "isaac.llin：針對他人識字與教育的公開回覆",
        url: "https://www.threads.com/@isaac.llin/post/DepPwMDkxYO",
        date: "2026-10-19",
        note: "研究者isaac-research以browser DOM實取精確permalink正文、作者isaac.llin、機器時間及有限父串上下文；writer讀回source-packet與research-report，不冒稱直接open原帖。回覆可見「你不識字」與「沒有受過義務教育和家庭教育」；機器時間2026-10-18T17:43:02.000Z，台北2026-10-19 01:43:02（UTC+08:00），date採台北日期。僅支持此帳號發出本次回覆，不把其餘政治或宗教說法當事實，不核旁支事件。公開頁含登入提示，未遍歷完整回覆、編輯歷史或作者後續立場，不宣稱從未道歉或更正。標題為客觀描述。"
      },
      {
        title: "tiffanyeeyee：指認姓名及表達報案計畫的貼文",
        url: "https://www.threads.com/@tiffanyeeyee/post/DepojS5E3ug",
        date: "2026-10-19",
        note: "研究者以browser DOM實取正文，主控讀回source-packet。發文者寫出「林忠裕先生」並表達報案計畫；只證明發文者如此指認，不證姓名與帳號為同一人、任職屬實、已報案、已提告或有罪。機器時間2026-10-18T21:19:43.000Z＝台北2026-10-19 05:19:43；標題為描述性標題。研究資料顯示本文曾編輯，原始版本與修改時間未核；未採附件作姓名橋接。"
      }
    ],
    aiNotes: "使用者在得知姓名與帳號未橋接後，明示仍納入姓名並備註未驗證；依本案指定先行收錄為personal／low，不將此例外套成已確認同人。林忠裕是第三人指認，與isaac.llin是否同人尚未確認；未證實是，也未證實不是。已核事實僅為isaac.llin帳號的特定公開回覆，個人避開理由為不接受針對他人識字與教育的貶抑表達；不把發言直接歸責給姓名本人，不推職務、黨派、心理動機或法律責任。研究者browser DOM實取profile、精確reply與外層指認貼文，writer及主控讀回packet，不冒稱自行直接open。保留UTC／台北時間與有限上下文、編輯及後續立場缺口。搜尋僅使用者指定姓名林忠裕及字面handle isaac.llin，identifiers／country空，不加理由、平台、職務或其他人搜尋鍵。不公開使用者原圖、不製圖或搬研究截圖。",
    lastReviewed: "2026-10-19"
  }),
  record({
    id: "chao-shih-huang-laure-chao-post-personal-20261017",
    name: "趙世煌",
    aliases: ["laure_chao"],
    identifiers: [],
    country: "",
    categories: ["政治／個人避開"],
    avoidReasons: ["使用者個人避開", "不接受本次公開貼文文字及配圖呈現"],
    confidence: "medium",
    status: "personal",
    summary: "使用者不接受laure_chao公開貼文「小小賴清德拿下」的文字及配圖呈現，選擇個人避開公開顯示名為趙世煌的該帳號所指本人。公開個人頁同頁顯示趙世煌與laure_chao，只作公開名稱與帳號橋接，不是法定姓名認證。原帖公開畫面為靜態照片，可見手指在螢幕人物頭部上下方；不以面孔確認照片人物，也不推論手勢動機。同作者後續另篇以「網軍邏輯」比較幫黃國昌辦喪禮與他人發這句話的不同標準，僅保存其說法，不視為對第三人的指控已證。這是使用者個人價值選擇，不是犯罪、威脅、暴力、違法或黨派認定；只限本人，不擴及職務、機構或其他人。另補同帳號兩則公開選舉貼文：2026-11-22，作者以其所述許甫協助處理車禍為由替許甫辯護，表示不認為許甫歧視弱勢，並呼籲11/28催票投票；2026-11-19，作者另於「民眾黨」主題呼籲大家在11/28一起幫忙。只記該帳號的公開表態，不獨立證實車禍或協助經過、歧視爭議，也不據此推定黨籍、黨職、正式代表身分或實際投票。",
    sources: [
      {
        title: "趙世煌公開Threads個人頁",
        url: "https://www.threads.com/@laure_chao",
        date: "查核日 2026-10-17",
        note: "研究者以browser取得個人頁正文，同頁顯示「趙世煌」與「laure_chao」，writer讀回其source-packet正文；僅橋接公開顯示名與帳號，不是法定實名或自介職務認證，不採旁支發文。標題為客觀描述，非聲稱逐字HTML title。"
      },
      {
        title: "laure_chao：小小賴清德拿下",
        url: "https://www.threads.com/@laure_chao/post/DekIEGAkkH2",
        date: "2026-10-17",
        note: "研究者browser實取單篇正文，作者laure_chao、文字「小小賴清德拿下」；機器時間2026-10-16T17:59:38.000Z，換算台北2026-10-17 01:59:38（UTC+08:00），date採台北日期。研究者目視公開畫面一張靜態IMG照片，手指在螢幕人物頭部上下方；不以面孔確認人物、不推動機或法律定性。writer讀回研究packet，不冒稱直接open或自行目視原頁。完整留言受登入提示限制，未取得所有作者回覆。標題為客觀描述。"
      },
      {
        title: "laure_chao：後續公開回應",
        url: "https://www.threads.com/@laure_chao/post/DelKDuQid2K",
        date: "2026-10-17",
        note: "研究者browser實取同作者另篇正文：「網軍邏輯：我們可以幫黃國昌辦喪禮，但是其他人不能發小小賴清德拿下喔！」機器時間2026-10-17T03:36:18.000Z，台北2026-10-17 11:36:18（UTC+08:00）。只保存其對政治表達採不同標準的比較說法，文中對他人的指控不視為已證事件；這是另篇發文，不是原帖reply。不認定為道歉、撤回或完整立場，未遍歷完整回覆與歷史，不宣稱從未更正。writer讀回研究packet；標題為客觀描述。"
      },
      {
        title: "laure_chao：替許甫辯護並呼籲11/28催票投票",
        url: "https://www.threads.com/@laure_chao/post/DgB62vWkpMW",
        date: "2026-11-22",
        note: "主控實讀公開原帖DOM與time元素，作者為laure_chao；機器時間2026-11-22T04:28:46.000Z，台北2026-11-22 12:28:46（UTC+08:00）。作者以其所述許甫協助處理車禍為由，表示不認為許甫歧視弱勢，並呼籲11/28催票投票。只證作者如此評論及呼籲，未獨立核實車禍、協助經過或歧視爭議。標題為描述性標題。"
      },
      {
        title: "laure_chao：在「民眾黨」主題呼籲11/28支持動員",
        url: "https://www.threads.com/@laure_chao/post/Df6WkLGEjRq",
        date: "2026-11-19",
        note: "主控實讀公開原帖DOM與time元素，作者為laure_chao；機器時間2026-11-19T05:51:03.000Z，台北2026-11-19 13:51:03（UTC+08:00）。作者在「民眾黨」主題呼籲11/28大家一起幫忙。只證該則公開動員表態，不推定文中「兩年前」的具體指涉、作者黨籍、黨職、正式代表身分或實際投票。標題為描述性標題。"
      }
    ],
    aiNotes: "依使用者2026-10-17明示避雷授權建立personal／medium最小本人卡；原避雷理由仍是不接受原帖文字與配圖呈現，不推犯罪、黨派、動機、威脅、暴力或違法。沿用研究者browser實取三來源並讀回source-packet與research-report，不冒稱writer直接open。公開顯示名非實名認證，不新增職務、年齡或學校背景；不擴及機構及其他人。保留原帖UTC與台北跨日時間及另篇後續比較說法；未取得完整留言或遍歷全部回覆，不認定道歉、撤回或從未更正。搜尋只趙世煌／laure_chao，country／identifiers空；理由、平台、職稱與第三人不作鍵。公開原帖已足夠歸因，證據最小化，不公開原圖、不製作裁圖或搬入研究截圖。2026-11-23只補同帳號兩則已核選舉貼文作為公開表態，不另代填使用者的新理由。主控以具名browser工作階段實讀兩單則公開原頁的DOM正文與time元素；本輪編輯僅讀回交接材料，未另開原頁。文中第三人與政黨不納入避雷範圍，發文內容不等於事件查證或選票、黨職證明。",
    lastReviewed: "2026-11-23"
  }),
  record({
    id: "lanai-hotpot-taiwan-province-title-personal-20261010",
    name: "辣奶火鍋",
    aliases: ["辣奶火锅"],
    identifiers: [],
    country: "",
    categories: ["人物／社群帳號"],
    avoidReasons: ["使用者個人避開", "截圖影片標題使用「台湾省」稱呼"],
    confidence: "low",
    status: "personal",
    summary: "使用者因截圖影片標題使用「台湾省」稱呼，選擇個人避開截圖所指的辣奶火鍋。使用者提供的截圖可見UP名稱「辣奶火锅」與標題片段「台湾省的新人V想开播」；僅支持畫面呈現，原始影片永久連結、時戳、標題是否由本人設定及原始歸屬尚待核實，不能當作本人親口表態或完整政治立場已證。YouTube帳號是否同一人亦未核，不作跨平台身分橋接。這是使用者個人價值選擇，不是違法或官方認定；只限截圖所指本人，不擴及同名店家、其他人物或平台。",
    sources: [
      {
        title: "使用者截圖：辣奶火锅帳號與影片標題（最小原位裁切）",
        url: "evidence/user-submissions/2026-10-10-lanai-hotpot-bilibili-title-crop.png",
        date: "收件日 2026-10-10",
        note: "截圖可見UP名稱「辣奶火锅」與標題穩定片段「台湾省的新人V想开播」，只支持畫面文字，不獨立證明標題由本人設定、本人親口發言或完整政治立場。原影片永久連結、時戳、原始歸屬及YouTube帳號同人橋接未核；畫面「20小時前」不回推日期，收件日不是發文日或事件日。由757×711 RGB原圖[79,375,477,470]最小原位裁成398×95 RGB PNG，metadata空；保留原截圖已有紅圈、標題與帳號，不重畫、不轉色、不縮放、不合成、無遮罩，不公開外層評論或完整原圖。SHA-256：f75cf7803c796ee19d6ad64c027f02c47562ffca827995a0b102e71f021700ec；RGB pixel SHA-256：0d3af90e2df8857dcd464eb7682aac9c86b798d9b6c0c2279d7b2d277012589a。"
      }
    ],
    aiNotes: "使用者2026-10-10明示「入庫啊」，依截圖影片標題使用「台湾省」建立本人personal／low個人避雷。只有使用者截圖，未研究或列外部來源；原影片永久連結、時戳、標題是否本人設定與原始歸屬待核，不寫成本人親口表態或完整政治立場已證。YouTube帳號同人橋接未核，不新增本名或其他帳號；不採外層「放棄台灣市場／紅不起來／底邊」動機與評價。只限截圖所指本人，不外溢其他人物、同名店家或平台。搜尋僅辣奶火鍋／辣奶火锅，country／identifiers空，政治只分類；標題、事件、理由、平台與第三人詞不作搜尋鍵。2026-10-10只為收件與整理日，相對20小時前不回推。",
    lastReviewed: "2026-10-10"
  }),
  record({
  "id": "su-heng-peaceful-unification-personal-20261007",
  "name": "蘇恆",
  "aliases": [
    "苏恒"
  ],
  "identifiers": [],
  "country": "",
  "categories": [
    "政治／個人避開"
  ],
  "avoidReasons": [
    "使用者個人避開",
    "長期推動兩岸和平統一的公開傳記立場"
  ],
  "confidence": "medium",
  "status": "personal",
  "summary": "使用者因主辦方公開傳記載明蘇恆長期推動兩岸和平統一，依此公開立場選擇個人避開本人。巾幗建新力論壇2023主辦方手冊介紹其政治生涯曾任新黨副秘書長，多年致力兩岸和平統一，並在YouTube創立野禮傳媒；僅按2023年的公開介紹，不證現職或完整政治信念。本輪未取得匹配截圖的原片，不將截圖問句歸為本人發言或完整立場，一國兩制也不採。這是使用者個人價值選擇，不是違法或官方認定；只限蘇恆本人，不擴及媒體、政黨或其他來賓。",
  "sources": [
    {
      "title": "巾幗建新力論壇2023 Programme Book｜蘇恆講者介紹",
      "url": "https://www.womenpowerforumhk.com/files/WPF23_Programme%20Book.pdf",
      "date": "2023-06-30",
      "note": "沿用主控已下載並直接讀取的主辦方2023論壇手冊：PDF第51頁、印刷第49頁，列蘇恆／SU HENG；中文傳記稱其曾任新黨副秘書長，多年致力兩岸和平統一並在YouTube創立野禮傳媒。僅支持2023介紹的歷史角色與公開傳記立場，不證現職、完整政治信念或一國兩制；不採選區資訊。2023-06-30為論壇活動日期，不是PDF出版日，出版時間未取得。原始PDF SHA-256：23aff5b74263bcdde035bc76d292874e40e811807db0d7697ddf639f4f818c45。"
    },
    {
      "title": "太報：堅信唯有「柯侯配」才能贏！蔡正元嗆：若國民黨等於侯友宜，我退黨",
      "url": "https://www.taisounds.com/news/content/71/90796",
      "date": "2023-11-09",
      "note": "沿用主控已直接核對正文與圖說；鄭惠元2023-11-09報導，圖說列新黨前副秘書長蘇恆及其網路節目《野禮會客室》，翻攝自蘇恆政經觀察YouTube。僅作人物與節目身分橋接，不是本人政治主因或現職證據；蔡正元的言論不歸給蘇恆，不以男來賓人像辨識或猜名。"
    },
    {
      "title": "主辦方2023論壇手冊：蘇恆英文傳記首段（2026-10-07渲染節錄）",
      "url": "evidence/public-sources/2026-10-07-su-heng-forum-bio-excerpt.png",
      "date": "渲染日 2026-10-07",
      "note": "此PNG是已下載主辦方2023手冊PDF第51頁（印刷49頁）於2026-10-07以144dpi渲染的英文傳記首段節錄，不是使用者截圖或本人原片。五行記述Su Heng曾任New Party Deputy Secretary-General，striving to promote the peaceful reunification across the Taiwan Strait；只支持該主辦方傳記文字。由原生RGB render原位裁[437,451,920,602]成483×151，不縮放、不轉色、不合成、無遮罩；原render無ICC，裁圖亦無ICC。無人像、選區、段落外文字、手機UI或網友內容；渲染日不是活動日或PDF出版日。SHA-256：c09a4f6a04a649712a64cd6d47999a5ec5d7f67cb8db74332e696f2ec78499e7；RGB pixel SHA-256：54611e7dd5ea5cbc9ae6fee3c2eb5ddba773b3c513b044cefed9e442415d30ec。"
    }
  ],
  "aiNotes": "personal／medium僅為使用者依主辦方2023公開傳記所載長期推動兩岸和平統一選擇本人個人避開，不是違法、官方認定、一國兩制或完整政治信念的定論。曾副秘書長與創立野禮只按2023來源時點，不當現職；太報2023-11-09鄭惠元報導僅身分與節目橋接，不將蔡正元言論套給本人。本輪未取得原片，永久URL、標題、日期、時間碼與發言歸因未核，不將截圖問句歸本人或完整立場；一國兩制也不採，不用頻道索引猜原片或猜男性姓名。兩張使用者截圖只作避雷意圖與查核線索，不作公共證據；不公開原圖、中天或留言者，不採網友說法、總經理、生日或2018選區。公開PNG是2026-10-07渲染的主辦方2023手冊最小文字節錄，不是本人原片。只本人，搜尋僅蘇恆／苏恒，country／identifiers空；媒體、政黨、節目、平台、職稱、理由與事件詞不作搜尋鍵，政治僅分類。",
  "lastReviewed": "2026-10-07"
}),
  record({
    id: "chi-kuan-min-child-abuse-indictment-personal-20261007",
    name: "戚冠民",
    aliases: [],
    identifiers: [],
    country: "",
    categories: ["司法／公眾人物案件"],
    avoidReasons: ["使用者個人避開", "兒少案件起訴報導"],
    confidence: "medium",
    status: "personal",
    summary: "使用者依戚冠民涉及重大兒少案件的具名起訴報導，選擇個人避開本人。據TVBS與壹蘋新聞網2026-05-14報導，國小外聘籃球教練戚冠民遭士林地檢署依兒少性剝削、乘機性交及對未滿14歲兒童猥褻等罪嫌起訴，移審後法院裁定羈押；指控均依媒體轉述起訴內容，不是法院已認定犯罪。報導所稱53人為整案被害人數，不表示53人全遭性侵或猥褻。截至2026-10-07，本輪未取得本案司法原件、全文或案號，亦未確認有罪定讞；不把未取得說成文件不存在，不認定有罪、定讞或刑度；5月報導不證明10月延押或認罪。只限戚冠民本人本案的個人選擇，不擴及政黨、學校、家屬或其他人。",
    sources: [
      {
        title: "TVBS：53童受害！北市國小籃球教練偷拍性侵遭求重刑　法院裁定續押",
        url: "https://news.tvbs.com.tw/local/3204500",
        date: "2026-05-14",
        note: "沿用主控已直接讀取正文與署名日期；編輯梁雪婷。報導具名國小外聘籃球教練戚冠民，稱士林地檢署於2026-05-13依兒少性剝削防制條例、成年人故意對兒童犯乘機性交、對未滿14歲兒童猥褻等罪起訴，整案被害者53人，移審士林地院後羈押。僅媒體轉述起訴內容與司法程序，不是直接核司法原件或法院有罪認定；不將53人全改寫為性侵被害者，不延伸到10月程序。"
      },
      {
        title: "壹蘋新聞網：人神共憤！國小籃球教練偷拍性侵猥褻53學童　起訴後續押",
        url: "https://news.nextapple.com/local/20260514/F7D3533A4910266AA13B1DF2B80FB876",
        date: "2026-05-14",
        note: "沿用主控已直接讀取正文與署名日期；記者張欽。報導具名戚冠民為國小籃球教練，據起訴統計整案被害53人，轉述兒少性影像、乘機性交及猥褻指控，稱起訴移審後法院裁定續押3個月。首段「今」與後段「昨天」有日期矛盾，不用本篇判定精確起訴日，也不合稱兩篇確認同日；不是直接核起訴書或裁定，不證明有罪、定讞、刑度或10月延押。"
      },
      {
        title: "使用者截圖：兒少案件新聞標題（最小裁切）",
        url: "evidence/user-submissions/2026-10-07-chi-kuan-min-child-abuse-headline.png",
        date: "收件日 2026-10-07",
        note: "只支持截圖呈現新聞標題「北市國小狼教練性侵偷拍53童！千部不雅片藏手機 延押2月」，不獨立證明標題指控、被害類型或最新延押；裁圖未呈現姓名、日期與完整URL，身分及5月程序另依兩篇具名媒體報導。收件日不是發文或事件日。原圖[198,2350,1205,2484]原位裁成1007×134原生RGB PNG，不縮放、不轉色、無遮罩，metadata僅icc_profile且保留原ICC；不公開原圖、外層政治猜測、帳號頭像、UI或示意圖。SHA-256：a4d0abb72538ff8ee257215036543e4d253def47521b12607184511a1eede663；RGB pixel SHA-256：a9f7eca23aa8cab1bebd15493a85f69aa6654de580eec6ef9336a18677083a24。"
      }
    ],
    aiNotes: "personal／medium只代表使用者依具名起訴報導選擇本人個人避開，不是有罪、定讞或刑度認定。只沿用主控已讀兩篇2026-05-14媒體，未直接讀司法原件；精確起訴日2026-05-13僅依TVBS，壹蘋今／昨天矛盾不合稱同日。53是整案被害數，不是53人全遭性侵。5月來源不能證明10月延押2月或認罪，截圖標題只證畫面文字，不採其最新程序為事實。外層政黨掩蓋猜測不具證據，不收入事實；不擴政黨、學校、家屬或其他人。搜尋只戚冠民，aliases／identifiers／country空；職稱、機構、媒體、事件及理由詞不作搜尋鍵，分類採司法人物而非政治。",
    lastReviewed: "2026-10-07"
  }),
  record({
  "id": "chen-yi-min-drug-harm-reduction-remarks-personal-20261006",
  "name": "陳宜民",
  "aliases": [
    "陈宜民"
  ],
  "identifiers": [],
  "country": "",
  "categories": [
    "政治／公眾人物"
  ],
  "avoidReasons": [
    "使用者個人避開",
    "公共衛生／減害政策爭議發言"
  ],
  "confidence": "medium",
  "status": "personal",
  "summary": "使用者依陳宜民這次公開公共衛生／減害政策爭議發言，選擇個人避開本人。據聯合報2026-10-06報導，陳宜民在10月5日國民黨主委戰情室網路專訪中，批評沈伯洋把毒品解釋為美沙冬是「有點硬拗」；同段也報導他稱國民黨「從來沒有反對減害計畫」。此為媒體轉述，未直接核對完整原節目影音；不將後者否認改寫為他本人或所有黨員反對減害。不判定沈伯洋或蔡英文相關主張真偽，不認定陳宜民違法、故意造謠或醫學結論。只限本次發言所涉本人個人選擇，不擴其他人物、政黨、醫院或媒體。",
  "sources": [
    {
      "title": "聯合報：陳宜民批沈伯洋「美沙冬說」硬拗",
      "url": "https://udn.com/news/story/124652/9796680",
      "date": "2026-10-06",
      "note": "沿用主控已直接讀取正文；2026-10-06 00:00，沈能元／廖靜清／鄭媁報導10月5日事件。正文列台灣減害協會創會長、前立委陳宜民，報導其在國民黨主委戰情室網路專訪批沈伯洋把毒品解釋為美沙冬「這就有點硬拗了」，同段保留他稱國民黨「從來沒有反對減害計畫」的否認。只作媒體報導的身分與發言歸因，非親自核原節目完整影音；不裁定背景人物主張或醫學內容真偽。"
    },
    {
      "title": "使用者截圖：陳宜民減害政策爭議新聞標題（最小裁切）",
      "url": "evidence/user-submissions/2026-10-06-chen-yi-min-harm-reduction-headline.png",
      "date": "收件日 2026-10-06",
      "note": "裁圖僅可見新聞標題「被青鳥點名 陳宜民：沈伯洋稱毒品指美沙冬是在硬拗」；只支持截圖呈現該標題，不是完整本人發言或原節目影音。裁圖不含日期、署名、來源網站標誌、人像、手機UI或下方資訊；收件日不是發文日或事件日。原圖[32,550,1245,960]原位裁成1213×410原生RGB，不縮放、不轉色、無遮罩，metadata僅icc_profile且保留原ICC，不公開原圖。SHA-256：ae88693b09694a0c2eb60648386047cfd07b40810e7199780ec0161b75efd28a；RGB pixel SHA-256：5d6423f9ba250bc07edd716d2063fda90b9780fbe16b1be553050dbb43e0061f。"
    }
  ],
  "aiNotes": "只收陳宜民本人本次公开政策爭議發言的personal／medium個人避開；不是違法、故意造謠、醫學判定或其他舊爭議的結論。沿用主控已讀的聯合報單一新聞，未直接讀原節目完整影音；保留媒體轉述其稱國民黨從來沒有反對減害計畫，不改寫為本人或所有黨員反對減害，不判定沈伯洋／蔡英文相關主張真偽。使用者裁圖僅新聞標題，沒有日期署名，收件日2026-10-06與媒體所述事件10月5日分開。搜尋只陳宜民／陈宜民，country／identifiers空；職稱、原因、其他人、政黨、醫院、媒體或事件詞不作搜尋鍵。不擴黃晶晶／晶食堂。",
  "lastReviewed": "2026-10-06"
}),


  record({
  "id": "chen-shih-hua-zhongai-suspected-violence-personal-20261005",
  "name": "陳士樺",
  "aliases": [
    "陈士桦"
  ],
  "identifiers": [],
  "country": "",
  "categories": ["人物"],
  "avoidReasons": [
    "使用者個人避開",
    "疑似暴力事件（未核實）"
  ],
  "confidence": "low",
  "status": "personal",
  "summary": "疑似涉及教唆帶隊砸車（僅截圖指控，未核實），使用者要求先行個人避開。未具名發文者在截圖中如此指控陳士樺；不認定指控屬實。人物身分、身分關係、原帖、作者、發文與事件日期、完整影片及司法結果均未獨立核實；不認定犯罪、起訴、定讞或警方消極，也不由未核實反推指控虛假或本人清白。只限截圖所指本人，不擴及其他同名者、家人、其他人物、警方或政黨。",
  "sources": [
    {
      "title": "使用者截圖：陳士樺相關疑似指控文字（最小裁切）",
      "url": "evidence/user-submissions/2026-10-05-chen-shih-hua-suspected-allegation-text.png",
      "date": "收件日 2026-10-05",
      "note": "使用者提供截圖，未見可歸屬作者或日期；只記錄上述未具名發文者對陳士樺的指控，不獨立證明事件、身分或關係。收件日不是發文日或事件日。原圖[178, 352, 1248, 638]原位裁成1070×286原生RGB，無遮罩／無mask，metadata僅icc_profile；只公開本人的可讀指控文字，不公開原圖、另一姓名段、照片、頭像、手機UI、第三人或hashtags。SHA-256：87779cdbb0f8b409c8541ffd03be7309b71fe3815fe3b719e4af073dde762193；RGB pixel SHA-256：a7a673624f1bb1b17ee3e795a130442f495d6c4593ac0f28b7a71cd69272036f。"
    }
  ],
  "aiNotes": "使用者最新明示「你就加」「用疑似就好」，本案先收本人personal／low疑似待核；此為特定個人風險選擇，不是犯罪或官方認定。人物身分、身分關係、原帖、作者、發文與事件日期、完整影片及司法結果均未獨立核實；不認定犯罪、起訴、定讞或警方消極，也不由未核實反推指控虛假或本人清白。只限截圖所指本人，不擴及其他同名者、家人、其他人物、警方或政黨。未取得可歸屬原帖、本案可信具名新聞或警政原件；未直接讀到官方PDF，不列官方來源。身分關係只來自截圖，不冒稱現任角色。搜尋只留各卡本人姓名；陳卡另保留本名簡體變體，徐卡無別名，country／identifiers空；職稱、地區、關係、事件、理由、平台、媒體及其他姓名不作搜尋鍵。",
  "lastReviewed": "2026-10-05"
}),

  record({
  "id": "hsu-pei-wen-zhongai-suspected-violence-personal-20261005",
  "name": "徐佩雯",
  "aliases": [],
  "identifiers": [],
  "country": "",
  "categories": [
    "人物"
  ],
  "avoidReasons": [
    "使用者個人避開",
    "疑似暴力事件（未核實）"
  ],
  "confidence": "low",
  "status": "personal",
  "summary": "疑似涉及教唆毆打工讀生及搶手機威脅相關事件（僅截圖指控，未核實），使用者要求先行個人避開。未具名發文者在截圖中指控徐佩雯教唆毆打，並敘述搶手機及威脅；不認定她本人實際搶手機、威脅或指控屬實。人物身分、身分關係、原帖、作者、發文與事件日期、完整影片及司法結果均未獨立核實；不認定犯罪、起訴、定讞或警方消極，也不由未核實反推指控虛假或本人清白。只限截圖所指本人，不擴及其他同名者、家人、其他人物、警方或政黨。",
  "sources": [
    {
      "title": "使用者截圖：徐佩雯相關疑似指控文字（最小裁切）",
      "url": "evidence/user-submissions/2026-10-05-hsu-pei-wen-suspected-allegation-text.png",
      "date": "收件日 2026-10-05",
      "note": "使用者提供截圖，未見可歸屬作者或日期；只記錄上述未具名發文者對徐佩雯的指控，不獨立證明事件、身分或關係。收件日不是發文日或事件日。原圖[178, 644, 1248, 938]原位裁成1070×294原生RGB，無遮罩／無mask，metadata僅icc_profile；只公開本人的可讀指控文字，不公開原圖、另一姓名段、照片、頭像、手機UI、第三人或hashtags。SHA-256：2df1438c472d5c4d478324fbe2bbe5e5b5d85c578488cd4f526e35c2969e84e2；RGB pixel SHA-256：6fdc04a3948de4171daaeae43b6149fec9e460e45b4e6fb56e8a32d80ca37bf0。"
    }
  ],
  "aiNotes": "使用者最新明示「你就加」「用疑似就好」，本案先收本人personal／low疑似待核；此為特定個人風險選擇，不是犯罪或官方認定。人物身分、身分關係、原帖、作者、發文與事件日期、完整影片及司法結果均未獨立核實；不認定犯罪、起訴、定讞或警方消極，也不由未核實反推指控虛假或本人清白。只限截圖所指本人，不擴及其他同名者、家人、其他人物、警方或政黨。未取得可歸屬原帖、本案可信具名新聞或警政原件；未直接讀到官方PDF，不列官方來源。身分關係只來自截圖，不冒稱現任角色。搜尋只留各卡本人姓名；陳卡另保留本名簡體變體，徐卡無別名，country／identifiers空；職稱、地區、關係、事件、理由、平台、媒體及其他姓名不作搜尋鍵。",
  "lastReviewed": "2026-10-05"
}),

  record({
    "id": "zheng-fang-xing-child-privacy-reply-personal-20261005",
    "name": "鄭方形",
    "aliases": [
        "郑方形"
    ],
    "identifiers": [],
    "country": "",
    "categories": ["人物／社群帳號"],
    "avoidReasons": [
        "使用者個人避開",
        "兒童隱私詢問回覆態度"
    ],
    "confidence": "low",
    "status": "personal",
    "summary": "使用者依截圖所呈現對兒童影像或聲音是否取得家長同意之詢問的回覆態度，選擇個人避開鄭方形本人。截圖中zheng.fang.xing帳號回覆「關你屁事」；公開個人頁僅橋接鄭方形與該帳號的公開自介，尚未直接讀到本人原始回覆永久連結及完整上下文，不稱已獨立直接核實本人回覆。使用者採風險優先的個人避開；圖卡所指同名毒品判決與候選人是否同一人尚未確認，未證實是本人，也未證實不是本人，保留待確認線索而不列為已確認案底。此為個人價值選擇，不認定未取得家長同意、侵害兒童隱私、幼童受害、違法或犯罪；只限本人，不外溢家屬、園方、孩子、發文者或政黨。",
    "sources": [
        {
            "title": "鄭方形 Threads 公開個人頁",
            "url": "https://www.threads.com/@zheng.fang.xing",
            "date": "查核日 2026-10-05",
            "note": "沿用主控已讀公開頁：名稱鄭方形，自介「我是鄭方形。台南市中西區北區議員參選人。立委陳亭妃前助理。」只橋接公開姓名、zheng.fang.xing帳號與自述身分，不證正式候選登記、現任議員、所有自述真實、黨籍或爭議回覆內容。"
        },
        {
            "title": "Threads 發文者描述遭封鎖的原帖",
            "url": "https://www.threads.com/@miss_ouo_/post/DeEk4TVFMUh",
            "date": "2026-10-04",
            "note": "沿用主控已讀正文「我被台南市議員候選人鄭方形封鎖了／我不過請問他這個問題而已欸🥺」。遭封鎖僅為發文者說法，不是本人承認或已獨立核實。主帖機器時間2026-10-04T11:55:44.000Z，台灣2026-10-04 19:55:44+08:00；只屬發文時間，不是回覆或封鎖發生時間，亦不證未經家長同意或兒童受害。"
        },
        {
            "title": "候選人前科查核站：同名判決的身分限制說明",
            "url": "https://guilty.policy2026.workers.dev/",
            "date": "查核日 2026-10-05",
            "note": "主控已讀現行鄭方形條目：該站說同名毒品判決欠缺可交叉比對識別，未找到候選人與此前科的媒體連結，故暫不列入。此為第三方查核站的自述，不是法院原文或同人證明，也不證明不是本人；只保留同名線索與身分待確認，不作本人有罪或清白的依據。"
        },
        {
            "title": "使用者截圖：家長同意詢問（最小裁切）",
            "url": "evidence/user-submissions/2026-10-05-zheng-fangxing-consent-question-crop.png",
            "date": "查核日 2026-10-05",
            "note": "保留完整兩行詢問影像或聲音是否取得家長同意；問題本身不證未取得同意、侵害或受害事實。原圖[229,1705,1115,1850]原位裁成886×145原生RGB，未遮罩，metadata僅icc_profile，無帳號、頭像、手機UI、幼童影像或刑案圖卡。SHA-256：5e8694f3511cf1b0b544c734a0f38ebb25cc999c20b99247c7185fcb0a49500b；RGB pixel SHA-256：11c16b05b67746107ac33059d02c86b03a33da136bfe795a11b38166a9ed746d。"
        },
        {
            "title": "使用者截圖：帳號回覆（裁切及去識別遮罩）",
            "url": "evidence/user-submissions/2026-10-05-zheng-fangxing-reply-crop.png",
            "date": "查核日 2026-10-05",
            "note": "只保留zheng.fang.xing帳號與回覆「關你屁事」，不等於已直接核讀本人原始回覆永久連結或完整上下文。原圖[62,2000,750,2235]原位裁成688×235原生RGB，再以相對矩形[0,0,149,131]、[550,0,688,130]（Pillow含端點）白色遮罩移除頭像與時間；不是未遮罩無損裁圖。metadata僅icc_profile，無原影片幼童、其他網友頭像、手機UI或刑案圖卡。SHA-256：d73e7487dced204f69417a5b1ecea0ac68a04bc40804ee901e7b64418b0dccc2；RGB pixel SHA-256：97fba160f0acd58a245c85db40bf867771e813679f42aad5a551626673c3040f。"
        }
    ],
    "aiNotes": "持續避雷收錄之使用者個人選擇，僅鄭方形本人personal／low，主因為截圖對兒童影像同意詢問的回覆態度。使用者指定風險優先，有具體負面線索就先個人避開，不因未定讞或身分缺口替本人排除風險；此為避開閾值，不是自行宣告司法有罪。主控已直接讀公開profile與發文者原帖，可窄幅橋接公開自介與帳號，不稱正式登記候選人、現任議員或已直接獨立核本人原始回覆。封鎖僅發文者主張；原始回覆永久連結、完整上下文、回覆及封鎖時間未核。問題不證無家長同意、侵害或幼童受害。原刑案圖不公開；同名判決與候選人是否同一人尚未確認，目前沒有足夠證據確認是本人，也沒有證據證明不是本人，不列為已確認案底。第三方查核站只支持其保留身分疑點，不採其他姓名為本人已核曾用名，不列案號刑度。刑案研究已完成，但未取得起訴書或後續刑事判決原文，起訴不當有罪；本卡不把上述待核資訊升為本人確定犯罪。搜尋僅鄭方形／郑方形，country／identifiers空，政治／公眾人物僅分類；帳號、地區、職稱、家屬、孩子、發文者、政黨、平台、理由與犯罪詞不作搜尋鍵。",
    "lastReviewed": "2026-10-05"
}),

  record({
    id: "lin-yu-ting-foodnext-egg-welfare-personal-20261004",
    name: "林玉婷",
    aliases: [],
    identifiers: [],
    country: "",
    categories: ["媒體娛樂"],
    avoidReasons: ["使用者個人避開", "動物福祉價值不符"],
    confidence: "medium",
    status: "personal",
    summary: "使用者認為《食力》2025年11月13日雞蛋迷思文章Q5對活動自由與雞隻福祉的處理不符合其動物福祉價值，因此選擇個人避開該文署名採訪、撰文者林玉婷。Q5內容只歸因於這篇公開作品，不當成本人受訪逐字發言或專家結論；本卡不判定科學論述真偽，也不認定作者收錢、業配、利益關係、違法或犯罪。範圍只限該署名作者，不外溢媒體、專家、其他作者或姓名近似人物。",
    sources: [
      source("食力 - C碼雞蛋安全與非籠飼雞蛋等10大迷思文章", "https://www.foodnext.net/news/newsfalse/paper/6591128679", "2025-11-13", "文章署名採訪、撰文者為林玉婷。Q5討論放牧或平飼雞蛋的清潔、健康與雞隻福祉，文中稱接觸糞便、泥地或外來動物可能增加蛋殼污染，並把穩定攝食、休息及避免緊迫列為福祉考量，認為不能只依自由走動概括較快樂；同時提及管理完善、環境乾燥仍可有良好品質。以上為文章說法的摘要，不是作者受訪逐字引言，也不表示本專案認可其科學結論。開頭稱採訪畜產專家，但Q5未個別具名；來源只確認本篇署名與可見內容，不證明收費、業配或利益關係。"),
    ],
    aiNotes: "使用者明示作者避雷，主因為本篇Q5處理活動自由及雞隻福祉的方式不符合使用者動物福祉價值，採personal／medium。沿用主控已讀精確URL，只核本篇公開署名歸屬，不研究作者完整背景或收錢猜測；不把作者當畜產專家，不把文章段落當本人親口逐字發言，不作官方認定錯誤或違法定論。搜尋僅姓名林玉婷，aliases／identifiers／country空；未橋接英文名、帳號或其他同名者，不與運動員林郁婷混同。理由、雞蛋、飼養方式、媒體、職稱及未證實利益指控不作搜尋鍵；不新增公開圖片。",
    lastReviewed: "2026-10-04",
  }),

  record({
    "id": "yi-xiang-shen-puma-imitation-personal-20261003",
    "name": "逸祥",
    "aliases": [
        "黃逸祥"
    ],
    "identifiers": [],
    "country": "",
    "categories": [
        "媒體娛樂"
    ],
    "avoidReasons": [
        "使用者個人避開"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "使用者依逸祥模仿沈伯洋的爭議及本人公開澄清，選擇個人避開逸祥本人。本人表示沒有要醜化、攻擊任何候選人，也沒有要替任何人助選或反對任何人，並希望不要把節目上的角色模仿直接等同於個人的政治立場。這是使用者的個人判斷，不代表蓄意醜化、親共、政黨隸屬、違法或完整政治信念已獲證實；不外溢其他人物、節目、媒體或平台。",
    "sources": [
        {
            "title": "逸祥本人 Threads 公開澄清",
            "url": "https://www.threads.com/@yixiang2474/post/Dd_4JA1E7RK",
            "date": "查核日 2026-10-03",
            "note": "本人寫道「但我沒有要醜化、攻擊任何候選人，也沒有要替任何人助選或反對任何人。」「但希望大家不要把一段節目上的角色模仿，直接等同於我個人的政治立場。」「如果今天有人覺得不好笑，我接受；如果有人覺得不舒服，我也理解。」只記本人公開說法，不證明其動機或完整政治立場；未核絕對發文時間，不以相對時間回推。"
        },
        {
            "title": "逸祥 Threads 公開個人頁：黃逸祥",
            "url": "https://www.threads.com/@yixiang2474",
            "date": "查核日 2026-10-03",
            "note": "公開個人頁顯示名稱黃逸祥，自介「我叫逸祥」及演藝經歷，只橋接公開姓名、藝名與藝人身分，不是戶籍認證，也不證明爭議主張或政治立場。"
        },
        {
            "title": "三立新聞網 - 模仿沈伯洋被罵爆！逸祥挨轟「醜化」急澄清 網不買單狠嗆：垃圾",
            "url": "https://www.setn.com/news/1916465",
            "date": "2026-10-02",
            "note": "媒體於2026-10-02 20:46發布，記載逸祥模仿沈伯洋引發爭議，稱昨（1）日於Facebook預告、今（2）日於同篇下澄清。前述為媒體記載日期，不是已核Facebook機器時間，錄影日期未知。標題與正文中的負面評語屬網友批評，不歸為本人發言或客觀定論。"
        },
        {
            "title": "使用者截圖媒體轉述澄清文字（最小裁切）",
            "url": "evidence/user-submissions/2026-10-03-yixiang-clarification-text-crop.png",
            "date": "查核日 2026-10-03",
            "note": "裁圖僅見「逸祥也透過社群發聲澄清了」，只支持該媒體轉述有澄清，不證明澄清原句、動機或政治立場。620×66原生RGB，metadata僅icc_profile；無帳號、人物、罵人標題或手機UI。SHA-256：e22effda98ac6ddfca0b2beb15c6e39ddb146edaa8286213c78cd54c949331c4；RGB pixel SHA-256：92dabbd382bd7d2890b90057d6943a74777f912f33e200953c6ff80ea84d4da0。"
        }
    ],
    "aiNotes": "使用者明示「這藝人避雷」，僅收逸祥本人personal／medium。公開profile橋接藝名逸祥與黃逸祥，不稱戶籍認證；搜尋僅兩個穩定姓名，country／identifiers空，不加入帳號、其他人物、節目、媒体、平台、事件或理由詞。本人否認有意醜化、攻擊候選人或助選，希望不要將角色模仿等同個人政治立場；不得改寫為「沒有政治立場」。已讀澄清段未見明確道歉字句，不作其從未道歉的廣義定論。原貼絕對時間、Facebook機器時間及錄影日期未核；新聞發布日期與查核日分開。網友批評不移作本人發言或事實定性。",
    "lastReviewed": "2026-10-03"
}),

  record({
    id: "wu-tung-lin-shanghai-coaching-personal-20261003",
    name: "吳東霖",
    aliases: ["吴东霖"],
    identifiers: [],
    country: "",
    categories: ["運動／人物"],
    avoidReasons: ["使用者個人避開", "中國市場網球教學推廣線索"],
    confidence: "low",
    status: "personal",
    summary: "使用者依截圖所呈現的中國市場網球教學推廣線索，選擇個人避開吳東霖本人。內層署名『乐乐-明熙网球』的宣傳稱『职业球员吴东霖正式落地大虹桥·明熙网球学院』，並宣稱青少年梯隊與成人進階球員可接受職業選手面對面指導；上海地點只來自外層轉貼者說法，未獨立確認。原公告、帳號官方性、合作真實安排及原始時間戳未核實，不稱正式聘任或已實際授課。彰化師大歷史官方公告僅橋接具名網球選手身分，不證明此次合作或現職；personal／low 不代表親共立場、國籍、違法或法律責任認定，不外溢學院、家屬、其他球員或發文者。",
    sources: [
      source("使用者截圖內層网球教學宣傳（最小裁切）", "evidence/user-submissions/2026-10-03-wu-tung-lin-shanghai-coaching-crop.png", "查核日 2026-10-03", "裁圖內層署名『乐乐-明熙网球』，文字為『重大喜讯！职业球员吴东霖正式落地大虹桥·明熙网球学院』；列『青少年梯队（1/2/3梯队）』『成人进阶球员』及『均可接受职业选手面对面指导，对标职业训练体系』，末署『明熙网球学院｜大虹桥』。只記錄廣告所稱，不證明帳號官方性、正式聘任、合作安排或已實際授課；原公告與原始時間戳未核，查核日不是發布日。公開裁圖無外層轉貼文字、帳號、價格、人物照或手機 UI，570×876 原生 RGBA，metadata 僅 icc_profile。SHA-256：72e276808bb76d687b0b7f07799f2f181b51469e37746266ad8df971215ea554；RGBA pixel SHA-256：cdabd4991523b3081d183b2589ed2e789f6fdb9a5490c1a23dd126593e953584。"),
      source("國立彰化師範大學 - 賀本校吳東霖同學於112年4月10日榮登為臺灣網球球王", "https://www.ncue.edu.tw/p/406-1000-9826,r93.php?Lang=zh-tw", "查核日 2026-10-03", "沿用主控已讀官方正文：『吳東霖同學為本校運動健康研究所學生，球技精湛，陸續征戰全球大型網球運動賽會』，並記載 ATP 164。只作歷史具名網球選手身分橋接，不證明上海合作、現職或現今排名。112年4月10日是標題排名基準，不是已核頁面發布日；本輪未確認頁面發表日。"),
    ],
    aiNotes: "使用者明示避雷僅指吳東霖本人，依中國市場教學推廣線索先收 personal／low；姓名繁簡查重無既有卡。內層署名含連字號『乐乐-明熙网球』，廣告主張不升格為已核合作或實際授課。上海及每小時6500台幣含場地為外層 Threads 轉貼者說法，未核，不是裁圖文字、官方價格或避雷判定基礎；外層不公開保存。原公告、帳號官方性、合作真實安排及原時戳未讀；相對17小時／1分鐘不可回推年月日。彰化師大來源只橋接歷史身分，标题112年4月10日不是發布日。搜尋只留本人繁簡姓名，country／identifiers空，不加學院、上海、網球、球王、ATP、價格、發文者、親共、平台或其他人物；不推本人政治信念、國籍、違法、家屬或其他球員同立場。",
    lastReviewed: "2026-10-03",
  }),

  record({
    id: "nicky-wu-tiananmen-national-day-personal-20261002",
    name: "吳奇隆",
    aliases: ["吴奇隆", "Nicky Wu"],
    identifiers: [],
    country: "",
    categories: ["媒體／娛樂／公眾人物"],
    avoidReasons: ["使用者個人避開", "中國國慶天安門揮旗相關媒體報導", "長期中國市場發展背景"],
    confidence: "medium",
    status: "personal",
    summary: "據自由娛樂 2026-10-02 報導，吳奇隆於前一日（10 月 1 日）到北京天安門廣場揮舞五星旗，祝『國慶節快樂！』。使用者依此公開政治表態相關媒體報導及個人政治價值選擇避開本人；原共用名單中本人的個人避開範圍由本卡承接，長期中國市場發展背景不等於各項政治發言已逐一核實。本輪未直接取得原始微博／抖音單篇、精確帳號、原貼時戳或完整影片；不把第三方評論當成本人原話，不推定國籍、動機、違法或完整政治信念，也不外溢家屬、其他藝人或球團。",
    sources: [
      source("自由娛樂 - （獨家）吳奇隆相隔33年再赴天安門高調揮舞五星旗 回台開球恐惹議", "https://ent.ltn.com.tw/news/breakingnews/5592657", "2026-10-02", "娛樂頻道／綜合報導，07:50 發布。正文稱吳奇隆昨（1 日）到北京天安門廣場揮五星旗祝『國慶節快樂！』；照片說明為『吳奇隆到天安門廣場慶祝中國「十一」國慶。（翻攝自微博）』。本卡採媒體歸因，未直接核原社群單篇或完整影片；開球只屬報導預告，不是本卡避雷理由，也不能據此推定球團立場。"),
      source("使用者截圖內嵌自由娛樂照片與說明（最小裁切）", "evidence/user-submissions/2026-10-02-nicky-wu-tiananmen-crop.png", "查核日 2026-10-02", "只保留截圖內嵌新聞照片與照片說明，排除外層帳號及評論；裁圖本身無發文日期，檔名日期為查核日，不還原原貼時戳。1010×1301 RGB，metadata 僅 icc_profile。SHA-256：64e7e0eb443e0bd421d78d0e844351afe85aaa31afae8ffe85760e6194632ede；RGB pixel SHA-256：f03ce1a86fe98d85bbccde0237bcb564274a9a59af719b6908a4f7e21d384ce9。"),
    ],
    aiNotes: "本卡承接吳奇隆／吴奇隆／Nicky Wu 原個人避開範圍，並記錄自由娛樂報導的 2026 中國國慶天安門揮旗事件；personal／medium 不代表第一手社群已核、官方認定或法律定性。原共用卡舊來源與群體背景仍留原卡，不當成本人逐項發言證據。『祖國生日快樂』為外層第三方評論，不歸為本人逐字原話；不補中國國籍、動機、家屬或球團同立場。原微博／抖音單篇、精確帳號、原貼時戳、完整影片未讀；開球預告不是避雷理由、不當成已完成。searchable fields 只放本人三個穩定姓名，媒體、平台、天安門、國慶、五星旗與球團均不作 alias／identifier。",
    lastReviewed: "2026-10-02",
  }),
  record({
    "id": "liu-kenghung-china-national-day-personal-20261001",
    "name": "劉畊宏",
    "aliases": [
      "刘畊宏",
      "Will Liu",
    ],
    "identifiers": [],
    "country": "",
    "categories": [
        "媒體／娛樂／公眾人物"
    ],
    "avoidReasons": [
        "使用者個人避開",
        "2026中國國慶表態相關媒體報導"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "據媒體報導，劉畊宏於 9 月 30 日提前發文祝賀中國國慶。 原共用名單中的本人個人避開範圍由本卡承接；原名單只支撐長期中國市場發展背景，不推定各項政治發言。 使用者依公開政治表態相關媒體報導及個人政治價值選擇避開本人；personal／medium 不表示違法、罪責、官方認定、本人自願動機或全部政治信念已證實，不外溢家屬、工作室人員或其他藝人。 本輪未直接取得原始微博單篇、精確帳號／認證及原貼時戳。",
    "sources": [
        {
            "title": "中央社 - 台灣藝人近年親中表態一覽",
            "url": "https://www.cna.com.tw/news/acn/202505160135.aspx",
            "date": "2025-05-16",
            "note": "此 2025 年中央社來源只保留台灣藝人中國市場／政治動員背景，不單獨證明本人的逐項發言、2026 年國慶動作或法律責任。"
        },
        {
            "title": "中央社 - 台灣藝人賀中共建政76年 陸委會籲珍惜民主自由",
            "url": "https://www.cna.com.tw/news/acn/202510010230.aspx",
            "date": "2025-10-01",
            "note": "此 2025 年中央社來源只保留台灣藝人中國市場／政治動員背景，不單獨證明本人的逐項發言、2026 年國慶動作或法律責任。"
        },
        {
            "title": "香港01 - 劉畊宏全家移居上海與直播發展",
            "url": "https://www.hk01.com/%E5%8D%B3%E6%99%82%E5%A8%9B%E6%A8%82/800305/%E5%8A%89%E7%95%8A%E5%AE%8F%E5%81%A5%E8%BA%AB%E6%93%8D%E7%9B%B4%E6%92%AD%E4%B8%8D%E5%BF%98%E9%AB%98%E5%91%BC%E6%88%91%E6%98%AF%E4%B8%AD%E5%9C%8B%E4%BA%BA-1%E5%80%8B%E6%84%9B%E5%9C%8B%E5%8E%9F%E5%9B%A0%E5%85%A8%E5%AE%B6%E7%A7%BB%E5%B1%85%E4%B8%8A%E6%B5%B7",
            "date": "2022-08-04",
            "note": "報導劉畊宏移居上海、直播與一中轉發脈絡。"
        },
        {
            "title": "TVBS - 十一國慶台星「賀祖國」！張晨光、陳妍希登央視 吳慷仁發聲表態了",
            "url": "https://news.tvbs.com.tw/entertainment/4030115",
            "date": "2026-10-01",
            "note": "據本篇媒體報導，劉畊宏於9月30日提前發文祝賀中國國慶。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。"
        },
        {
            "title": "自由娛樂 - 中共國慶台星忠誠度大考驗！陳妍希張晨光表態 吳慷仁靠「這招」低調交差",
            "url": "https://ent.ltn.com.tw/news/breakingnews/5591979",
            "date": "2026-10-01",
            "note": "據本篇媒體報導，劉畊宏於9月30日提前發文祝賀中國國慶。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。"
        }
    ],
    "aiNotes": "據媒體報導，劉畊宏於 9 月 30 日提前發文祝賀中國國慶。 原共用名單中的本人個人避開範圍由本卡承接；原名單只支撐長期中國市場發展背景，不推定各項政治發言。 本輪未取得微博單篇原始 URL、精確帳號／認證及原貼時戳；媒體報導日期 2026-10-01 不是原貼精確時間。TVBS 與自由娛樂文句接近，不當成獨立採訪的多重確證。張晨光／陳妍希宣傳完整原影片未讀，相關敘述只歸因媒體預告。 使用者依公開政治表態相關媒體報導及個人政治價值選擇避開本人；personal／medium 不表示違法、罪責、官方認定、本人自願動機或全部政治信念已證實，不外溢家屬、工作室人員或其他藝人。 搜尋只保留本人穩定姓名變體，不加入職稱、其他人名、國慶、央視、工作室或理由詞。",
    "lastReviewed": "2026-10-01"
}),
  record({
    "id": "lin-ruiyang-china-national-day-personal-20261001",
    "name": "林瑞陽",
    "aliases": [
      "林瑞阳",
      "Lin Ruiyang",
    ],
    "identifiers": [],
    "country": "",
    "categories": [
        "媒體／娛樂／公眾人物"
    ],
    "avoidReasons": [
        "使用者個人避開",
        "2026中國國慶表態相關媒體報導"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "據媒體報導／引述，林瑞陽與張庭夫婦共同祝賀「祝偉大祖國繁榮昌盛！」；不是已確認兩人分別發布完全相同文字。 原共用名單中的本人個人避開範圍由本卡承接；原名單只支撐長期中國市場發展背景，不推定各項政治發言。 使用者依公開政治表態相關媒體報導及個人政治價值選擇避開本人；personal／medium 不表示違法、罪責、官方認定、本人自願動機或全部政治信念已證實，不外溢家屬、工作室人員或其他藝人。 本輪未直接取得原始微博單篇、精確帳號／認證及原貼時戳。",
    "sources": [
        {
            "title": "中央社 - 台灣藝人近年親中表態一覽",
            "url": "https://www.cna.com.tw/news/acn/202505160135.aspx",
            "date": "2025-05-16",
            "note": "此 2025 年中央社來源只保留台灣藝人中國市場／政治動員背景，不單獨證明本人的逐項發言、2026 年國慶動作或法律責任。"
        },
        {
            "title": "中央社 - 台灣藝人賀中共建政76年 陸委會籲珍惜民主自由",
            "url": "https://www.cna.com.tw/news/acn/202510010230.aspx",
            "date": "2025-10-01",
            "note": "此 2025 年中央社來源只保留台灣藝人中國市場／政治動員背景，不單獨證明本人的逐項發言、2026 年國慶動作或法律責任。"
        },
        {
            "title": "自由亞洲電台 - 台灣藝人林瑞陽、張庭夫婦遭大陸調查",
            "url": "https://www.rfa.org/mandarin/yataibaodao/zhengzhi/hx2-04202022072655.html",
            "date": "2022-04-20",
            "note": "報導林瑞陽、張庭夫婦在中國網路直播、微商與房產等商業活動；此處只承接夫婦商業活動背景，不作任一人的罪責、違法或已獲官方定罪證據。"
        },
        {
            "title": "TVBS - 十一國慶台星「賀祖國」！張晨光、陳妍希登央視 吳慷仁發聲表態了",
            "url": "https://news.tvbs.com.tw/entertainment/4030115",
            "date": "2026-10-01",
            "note": "據本篇媒體引述，林瑞陽與張庭夫婦祝賀「祝偉大祖國繁榮昌盛！」；未確認兩人分別發布完全相同文字。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。"
        },
        {
            "title": "自由娛樂 - 中共國慶台星忠誠度大考驗！陳妍希張晨光表態 吳慷仁靠「這招」低調交差",
            "url": "https://ent.ltn.com.tw/news/breakingnews/5591979",
            "date": "2026-10-01",
            "note": "據本篇媒體引述，林瑞陽與張庭夫婦祝賀「祝偉大祖國繁榮昌盛！」；未確認兩人分別發布完全相同文字。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。"
        },
        {
            "title": "民視新聞網 - 怕踩線被罰？中國國慶「11位台灣藝人」表態名單超意外 吳慷仁靠「這招」代打",
            "url": "https://www.ftvnews.com.tw/news/detail/2026A01W0376",
            "date": "2026-10-01",
            "note": "據民視新聞網報導，林瑞陽在微博轉發央視國慶貼文；此篇未刊出其逐字祝賀原句。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。 來源為民視新聞網娛樂中心／彭期正，不是三立新聞網。"
        }
    ],
    "aiNotes": "據媒體報導／引述，林瑞陽與張庭夫婦共同祝賀「祝偉大祖國繁榮昌盛！」；不是已確認兩人分別發布完全相同文字。 原共用名單中的本人個人避開範圍由本卡承接；原名單只支撐長期中國市場發展背景，不推定各項政治發言。 本輪未取得微博單篇原始 URL、精確帳號／認證及原貼時戳；媒體報導日期 2026-10-01 不是原貼精確時間。TVBS 與自由娛樂文句接近，不當成獨立採訪的多重確證。張晨光／陳妍希宣傳完整原影片未讀，相關敘述只歸因媒體預告。 使用者依公開政治表態相關媒體報導及個人政治價值選擇避開本人；personal／medium 不表示違法、罪責、官方認定、本人自願動機或全部政治信念已證實，不外溢家屬、工作室人員或其他藝人。 搜尋只保留本人穩定姓名變體，不加入職稱、其他人名、國慶、央視、工作室或理由詞。",
    "lastReviewed": "2026-10-01"
}),
  record({
    "id": "zhang-ting-china-national-day-personal-20261001",
    "name": "張庭",
    "aliases": [
      "张庭",
      "張淑琴",
      "张淑琴",
      "Zhang Ting",
    ],
    "identifiers": [],
    "country": "",
    "categories": [
        "媒體／娛樂／公眾人物"
    ],
    "avoidReasons": [
        "使用者個人避開",
        "2026中國國慶表態相關媒體報導"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "據媒體報導／引述，張庭與林瑞陽夫婦共同祝賀「祝偉大祖國繁榮昌盛！」；不是已確認兩人分別發布完全相同文字。 原共用名單中的本人個人避開範圍由本卡承接；原名單只支撐長期中國市場發展背景，不推定各項政治發言。 使用者依公開政治表態相關媒體報導及個人政治價值選擇避開本人；personal／medium 不表示違法、罪責、官方認定、本人自願動機或全部政治信念已證實，不外溢家屬、工作室人員或其他藝人。 本輪未直接取得原始微博單篇、精確帳號／認證及原貼時戳。",
    "sources": [
        {
            "title": "中央社 - 台灣藝人近年親中表態一覽",
            "url": "https://www.cna.com.tw/news/acn/202505160135.aspx",
            "date": "2025-05-16",
            "note": "此 2025 年中央社來源只保留台灣藝人中國市場／政治動員背景，不單獨證明本人的逐項發言、2026 年國慶動作或法律責任。"
        },
        {
            "title": "中央社 - 台灣藝人賀中共建政76年 陸委會籲珍惜民主自由",
            "url": "https://www.cna.com.tw/news/acn/202510010230.aspx",
            "date": "2025-10-01",
            "note": "此 2025 年中央社來源只保留台灣藝人中國市場／政治動員背景，不單獨證明本人的逐項發言、2026 年國慶動作或法律責任。"
        },
        {
            "title": "自由亞洲電台 - 台灣藝人林瑞陽、張庭夫婦遭大陸調查",
            "url": "https://www.rfa.org/mandarin/yataibaodao/zhengzhi/hx2-04202022072655.html",
            "date": "2022-04-20",
            "note": "報導林瑞陽、張庭夫婦在中國網路直播、微商與房產等商業活動；此處只承接夫婦商業活動背景，不作任一人的罪責、違法或已獲官方定罪證據。"
        },
        {
            "title": "TVBS - 十一國慶台星「賀祖國」！張晨光、陳妍希登央視 吳慷仁發聲表態了",
            "url": "https://news.tvbs.com.tw/entertainment/4030115",
            "date": "2026-10-01",
            "note": "據本篇媒體引述，張庭與林瑞陽夫婦祝賀「祝偉大祖國繁榮昌盛！」；未確認兩人分別發布完全相同文字。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。"
        },
        {
            "title": "自由娛樂 - 中共國慶台星忠誠度大考驗！陳妍希張晨光表態 吳慷仁靠「這招」低調交差",
            "url": "https://ent.ltn.com.tw/news/breakingnews/5591979",
            "date": "2026-10-01",
            "note": "據本篇媒體引述，張庭與林瑞陽夫婦祝賀「祝偉大祖國繁榮昌盛！」；未確認兩人分別發布完全相同文字。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。"
        },
        {
            "title": "民視新聞網 - 怕踩線被罰？中國國慶「11位台灣藝人」表態名單超意外 吳慷仁靠「這招」代打",
            "url": "https://www.ftvnews.com.tw/news/detail/2026A01W0376",
            "date": "2026-10-01",
            "note": "據民視新聞網報導，張庭在微博轉發央視國慶貼文；此篇未刊出其逐字祝賀原句。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。 來源為民視新聞網娛樂中心／彭期正，不是三立新聞網。"
        }
    ],
    "aiNotes": "據媒體報導／引述，張庭與林瑞陽夫婦共同祝賀「祝偉大祖國繁榮昌盛！」；不是已確認兩人分別發布完全相同文字。 原共用名單中的本人個人避開範圍由本卡承接；原名單只支撐長期中國市場發展背景，不推定各項政治發言。 本輪未取得微博單篇原始 URL、精確帳號／認證及原貼時戳；媒體報導日期 2026-10-01 不是原貼精確時間。TVBS 與自由娛樂文句接近，不當成獨立採訪的多重確證。張晨光／陳妍希宣傳完整原影片未讀，相關敘述只歸因媒體預告。 使用者依公開政治表態相關媒體報導及個人政治價值選擇避開本人；personal／medium 不表示違法、罪責、官方認定、本人自願動機或全部政治信念已證實，不外溢家屬、工作室人員或其他藝人。 搜尋只保留本人穩定姓名變體，不加入職稱、其他人名、國慶、央視、工作室或理由詞。",
    "lastReviewed": "2026-10-01"
}),
  record({
    "id": "jiro-wang-china-national-day-personal-20261001",
    "name": "汪東城",
    "aliases": [
      "汪东城",
      "Jiro Wang",
    ],
    "identifiers": [],
    "country": "",
    "categories": [
        "媒體／娛樂／公眾人物"
    ],
    "avoidReasons": [
        "使用者個人避開",
        "2026中國國慶表態相關媒體報導"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "據媒體報導／引述，汪東城祝賀「家國同行，願祖國明天更加美好！大家天天健康開心快樂！」。 原共用名單中的本人個人避開範圍由本卡承接；原名單只支撐長期中國市場發展背景，不推定各項政治發言。 使用者依公開政治表態相關媒體報導及個人政治價值選擇避開本人；personal／medium 不表示違法、罪責、官方認定、本人自願動機或全部政治信念已證實，不外溢家屬、工作室人員或其他藝人。 本輪未直接取得原始微博單篇、精確帳號／認證及原貼時戳。",
    "sources": [
        {
            "title": "中央社 - 台灣藝人近年親中表態一覽",
            "url": "https://www.cna.com.tw/news/acn/202505160135.aspx",
            "date": "2025-05-16",
            "note": "此 2025 年中央社來源只保留台灣藝人中國市場／政治動員背景，不單獨證明本人的逐項發言、2026 年國慶動作或法律責任。"
        },
        {
            "title": "中央社 - 台灣藝人賀中共建政76年 陸委會籲珍惜民主自由",
            "url": "https://www.cna.com.tw/news/acn/202510010230.aspx",
            "date": "2025-10-01",
            "note": "此 2025 年中央社來源只保留台灣藝人中國市場／政治動員背景，不單獨證明本人的逐項發言、2026 年國慶動作或法律責任。"
        },
        {
            "title": "TVBS - 十一國慶台星「賀祖國」！張晨光、陳妍希登央視 吳慷仁發聲表態了",
            "url": "https://news.tvbs.com.tw/entertainment/4030115",
            "date": "2026-10-01",
            "note": "據本篇媒體引述，汪東城寫「家國同行，願祖國明天更加美好！大家天天健康開心快樂！」。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。"
        },
        {
            "title": "自由娛樂 - 中共國慶台星忠誠度大考驗！陳妍希張晨光表態 吳慷仁靠「這招」低調交差",
            "url": "https://ent.ltn.com.tw/news/breakingnews/5591979",
            "date": "2026-10-01",
            "note": "據本篇媒體引述，汪東城寫「家國同行，願祖國明天更加美好！大家天天健康開心快樂！」。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。"
        },
        {
            "title": "民視新聞網 - 怕踩線被罰？中國國慶「11位台灣藝人」表態名單超意外 吳慷仁靠「這招」代打",
            "url": "https://www.ftvnews.com.tw/news/detail/2026A01W0376",
            "date": "2026-10-01",
            "note": "據民視新聞網報導，汪東城在微博轉發央視國慶貼文；此篇未刊出其逐字祝賀原句。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。 來源為民視新聞網娛樂中心／彭期正，不是三立新聞網。"
        }
    ],
    "aiNotes": "據媒體報導／引述，汪東城祝賀「家國同行，願祖國明天更加美好！大家天天健康開心快樂！」。 原共用名單中的本人個人避開範圍由本卡承接；原名單只支撐長期中國市場發展背景，不推定各項政治發言。 本輪未取得微博單篇原始 URL、精確帳號／認證及原貼時戳；媒體報導日期 2026-10-01 不是原貼精確時間。TVBS 與自由娛樂文句接近，不當成獨立採訪的多重確證。張晨光／陳妍希宣傳完整原影片未讀，相關敘述只歸因媒體預告。 使用者依公開政治表態相關媒體報導及個人政治價值選擇避開本人；personal／medium 不表示違法、罪責、官方認定、本人自願動機或全部政治信念已證實，不外溢家屬、工作室人員或其他藝人。 搜尋只保留本人穩定姓名變體，不加入職稱、其他人名、國慶、央視、工作室或理由詞。",
    "lastReviewed": "2026-10-01"
}),
  record({
    "id": "ouyang-didi-china-national-day-personal-20261001",
    "name": "歐陽娣娣",
    "aliases": [
      "欧阳娣娣",
      "Didi Ouyang",
    ],
    "identifiers": [],
    "country": "",
    "categories": [
        "媒體／娛樂／公眾人物"
    ],
    "avoidReasons": [
        "使用者個人避開",
        "2026中國國慶表態相關媒體報導"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "據民視新聞網報導，歐陽娣娣在微博轉發央視貼文；本輪未取得她的逐字祝賀原句或原貼精確時間。 原共用名單中的本人個人避開範圍由本卡承接；原名單只支撐長期中國市場發展背景，不推定各項政治發言。 使用者依公開政治表態相關媒體報導及個人政治價值選擇避開本人；personal／medium 不表示違法、罪責、官方認定、本人自願動機或全部政治信念已證實，不外溢家屬、工作室人員或其他藝人。 本輪未直接取得原始微博單篇、精確帳號／認證及原貼時戳。",
    "sources": [
        {
            "title": "中央社 - 台灣藝人近年親中表態一覽",
            "url": "https://www.cna.com.tw/news/acn/202505160135.aspx",
            "date": "2025-05-16",
            "note": "此 2025 年中央社來源只保留台灣藝人中國市場／政治動員背景，不單獨證明本人的逐項發言、2026 年國慶動作或法律責任。"
        },
        {
            "title": "中央社 - 台灣藝人賀中共建政76年 陸委會籲珍惜民主自由",
            "url": "https://www.cna.com.tw/news/acn/202510010230.aspx",
            "date": "2025-10-01",
            "note": "此 2025 年中央社來源只保留台灣藝人中國市場／政治動員背景，不單獨證明本人的逐項發言、2026 年國慶動作或法律責任。"
        },
        {
            "title": "民視新聞網 - 怕踩線被罰？中國國慶「11位台灣藝人」表態名單超意外 吳慷仁靠「這招」代打",
            "url": "https://www.ftvnews.com.tw/news/detail/2026A01W0376",
            "date": "2026-10-01",
            "note": "據民視新聞網報導，歐陽娣娣在微博轉發央視國慶貼文；未刊出逐字原句或原貼精確時間。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。 來源為民視新聞網娛樂中心／彭期正，不是三立新聞網。"
        }
    ],
    "aiNotes": "據民視新聞網報導，歐陽娣娣在微博轉發央視貼文；本輪未取得她的逐字祝賀原句或原貼精確時間。 原共用名單中的本人個人避開範圍由本卡承接；原名單只支撐長期中國市場發展背景，不推定各項政治發言。 本輪未取得微博單篇原始 URL、精確帳號／認證及原貼時戳；媒體報導日期 2026-10-01 不是原貼精確時間。TVBS 與自由娛樂文句接近，不當成獨立採訪的多重確證。張晨光／陳妍希宣傳完整原影片未讀，相關敘述只歸因媒體預告。 使用者依公開政治表態相關媒體報導及個人政治價值選擇避開本人；personal／medium 不表示違法、罪責、官方認定、本人自願動機或全部政治信念已證實，不外溢家屬、工作室人員或其他藝人。 搜尋只保留本人穩定姓名變體，不加入職稱、其他人名、國慶、央視、工作室或理由詞。",
    "lastReviewed": "2026-10-01"
}),
  record({
    "id": "wu-kangren-china-national-day-personal-20261001",
    "name": "吳慷仁",
    "aliases": [
      "吴慷仁",
      "Chris Wu",
    ],
    "identifiers": [],
    "country": "",
    "categories": [
        "媒體／娛樂／公眾人物"
    ],
    "avoidReasons": [
        "使用者個人避開",
        "2026中國國慶表態相關媒體報導"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "據媒體報導／引述，吳慷仁工作室於 9 月 30 日轉發／發布「願山河錦繡、國泰民安！」；報導指向工作室，不是本人帳號或已核實本人親筆／授權發文。 原共用名單中的本人個人避開範圍由本卡承接；原名單只支撐長期中國市場發展背景，不推定各項政治發言。 其中吳慷仁於 2024 年 9 月 30 日透過本人已驗證 Facebook 帳號介紹中國經紀公司壹心娛樂為『新朋友』，並表示往後將一起走演員之路；2026 年 8 月 22 日 NOWnews 報導仍將吳慷仁列為壹心娛樂旗下藝人。此筆不把長期中國市場發展本身寫成親共、中共黨政關聯、違法或制裁事實；楊天真談中國影視業整體開機率的內容，也不能改寫成吳慷仁本人已確定無戲可拍。 2024 年本人已驗證 Facebook 宣布與壹心娛樂合作、台視與鏡週刊讀回同一貼文；2026-08-22 NOWnews 仍列旗下藝人，不等於已取得完整合約或證明查核日法律合約仍有效。楊天真談整體開機率及截圖「沒戲拍」不能當作本人無戲可拍事實。 使用者依公開政治表態相關媒體報導及個人政治價值選擇避開本人；personal／medium 不表示違法、罪責、官方認定、本人自願動機或全部政治信念已證實，不外溢家屬、工作室人員或其他藝人。 本輪未直接取得原始微博單篇、精確帳號／認證及原貼時戳。",
    "sources": [
        {
            "title": "中央社 - 台灣藝人近年親中表態一覽",
            "url": "https://www.cna.com.tw/news/acn/202505160135.aspx",
            "date": "2025-05-16",
            "note": "此 2025 年中央社來源只保留台灣藝人中國市場／政治動員背景，不單獨證明本人的逐項發言、2026 年國慶動作或法律責任。"
        },
        {
            "title": "中央社 - 台灣藝人賀中共建政76年 陸委會籲珍惜民主自由",
            "url": "https://www.cna.com.tw/news/acn/202510010230.aspx",
            "date": "2025-10-01",
            "note": "此 2025 年中央社來源只保留台灣藝人中國市場／政治動員背景，不單獨證明本人的逐項發言、2026 年國慶動作或法律責任。"
        },
        {
            "title": "使用者提供 Threads 截圖 - 吳慷仁／壹心娛樂與中國影視寒冬貼文",
            "url": "",
            "date": "2026-08-22",
            "note": "截圖顯示頁名『串文』的貼文，文字稱吳慷仁 2024 年與中國壹心娛樂簽約、壹心娛樂名稱出現在台灣媒體版面，並轉述楊天真在 Podcast 談中國影視業『開機率暴跌7成／江山已不在』；內嵌自由娛樂圖卡另寫『吳慷仁中國經紀人認了沒戲拍』。此來源只支撐截圖可見文字與使用者指定避雷，不單獨證明簽約、目前合約狀態、台灣媒體版面安排的責任或吳慷仁本人確定無戲可拍。證據檔：evidence/user-submissions/2026-08-22-wu-kangren-yixin-entertainment-thread-screenshot.png；SHA-256：71f4a0c4358dad91ddcf0c6ec6438972b9b0da9ee6451b21418f1f2cd3e43c88。"
        },
        {
            "title": "吳慷仁 Kang Ren Wu 已驗證 Facebook 帳號 - 介紹新朋友壹心娛樂",
            "url": "https://www.facebook.com/kangrenwu/posts/pfbid02dbph1kkMxRmKNpo6LGRPD374kMPzzxsUTe8Lvfg7zGrB8Zm9qqcqAGwvfKZZ6iPZl",
            "date": "2024-09-30；查核日 2026-08-22",
            "note": "公開原始貼文可直接讀取，頁面標示『吳慷仁 Kang Ren Wu 已驗證帳號』及日期 2024 年 9 月 30 日；本人寫『介紹我的新朋友，壹心娛樂』、『接下來的日子，我不再是一個人，我們會一起走這條修練演員的路』。此第一手來源可確認本人公開宣布與壹心娛樂合作；不顯示合約期限、目前法律上的合約是否仍有效或個別工作量。"
        },
        {
            "title": "台視新聞 - 吳慷仁證實進軍中國！簽約陸經紀公司：接下來我不再是一個人",
            "url": "https://news.ttv.com.tw/news/11309300002700W",
            "date": "2024-09-30；查核日 2026-08-22",
            "note": "台視報導嵌入吳慷仁本人 Facebook 貼文，並逐字引述他介紹『新朋友，壹心娛樂』及『我們會一起走這條修練演員的路』，足以支撐他於 2024 年公開宣布加入中國經紀公司壹心娛樂及進入中國影視市場。此來源不證明合約期限、目前法律上的合約是否仍有效，或他已確定沒有工作。"
        },
        {
            "title": "鏡週刊 - 發文喊『不再是一個人』 吳慷仁正式宣布簽入中國經紀公司",
            "url": "https://www.mirrormedia.mg/story/20240930edi032",
            "date": "2024-09-30；查核日 2026-08-22",
            "note": "具名記者報導並嵌入吳慷仁本人 Facebook 貼文，記載他介紹壹心娛樂為『新朋友』及壹心娛樂也在微博官宣加入；用於交叉核對台視對本人貼文的讀回。此來源不證明外傳的三個月合約期限、目前法律上的合約狀態或個別工作量。"
        },
        {
            "title": "NOWnews - 吳慷仁到中國沒戲拍！經紀人證實開機率暴跌7成：江山已不在",
            "url": "https://www.nownews.com/amp/news/6868129",
            "date": "2026-08-22",
            "note": "報導稱吳慷仁 2024 年到中國發展並加入楊天真的壹心娛樂，且在 2026 年 8 月 22 日文章中仍將他列為旗下台灣男星；同文引述楊天真在 Podcast 談中國影視業整體開機率約為前一年的 30%、許多演員簽約後仍無法開機。該產業描述不能直接改寫成楊天真已證實吳慷仁本人無戲可拍；文章反而明載其與孫儷合作作品已播畢、外界等待後續計畫。"
        },
        {
            "title": "TVBS - 十一國慶台星「賀祖國」！張晨光、陳妍希登央視 吳慷仁發聲表態了",
            "url": "https://news.tvbs.com.tw/entertainment/4030115",
            "date": "2026-10-01",
            "note": "據本篇媒體報導／引述，吳慷仁工作室於9月30日貼出「願山河錦繡、國泰民安！」；報導明指工作室而非個人帳號，不代表本人親筆或授權已證。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。"
        },
        {
            "title": "自由娛樂 - 中共國慶台星忠誠度大考驗！陳妍希張晨光表態 吳慷仁靠「這招」低調交差",
            "url": "https://ent.ltn.com.tw/news/breakingnews/5591979",
            "date": "2026-10-01",
            "note": "據本篇媒體報導／引述，吳慷仁工作室於9月30日貼出「願山河錦繡、國泰民安！」；報導明指工作室而非個人帳號，不代表本人親筆或授權已證。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。"
        },
        {
            "title": "民視新聞網 - 怕踩線被罰？中國國慶「11位台灣藝人」表態名單超意外 吳慷仁靠「這招」代打",
            "url": "https://www.ftvnews.com.tw/news/detail/2026A01W0376",
            "date": "2026-10-01",
            "note": "據民視新聞網報導，吳慷仁工作室於9月30日轉發央視貼文，個人未發文；此篇未刊出工作室逐字原句，不代表本人親筆或授權已證。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。 來源為民視新聞網娛樂中心／彭期正，不是三立新聞網。"
        }
    ],
    "aiNotes": "據媒體報導／引述，吳慷仁工作室於 9 月 30 日轉發／發布「願山河錦繡、國泰民安！」；報導指向工作室，不是本人帳號或已核實本人親筆／授權發文。 原共用名單中的本人個人避開範圍由本卡承接；原名單只支撐長期中國市場發展背景，不推定各項政治發言。 其中吳慷仁於 2024 年 9 月 30 日透過本人已驗證 Facebook 帳號介紹中國經紀公司壹心娛樂為『新朋友』，並表示往後將一起走演員之路；2026 年 8 月 22 日 NOWnews 報導仍將吳慷仁列為壹心娛樂旗下藝人。此筆不把長期中國市場發展本身寫成親共、中共黨政關聯、違法或制裁事實；楊天真談中國影視業整體開機率的內容，也不能改寫成吳慷仁本人已確定無戲可拍。 2024 年本人已驗證 Facebook 宣布與壹心娛樂合作、台視與鏡週刊讀回同一貼文；2026-08-22 NOWnews 仍列旗下藝人，不等於已取得完整合約或證明查核日法律合約仍有效。楊天真談整體開機率及截圖「沒戲拍」不能當作本人無戲可拍事實。 本輪未取得微博單篇原始 URL、精確帳號／認證及原貼時戳；媒體報導日期 2026-10-01 不是原貼精確時間。TVBS 與自由娛樂文句接近，不當成獨立採訪的多重確證。張晨光／陳妍希宣傳完整原影片未讀，相關敘述只歸因媒體預告。 使用者依公開政治表態相關媒體報導及個人政治價值選擇避開本人；personal／medium 不表示違法、罪責、官方認定、本人自願動機或全部政治信念已證實，不外溢家屬、工作室人員或其他藝人。 搜尋只保留本人穩定姓名變體，不加入職稱、其他人名、國慶、央視、工作室或理由詞。",
    "lastReviewed": "2026-10-01"
}),
  record({
    "id": "chen-yanxi-china-national-day-personal-20261001",
    "name": "陳妍希",
    "aliases": [
      "陈妍希",
      "Michelle Chen",
    ],
    "identifiers": [],
    "country": "",
    "categories": [
        "媒體／娛樂／公眾人物"
    ],
    "avoidReasons": [
        "使用者個人避開",
        "2026中國國慶表態相關媒體報導"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "據媒體報導／引述，陳妍希在央視節目宣傳 ID 中於長城說「在北京祝祖國山河錦繡」；報導預告預計演唱《我的祖國》，不表示本輪已確認完成演出。 原共用名單中的本人個人避開範圍由本卡承接；原名單只支撐長期中國市場發展背景，不推定各項政治發言。 使用者依公開政治表態相關媒體報導及個人政治價值選擇避開本人；personal／medium 不表示違法、罪責、官方認定、本人自願動機或全部政治信念已證實，不外溢家屬、工作室人員或其他藝人。 本輪未直接讀取完整原宣傳影片，相關內容僅據媒體預告。",
    "sources": [
        {
            "title": "中央社 - 台灣藝人近年親中表態一覽",
            "url": "https://www.cna.com.tw/news/acn/202505160135.aspx",
            "date": "2025-05-16",
            "note": "此 2025 年中央社來源只保留台灣藝人中國市場／政治動員背景，不單獨證明本人的逐項發言、2026 年國慶動作或法律責任。"
        },
        {
            "title": "中央社 - 台灣藝人賀中共建政76年 陸委會籲珍惜民主自由",
            "url": "https://www.cna.com.tw/news/acn/202510010230.aspx",
            "date": "2025-10-01",
            "note": "此 2025 年中央社來源只保留台灣藝人中國市場／政治動員背景，不單獨證明本人的逐項發言、2026 年國慶動作或法律責任。"
        },
        {
            "title": "TVBS - 十一國慶台星「賀祖國」！張晨光、陳妍希登央視 吳慷仁發聲表態了",
            "url": "https://news.tvbs.com.tw/entertainment/4030115",
            "date": "2026-10-01",
            "note": "據本篇媒體報導／引述，陳妍希在長城拍攝央視國慶節目預告，說「在國旗下告白」、「祝祖國山河錦繡」；此篇不支撐已完成演出。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。 完整原宣傳影片未直接讀取，僅歸因媒體預告。"
        },
        {
            "title": "自由娛樂 - 中共國慶台星忠誠度大考驗！陳妍希張晨光表態 吳慷仁靠「這招」低調交差",
            "url": "https://ent.ltn.com.tw/news/breakingnews/5591979",
            "date": "2026-10-01",
            "note": "據本篇媒體報導／引述，陳妍希在長城拍攝央視國慶節目預告，說「在國旗下告白」、「祝祖國山河錦繡」；此篇不支撐已完成演出。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。 完整原宣傳影片未直接讀取，僅歸因媒體預告。"
        },
        {
            "title": "民視新聞網 - 怕踩線被罰？中國國慶「11位台灣藝人」表態名單超意外 吳慷仁靠「這招」代打",
            "url": "https://www.ftvnews.com.tw/news/detail/2026A01W0376",
            "date": "2026-10-01",
            "note": "據民視新聞網引述，陳妍希在長城的節目宣傳ID說「在北京祝祖國山河錦繡」，並被預告將演唱《我的祖國》；不是已完成演出。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。 完整原宣傳影片未直接讀取，僅歸因媒體預告。 來源為民視新聞網娛樂中心／彭期正，不是三立新聞網。"
        }
    ],
    "aiNotes": "據媒體報導／引述，陳妍希在央視節目宣傳 ID 中於長城說「在北京祝祖國山河錦繡」；報導預告預計演唱《我的祖國》，不表示本輪已確認完成演出。 原共用名單中的本人個人避開範圍由本卡承接；原名單只支撐長期中國市場發展背景，不推定各項政治發言。 本輪未取得微博單篇原始 URL、精確帳號／認證及原貼時戳；媒體報導日期 2026-10-01 不是原貼精確時間。TVBS 與自由娛樂文句接近，不當成獨立採訪的多重確證。張晨光／陳妍希宣傳完整原影片未讀，相關敘述只歸因媒體預告。 使用者依公開政治表態相關媒體報導及個人政治價值選擇避開本人；personal／medium 不表示違法、罪責、官方認定、本人自願動機或全部政治信念已證實，不外溢家屬、工作室人員或其他藝人。 搜尋只保留本人穩定姓名變體，不加入職稱、其他人名、國慶、央視、工作室或理由詞。",
    "lastReviewed": "2026-10-01"
}),
  record({
    "id": "zhang-chenguang-china-national-day-personal-20261001",
    "name": "張晨光",
    "aliases": [
      "张晨光",
      "Zhang Chenguang",
    ],
    "identifiers": [],
    "country": "",
    "categories": [
        "媒體／娛樂／公眾人物"
    ],
    "avoidReasons": [
        "使用者個人避開",
        "2026中國國慶表態相關媒體報導"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "據媒體報導／引述，張晨光在廈門的央視節目宣傳 ID 喊出節目名稱「中國夢・家國情」；報導為節目預告，本輪沒有取得他逐字說「祖國」的引句，也不表示已確認完成演出。 原共用名單中的本人個人避開範圍由本卡承接；原名單只支撐長期中國市場發展背景，不推定各項政治發言。 使用者依公開政治表態相關媒體報導及個人政治價值選擇避開本人；personal／medium 不表示違法、罪責、官方認定、本人自願動機或全部政治信念已證實，不外溢家屬、工作室人員或其他藝人。 本輪未直接讀取完整原宣傳影片，相關內容僅據媒體預告。",
    "sources": [
        {
            "title": "中央社 - 台灣藝人近年親中表態一覽",
            "url": "https://www.cna.com.tw/news/acn/202505160135.aspx",
            "date": "2025-05-16",
            "note": "此 2025 年中央社來源只保留台灣藝人中國市場／政治動員背景，不單獨證明本人的逐項發言、2026 年國慶動作或法律責任。"
        },
        {
            "title": "中央社 - 台灣藝人賀中共建政76年 陸委會籲珍惜民主自由",
            "url": "https://www.cna.com.tw/news/acn/202510010230.aspx",
            "date": "2025-10-01",
            "note": "此 2025 年中央社來源只保留台灣藝人中國市場／政治動員背景，不單獨證明本人的逐項發言、2026 年國慶動作或法律責任。"
        },
        {
            "title": "TVBS - 十一國慶台星「賀祖國」！張晨光、陳妍希登央視 吳慷仁發聲表態了",
            "url": "https://news.tvbs.com.tw/entertainment/4030115",
            "date": "2026-10-01",
            "note": "據本篇媒體報導，張晨光在廈門拍攝央視國慶節目宣傳、獻祝福；此篇沒有本人逐字「祖國」引句，不支撐已完成演出。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。 完整原宣傳影片未直接讀取，僅歸因媒體預告。"
        },
        {
            "title": "自由娛樂 - 中共國慶台星忠誠度大考驗！陳妍希張晨光表態 吳慷仁靠「這招」低調交差",
            "url": "https://ent.ltn.com.tw/news/breakingnews/5591979",
            "date": "2026-10-01",
            "note": "據本篇媒體報導，張晨光在廈門拍攝央視國慶節目宣傳、獻祝福；此篇沒有本人逐字「祖國」引句，不支撐已完成演出。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。 完整原宣傳影片未直接讀取，僅歸因媒體預告。"
        },
        {
            "title": "民視新聞網 - 怕踩線被罰？中國國慶「11位台灣藝人」表態名單超意外 吳慷仁靠「這招」代打",
            "url": "https://www.ftvnews.com.tw/news/detail/2026A01W0376",
            "date": "2026-10-01",
            "note": "據民視新聞網報導，張晨光在廈門拍攝宣傳ID，喊出節目名稱「中國夢・家國情」；未取得本人逐字「祖國」引句，不把陳妍希發言移歸本人，不稱已完成演出。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。 完整原宣傳影片未直接讀取，僅歸因媒體預告。 來源為民視新聞網娛樂中心／彭期正，不是三立新聞網。"
        }
    ],
    "aiNotes": "據媒體報導／引述，張晨光在廈門的央視節目宣傳 ID 喊出節目名稱「中國夢・家國情」；報導為節目預告，本輪沒有取得他逐字說「祖國」的引句，也不表示已確認完成演出。 原共用名單中的本人個人避開範圍由本卡承接；原名單只支撐長期中國市場發展背景，不推定各項政治發言。 本輪未取得微博單篇原始 URL、精確帳號／認證及原貼時戳；媒體報導日期 2026-10-01 不是原貼精確時間。TVBS 與自由娛樂文句接近，不當成獨立採訪的多重確證。張晨光／陳妍希宣傳完整原影片未讀，相關敘述只歸因媒體預告。 使用者依公開政治表態相關媒體報導及個人政治價值選擇避開本人；personal／medium 不表示違法、罪責、官方認定、本人自願動機或全部政治信念已證實，不外溢家屬、工作室人員或其他藝人。 搜尋只保留本人穩定姓名變體，不加入職稱、其他人名、國慶、央視、工作室或理由詞。",
    "lastReviewed": "2026-10-01"
}),
  record({
    "id": "peter-ho-china-national-day-personal-20261001",
    "name": "何潤東",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
        "媒體／娛樂／公眾人物"
    ],
    "avoidReasons": [
        "使用者個人避開",
        "2026中國國慶表態相關媒體報導"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "據媒體報導／引述，何潤東祝賀「願山河錦繡，繁榮昌盛！」。  使用者依公開政治表態相關媒體報導及個人政治價值選擇避開本人；personal／medium 不表示違法、罪責、官方認定、本人自願動機或全部政治信念已證實，不外溢家屬、工作室人員或其他藝人。 本輪未直接取得原始微博單篇、精確帳號／認證及原貼時戳。",
    "sources": [
        {
            "title": "TVBS - 十一國慶台星「賀祖國」！張晨光、陳妍希登央視 吳慷仁發聲表態了",
            "url": "https://news.tvbs.com.tw/entertainment/4030115",
            "date": "2026-10-01",
            "note": "據本篇媒體引述，何潤東寫「願山河錦繡，繁榮昌盛！」。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。"
        },
        {
            "title": "自由娛樂 - 中共國慶台星忠誠度大考驗！陳妍希張晨光表態 吳慷仁靠「這招」低調交差",
            "url": "https://ent.ltn.com.tw/news/breakingnews/5591979",
            "date": "2026-10-01",
            "note": "據本篇媒體引述，何潤東寫「願山河錦繡，繁榮昌盛！」。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。"
        },
        {
            "title": "民視新聞網 - 怕踩線被罰？中國國慶「11位台灣藝人」表態名單超意外 吳慷仁靠「這招」代打",
            "url": "https://www.ftvnews.com.tw/news/detail/2026A01W0376",
            "date": "2026-10-01",
            "note": "據民視新聞網報導，何潤東在微博轉發央視國慶貼文；此篇未刊出其逐字祝賀原句。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。 來源為民視新聞網娛樂中心／彭期正，不是三立新聞網。"
        }
    ],
    "aiNotes": "據媒體報導／引述，何潤東祝賀「願山河錦繡，繁榮昌盛！」。  本輪未取得微博單篇原始 URL、精確帳號／認證及原貼時戳；媒體報導日期 2026-10-01 不是原貼精確時間。TVBS 與自由娛樂文句接近，不當成獨立採訪的多重確證。張晨光／陳妍希宣傳完整原影片未讀，相關敘述只歸因媒體預告。 使用者依公開政治表態相關媒體報導及個人政治價值選擇避開本人；personal／medium 不表示違法、罪責、官方認定、本人自願動機或全部政治信念已證實，不外溢家屬、工作室人員或其他藝人。 搜尋只保留本人穩定姓名變體，不加入職稱、其他人名、國慶、央視、工作室或理由詞。",
    "lastReviewed": "2026-10-01"
}),
  record({
    "id": "liu-leyan-china-national-day-personal-20261001",
    "name": "劉樂妍",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
        "媒體／娛樂／公眾人物"
    ],
    "avoidReasons": [
        "使用者個人避開",
        "2026中國國慶表態相關媒體報導"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "據媒體報導，劉樂妍祝賀中國國慶／在微博轉發央視貼文；本輪未取得可保存的逐字祝賀原句。  使用者依公開政治表態相關媒體報導及個人政治價值選擇避開本人；personal／medium 不表示違法、罪責、官方認定、本人自願動機或全部政治信念已證實，不外溢家屬、工作室人員或其他藝人。 本輪未直接取得原始微博單篇、精確帳號／認證及原貼時戳。",
    "sources": [
        {
            "title": "TVBS - 十一國慶台星「賀祖國」！張晨光、陳妍希登央視 吳慷仁發聲表態了",
            "url": "https://news.tvbs.com.tw/entertainment/4030115",
            "date": "2026-10-01",
            "note": "據本篇媒體報導，劉樂妍發文祝賀中國國慶；此篇未刊出逐字祝賀原句。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。"
        },
        {
            "title": "自由娛樂 - 中共國慶台星忠誠度大考驗！陳妍希張晨光表態 吳慷仁靠「這招」低調交差",
            "url": "https://ent.ltn.com.tw/news/breakingnews/5591979",
            "date": "2026-10-01",
            "note": "據本篇媒體報導，劉樂妍發文祝賀中國國慶；此篇未刊出逐字祝賀原句。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。"
        },
        {
            "title": "民視新聞網 - 怕踩線被罰？中國國慶「11位台灣藝人」表態名單超意外 吳慷仁靠「這招」代打",
            "url": "https://www.ftvnews.com.tw/news/detail/2026A01W0376",
            "date": "2026-10-01",
            "note": "據民視新聞網報導，劉樂妍在微博轉發央視國慶貼文；未刊出逐字原句。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。 來源為民視新聞網娛樂中心／彭期正，不是三立新聞網。"
        }
    ],
    "aiNotes": "據媒體報導，劉樂妍祝賀中國國慶／在微博轉發央視貼文；本輪未取得可保存的逐字祝賀原句。  本輪未取得微博單篇原始 URL、精確帳號／認證及原貼時戳；媒體報導日期 2026-10-01 不是原貼精確時間。TVBS 與自由娛樂文句接近，不當成獨立採訪的多重確證。張晨光／陳妍希宣傳完整原影片未讀，相關敘述只歸因媒體預告。 使用者依公開政治表態相關媒體報導及個人政治價值選擇避開本人；personal／medium 不表示違法、罪責、官方認定、本人自願動機或全部政治信念已證實，不外溢家屬、工作室人員或其他藝人。 搜尋只保留本人穩定姓名變體，不加入職稱、其他人名、國慶、央視、工作室或理由詞。",
    "lastReviewed": "2026-10-01"
}),
  record({
    "id": "ken-chu-china-national-day-personal-20261001",
    "name": "朱孝天",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
        "媒體／娛樂／公眾人物"
    ],
    "avoidReasons": [
        "使用者個人避開",
        "2026中國國慶表態相關媒體報導"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "據媒體報導／引述，朱孝天發文「家國安康，祝大家假期愉快，平安喜樂」，據報導曬出與妻子的合照並附五星旗圖案；不將家屬納入避雷。  使用者依公開政治表態相關媒體報導及個人政治價值選擇避開本人；personal／medium 不表示違法、罪責、官方認定、本人自願動機或全部政治信念已證實，不外溢家屬、工作室人員或其他藝人。 本輪未直接取得原始微博單篇、精確帳號／認證及原貼時戳。",
    "sources": [
        {
            "title": "TVBS - 十一國慶台星「賀祖國」！張晨光、陳妍希登央視 吳慷仁發聲表態了",
            "url": "https://news.tvbs.com.tw/entertainment/4030115",
            "date": "2026-10-01",
            "note": "據本篇媒體引述，朱孝天寫「家國安康，祝大家假期愉快，平安喜樂」，曬出與妻子的合照並附五星旗圖案；不是已證與實體旗幟合照，不把家屬納入避雷。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。"
        },
        {
            "title": "自由娛樂 - 中共國慶台星忠誠度大考驗！陳妍希張晨光表態 吳慷仁靠「這招」低調交差",
            "url": "https://ent.ltn.com.tw/news/breakingnews/5591979",
            "date": "2026-10-01",
            "note": "據本篇媒體引述，朱孝天寫「家國安康，祝大家假期愉快，平安喜樂」，曬出與妻子的合照並附五星旗圖案；不是已證與實體旗幟合照，不把家屬納入避雷。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。"
        },
        {
            "title": "民視新聞網 - 怕踩線被罰？中國國慶「11位台灣藝人」表態名單超意外 吳慷仁靠「這招」代打",
            "url": "https://www.ftvnews.com.tw/news/detail/2026A01W0376",
            "date": "2026-10-01",
            "note": "據民視新聞網報導，朱孝天在微博轉發央視國慶貼文；此篇未刊出其逐字祝賀原句、合照或五星旗圖案。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。 來源為民視新聞網娛樂中心／彭期正，不是三立新聞網。"
        }
    ],
    "aiNotes": "據媒體報導／引述，朱孝天發文「家國安康，祝大家假期愉快，平安喜樂」，據報導曬出與妻子的合照並附五星旗圖案；不將家屬納入避雷。  本輪未取得微博單篇原始 URL、精確帳號／認證及原貼時戳；媒體報導日期 2026-10-01 不是原貼精確時間。TVBS 與自由娛樂文句接近，不當成獨立採訪的多重確證。張晨光／陳妍希宣傳完整原影片未讀，相關敘述只歸因媒體預告。 使用者依公開政治表態相關媒體報導及個人政治價值選擇避開本人；personal／medium 不表示違法、罪責、官方認定、本人自願動機或全部政治信念已證實，不外溢家屬、工作室人員或其他藝人。 搜尋只保留本人穩定姓名變體，不加入職稱、其他人名、國慶、央視、工作室或理由詞。",
    "lastReviewed": "2026-10-01"
}),
  record({
    "id": "zhou-chenghu-shu-governance-role-personal-20260930",
    "name": "周成虎",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
        "教育／人物",
        "個人避開"
    ],
    "avoidReasons": [
        "使用者個人避開",
        "使用者不接受此次校園治理做法，依現任董事長治理職務選擇本人避雷"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "使用者提供世新大學總務處入校身分查驗公告，明確要求校長等決策主管避雷，並更正收錄不應只停在校長與總務長。官方資料確認周成虎為現任董事長。本卡依使用者對校級治理、行政或學生事務主管角色的個人選擇收錄周成虎本人；已確認的是職務與治理職責，不是親自拍板此次入校措施。公告安排2026-09-30 11:00至13:00試行查驗，師生出示APP識別或證件、洽公訪客依指引確認登記。尚無本事件具名簽核、個人提案、表決紀錄或本人說明，不能認定周成虎提出、支持或核定此次措施，亦不作阻擋媒體、打壓學生、永久封校或法律責任定論。範圍只限周成虎本人，各主管獨立建卡，不外溢其他任職機構、董事、一般教職員、承辦人或學生。",
    "aiNotes": "使用者角色指定的本人personal；周成虎現任董事長已由官方核實，個人參與9/30查驗決策仍unknown。confidence medium不能當作本案親自決策或不當行為已證實。搜尋僅本名，aliases／identifiers／country空；職稱、世新、總務處、校務會議、其他主管、董事與學生不得命中本卡。共享公告hash按各卡核對；人物之間不互為alias。不要新增未核實指控或由任職推定共同支持。",
    "lastReviewed": "2026-09-30",
    "sources": [
      source("使用者公告截圖與校級主管個人避雷授權", "", "提供及查核日2026-09-30", "使用者提供總務處公告，指2026-09-30 11:00至13:00試行入校身分查驗。公告以非開放性校園、校外人士未經確認入校作為理由；師生持APP識別或證件，洽公訪客依指引確認身分與登記，供後續規劃參考。不能寫成永久封校、禁止全部訪客、已阻擋媒體或違法。公告沒有個人簽核名單。共享證據：`evidence/user-submissions/2026-09-30-shu-campus-id-check-notice.png`；原圖1290×2796 RGB JPEG，裁切[85,730,1215,2320]為1130×1590 RGB PNG，無社群帳號、頭像、互動數與手機UI，metadata只icc_profile。檔案SHA-256：`34295a8687cbcc4531ca8818456454726441ab47898dc9f841eb7e454454f6f8`；RGB pixel SHA-256：`024cbd5c55652bbc75115a338c1476ad74c61d01a1819b9f5ccda07b7fefd53c`。"),
      source("世新大學官方－周成虎董事長", "https://www.shu.edu.tw/SHU-Chairman.aspx", "查核日2026-09-30", "官方頁直接標示周成虎董事長。只支持現任角色與頁面可見職掌，不支持其親自提出、贊成或簽核此次查驗。"),
      source("世新大學組織規程－校務與行政決策制度", "https://drive.google.com/file/d/1X6pfk0p1kNdI18wObLhMd8gXzdtioXde/view", "115學年度適用；查核日2026-09-30", "官方秘書室連出的組織規程PDF第四條規範董事會遴聘校長，第五條副校長襄助校長，第六條各處主管主持相關事務，第十八條校務會議議決重大校務，第十九條行政會議討論重要行政事項。這只支持制度與角色背景，不證明本次入校案曾送任何會議，亦不證明任何個人支持或決定此案。")
    ]
  }),
  record({
    "id": "lai-zhengneng-shu-governance-role-personal-20260930",
    "name": "賴正能",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
        "教育／人物",
        "個人避開"
    ],
    "avoidReasons": [
        "使用者個人避開",
        "使用者不接受此次校園治理做法，依現任副校長兼教務長治理職務選擇本人避雷"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "使用者提供世新大學總務處入校身分查驗公告，明確要求校長等決策主管避雷，並更正收錄不應只停在校長與總務長。官方資料確認賴正能為現任副校長兼教務長。本卡依使用者對校級治理、行政或學生事務主管角色的個人選擇收錄賴正能本人；已確認的是職務與治理職責，不是親自拍板此次入校措施。公告安排2026-09-30 11:00至13:00試行查驗，師生出示APP識別或證件、洽公訪客依指引確認登記。尚無本事件具名簽核、個人提案、表決紀錄或本人說明，不能認定賴正能提出、支持或核定此次措施，亦不作阻擋媒體、打壓學生、永久封校或法律責任定論。範圍只限賴正能本人，各主管獨立建卡，不外溢其他任職機構、董事、一般教職員、承辦人或學生。",
    "aiNotes": "使用者角色指定的本人personal；賴正能現任副校長兼教務長已由官方核實，個人參與9/30查驗決策仍unknown。confidence medium不能當作本案親自決策或不當行為已證實。搜尋僅本名，aliases／identifiers／country空；職稱、世新、總務處、校務會議、其他主管、董事與學生不得命中本卡。共享公告hash按各卡核對；人物之間不互為alias。不要新增未核實指控或由任職推定共同支持。",
    "lastReviewed": "2026-09-30",
    "sources": [
      source("使用者公告截圖與校級主管個人避雷授權", "", "提供及查核日2026-09-30", "使用者提供總務處公告，指2026-09-30 11:00至13:00試行入校身分查驗。公告以非開放性校園、校外人士未經確認入校作為理由；師生持APP識別或證件，洽公訪客依指引確認身分與登記，供後續規劃參考。不能寫成永久封校、禁止全部訪客、已阻擋媒體或違法。公告沒有個人簽核名單。共享證據：`evidence/user-submissions/2026-09-30-shu-campus-id-check-notice.png`；原圖1290×2796 RGB JPEG，裁切[85,730,1215,2320]為1130×1590 RGB PNG，無社群帳號、頭像、互動數與手機UI，metadata只icc_profile。檔案SHA-256：`34295a8687cbcc4531ca8818456454726441ab47898dc9f841eb7e454454f6f8`；RGB pixel SHA-256：`024cbd5c55652bbc75115a338c1476ad74c61d01a1819b9f5ccda07b7fefd53c`。"),
      source("世新大學官方－賴正能副校長兼教務長", "https://www.shu.edu.tw/SHU-Viceprincipal-05.aspx", "查核日2026-09-30", "官方現任欄列世新大學副校長兼教務長。只支持現任角色與頁面可見職掌，不支持其親自提出、贊成或簽核此次查驗。"),
      source("世新大學組織規程－校務與行政決策制度", "https://drive.google.com/file/d/1X6pfk0p1kNdI18wObLhMd8gXzdtioXde/view", "115學年度適用；查核日2026-09-30", "官方秘書室連出的組織規程PDF第四條規範董事會遴聘校長，第五條副校長襄助校長，第六條各處主管主持相關事務，第十八條校務會議議決重大校務，第十九條行政會議討論重要行政事項。這只支持制度與角色背景，不證明本次入校案曾送任何會議，亦不證明任何個人支持或決定此案。")
    ]
  }),
  record({
    "id": "huang-yingzhe-shu-governance-role-personal-20260930",
    "name": "黃英哲",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
        "教育／人物",
        "個人避開"
    ],
    "avoidReasons": [
        "使用者個人避開",
        "使用者不接受此次校園治理做法，依現任副校長治理職務選擇本人避雷"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "使用者提供世新大學總務處入校身分查驗公告，明確要求校長等決策主管避雷，並更正收錄不應只停在校長與總務長。官方資料確認黃英哲為現任副校長。本卡依使用者對校級治理、行政或學生事務主管角色的個人選擇收錄黃英哲本人；已確認的是職務與治理職責，不是親自拍板此次入校措施。公告安排2026-09-30 11:00至13:00試行查驗，師生出示APP識別或證件、洽公訪客依指引確認登記。尚無本事件具名簽核、個人提案、表決紀錄或本人說明，不能認定黃英哲提出、支持或核定此次措施，亦不作阻擋媒體、打壓學生、永久封校或法律責任定論。範圍只限黃英哲本人，各主管獨立建卡，不外溢其他任職機構、董事、一般教職員、承辦人或學生。",
    "aiNotes": "使用者角色指定的本人personal；黃英哲現任副校長已由官方核實，個人參與9/30查驗決策仍unknown。confidence medium不能當作本案親自決策或不當行為已證實。搜尋僅本名，aliases／identifiers／country空；職稱、世新、總務處、校務會議、其他主管、董事與學生不得命中本卡。共享公告hash按各卡核對；人物之間不互為alias。不要新增未核實指控或由任職推定共同支持。",
    "lastReviewed": "2026-09-30",
    "sources": [
      source("使用者公告截圖與校級主管個人避雷授權", "", "提供及查核日2026-09-30", "使用者提供總務處公告，指2026-09-30 11:00至13:00試行入校身分查驗。公告以非開放性校園、校外人士未經確認入校作為理由；師生持APP識別或證件，洽公訪客依指引確認身分與登記，供後續規劃參考。不能寫成永久封校、禁止全部訪客、已阻擋媒體或違法。公告沒有個人簽核名單。共享證據：`evidence/user-submissions/2026-09-30-shu-campus-id-check-notice.png`；原圖1290×2796 RGB JPEG，裁切[85,730,1215,2320]為1130×1590 RGB PNG，無社群帳號、頭像、互動數與手機UI，metadata只icc_profile。檔案SHA-256：`34295a8687cbcc4531ca8818456454726441ab47898dc9f841eb7e454454f6f8`；RGB pixel SHA-256：`024cbd5c55652bbc75115a338c1476ad74c61d01a1819b9f5ccda07b7fefd53c`。"),
      source("世新大學官方－黃英哲副校長", "https://www.shu.edu.tw/SHU-Viceprincipal-06.aspx", "查核日2026-09-30", "官方現任欄列世新大學副校長，總務長列在曾任欄，不將其標為現任總務長。只支持現任角色與頁面可見職掌，不支持其親自提出、贊成或簽核此次查驗。"),
      source("世新大學組織規程－校務與行政決策制度", "https://drive.google.com/file/d/1X6pfk0p1kNdI18wObLhMd8gXzdtioXde/view", "115學年度適用；查核日2026-09-30", "官方秘書室連出的組織規程PDF第四條規範董事會遴聘校長，第五條副校長襄助校長，第六條各處主管主持相關事務，第十八條校務會議議決重大校務，第十九條行政會議討論重要行政事項。這只支持制度與角色背景，不證明本次入校案曾送任何會議，亦不證明任何個人支持或決定此案。")
    ]
  }),
  record({
    "id": "lin-hengzhi-shu-governance-role-personal-20260930",
    "name": "林恒志",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
        "教育／人物",
        "個人避開"
    ],
    "avoidReasons": [
        "使用者個人避開",
        "使用者不接受此次校園治理做法，依現任副校長治理職務選擇本人避雷"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "使用者提供世新大學總務處入校身分查驗公告，明確要求校長等決策主管避雷，並更正收錄不應只停在校長與總務長。官方資料確認林恒志為現任副校長。本卡依使用者對校級治理、行政或學生事務主管角色的個人選擇收錄林恒志本人；已確認的是職務與治理職責，不是親自拍板此次入校措施。公告安排2026-09-30 11:00至13:00試行查驗，師生出示APP識別或證件、洽公訪客依指引確認登記。尚無本事件具名簽核、個人提案、表決紀錄或本人說明，不能認定林恒志提出、支持或核定此次措施，亦不作阻擋媒體、打壓學生、永久封校或法律責任定論。範圍只限林恒志本人，各主管獨立建卡，不外溢其他任職機構、董事、一般教職員、承辦人或學生。",
    "aiNotes": "使用者角色指定的本人personal；林恒志現任副校長已由官方核實，個人參與9/30查驗決策仍unknown。confidence medium不能當作本案親自決策或不當行為已證實。搜尋僅本名，aliases／identifiers／country空；職稱、世新、總務處、校務會議、其他主管、董事與學生不得命中本卡。共享公告hash按各卡核對；人物之間不互為alias。不要新增未核實指控或由任職推定共同支持。",
    "lastReviewed": "2026-09-30",
    "sources": [
      source("使用者公告截圖與校級主管個人避雷授權", "", "提供及查核日2026-09-30", "使用者提供總務處公告，指2026-09-30 11:00至13:00試行入校身分查驗。公告以非開放性校園、校外人士未經確認入校作為理由；師生持APP識別或證件，洽公訪客依指引確認身分與登記，供後續規劃參考。不能寫成永久封校、禁止全部訪客、已阻擋媒體或違法。公告沒有個人簽核名單。共享證據：`evidence/user-submissions/2026-09-30-shu-campus-id-check-notice.png`；原圖1290×2796 RGB JPEG，裁切[85,730,1215,2320]為1130×1590 RGB PNG，無社群帳號、頭像、互動數與手機UI，metadata只icc_profile。檔案SHA-256：`34295a8687cbcc4531ca8818456454726441ab47898dc9f841eb7e454454f6f8`；RGB pixel SHA-256：`024cbd5c55652bbc75115a338c1476ad74c61d01a1819b9f5ccda07b7fefd53c`。"),
      source("世新大學官方－林恒志副校長", "https://www.shu.edu.tw/SHU-Viceprincipal-07.aspx", "查核日2026-09-30", "官方現任欄列世新大學副校長；不沿用六月短期代理資訊稱其現為代理校長。只支持現任角色與頁面可見職掌，不支持其親自提出、贊成或簽核此次查驗。"),
      source("世新大學組織規程－校務與行政決策制度", "https://drive.google.com/file/d/1X6pfk0p1kNdI18wObLhMd8gXzdtioXde/view", "115學年度適用；查核日2026-09-30", "官方秘書室連出的組織規程PDF第四條規範董事會遴聘校長，第五條副校長襄助校長，第六條各處主管主持相關事務，第十八條校務會議議決重大校務，第十九條行政會議討論重要行政事項。這只支持制度與角色背景，不證明本次入校案曾送任何會議，亦不證明任何個人支持或決定此案。")
    ]
  }),
  record({
    "id": "weng-yihong-shu-governance-role-personal-20260930",
    "name": "翁逸泓",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
        "教育／人物",
        "個人避開"
    ],
    "avoidReasons": [
        "使用者個人避開",
        "使用者不接受此次校園治理做法，依現任學生事務長治理職務選擇本人避雷"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "使用者提供世新大學總務處入校身分查驗公告，明確要求校長等決策主管避雷，並更正收錄不應只停在校長與總務長。官方資料確認翁逸泓為現任學生事務長。本卡依使用者對校級治理、行政或學生事務主管角色的個人選擇收錄翁逸泓本人；已確認的是職務與治理職責，不是親自拍板此次入校措施。公告安排2026-09-30 11:00至13:00試行查驗，師生出示APP識別或證件、洽公訪客依指引確認登記。尚無本事件具名簽核、個人提案、表決紀錄或本人說明，不能認定翁逸泓提出、支持或核定此次措施，亦不作阻擋媒體、打壓學生、永久封校或法律責任定論。範圍只限翁逸泓本人，各主管獨立建卡，不外溢其他任職機構、董事、一般教職員、承辦人或學生。",
    "aiNotes": "使用者角色指定的本人personal；翁逸泓現任學生事務長已由官方核實，個人參與9/30查驗決策仍unknown。confidence medium不能當作本案親自決策或不當行為已證實。搜尋僅本名，aliases／identifiers／country空；職稱、世新、總務處、校務會議、其他主管、董事與學生不得命中本卡。共享公告hash按各卡核對；人物之間不互為alias。不要新增未核實指控或由任職推定共同支持。",
    "lastReviewed": "2026-09-30",
    "sources": [
      source("使用者公告截圖與校級主管個人避雷授權", "", "提供及查核日2026-09-30", "使用者提供總務處公告，指2026-09-30 11:00至13:00試行入校身分查驗。公告以非開放性校園、校外人士未經確認入校作為理由；師生持APP識別或證件，洽公訪客依指引確認身分與登記，供後續規劃參考。不能寫成永久封校、禁止全部訪客、已阻擋媒體或違法。公告沒有個人簽核名單。共享證據：`evidence/user-submissions/2026-09-30-shu-campus-id-check-notice.png`；原圖1290×2796 RGB JPEG，裁切[85,730,1215,2320]為1130×1590 RGB PNG，無社群帳號、頭像、互動數與手機UI，metadata只icc_profile。檔案SHA-256：`34295a8687cbcc4531ca8818456454726441ab47898dc9f841eb7e454454f6f8`；RGB pixel SHA-256：`024cbd5c55652bbc75115a338c1476ad74c61d01a1819b9f5ccda07b7fefd53c`。"),
      source("世新大學官方－翁逸泓學生事務長", "https://osa.web.shu.edu.tw/學務處本部首頁/學務長/", "查核日2026-09-30", "官方頁列翁逸泓學生事務長，現職為法律學系專任教授兼學務長。只支持現任角色與頁面可見職掌，不支持其親自提出、贊成或簽核此次查驗。"),
      source("世新大學組織規程－校務與行政決策制度", "https://drive.google.com/file/d/1X6pfk0p1kNdI18wObLhMd8gXzdtioXde/view", "115學年度適用；查核日2026-09-30", "官方秘書室連出的組織規程PDF第四條規範董事會遴聘校長，第五條副校長襄助校長，第六條各處主管主持相關事務，第十八條校務會議議決重大校務，第十九條行政會議討論重要行政事項。這只支持制度與角色背景，不證明本次入校案曾送任何會議，亦不證明任何個人支持或決定此案。")
    ]
  }),
  record({
    "id": "lu-huifang-shu-governance-role-personal-20260930",
    "name": "呂慧芳",
    "aliases": [],
    "identifiers": [],
    "country": "",
    "categories": [
        "教育／人物",
        "個人避開"
    ],
    "avoidReasons": [
        "使用者個人避開",
        "使用者不接受此次校園治理做法，依現任主任秘書治理職務選擇本人避雷"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "使用者提供世新大學總務處入校身分查驗公告，明確要求校長等決策主管避雷，並更正收錄不應只停在校長與總務長。官方資料確認呂慧芳為現任主任秘書。本卡依使用者對校級治理、行政或學生事務主管角色的個人選擇收錄呂慧芳本人；已確認的是職務與治理職責，不是親自拍板此次入校措施。公告安排2026-09-30 11:00至13:00試行查驗，師生出示APP識別或證件、洽公訪客依指引確認登記。尚無本事件具名簽核、個人提案、表決紀錄或本人說明，不能認定呂慧芳提出、支持或核定此次措施，亦不作阻擋媒體、打壓學生、永久封校或法律責任定論。範圍只限呂慧芳本人，各主管獨立建卡，不外溢其他任職機構、董事、一般教職員、承辦人或學生。",
    "aiNotes": "使用者角色指定的本人personal；呂慧芳現任主任秘書已由官方核實，個人參與9/30查驗決策仍unknown。confidence medium不能當作本案親自決策或不當行為已證實。搜尋僅本名，aliases／identifiers／country空；職稱、世新、總務處、校務會議、其他主管、董事與學生不得命中本卡。共享公告hash按各卡核對；人物之間不互為alias。不要新增未核實指控或由任職推定共同支持。",
    "lastReviewed": "2026-09-30",
    "sources": [
      source("使用者公告截圖與校級主管個人避雷授權", "", "提供及查核日2026-09-30", "使用者提供總務處公告，指2026-09-30 11:00至13:00試行入校身分查驗。公告以非開放性校園、校外人士未經確認入校作為理由；師生持APP識別或證件，洽公訪客依指引確認身分與登記，供後續規劃參考。不能寫成永久封校、禁止全部訪客、已阻擋媒體或違法。公告沒有個人簽核名單。共享證據：`evidence/user-submissions/2026-09-30-shu-campus-id-check-notice.png`；原圖1290×2796 RGB JPEG，裁切[85,730,1215,2320]為1130×1590 RGB PNG，無社群帳號、頭像、互動數與手機UI，metadata只icc_profile。檔案SHA-256：`34295a8687cbcc4531ca8818456454726441ab47898dc9f841eb7e454454f6f8`；RGB pixel SHA-256：`024cbd5c55652bbc75115a338c1476ad74c61d01a1819b9f5ccda07b7fefd53c`。"),
      source("世新大學官方－呂慧芳主任秘書", "https://sec.web.shu.edu.tw/單位主管/", "查核日2026-09-30", "官方頁列主任秘書呂慧芳，職掌包括承校長指示處理校務行政及協調各單位，並督導秘書室業務。只支持現任角色與頁面可見職掌，不支持其親自提出、贊成或簽核此次查驗。"),
      source("世新大學組織規程－校務與行政決策制度", "https://drive.google.com/file/d/1X6pfk0p1kNdI18wObLhMd8gXzdtioXde/view", "115學年度適用；查核日2026-09-30", "官方秘書室連出的組織規程PDF第四條規範董事會遴聘校長，第五條副校長襄助校長，第六條各處主管主持相關事務，第十八條校務會議議決重大校務，第十九條行政會議討論重要行政事項。這只支持制度與角色背景，不證明本次入校案曾送任何會議，亦不證明任何個人支持或決定此案。")
    ]
  }),
  record({
    id: "chen-qinghe-shu-campus-governance-personal-20260930",
    name: "陳清河",
    aliases: [],
    identifiers: [],
    country: "",
    categories: ["教育／人物", "個人避開"],
    avoidReasons: [
      "使用者個人避開",
      "使用者不接受此次校園身分查驗治理做法，依現任校長職務指定本人避雷",
    ],
    confidence: "high",
    status: "personal",
    summary:
      "使用者提供世新大學總務處入校身分查驗公告，因不接受此次校園門禁與治理做法，明確要求把校長等相關主管列為本人個人避雷。世新大學現行校長介紹頁確認陳清河為現任校長，2026-09-10校方新聞亦具名校長陳清河。本卡依使用者對現任校長職務的個人選擇收錄陳清河本人，不是已證實其親自決定或簽核本次措施。公告稱本校非開放性校園、近期有校外人士未經確認進入，於2026-09-30 11:00至13:00演練供後續規劃；師生以APP識別或證件查驗，洽公訪客等依指引確認身分與登記。不能寫成永久封校、禁止所有訪客或已成功排除媒體；目前沒有本事件具名簽核或會議紀錄，不認定陳清河親自拍板、阻擋媒體、打壓學生或任何法律責任。範圍只限本人，不外溢學校、總務處、董事、其他主管、教職員或學生。",
    sources: [
      source(
        "使用者提供－世新大學總務處入校身分查驗公告與本人避雷授權",
        "",
        "提供／收錄日2026-09-30；演練日2026-09-30",
        "公告稱本校非開放性校園，近期校外人士未經確認進校，9月30日星期三11:00至13:00實施演練供後續規劃；師生出示APP識別或證件，洽公訪客等依指引確認身分及登記。公告未具名個人簽核或決策者；使用者依相關主管職務明確授權本人personal避雷，不能因此認定本人親自拍板。共享sanitized evidence：`evidence/user-submissions/2026-09-30-shu-campus-id-check-notice.png`；由1290×2796 RGB JPEG原圖座標[85,730,1215,2320]原位裁成1130×1590 RGB PNG，完整保留公告，排除社群與手機UI；metadata僅icc_profile，未拼接或重排像素。檔案SHA-256：`34295a8687cbcc4531ca8818456454726441ab47898dc9f841eb7e454454f6f8`；RGB pixel SHA-256：`024cbd5c55652bbc75115a338c1476ad74c61d01a1819b9f5ccda07b7fefd53c`。",
      ),
      source(
        "世新大學－校長介紹：陳清河",
        "https://www.shu.edu.tw/SHU-Principal-01.aspx",
        "查核日2026-09-30",
        "現行官方頁直接寫陳清河博士現任世新大學校長，只支持姓名與現任校長職務，不證明其親自決定或簽核此次身分查驗措施。",
      ),
      source(
        "世新大學－2026-09-10校方新聞：現任主管身分交叉核對",
        "https://www.shu.edu.tw/Spotlight.aspx?from=06&sID=32783",
        "2026-09-10；查核日2026-09-30",
        "校方2026-09-10新聞具名校長陳清河及總務長李宗道，只用於近期職務身分交叉確認，不能倒推兩人共同決定9月30日門禁演練。",
      ),
      source(
        "緯來新聞網－世新大學入校身分查驗報導",
        "https://news.videoland.com.tw/article/689d9447-cef4-4abf-82f0-f015b4392854.html",
        "2026-09-30 13:38；編輯黃任強",
        "報導直接記載校方宣布入校身分查驗、師生出示證件及本校非開放性校園。只支持校方措施公開報導，不具名證實陳清河親自決策、阻擋媒體或打壓學生。",
      ),
    ],
    aiNotes:
      "official-current-role-backed / explicit-user-directed本人personal卡。confidence high只指現任校長身分與使用者明確授權，不是親自拍板或不當行為證據。沒有具名簽核、會議紀錄或本人說明；只依使用者對治理做法及校長職務的個人選擇收錄。不得綁入系辦縮編、盜版、威脅就業等延伸指控，本卡不外溢董事或其他主管，其他已核角色由獨立卡承接。搜尋只保留本名陳清河，aliases／identifiers／country空；李宗道、世新、世新大學、校長、總務長、總務處、董事、安全、學生、黃英哲、林恒志及事件詞不得命中本卡。與李宗道獨立卡共用同一公告證據，hash按各張共享證據卡各一處校驗，不要求全檔恰一處。",
    lastReviewed: "2026-09-30",
  }),
  record({
    id: "li-zongdao-shu-campus-entry-policy-personal-20260930",
    name: "李宗道",
    aliases: [],
    identifiers: [],
    country: "",
    categories: ["教育／人物", "個人避開"],
    avoidReasons: [
      "使用者個人避開",
      "使用者不接受此次校園身分查驗治理做法，依公告單位現任總務長職務指定本人避雷",
    ],
    confidence: "high",
    status: "personal",
    summary:
      "使用者提供世新大學總務處入校身分查驗公告，因不接受此次校園門禁與治理做法，明確要求把相關主管列為本人個人避雷。總務處現行官方總務長與聯絡我們頁均確認李宗道為總務長，2026-09-10校方新聞亦具名總務長李宗道。本卡依使用者對公告單位現任主管職務的個人選擇收錄李宗道本人，不是已證實其親自決定或簽核本次措施。公告稱本校非開放性校園、近期有校外人士未經確認進入，於2026-09-30 11:00至13:00演練供後續規劃；師生以APP識別或證件查驗，洽公訪客等依指引確認身分與登記。不能寫成永久封校、禁止所有訪客或已成功排除媒體；目前沒有本事件具名簽核或會議紀錄，不認定李宗道親自拍板、阻擋媒體、打壓學生或任何法律責任。範圍只限本人，不外溢學校、總務處、董事、其他主管、教職員或學生。",
    sources: [
      source(
        "使用者提供－世新大學總務處入校身分查驗公告與本人避雷授權",
        "",
        "提供／收錄日2026-09-30；演練日2026-09-30",
        "公告稱本校非開放性校園，近期校外人士未經確認進校，9月30日星期三11:00至13:00實施演練供後續規劃；師生出示APP識別或證件，洽公訪客等依指引確認身分及登記。公告未具名個人簽核或決策者；使用者依相關主管職務明確授權本人personal避雷，不能因此認定本人親自拍板。共享sanitized evidence：`evidence/user-submissions/2026-09-30-shu-campus-id-check-notice.png`；由1290×2796 RGB JPEG原圖座標[85,730,1215,2320]原位裁成1130×1590 RGB PNG，完整保留公告，排除社群與手機UI；metadata僅icc_profile，未拼接或重排像素。檔案SHA-256：`34295a8687cbcc4531ca8818456454726441ab47898dc9f841eb7e454454f6f8`；RGB pixel SHA-256：`024cbd5c55652bbc75115a338c1476ad74c61d01a1819b9f5ccda07b7fefd53c`。",
      ),
      source(
        "世新大學總務處－總務長",
        "https://ga.web.shu.edu.tw/%E7%B8%BD%E5%8B%99%E9%95%B7/",
        "查核日2026-09-30",
        "現行官方總務長頁直接列總務長李宗道，只支持姓名與公告單位現任主管職務，不證明其親自決定或簽核此次身分查驗措施。",
      ),
      source(
        "世新大學總務處－聯絡我們",
        "https://ga.web.shu.edu.tw/%E8%81%AF%E7%B5%A1%E6%88%91%E5%80%91/",
        "查核日2026-09-30",
        "現行官方聯絡頁列總務長李宗道，只用於確認現任身分，不保存電話或其他非必要聯絡資訊，亦不作本人決策或責任證明。",
      ),
      source(
        "世新大學－2026-09-10校方新聞：現任主管身分交叉核對",
        "https://www.shu.edu.tw/Spotlight.aspx?from=06&sID=32783",
        "2026-09-10；查核日2026-09-30",
        "校方2026-09-10新聞具名校長陳清河及總務長李宗道，只用於近期職務身分交叉確認，不能倒推兩人共同決定9月30日門禁演練。",
      ),
      source(
        "緯來新聞網－世新大學入校身分查驗報導",
        "https://news.videoland.com.tw/article/689d9447-cef4-4abf-82f0-f015b4392854.html",
        "2026-09-30 13:38；編輯黃任強",
        "報導直接記載校方宣布入校身分查驗、師生出示證件及本校非開放性校園。只支持校方措施公開報導，不具名證實李宗道親自決策、阻擋媒體或打壓學生。",
      ),
    ],
    aiNotes:
      "official-current-role-backed / explicit-user-directed本人personal卡。confidence high只指現任總務長身分與使用者明確授權，不是親自拍板或不當行為證據。沒有具名簽核、會議紀錄或本人說明；只依使用者對治理做法及公告單位主管職務的個人選擇收錄，不錯用舊摘要的黃英哲。不得綁入系辦縮編、盜版、威脅就業等延伸指控，本卡不外溢董事或其他主管，其他已核角色由獨立卡承接。搜尋只保留本名李宗道，aliases／identifiers／country空；陳清河、世新、世新大學、校長、總務長、總務處、董事、安全、學生、黃英哲、林恒志及事件詞不得命中本卡。與陳清河獨立卡共用同一公告證據，hash按各張共享證據卡各一處校驗，不要求全檔恰一處。",
    lastReviewed: "2026-09-30",
  }),
  record({
    id: "ruan-chengzhao-social-comment-personal-20260930",
    name: "阮程昭",
    aliases: [],
    identifiers: [],
    country: "",
    categories: ["醫療／人物", "個人避開"],
    avoidReasons: [
      "使用者個人避開",
      "使用者不接受轉貼截圖所呈現對女性身體與生育的貶低語氣",
    ],
    confidence: "low",
    status: "personal",
    summary:
      "使用者因不接受轉貼截圖所呈現對女性身體與生育的貶低語氣，明確指定先將阮程昭本人列為個人避雷。截圖中的第三方指認阮程昭、帳號 chengzhaoruan 及婦產科醫師身分；上方轉貼留言可見「生過幾個小孩？自然生嗎？生越多越鬆喔。留下手機號碼吧。」屏東榮民總醫院龍泉分院官方醫師查詢頁直接列阮程昭與婦產科，只確認具名醫師身分與院方公開科別，沒有把該帳號或留言橋接到本人。第三方原帖頁面標題可重現姓名、帳號、科別與龍泉分院指認，但正文無法讀取，帳號 profile 受登入牆限制；目前仍未直接核實帳號由阮程昭本人控制、留言出自本人或完整上下文，因此以低可信度 personal 保存使用者的先行避開決定，不把第三方指認寫成已確認的本人發言，也不以未澄清推定承認。範圍只限阮程昭本人，不外溢醫院、其他醫師、留言女性、病患、轉貼者或其他留言者；不作違法、性騷擾認定、醫療失職、裁罰或懲戒定論。",
    sources: [
      source(
        "使用者提供轉貼截圖－第三方指認阮程昭與留言核心",
        "",
        "截圖提供／收錄日 2026-09-30；原留言發布日期未核實",
        "原始截圖上方顯示 chengzhaoruan 留言文字「生過幾個小孩？自然生嗎？生越多越鬆喔。留下手機號碼吧。」；下方第三方引用卡指認姓名阮程昭、帳號 chengzhaoruan、職業婦產科醫師，服務單位一行顯示屏東榮民總醫院龍泉分院但末尾截斷。這只是轉貼畫面與第三方指認，不獨立證明本人帳號、發言歸屬、原始回覆對象或完整語境；原圖日期標籤不自行展開或回推。由1290×2796 RGBA原圖分別原位裁切，未拼接或重排像素：留言核心座標[185,548,1080,790]，輸出`evidence/user-submissions/2026-09-30-ruan-chengzhao-comment-screenshot.png`，895×242 RGBA；檔案SHA-256：`de3ddaed5b5dd1fbf334554606730d3ba3729126a74a7b680b9846ea88f06856`；RGBA pixel SHA-256：`400f03e9de9e7db2f1b15d193d4463b2a09eba15df30d1e827dd1b0e7574686e`。第三方姓名／帳號／職業座標[290,1975,1120,2195]，輸出`evidence/user-submissions/2026-09-30-ruan-chengzhao-third-party-identification.png`，830×220 RGBA；檔案SHA-256：`10120a170f745280d8065f4f590f909a85e92ec43ba511de5e9a6790b761853b`；RGBA pixel SHA-256：`95c0797834696382be3749fcd0db2b9db80996f1eaa65ef70c6fb8cb646010e4`。兩檔metadata皆空；全部頭像、第三方帳號、互動數、手機通知／UI、其他留言、人物照片及病患相關資料皆排除於裁切外。",
      ),
      source(
        "Threads 第三方原帖－阮程昭身分指認",
        "https://www.threads.com/@jumbojhan/post/Dd392X_E_4b",
        "查核日 2026-09-30；發布時間未取得",
        "公開頁面title指認阮程昭、帳號chengzhaoruan、婦產科與龍泉分院；正文讀取unavailable。本來源只支持該第三方頁面如此指認，不能當成阮程昭本人profile、本人聲明、帳號控制證明、留言原文獨立驗證或完整貼文保存。",
      ),
      source(
        "屏東榮民總醫院龍泉分院－阮程昭",
        "https://www.vhlc.gov.tw/News_Content.aspx?n=B111B447B957CE3C&sms=A051A81412121623&s=B17716C05CEFCD61",
        "查核日 2026-09-30",
        "龍泉分院官方醫師查詢頁直接列姓名阮程昭與科別婦產科，相關圖片亦標示「婦產科-阮程昭」。只用於確認具名醫師身分、院方公開科別與單位；頁面沒有chengzhaoruan帳號、爭議留言、本人回應、醫療失職或處分資訊，不證明第三方轉貼留言出自本人。",
      ),
    ],
    aiNotes:
      "本案是 explicit-user-directed / third-party-attributed / unresolved-account-identity 的本人personal紀錄。使用者明示「就先避雷好嗎 如果不是他 本人會出來澄清」，授權在帳號本人尚未直接橋接時先收本人；此句是使用者的先行避開策略，不是本人已發言、沒有澄清、承認或指認為真的證明。confidence維持low；官方頁只橋接阮程昭與龍泉分院婦產科，不橋接帳號或留言。截圖留言依可見文字逐字保存，不能從孤立回覆反推診療場景、病患關係、醫療行為、性騷擾或違法；原始回覆permalink、絕對日期、完整上下文及帳號控制仍未直接核實。搜尋欄只放姓名阮程昭，aliases／identifiers／country全部留空；chengzhaoruan只屬非搜尋的來源指認資訊，不是已核實官方帳號。醫師、婦產科、屏東榮民總醫院、龍泉分院、Threads、轉貼者、其他留言者、女性、病患及理由詞不得命中本卡，不外溢醫院與其他人。未新增醫療失職、違法、性騷擾認定、裁罰或懲戒主張。",
    lastReviewed: "2026-09-30",
  }),
  record({
    id: "yi-yuanpei-educator-user-directed-personal-20260928",
    name: "易元培",
    aliases: [],
    identifiers: [],
    country: "",
    categories: ["教育／人物", "媒體／娛樂／公眾人物"],
    avoidReasons: [
      "使用者個人避開",
      "使用者提供具名新聞節目畫面並明確指定易元培本人避雷",
    ],
    confidence: "high",
    status: "personal",
    summary:
      "使用者提供 Threads 截圖並明確表示「這人避雷」。畫面中的新聞節目影格直接標示「暨南大學教授 易元培」，足以辨識使用者所指人物為易元培；國立暨南國際大學現行官方教職員查詢頁則將易元培列為通識教育中心兼任講師，國立臺中教育大學通識教育中心官方師資頁列為兼任專業技術講師。正式職稱依兩校官方資料記錄，不把新聞畫面的「教授」標示當成已確認的正式教員等級。使用者本次沒有指定任何特定言論、事件、政黨立場、違法或不當行為作為理由；原始 Threads 截圖的政治評論是發文者文字，裁切影格也沒有完整節目片段或逐字稿，因此本紀錄只保存使用者對易元培本人的個人避雷決定與最小身分資訊，不把發文者評論、畫面字幕或未取得完整語境的節目內容改寫成易元培本人主張，也不擴及國立暨南國際大學、國立臺中教育大學、三立新聞、Threads 發文者、沈伯洋或其他人物。",
    sources: [
      source(
        "使用者提供 Threads 截圖－新聞節目畫面標示易元培",
        "",
        "2026-09-28",
        "原始截圖可見 Threads 貼文與一段新聞節目影片影格，影格直接標示「暨南大學教授 易元培」；使用者另以文字明確表示「這人避雷」。Threads 發文者對國民黨、沈伯洋、網紅與 YouTube 課程的評論只屬第三方文字，沒有原始貼文永久連結、完整節目片段或逐字稿，不作易元培本人言論或客觀事實。Sanitized evidence：`evidence/user-submissions/2026-09-28-yi-yuanpei-ncnu-tv-identification.png`；由1290×2796原始JPEG裁切為810×355 RGB PNG，只保留易元培公開新聞畫面與「暨南大學教授 易元培」識別，排除手機狀態列、Threads 帳號／正文、互動數、留言、回覆框、播放器UI及其他人物；metadata僅ICC profile。SHA-256：`77d009be8e1ecb6a848a9779d20d6347c606a44e987a3775b7b1fa8b0662516f`；pixel SHA-256：`6fbdbe098270638a76d878424ed72afe129a9ceb3c6549c2c141fd0768115e9b`。",
      ),
      source(
        "國立暨南國際大學－校內各單位及教職員工查詢：通識教育中心",
        "https://ccweb.ncnu.edu.tw/telquery/unitQuery.asp?uid=U000",
        "查核日 2026-09-28",
        "校方現行官方查詢頁直接列出易元培為通識教育中心「兼任講師」。此來源只用於確認姓名、現行公開任教單位與職稱；頁面沒有支持截圖發文者的政治評論，也不證明新聞節目所用「教授」是正式教員等級。",
      ),
      source(
        "國立臺中教育大學通識教育中心－社會人文領域師資",
        "https://ge.ntcu.edu.tw/teacher?cate=1",
        "查核日 2026-09-28",
        "校方官方師資頁直接列出易元培為「兼任專業技術講師」，研究專長包含口語表達藝術、華語文教學、即席演說、朗讀與電視主持實務等。此來源只用於交叉確認人物身分與另一項公開任教職稱，不作政治立場或特定言論判定。",
      ),
    ],
    aiNotes:
      "此筆是 official-identity-backed / explicit-user-directed / educator-person personal record。使用者只說「這人避雷」；不得自行把 Threads 發文者對國民黨、沈伯洋、網紅、YouTube課程或優越感的評論寫成易元培本人言論或避雷理由。原始截圖只含新聞節目影格，沒有完整影音、節目日期、原始貼文permalink或逐字稿；畫面字幕也不能在脫離語境下轉述為完整立場。身分以國立暨南國際大學現行官方頁的通識教育中心兼任講師為核心，並以國立臺中教育大學官方頁的兼任專業技術講師交叉確認；新聞畫面的「暨南大學教授」只按畫面標示保存，不取代正式職稱。範圍只限易元培本人，不外溢兩校、三立新聞、Threads發文者、沈伯洋、國民黨、節目主持人、其他來賓或合作單位。searchable fields只保留姓名易元培；不要把暨南大學、臺中教育大學、教授、講師、老師、沈伯洋、國民黨、網紅、YouTube、Threads、新聞線或其他職稱／組織／人物／平台／理由詞作alias／identifier。country留空，避免「台灣」等泛詞命中人物卡。",
    lastReviewed: "2026-09-28",
  }),
  record({
    id: "shen-fuhsiung-former-legislator-user-directed-personal-20260925",
    name: "沈富雄",
    aliases: [],
    identifiers: [],
    country: "",
    categories: ["政治／統戰／公眾人物", "媒體／娛樂／公眾人物"],
    avoidReasons: [
      "使用者個人避開",
      "使用者提供沈富雄人物頁並明確指定避雷",
    ],
    confidence: "high",
    status: "personal",
    summary:
      "使用者提供沈富雄的繁體中文維基百科人物頁並明確表示「避雷」，因此將沈富雄本人列為個人避開。立法院官方歷屆委員頁直接列出姓名沈富雄、英文姓名 SHEN, FU-HSIUNG、第 3 屆立法委員、當時黨籍民主進步黨及臺北市第一選舉區等資料，足以確認使用者所指人物為曾任立法委員的沈富雄。使用者沒有在本次指示中指定特定言論、事件、政黨立場、違法或不當行為作為理由；本紀錄只保存使用者對該人物的個人避雷決定與最小身分資訊，不自行補寫理由，也不擴及家屬、政黨、媒體節目、主持人、來賓或合作單位。",
    sources: [
      source(
        "使用者明確指定－沈富雄本人個人避雷",
        "",
        "2026-09-25",
        "使用者提供沈富雄的繁體中文維基百科網址並明確表示「避雷」。此來源只支持使用者要將沈富雄本人列為個人避開；使用者本次沒有指定任何特定言論、事件、政治立場、違法或不當行為作為避雷理由。",
      ),
      source(
        "立法院全球資訊網－沈富雄委員",
        "https://www.ly.gov.tw/Pages/List.aspx?nodeid=706",
        "查核日 2026-09-25",
        "立法院官方歷屆委員頁直接列出姓名沈富雄、英文姓名 SHEN, FU-HSIUNG、屆別第 3 屆、當時黨籍民主進步黨、選區臺北市第一選舉區及到職日期民國 85 年 2 月 1 日。此來源只用於確認人物身分及當時公開職務資料，不支持任何未指定的政治評價、爭議或不當行為。",
      ),
      source(
        "使用者提供－沈富雄繁體中文維基百科人物頁",
        "https://zh.wikipedia.org/zh-tw/%E6%B2%88%E5%AF%8C%E9%9B%84",
        "使用者提供日 2026-09-25",
        "頁面標題為「沈富雄」，並將其描述為臺灣政治人物、腎臟科醫師及前民主進步黨立法委員。維基百科是可編輯的第三方資料，本筆只把它視為使用者所指對象的線索；核心身分另以立法院官方歷屆委員頁確認，不採用頁面中的爭議、評價或未另行核實內容。",
      ),
    ],
    aiNotes:
      "此筆是 official-identity-backed / explicit-user-directed / former-legislator-person personal record。使用者只提供沈富雄人物頁並說「避雷」，未指定具體事件或理由；不得自行把其歷史黨籍、離黨、政論發言、兩岸立場、候選經歷、醫師背景或任何網路評價寫成避雷理由。立法院官方頁只支持第 3 屆立委時的姓名、英文名、黨籍、選區與到職資料，不代表現行黨籍或目前任職。範圍只限沈富雄本人，不外溢家屬、民主進步黨、立法院、媒體節目、主持人、來賓、醫療院所或合作單位。searchable fields 只保留姓名沈富雄；不要把 SHEN, FU-HSIUNG、前立委、立法委員、政治人物、政治評論員、醫師、民進黨、節目名、立法院、維基百科或其他職務／組織／平台／理由泛詞作 alias／identifier。",
    lastReviewed: "2026-09-25",
  }),
  record({
    id: "hao-zhewei-laowang-duck-blood-statement-personal-20260924",
    name: "郝哲偉",
    aliases: [],
    identifiers: [],
    country: "",
    categories: ["人物", "餐飲業督導"],
    avoidReasons: [
      "使用者個人避開",
      "以撈王督導身分公開說明胭脂鴨血鮮紅色來自新鮮鴨血，並稱未添加色素",
    ],
    confidence: "high",
    status: "personal",
    summary:
      "使用者提供社群影片播放畫面的截圖並明確要求「把這督導避雷」，因此將畫面具名的郝哲偉本人列為個人避開。截圖中的 TVBS 新聞畫面直接標示「連鎖火鍋『撈王』督導 郝哲偉」，字幕為「表面會呈現鮮紅色因為是新鮮的鴨血」。TVBS 2026-09-23 具名報導另記載，郝哲偉以撈王督導身分說明胭脂鴨血採用台灣本土鴨隻所產的生鮮鴨血原料，與牛乳調和、沒有添加其他色素，表面鮮紅色源於新鮮鴨血並會在接觸空氣後呈現胭脂色。這足以確認畫面人物姓名、受訪時職稱及公開說法；使用者據此作出個人避雷決定。現有資料沒有主管機關稽查或檢驗結果，不能由使用者截圖、食物顏色或受訪說法本身判定鴨血確有色素、中國來源、假鴨血、食品不安全、違法，亦不能反向把業者說法當成已經獨立檢驗證實。收錄範圍只限郝哲偉本人，不擴及其家人、同事、撈王其他員工或受訪媒體；撈王品牌另有既存的全品牌個人避雷紀錄。",
    sources: [
      source(
        "使用者提供社群影片截圖－TVBS 訪問撈王督導郝哲偉",
        "",
        "2026-09-24（截圖提供日；新聞畫面源於 2026-09-23 TVBS 報導）",
        "原截圖是社群影片播放器畫面；影片定格可見 TVBS 新聞台識別、紅色塊狀食物、人物標示「連鎖火鍋『撈王』督導 郝哲偉」及字幕「表面會呈現鮮紅色因為是新鮮的鴨血」。單一定格不等於完整訪談或檢驗結果，也不能由顏色鑑定添加物、原料產地或食品真偽。Sanitized evidence：`evidence/user-submissions/2026-09-24-hao-zhewei-laowang-duck-blood-tvbs-still.png`；由 1290×2796 原始截圖裁切為 975×645 RGBA，只保留食物畫面、TVBS 識別、姓名職稱與主要字幕，排除社群播放器、互動數字及大部分無關新聞 ticker，並以不透明遮罩移除 QR code；metadata 僅 ICC profile。SHA-256：`cd57ade4d85674e3eb6690a17176d0472e6a36a32829b68394b0ed3ff5922691`；pixel SHA-256：`d76106b1b5ce5118d5e58bee869ad2352224b4700d35ed08af380c340e2eb793`。",
      ),
      source(
        "TVBS－撈王「胭脂鴨血」超鮮紅！民眾質疑加色素　業者澄清：生鴨血原料",
        "https://news.tvbs.com.tw/life/4026362",
        "2026-09-23／查核日 2026-09-24",
        "記者陳佳彤、攝影鍾尹倫的具名報導直接稱郝哲偉為連鎖火鍋店撈王督導，並記載他說明產品採用台灣本土鴨隻生鮮鴨血、與牛乳調和、沒有添加其他色素，鮮紅色源於新鮮鴨血且接觸空氣後呈現胭脂色。報導另稱台北市衛生局將派員稽查；這只是預定稽查資訊，不是已完成的抽驗、合格或違規結論。",
      ),
    ],
    aiNotes:
      "此筆是 source-backed / user-directed / restaurant-supervisor-person personal record。使用者明確要求把畫面中的督導避雷；TVBS 畫面與同篇公開報導都直接具名郝哲偉並標示其受訪時為撈王督導，身分及公開說法可確認。核心只記錄他公開稱胭脂鴨血鮮紅色來自新鮮鴨血、與牛乳調和且沒有添加其他色素，以及使用者因此作出的個人避雷。不得把使用者避雷改寫成郝哲偉說謊、鴨血已證實含人工色素、來自中國、是假鴨血、食安不合格、違法或主管機關已裁罰；也不得反向把業者說法寫成已經衛生局或實驗室證實。範圍只限郝哲偉本人，不外溢家人、同事、其他員工、TVBS 或一般餐飲督導；撈王品牌由既有 `laowang-hotpot-shanghai-china-brand-personal-20260923` 獨立承接。searchable fields 只保留姓名郝哲偉；不要把撈王、督導、鴨血、胭脂鴨血、新鮮、色素、中國、牛乳、TVBS、新聞或其他職稱／食物／理由／平台詞作 alias／identifier。country 留空，不由受訪地點或任職品牌推定國籍。",
    lastReviewed: "2026-09-24",
  }),
  record({
    id: "chen-jiawei-uniform-pressure-remarks-personal-20260918",
    name: "陳嘉偉",
    aliases: [],
    identifiers: [],
    country: "台灣",
    categories: ["醫療／人物", "個人避開"],
    avoidReasons: [
      "使用者個人避開",
      "在班級群組宣稱可透過多名議員及教育局長對校方施壓",
      "事後承認發言與措辭不當並公開致歉",
    ],
    confidence: "high",
    status: "personal",
    summary:
      "使用者提供班級群組截圖並要求將陳嘉偉醫師加入個人避雷。截圖中的陳嘉偉自述，因太太告知制服一事而聯絡前教育局長、前往黃柏霖議員服務處，由議員協助致電校長；並在群組稱校長承諾再與學務主任商討、必要時可開委員會刪除制服規定，還表示若校長處罰學生，自己後面有多名三民區議員及教育局長可以「施壓」。TVBS 後續具名當事家長為陳嘉偉、皮膚科醫師，記錄他承認措辭有重大瑕疵並多次致歉；鏡報及其他具名報導另記載黃柏霖只協助接通電話、否認施壓，校方也未確認曾受施壓。因此本紀錄的個人避雷理由是陳嘉偉本人已承認不當的群組發言與其中呈現的權勢施壓觀感，不寫成議員或教育局長確實施壓、校方已給予特例，或任何違法／懲戒事實。臺灣皮膚科醫學會公開專科檔案列陳嘉偉現任陳嘉偉皮膚科診所、健仁醫院皮膚科支援醫師；高雄市醫師公會公開頁亦列陳嘉偉為該診所聯絡人，足以確認其目前公開執業連結。任職資訊只用於人物辨識，不將診所、健仁醫院、其他醫師、員工、病患、學校、議員、教育局或家人列入避雷。",
    sources: [
      source(
        "使用者提供班級群組截圖－陳嘉偉制服事件發言",
        "",
        "截圖提供日 2026-09-18；畫面訊息日期 2026-09-16",
        "裁切證據只保留陳嘉偉姓名及完整主要發言：其稱太太告知制服一事後，聯絡前教育局長並依建議找議員；又稱黃柏霖議員協助致電校長，校長會與學務主任商討，必要時可開委員會刪除制服規定，並表示若校長處罰學生，自己有多名三民區議員及教育局長可以施壓。這是截圖中的本人群組發言，不等於其他被提及者承認、實際介入或成功施壓。公開證據已裁除群組／班級名稱、頭像、其他家長、其他訊息及裝置介面；證據檔：`evidence/user-submissions/2026-09-18-chen-jiawei-uniform-pressure-group-message.png`；890×1110 RGBA；metadata 僅保留 ICC profile；SHA-256：`652ab559439cca598380b5b70e85177f40586c368623c7b36eb7f9748eda7de4`；pixel SHA-256：`47302f100cfcc48455b7f101ceedff49d4014a965650ff1600b47a91f097d4ad`。",
      ),
      source(
        "TVBS－孩不穿制服找議員「施壓」？醫師家長致歉：基於熱心",
        "https://news.tvbs.com.tw/life/4023753",
        "2026-09-17／查核日 2026-09-18",
        "具名報導將當事家長辨識為陳嘉偉及皮膚科醫師，並記錄他承認措辭有重大瑕疵、向黃柏霖議員及校方致歉，稱出發點是替家長爭取準備制服的彈性。此來源支持姓名、職業、當事人回應與致歉，不證明其公開任職單位，也不證明議員或教育局長實際施壓。",
      ),
      source(
        "鏡報－醫師家長為制服嗆聲「找議員、教育局長施壓校長」遭網炎上急道歉",
        "https://www.mirrordaily.news/story/86231",
        "2026-09-17／查核日 2026-09-18",
        "具名記者報導保存班級群組發言、當事家長致歉及黃柏霖回應；黃柏霖稱只協助接通電話並告知校方照規定辦理，沒有介入或施壓。報導未具名當事家長，故只用於交叉核對事件內容與反方說法，姓名另由 TVBS 及使用者截圖確認。",
      ),
      source(
        "臺灣皮膚科醫學會－陳嘉偉醫師個人檔案",
        "https://hackmd.io/@derma/HknoDWmBi",
        "查核日 2026-09-18",
        "公開專科檔案列陳嘉偉現任陳嘉偉皮膚科診所及健仁醫院皮膚科支援醫師，並列中華民國皮膚科專科醫師等經歷。此來源只支持專業與公開任職資訊，不涉及制服事件、群組發言、婚姻或家人身分。",
      ),
      source(
        "高雄市醫師公會－陳嘉偉皮膚科診所徵才資料",
        "https://www.doctor.org.tw/old/doctor_content_detail.php?id=1134",
        "查核日 2026-09-18",
        "公會頁面列院所名稱為陳嘉偉皮膚科診所、聯絡人為陳嘉偉，應徵截止時間為 2026-12-31。此來源交叉支持陳嘉偉與現行診所的公開執業連結；本紀錄不保存頁面的電話、電子信箱或精確門牌，也不把任職單位列入避雷。",
      ),
    ],
    aiNotes:
      "此筆是 source-backed / user-directed / physician-person personal record。可說陳嘉偉在群組寫下可由多名議員及教育局長「施壓」，之後公開承認用字與發言不當並致歉；TVBS 直接具名他是當事家長及皮膚科醫師，專科檔案與高雄市醫師公會頁面支持其現任陳嘉偉皮膚科診所、兼任健仁醫院皮膚科支援醫師。必須保留反方與程序邊界：黃柏霖否認介入或施壓，現有來源不證明校長遭實際施壓、校規已因其改變、任何人違法或受懲戒。使用者同組另附蕭筠蓉頁面與 Facebook profile，但目前沒有可靠公開來源證明配偶關係；不得由「我太太」、已婚欄位、姓名並列或人像推定陳嘉偉與蕭筠蓉為夫妻，也不得把陳嘉偉發言歸責蕭筠蓉。任職單位只作人物辨識，不外溢診所、健仁醫院、其他醫師、員工、病患、陽明國中、黃柏霖、教育局、家人或同名者。searchable fields 只保留陳嘉偉；不要把陳嘉偉醫師、陳嘉偉皮膚科醫師、陳嘉偉皮膚科診所、健仁醫院、陽明國中、黃柏霖、教育局長、制服、施壓、議員、校長、家長、醫師、皮膚科、Facebook 或其他理由／職務／機構／事件詞作 alias／identifier，以免職稱泛稱透過 substring 污染查詢。",
    lastReviewed: "2026-09-18",
  }),
  record({
    id: "hsiao-yunrong-judge-user-directed-personal-20260918",
    name: "蕭筠蓉",
    aliases: [],
    identifiers: [],
    country: "台灣",
    categories: ["司法／公眾人物", "個人避開"],
    avoidReasons: [
      "使用者個人避開",
      "使用者依同組圖片明確指定將蕭筠蓉法官加入避雷",
    ],
    confidence: "medium",
    status: "personal",
    summary:
      "使用者把三張圖片視為同一組，並明確要求將其所稱的「法官媽」直接加入避雷；依圖片姓名及官方法官名錄，目標人物可確認為臺灣屏東地方法院法官蕭筠蓉。屏東地院官方現行名錄列蕭筠蓉為刑四庭法官，現辦刑事事務，承辦智財與國民法官案件。使用者同組圖片另含陳嘉偉的制服事件群組發言及 Chia-Wei Chen 的 Facebook 公開頁，但目前沒有可靠公開來源確認蕭筠蓉與陳嘉偉為夫妻，也沒有證據顯示蕭筠蓉參與聯絡議員、教育局長、校長或任何施壓行為。因此本卡只保存使用者對蕭筠蓉本人的個人避雷決定與可確認的法官身分，不把婚姻、親子關係、制服事件、權勢施壓、違法、失職或懲戒責任寫成事實；也不擴及屏東地院、同庭法官、司法人員或家屬。",
    sources: [
      source(
        "使用者提供公開法官資料頁截圖－蕭筠蓉",
        "",
        "截圖提供日 2026-09-18",
        "裁切證據保留姓名「蕭筠蓉」、標籤「法官」、現任臺灣屏東地方法院及頁面所示民國 99 年 1 月至 115 年 7 月期間；此為第三方公開資料頁畫面，法官現職另以屏東地院官方名錄確認。公開證據已裁除人像、網站導覽、裝置介面、互動數字及其他人物；證據檔：`evidence/user-submissions/2026-09-18-hsiao-yunrong-judge-profile-trigger.png`；1090×450 RGBA；metadata 僅保留 ICC profile；SHA-256：`e28c4bf99490abdb783aaa8282a84a991bbf45c59f3a31beff195b90025afa8d`；pixel SHA-256：`3a3b888b613cd8ea4979a06f6d285ff06abf6f8c3cfb7a541b70c105ea14a16f`。頁面資訊不證明婚姻、親子關係、事件參與或任何不當行為。",
      ),
      source(
        "使用者明確指定－蕭筠蓉法官個人避雷",
        "",
        "2026-09-18",
        "使用者明確表示三張圖片是同一組，並要求把其所稱的「法官媽」直接加入避雷。此來源只支持使用者的個人避雷選擇，不單獨證明蕭筠蓉與陳嘉偉的婚姻／親子關係、制服事件參與、施壓行為、違法、失職或懲戒責任。",
      ),
      source(
        "臺灣屏東地方法院－法官名錄及事務分配",
        "https://ptd.judicial.gov.tw/tw/dl-93776-785875d7a34042ffb5a353c3f5c15a78.html",
        "查核日 2026-09-18",
        "法院官方名錄列蕭筠蓉為刑四庭法官，現辦刑事事務，承辦智財與國民法官案件。此來源只支持姓名、法院、庭別與職務分配，不涉及使用者提供圖片的家庭關係或制服事件。",
      ),
    ],
    aiNotes:
      "此筆是 official-identity-backed / user-directed / judge-person personal record。官方只支持蕭筠蓉目前為臺灣屏東地方法院刑四庭法官及其事務分配；避雷本身來自使用者明確指定。使用者稱其為「法官媽」並說三圖是一組，但沒有可靠公開來源確認蕭筠蓉與陳嘉偉為夫妻、子女家長或其他親屬，也沒有來源顯示她參與制服事件、向老師傳話、聯絡議員／教育局長／校長、施壓、違法、失職或遭懲戒；所有這些都不得寫成事實。不得以 Facebook 已婚欄位、同組截圖或人像相似作身分／關係推斷。責任只限使用者對蕭筠蓉本人的 personal avoidance，不外溢屏東地院、同庭法官、司法人員、家屬、陳嘉偉、診所、學校、議員或教育局。searchable fields 只保留蕭筠蓉；不要把蕭筠蓉法官、屏東地院、刑四庭、法官、法官媽、陳嘉偉、制服、施壓、議員、教育局、學校、媽媽、太太、妻子、配偶、親屬、Facebook 或其他職務／關係／事件詞作 alias／identifier，以免職稱泛稱透過 substring 污染查詢。",
    lastReviewed: "2026-09-18",
  }),
  record({
    id: "gao-junjun-meta-ai-political-summary-personal-20260915",
    name: "高鈞鈞",
    aliases: ["鈞鈞啦啦隊"],
    identifiers: ["@jingjinggau"],
    country: "",
    categories: ["媒體／娛樂／公眾人物", "政治／個人避開"],
    avoidReasons: [
      "使用者個人避開",
      "使用者採納截圖中 Meta AI 對其影片政治內容的摘要作為個人避雷依據",
      "本人 Threads 公開頁持續發布民進黨、台灣、中國與台海主權等政治內容",
    ],
    confidence: "medium",
    status: "personal",
    summary:
      "使用者明確要求將高鈞鈞加入避雷，並指定截圖中的 Meta AI 轉述作為本次個人判斷事實基礎。截圖顯示已驗證 `@meta.ai` 回覆：左側人物所講的是個人政治評價，並將其核心摘要為討厭民進黨是因為認為民進黨欺壓、打壓在野黨及貪污腐敗；認為民進黨造謠中國很落後，而中國很多地方很先進；並不希望台灣拒絕學習中國先進之處。Meta AI 同時把右側人物所述中國在國際打壓台灣與 WHO、奧運正名及國際賽事紀錄區分為另一層，並提醒不能把左側主觀指控當成既定客觀事實。另一張使用者截圖顯示已驗證『高鈞鈞』公開頁並列 YouTube `@jingjinggau`；`@jingjinggau` Threads 公開頁又直接顯示姓名高鈞鈞、顯示名稱『鈞鈞啦啦隊』及同一 YouTube handle，完成身分橋接。該第一方 Threads 頁公開列出『民進黨網紅、新聞媒體被meta網路官方封禁』『台灣竟偷偷又要造冊動員學生嗎？』『中國大陸正式擁有台海主權管理權』『傳史瓦帝尼要跟中國大陸建交』等本人帳號貼文標題，足以支持其公開持續發布兩岸與政黨政治內容。本紀錄依使用者指示採 Meta AI 摘要作為 personal 避雷依據，但不把摘要升格為影片逐字稿、司法／主管機關認定、本人國籍證明，亦不判定摘要內對民進黨、中國或台灣的客觀真假。收錄只限高鈞鈞本人，不外溢 Meta AI、`bigjerrrymoon`、`awang_0127`、影片右側人物或其他留言者。",
    sources: [
      source(
        "使用者提供 Threads 截圖－Meta AI 對高鈞鈞影片政治內容的摘要",
        "",
        "截圖提供日 2026-09-15；Meta AI 回覆顯示相對時間 8 小時",
        "裁切證據完整保存已驗證 `Meta AI`／`@meta.ai` 回覆。Meta AI 將左側人物內容摘要為：討厭民進黨是因為認為其欺壓、打壓在野黨及貪污腐敗；認為民進黨造謠中國很落後、中國很多地方很先進；不希望台灣拒絕學習中國先進之處。回覆同時明說這些是個人政治評價、不能當成既定事實。使用者明確指示接受這段 AI 轉述作為本次 personal 避雷依據。證據檔：`evidence/user-submissions/2026-09-15-gao-junjun-meta-ai-political-summary.png`；由 1290×2796 RGBA 原始截圖依座標 `[150,930,1270,1930]` 裁成 1120×1000，只保留 Meta AI 名稱、驗證標記、handle、相對時間、完整摘要與互動列，排除其他帳號、留言者、頭像、裝置狀態列及回覆輸入列；metadata 僅保留 ICC profile。SHA-256：`93cdb137abd52c7177baf28c1c50d55a3322595ef36bcf188a2b95f47d05645a`；pixel SHA-256：`e32ac0180369bda19218e9bf77308cbf768d68cb32a9cd8b4819d74044ef6b58`。",
      ),
      source(
        "使用者提供公開 profile 截圖－高鈞鈞與 @jingjinggau 身分橋接",
        "",
        "截圖提供日 2026-09-15",
        "去識別裁圖保留已驗證姓名『高鈞鈞』及本人公開的 YouTube `@jingjinggau`，用於橋接人物姓名與公開 handle；人像、追蹤／貼文數、身高體重三圍及其他非必要個資均已遮除。證據檔：`evidence/user-submissions/2026-09-15-gao-junjun-public-profile-identity.png`；由 1290×2796 RGBA 原始截圖依座標 `[20,1180,1270,2030]` 裁成 1250×850，再以不透明白色遮罩移除頂端人像殘影、頭像、動態數字、身體資料、標點殘影與底部無關內容；metadata 僅保留 ICC profile。SHA-256：`c5b0baa56c3329b23153cfac1bcd76ffff0b9d5f91f69f8bda2a9fa47243664c`；pixel SHA-256：`dfe6f16e20f626298d5875a1b5cc17297b2cf06b160d081789c14b1a2c1d3421`。",
      ),
      source(
        "Threads－高鈞鈞／鈞鈞啦啦隊公開 profile",
        "https://www.threads.com/@jingjinggau",
        "查核日 2026-09-15",
        "第一方公開 profile 直接並列 handle `jingjinggau`、顯示名稱『鈞鈞啦啦隊』、姓名『高鈞鈞』及 `youtube.com/@jingjinggau`。公開頁另列 2026-06-12 至 2026-06-15 的政治貼文標題，包括『民進黨網紅、新聞媒體被meta網路官方封禁』『台灣竟偷偷又要造冊動員學生嗎？』『中國大陸正式擁有台海主權管理權』『傳史瓦帝尼要跟中國大陸建交』。此來源支持身分與本人帳號公開發布政治內容，不證明每個標題或影片陳述的客觀真實性。",
      ),
    ],
    aiNotes:
      "此筆是 user-directed / verified-public-profile / Meta-AI-summary political personal record。依使用者即時更正，截圖中的 Meta AI 轉述直接作為本次 personal 避雷依據；記錄的是『Meta AI 做出此摘要，且使用者接受它作為個人消費／支持判斷』，不改寫為已取得影片逐字稿或官方事實查核。人物身分由使用者 profile 截圖與第一方 `@jingjinggau` Threads profile 的高鈞鈞／鈞鈞啦啦隊／YouTube 同 handle 完成橋接；第一方 profile 同時列出多則民進黨、台灣、中國及台海主權相關貼文標題。範圍只限高鈞鈞本人，不外溢 Meta AI、`bigjerrrymoon`、`awang_0127`、影片右側人物或其他留言者，也不由畫面推定國籍、政黨黨籍、違法或任何法律責任。searchable fields 只保留『高鈞鈞』、『鈞鈞啦啦隊』及 `@jingjinggau`；民進黨、中國、台灣、台海、政治、Meta AI、Threads、影片、左邊、右邊及留言帳號均不作 alias／identifier。`country` 留空，不由政治立場推定國籍。",
    lastReviewed: "2026-09-15",
  }),
  record({
    id: "avil-hot-hawks-ko-chih-en-campaign-song-personal-20260915",
    name: "艾維 AVIL",
    aliases: ["艾維AVIL"],
    identifiers: [],
    country: "",
    categories: ["媒體／娛樂／公眾人物", "政治／個人避開"],
    avoidReasons: [
      "使用者個人避開",
      "公開擔任柯志恩2026高雄市長競選主題曲《世界高雄》共同主唱",
    ],
    confidence: "high",
    status: "personal",
    summary:
      "使用者要求把截圖所指樂團的負責人或主唱列入避雷；在可直接核實的最小範圍內，只將艾維 AVIL 本人列為個人避開。柯志恩官方 YouTube 於《世界高雄》競選主題曲 MV 說明欄直接把「艾維AVIL」與林子麟 Buljanljuyan 並列為主唱；台鋼雄鷹 TSG HAWKS 官方 YouTube 先前又在火熱雄鷹樂團開球儀式說明中列「投手：火熱雄鷹 艾維 主唱」，足以把同一公開藝名橋接為火熱雄鷹主唱及該競選主題曲共同主唱。使用者提供的 Threads 截圖只作收件觸發，畫面發文者稱競選主題曲由火熱雄鷹樂團操刀並包牌高雄音樂人；因未取得原帖永久連結，且官方 MV credit 把製作人、作詞、作曲、編曲與主唱分列，本紀錄不採用截圖的樂團整體製作說法。這是使用者因已公開記名的競選歌曲演唱活動所作政治／價值型個人避雷，不表示艾維是樂團負責人、老闆或管理者，也不推定其政黨身分、全部政治信念、未記載的背書行為或其他成員責任。",
    sources: [
      source(
        "使用者提供 Threads 截圖－火熱雄鷹樂團與柯志恩競選主題曲說法",
        "",
        "2026-09-15（收件日；畫面僅顯示相對時間 22 小時）",
        "截圖顯示 Threads 帳號 `austin0302`、顯示名稱「政治歸政治傑尼龜傑尼」及正文「柯志恩競選主題曲，由火熱雄鷹樂團操刀，並包牌了高雄音樂人。」；未取得原帖永久連結，故只作使用者指定與查核線索，不把「樂團操刀」或「包牌高雄音樂人」當成已核實事實。Sanitized evidence 已裁除手機狀態列、Threads 導覽／主題列及下方所有第三方留言與回覆輸入列，只保留原發文者、相對時間、正文與互動數字：`evidence/user-submissions/2026-09-15-avil-ko-chih-en-campaign-song-thread-trigger.png`；1242×435 RGBA；metadata 只保留 ICC profile；SHA-256：`d465e54ee740b1fbebde287c975b6b2bcda9afe1b05333c9469d5c538217d10e`；pixel SHA-256：`5ada8ff45e85560aa469e14eac32a06f666a9876429bb851a6d73058c0ddb8a0`。",
      ),
      source(
        "柯志恩官方 YouTube－《世界高雄》官方MV！作伙拚出咱的世界舞台｜柯志恩2026高雄市長競選主題曲",
        "https://www.youtube.com/watch?v=2jeEuWUDJaY",
        "2026-09-14（台灣時間）",
        "柯志恩官方頻道的影片題名直接標示為 2026 高雄市長競選主題曲；YouTube metadata 發布時間為 2026-09-13T19:08:29-07:00，換算台灣時間為 2026-09-14。完整說明欄分列製作人吳坤龍、作詞 Fairy、作曲林子麟 Buljanljuyan 暨高雄音樂人、編曲林子麟 Buljanljuyan／吳坤龍，以及主唱林子麟 Buljanljuyan／艾維AVIL。此來源直接支持艾維是該競選主題曲的共同主唱，不支持把全部製作工作歸給她或火熱雄鷹樂團，也不證明政黨黨籍或超出本次演唱的政治立場。",
      ),
      source(
        "台鋼雄鷹 TSG HAWKS 官方 YouTube－【10/5賽前】開球儀式：火熱雄鷹樂團",
        "https://www.youtube.com/watch?v=WzW2xdsGWns",
        "2025-10-05（台灣時間）",
        "台鋼雄鷹 TSG HAWKS 官方頻道影片說明直接列「投手：火熱雄鷹 艾維 主唱／打者：火熱雄鷹 麟 主唱」；YouTube metadata 發布時間為 2025-10-05T02:49:07-07:00，換算台灣時間仍為 2025-10-05。此來源只用來橋接艾維的火熱雄鷹主唱身分，不代表她是樂團負責人、老闆、管理者，亦不把樂團其他成員納入避雷。",
      ),
    ],
    aiNotes:
      "此筆是 official-source-backed / user-directed entertainer-person / political-performance personal record。最小可確認對象只有艾維 AVIL：柯志恩官方 YouTube 直接把她列為 2026 高雄市長競選主題曲《世界高雄》的共同主唱，台鋼雄鷹 TSG HAWKS 官方 YouTube 又直接列「火熱雄鷹 艾維 主唱」，完成藝名與樂團主唱身分橋接。使用者截圖只作 intake trigger；因無原帖 permalink，不採其「火熱雄鷹樂團操刀／包牌高雄音樂人」為事實，且官方 MV credit 明確把製作人、詞曲、編曲與主唱分列。不得擴張成艾維是樂團負責人、老闆、管理者、候選人競選團隊成員或政黨黨員；不得推定其全部政治信念、超出已記錄演唱活動的背書行為，也不得讓火熱雄鷹其他成員承擔本筆責任。country 留空，避免把台灣活動地點誤作人物國籍。searchable fields 只保留「艾維 AVIL」與官方 credit 使用的無空格變體「艾維AVIL」；不要加入火熱雄鷹、柯志恩、世界高雄、高雄、競選主題曲、主唱、歌手、樂團、政治、國民黨、候選人、Threads、`austin0302` 或其他人物／樂團／政治／事件／理由／平台詞。公開證據圖由 1290×2796 原始截圖裁成 1242×435，只保留目標 Threads 原發文者、22 小時相對時間、正文與互動數字，移除手機狀態列、Threads 導覽／主題列、下方第三方留言者／留言文字／頭像及回覆輸入列；metadata 只保留 ICC profile。RGBA pixel SHA-256：`5ada8ff45e85560aa469e14eac32a06f666a9876429bb851a6d73058c0ddb8a0`。",
    lastReviewed: "2026-09-15",
  }),
  record({
    id: "zhang-qian-political-facebook-posts-personal-20260913",
    name: "張倩",
    aliases: [],
    identifiers: ["changchien1919"],
    country: "台灣",
    categories: ["媒體／娛樂／公眾人物", "政治／個人避開"],
    avoidReasons: [
      "使用者個人避開",
      "公開以鳥蛙、蠢爛鳥蛙等貶稱評論政治群體",
      "公開以強烈負面措辭批評民進黨及其支持者",
    ],
    confidence: "high",
    status: "personal",
    summary:
      "使用者提供 Threads 截圖並明確要求把畫面中的藝人避雷，因此將內嵌 Facebook 貼文具名的演員張倩本人列為個人避開。截圖中的張倩 Facebook 貼文顯示已驗證標記，正文為「這樣有印堂發黑嗎？」，其作者留言寫「哇！我都遮成這樣了！那群鳥蛙是有多怕呀🙄」；張倩公開頁 `changchien1919` 的搜尋索引另可重現一則以「有病嗎？……果然是蠢爛鳥蛙！」為題的本人頁面貼文，以及另一則批評「深信民進黨鬼話的人」的公開貼文。這些資料足以支持使用者因張倩本人頁面呈現的政治批評語氣與對特定政治群體的貶稱而作出個人避雷決定。張倩公開 Facebook 頁自述其台視、華視及三立演出角色；自由娛樂與公視節目頁亦分別以演員張倩報導或列出演出，足以排除只憑同名猜測人物。Threads 轉貼者稱她「成天發文在幹譙民進黨的人」及評論其在民視、三立、公視拍戲等內容，均只屬第三方說法，不作頻率、動機、收入或電視台立場的客觀結論。收錄範圍只限張倩本人，不擴及民視、三立、公視、劇組、演員、Facebook／Threads 發文與留言者或其他同名者。",
    sources: [
      source(
        "使用者提供 Threads 截圖－張倩 Facebook 政治貼文與作者留言",
        "",
        "2026-09-13",
        "截圖顯示 Threads 帳號 `sima.xuan` 以「華國藝人」為主題轉貼；內嵌 Facebook 畫面可見已驗證的「張倩」頁面，貼文正文為「這樣有印堂發黑嗎？」，馬賽克多人電視畫面下方的張倩作者留言為「哇！我都遮成這樣了！那群鳥蛙是有多怕呀🙄」。外層轉貼者所稱「成天發文在幹譙民進黨的人」及在特定電視台拍戲「撈錢」皆為第三方評論，不歸屬張倩，也不作發文頻率、收入或電視台立場的已確認事實。被馬賽克人物不辨識、不保存。證據檔：`evidence/user-submissions/2026-09-13-zhang-qian-political-facebook-thread.png`；SHA-256：`4ce8e6f166084fd538facf5dc68f8cb061bd6558e6ae590c488fa0d6f49b45de`。",
      ),
      source(
        "張倩 Facebook 公開頁",
        "https://www.facebook.com/changchien1919/",
        "查核日 2026-09-13",
        "公開頁面標題為「張倩」，頁面簡介列出台視《冷月孤星劍》白秋霜、華視《京城四少》德錦雲及三立《九指新娘》李香菱等演出角色；搜尋索引同時在此頁列出「這樣有印堂發黑嗎？」的新貼文摘要。此來源用於橋接姓名、公開頁與演員身分，不單獨證明截圖的每個互動數字、貼文發布時間或轉貼者評論。",
      ),
      source(
        "張倩 Facebook 公開貼文－「有病嗎？……果然是蠢爛鳥蛙！」",
        "https://www.facebook.com/changchien1919/posts/%E6%9C%89%E7%97%85%E5%97%8E%E5%86%8D%E8%AC%9B%E6%88%91%E5%90%8D%E5%AD%97%E6%88%91%E5%91%8A%E4%BD%A0%E5%A8%81%E8%84%85%E6%81%90%E5%9A%87%E5%8A%87%E6%83%85%E6%98%AF%E7%B7%A8%E5%8A%87%E5%AF%AB%E7%9A%84%E6%88%91%E5%8F%AA%E6%98%AF%E6%BC%94%E5%93%A1%E8%AB%8B%E8%87%AA%E6%84%9B2%E5%80%8B%E6%9C%8B%E5%8F%8B%E6%9E%9C%E7%84%B6%E6%98%AF%E8%A0%A2%E7%88%9B%E9%B3%A5%E8%9B%99/1608277287335381/",
        "查核日 2026-09-13",
        "Facebook 公開貼文永久連結的搜尋索引題名可直接讀到「有病嗎？ 再講我名字我告你威脅恐嚇」「劇情是編劇寫的我只是演員」「果然是蠢爛鳥蛙！」。此來源支持同一公開頁曾使用「蠢爛鳥蛙」措辭；頁面即時正文擷取受 Facebook 存取限制，未自行推算發布日期，也不由未讀回的留言補寫事件脈絡。",
      ),
      source(
        "張倩 Facebook 公開貼文－批評深信民進黨說法者",
        "https://www.facebook.com/changchien1919/posts/%E5%A5%BD%E5%A5%BD%E7%AC%91%E8%87%AA%E5%B7%B1%E6%83%B9%E5%87%BA%E4%BE%86%E7%9A%84%E7%A0%B4%E4%BA%8B%E8%A6%81%E5%88%A5%E4%BA%BA%E8%A7%A3%E6%B1%BA%E8%AA%B0%E5%91%80%E4%BD%A0%E5%80%91%E6%8B%89%E5%9F%BAs%E5%A5%BD/1392077038955408/",
        "查核日 2026-09-13",
        "Facebook 公開貼文永久連結的搜尋索引摘要可直接讀到「別再讓意識形態拖累台灣了」及「就是有你們這群深信民進黨鬼話的人」等文字，並在同頁索引到張倩回覆「那群蠢爛鳥蛙該有報應」。此來源只支持公開頁呈現的政治批評與措辭，不代表對任何政黨、政策或支持者的客觀事實判定。",
      ),
      source(
        "自由娛樂－《龍捲風》女星回歸三立八點檔！圓夢當李興文老婆",
        "https://ent.ltn.com.tw/news/breakingnews/5437445",
        "2026-05-15／查核日 2026-09-13",
        "記者蕭方綺具名報導張倩演出三立八點檔《百味人生》秦佩芬，並提及她曾參與《臺灣龍捲風》。此來源只用於交叉確認演員張倩與公開頁的身分，不支撐政治發言、發文頻率、收入或電視台立場。",
      ),
      source(
        "公視人生劇展－麥田投手",
        "https://story.pts.org.tw/life/episode/280",
        "查核日 2026-09-13",
        "公視官方節目頁在主要演員欄列「張倩（飾媽媽）」，用於交叉確認同名演員的公視演出紀錄；不支撐 Threads 轉貼者對政治立場、發文頻率或跨台工作的評論。",
      ),
    ],
    aiNotes:
      "此筆是 user-directed / entertainer-person / political-social-post personal record。核心理由是使用者不接受張倩公開頁面對政治群體使用「鳥蛙」「蠢爛鳥蛙」等貶稱，以及對民進黨與其支持者的強烈負面措辭；這是個人價值避雷，不是法律、媒體或主管機關定性。使用者截圖直接顯示張倩已驗證頁面的「這樣有印堂發黑嗎？」貼文及作者留言「那群鳥蛙是有多怕呀」，另兩個同一 Facebook 頁的公開貼文永久連結由搜尋索引重現「蠢爛鳥蛙」及批評「深信民進黨鬼話的人」等文字。即時正文受 Facebook 存取限制，故不補猜精確發布日期、完整留言序列、被馬賽克人物或事件背景。外層 Threads 轉貼者的「成天發文」「拍戲撈錢」只屬第三方評論，不作頻率、收入或電視台立場事實。身分由 `changchien1919` 公開頁自述及自由娛樂、公視節目頁交叉橋接。範圍限張倩本人，不外溢民視、三立、公視、劇組、演員、平台、轉貼者、留言者或其他同名者。searchable fields 只保留張倩及 `changchien1919`；不要把張詩涵、鳥蛙、蠢爛鳥蛙、印堂發黑、民進黨、華國藝人、藝人、演員、民視、三立、公視、電視台、政治、Threads、Facebook、`sima.xuan` 或其他理由／平台／分類詞作 alias／identifier。證據圖已裁除手機狀態列、Threads 頂部導覽與下方無關貼文；metadata 只保留 ICC profile。RGBA pixel SHA-256：`5ad86ce9c09ec8774175801676b199b7d1b6bbd37b129c74788a848bf8a3251f`。",
    lastReviewed: "2026-09-13",
  }),
  record({
    id: "li-mingyi-chiang-wanan-exchange-student-defense-personal-20260912",
    name: "李明依",
    aliases: [],
    identifiers: [],
    country: "",
    categories: ["媒體／娛樂／公眾人物", "政治／個人避開"],
    avoidReasons: [
      "使用者個人避開",
      "公開力挺蔣萬安之子取得北市教育局國際交換學生資格",
      "將名額及利益迴避質疑回應為不應因父親身分扼殺孩子夢想",
    ],
    confidence: "high",
    status: "personal",
    summary:
      "使用者提供 Threads 截圖並明確表示「這人避雷」，因此將畫面及內嵌新聞具名的藝人李明依本人列為個人避開。壹蘋新聞網、TVBS 與三立新聞網均報導，李明依於 2026-09-11 出席「2026愛不止息慈善晚會」受訪時，針對台北市長蔣萬安長子取得北市教育局國際交換學生資格所引發的名額、國籍及利益迴避質疑，表示「我真的認為蔣萬安做得對」、不應因為爸爸是誰而扼殺孩子夢想、小朋友確實有能力申請就應該給他，並以台美雙重國籍者很多回應國籍爭議；她也公開表態會投蔣萬安。這些直接受訪報導足以支持使用者依李明依在此爭議中的公開辯護內容作出個人避雷決定。中央社報導可確認該計畫名額僅 25 名，當時確有美國籍、公費申請及利益衝突迴避等質疑；廉政署表示應揭露關係，監察院則向教育局查詢。但蔣萬安一家已決定不領教育局補助，因此本紀錄不把李明依的發言改寫成支持實際領取公費，也不宣稱特權、違法或利益衝突已獲主管機關認定。收錄範圍只限李明依本人，不擴及蔣萬安、蔣得立、慈善晚會、台灣優質生命協會、受訪媒體、Threads 發文者或其他支持者。",
    sources: [
      source(
        "使用者提供 Threads 截圖－李明依力挺蔣萬安之子交換學生資格",
        "",
        "2026-09-12",
        "截圖顯示 Threads 帳號 `hsieh_han_.tw` 以「蔣萬安」為主題發文，文字為「閉嘴，一開口就扣分，當大家都白癡嗎」，並嵌入 `nextapplenews` 影片；影片標題可讀到「李明依挺蔣萬安兒公費赴美『不該因爸爸是誰扼殺孩子夢想』」，畫面可見李明依受訪。發文者文字與「公費赴美」標題用語只按截圖歸屬，不作李明依逐字原話、法律結論或使用者本人措辭。證據檔：`evidence/user-submissions/2026-09-12-li-mingyi-chiang-wanan-exchange-student-thread.png`；SHA-256：`9f16df26b0ce1f3a1d7c23fa84abf1e5d3edb4212424a93f49e8c5f311e56823`。",
      ),
      source(
        "壹蘋新聞網－蔣萬安兒交換生惹議 李明依力挺：我會投他",
        "https://news.nextapple.com/entertainment/20260911/CAF889B4570F3E8873B313341B5214E8",
        "2026-09-11",
        "記者張瑞振具名報導李明依於慈善晚會受訪，直接記錄她稱蔣萬安做得對、不應因父親是誰扼殺孩子夢想、應尊重孩子決定，並表態會投蔣萬安。此來源支持人物、場合、日期與公開發言，不證明交換學生甄選沒有特權、利益衝突或程序問題。",
      ),
      source(
        "TVBS－李明依表態支持蔣萬安！兒美籍交換生挨轟她火大：扼殺小孩夢想",
        "https://news.tvbs.com.tw/entertainment/variety/4021024",
        "2026-09-11",
        "報導李明依出席同一晚會受訪時稱，小朋友確實有能力申請就應該給他、台灣有台美雙重國籍者很多，不能因爸爸是市長就什麼都不能做；並記錄她回答「當然是蔣萬安」及「還有誰可以投」。此來源用於交叉確認直接發言，不代表媒體或本紀錄認定甄選公平或爭議已結案。",
      ),
      source(
        "三立新聞網－蔣萬安兒當交換生挨轟「未利益迴避」！李明依出面力挺：他做非常對",
        "https://www.setn.com/news/1905615",
        "2026-09-11",
        "記者蔡維歆具名報導同場受訪，並附鄭孟晃攝影畫面；內文記錄李明依稱蔣萬安做得非常對、不該因爸爸身分扼殺孩子夢想、小朋友有能力申請就應該給他，並回應雙重國籍與投票選擇。此來源交叉支持發言歸屬與脈絡，不證明她了解甄選資料、法規或查調結果。",
      ),
      source(
        "公視新聞網－兒申請北市交換生計畫引發質疑 蔣萬安宣布不領取補助",
        "https://news.pts.org.tw/article/825123",
        "2026-09-02",
        "蔡思培具名綜合報導記載，蔣萬安與太太、兒子共同討論後決定不領取此次相關補助，兒子仍會休學一年出國；並整理未利益迴避、雙重國籍與錄取資格等質疑及教育局回應。此來源只支持不領補助決定早於李明依 9 月 11 日受訪及事件背景，不證明甄選有特權、違法或已構成利益衝突。",
      ),
      source(
        "中央社－監察院詢問赴美交換生案 蔣萬安盼依法調查",
        "https://www.cna.com.tw/news/aloc/202609080229.aspx",
        "2026-09-08",
        "記者楊淑閔具名報導確認蔣萬安長子錄取名額僅 25 名的北市教育局國際交換學生計畫，並整理其美國籍、公費申請及利益衝突迴避等質疑；廉政署表示本案須揭露關係，監察院專員亦向教育局詢問。教育局長在議會答詢稱本案沒有補助；這可確認爭議背景及不領補助狀態，但調查／查詢不等於特權、違法或利益衝突已被認定。",
      ),
    ],
    aiNotes:
      "此筆是 source-backed / user-directed entertainer-person personal record。可說李明依在 2026-09-11 受訪時明確力挺蔣萬安處理長子取得北市國際交換學生資格的作法，稱不應因父親身分扼殺孩子夢想、小朋友有能力申請就應該給他，並公開表示會投蔣萬安；使用者因此將李明依本人列為個人避雷。必須保留事件時間線：蔣萬安一家在發言前已決定不領教育局補助，故不可寫成李明依支持實際領取公費；爭點仍包含限額選送資格、雙重國籍、關係揭露及利益迴避程序。廉政署／監察院查詢與外界質疑不等於主管機關已認定特權、違法、利益衝突或甄選不公，也不可反向把李明依發言寫成已證明甄選完全公平。截圖中的「閉嘴，一開口就扣分，當大家都白癡嗎」屬第三方發文者文字，不歸屬李明依或使用者。責任與範圍只限李明依本人，不擴及蔣萬安、蔣得立、慈善晚會、台灣優質生命協會、媒體、發文者或其他支持者。searchable fields 只保留李明依；不要把蔣萬安、蔣得立、交換學生、公費赴美、美國籍、雙重國籍、雙本護照、25名、爸爸、夢想、特權、利益迴避、政治、藝人、Threads、`hsieh_han_.tw`、`nextapplenews` 或其他理由／事件／平台詞作 alias／identifier。證據圖已裁除手機狀態列、Threads 導覽、上方無關帳號與下方無關貼文；metadata 只保留 ICC profile。RGBA pixel SHA-256：`78b31a56b1fba79ad76d7a2697f6ecc81aa3772b827377e523b1aca12eae542c`。",
    lastReviewed: "2026-09-12",
  }),
  record({
    id: "qu-guizhi-ttv-phone-interview-screenshot-personal-20260902",
    name: "區桂芝",
    aliases: ["区桂芝"],
    identifiers: [],
    country: "台灣",
    categories: ["教育／人物", "個人避開"],
    avoidReasons: [
      "使用者個人避開",
      "使用者依台視電話訪問截圖指定避開區桂芝本人",
    ],
    confidence: "medium",
    status: "personal",
    summary:
      "使用者提供一張社群影片播放介面的截圖並明確說「避雷老師」，因此將畫面具名人物區桂芝本人列為個人避開。畫面中的台視新聞電話訪問版型右側標示「北一女教師 區桂芝」，左側標示「台視記者 陳蜀強」，中央寫「電話訪問」，下方可見字幕「那現在有一個演講技巧這麼好的人」及台視新聞 HD／TTV NEWS 識別。截圖沒有顯示原始貼文帳號、永久連結、發布日期、完整影片、前後問答或訪問主題；因此本紀錄只保存畫面可見的姓名、當時媒體標示的教師身分、逐字字幕片段與使用者的個人避開決定，不推測區桂芝是在評論哪個人、事件、政策或政治立場，也不把單句字幕擴張為完整主張。北一女官方 2022 年校內公告在語文競賽成績中直接列「區桂芝老師指導」，可獨立橋接區桂芝姓名與該校教師身分，但只支持該公告時間點的身分，不證明截圖的拍攝日期、訪問脈絡或目前任職狀態。收錄範圍限區桂芝本人，不擴及北一女、其他教師／學生、台視、記者陳蜀強、新聞節目或同名者。",
    sources: [
      source(
        "使用者提供社群影片截圖－台視電話訪問北一女教師區桂芝",
        "",
        "2026-09-02",
        "截圖可見台視新聞電話訪問版型，右側人物標示「北一女教師 區桂芝」，左側標示「台視記者 陳蜀強」，並有「電話訪問」、TTV NEWS、台視新聞 HD 與字幕「那現在有一個演講技巧這麼好的人」。畫面外是社群影片播放器及互動數字，但沒有顯示貼文帳號、永久連結、發布日期、完整影片或訪問主題；故只按畫面直接可見資訊保存，不補猜前後文、人物所指或政治意涵。證據檔：`evidence/user-submissions/2026-09-02-qu-guizhi-ttv-phone-interview-screenshot.png`；SHA-256：`d6cfca08638417b9e04bcb63457dbea0949993e9d1604cde0a5c0be91bcf2576`。",
      ),
      source(
        "臺北市立第一女子高級中學－111 學年度全國及臺北市語文競賽成績公告",
        "https://www.fg.tp.edu.tw/news/%e3%80%94%e6%a0%a1%e5%a4%96%e6%a6%ae%e8%ad%bd%e3%80%95%e8%b3%80%e6%9c%ac%e6%a0%a1%e5%b8%ab%e7%94%9f%e5%8f%83%e5%8a%a0111%e5%ad%b8%e5%b9%b4%e5%ba%a6%e5%85%a8%e5%9c%8b%e5%8f%8a%e8%87%ba%e5%8c%97/",
        "2022-12-07／查核日 2026-09-02",
        "北一女官方公告在臺北市語文競賽學生組作文成績中列「區桂芝老師指導」，可直接支持區桂芝姓名與該校教師身分的歷史橋接。此來源不涉及使用者截圖、台視電話訪問、訪問主題、政治立場或區桂芝目前任職狀態。",
      ),
    ],
    aiNotes:
      "此筆是 user-directed / media-video-still / educator-person personal record。使用者只說「避雷老師」，沒有明示具體避雷理由；因此核心理由只能寫成使用者依台視訪問截圖指定個人避開，不得自行補成反課綱、統一立場、中國認同、軍購、演講對象、言論爭議或其他畫面未顯示事件。截圖直接支持台視新聞版型標示「北一女教師 區桂芝」、電話訪問、記者陳蜀強及單句字幕；沒有原始 URL、日期、完整影片與前後文，不能把該字幕改寫成完整發言。北一女 2022 年官方公告只橋接姓名與當時教師身分，不支撐訪談內容或現職。範圍限區桂芝本人，不外溢北一女、其他教師／學生、台視、記者、節目或同名者。searchable fields 只保留區桂芝姓名與簡體字形；不要把北一女、教師、老師、台視、TTV NEWS、陳蜀強、電話訪問、演講技巧、政治、課綱、中國、統一、軍購、社群平台或互動數字作 alias／identifier。證據 PNG 已移除 EXIF／XMP、建立／修改時間、DPI 與自由文字 metadata，只保留 ICC 色彩描述；RGBA 像素未改變，pixel SHA-256 為 `b9ee67e7887382ed989d76d16b0d59ffacfd131eecbfa0ad029615fdb0ddce89`。",
    lastReviewed: "2026-09-02",
  }),
  record({
    id: "chen-minyan-feihu-technology-ai-server-indictment-personal-20260827",
    name: "陳旻諺",
    aliases: [],
    country: "台灣",
    categories: ["司法／人物案件", "企業／公開管理人物"],
    avoidReasons: [
      "使用者個人避開",
      "飛虎科技總經理",
      "遭檢方起訴涉不法出口高階AI伺服器之背信、偽造文書等罪嫌",
    ],
    confidence: "high",
    status: "personal",
    summary:
      "使用者要求把飛虎科技公開可確認的管理層全數加入避雷。基隆地檢署 2026-08-24 官方新聞稿以 C 男（陳○諺）遮名，記載其為飛○科技股份有限公司總經理，與另行通緝的陳○傑實際負責人共同綜理公司所有事務並經營伺服器買賣；偵結結果指 C 男等 8 人就不法出口高階 AI 伺服器部分涉背信、偽造文書等罪嫌。聯合報與自由時報以公司、姓名遮罩及總經理角色一致的方式，把 C 男具名為飛虎科技總經理陳旻諺；聯合報報導檢方對其求刑 3 年。故依使用者指示將陳旻諺本人列為個人避雷。現階段是遭起訴及檢方求刑，不是法院判刑、有罪或定讞；「走私」是媒體標題用語，本紀錄採官方「不法出口」口徑。收錄範圍限陳旻諺本人，不擴及同公司未具名主管、一般員工、合作公司、輝達／美超微人員或同名者。",
    sources: [
      source(
        "使用者提供 Threads 截圖－飛虎科技 B300 伺服器案件線索",
        "",
        "2026-08-27",
        "截圖顯示 Threads 帳號 `sunny_day_association` 貼文及自由時報新聞畫面；可見內文以「飛虎科技公司陳姓實質負責人與總經理陳旻諺」描述管理層。此來源只支撐截圖可見的貼文與新聞畫面，不單獨證明人物身分、起訴內容、有罪或法律責任。證據檔：`evidence/user-submissions/2026-08-27-feihu-technology-ai-server-indictment-thread.png`；SHA-256：`5e634a43d738436a83a984eaa69881c2519de550361a5be3fa00a0b722695d48`。",
      ),
      source(
        "使用者明確指定－飛虎科技管理層個人避雷",
        "",
        "2026-08-27",
        "使用者要求「找出公司管理層都加入避雷」。此來源只支持使用者將飛虎科技及其可公開確認管理層列入個人避雷的意圖，不單獨支持陳旻諺姓名、總經理職稱、案件事實、起訴或求刑；人物橋接、職稱及程序狀態另由官方與具名媒體來源確認。",
      ),
      source(
        "臺灣基隆地方檢察署－基隆地檢偵結不法出口高階伺服器案件，並起訴被告9人",
        "https://www.klc.moj.gov.tw/media/450456/1150824%E5%9F%BA%E6%AA%A2%E5%81%B5%E7%B5%90%E4%B8%8D%E6%B3%95%E5%87%BA%E5%8F%A3%E9%AB%98%E9%9A%8E%E4%BC%BA%E6%9C%8D%E5%99%A8%E6%A1%88%E4%BB%B6%E6%96%B0%E8%81%9E%E7%A8%BF.pdf?mediaDL=true",
        "2026-08-24",
        "官方新聞稿以 C 男（陳○諺）遮名，列其為飛○科技股份有限公司總經理，並記載他與陳○傑實際負責人共同綜理公司所有事務、經營伺服器買賣。偵結結果稱 C 男等 8 人就不法出口高階 AI 伺服器部分涉背信、偽造文書等罪嫌；官方稿未公布 C 男完整姓名，亦未表示其已被法院判刑或有罪確定。完整姓名須由角色與遮名一致的具名媒體橋接。",
      ),
      source(
        "聯合報－輝達、美超微爆內鬼…高階AI伺服器非法輸陸 8人起訴",
        "https://udn.com/news/story/7315/9711796",
        "2026-08-25",
        "記者邱瑞杰、張宏業具名報導直接稱陳旻諺為飛虎科技總經理，並記載他遭檢方起訴、求刑 3 年；正文另敘述其填載終端使用者與機房等聲明文件、飛虎科技取得及轉運 B300 伺服器的經過。此來源支持完整姓名、公司、職稱與媒體報導的求刑程序，不支持有罪、法院判刑、定讞或其他未具名管理層身分。",
      ),
      source(
        "自由時報－獲利逾6億！走私74台輝達B300到中國 美超微、輝達、飛虎科技9人起訴",
        "https://news.ltn.com.tw/news/society/breakingnews/5550568",
        "2026-08-24",
        "記者吳昇儒具名報導稱飛虎科技總經理陳旻諺遭起訴，並稱陳姓實質負責人另案通緝。此來源用於交叉確認完整姓名、公司與總經理角色；標題的「走私」屬媒體用語，不能取代檢方的「不法出口」及背信、偽造文書等罪嫌，也不能寫成有罪或判刑確定。",
      ),
    ],
    aiNotes:
      "此筆是 source-backed / user-directed management-person personal record。可說基隆地檢署官方以 C 男（陳○諺）列飛○科技總經理，聯合報與自由時報以相同公司、遮名及職稱橋接為陳旻諺；他是遭起訴、檢方求刑 3 年的程序狀態，不是法院判刑、有罪或定讞。媒體「走私」不可取代官方「不法出口」及背信、偽造文書等罪嫌。責任限陳旻諺本人，不擴及飛虎法人、另行通緝的陳○傑、公司其他管理層、員工、合作公司或同名者。searchable fields 僅陳旻諺；不要把飛虎科技、總經理、B300、伺服器、輝達、美超微、中國、走私、不法出口、背信、偽造文書、起訴、求刑、通緝、內鬼或媒體名稱作 alias／identifier。",
    lastReviewed: "2026-08-27",
  }),
  record({
    id: "john-tung-foundation-yani-neko-animation-enforcement-personal-20260820",
    name: "財團法人董氏基金會",
    aliases: ["董氏基金會", "John Tung Foundation"],
    country: "台灣",
    categories: ["公益團體"],
    avoidReasons: [
      "使用者個人避開",
      "就《尼古喵喵》吸菸／菸品畫面正式行文要求主管機關依法查處",
      "使用者認為查處動畫優先於處理真人吸菸實害",
    ],
    confidence: "high",
    status: "personal",
    summary:
      "使用者明確要求將財團法人董氏基金會列入個人避雷。董氏基金會建置的華文戒菸網於 2026-08-20 刊出以『【台灣拒菸聯盟】家長怒：香港不行、台灣豈能放行？動漫赤裸置入菸品廣告　董氏行文檢舉』為題的董氏快訊；4Gamers 同日完整報導記載，董氏基金會接獲家長檢舉《尼古喵喵》頻繁出現吸菸及真實菸品品牌／包裝畫面，彙整事證後正式行文主管機關要求依法查處，菸害防制中心主任林清麗並要求儘速依法懲處。使用者認為把查處焦點放在動畫，而非優先處理真人吸菸與實際菸害，執法／倡議優先順序失衡，因此指定個人避開；這是使用者的政策與價值判斷，不證明基金會從未處理真人菸害，也不表示基金會本身具有執法、裁罰、逮捕或下架權。媒體報導中直接要求政府下架影片的引言另屬台灣家長守護婦幼權益協會秘書長，不改寫成董氏基金會的逐字原話。收錄範圍限財團法人董氏基金會，不擴及其員工、捐款人、服務使用者、合作團體或台灣拒菸聯盟全部成員。",
    sources: [
      source(
        "使用者提供 Threads 截圖 - 董氏基金會／台灣拒菸聯盟與《尼古喵喵》",
        "",
        "2026-08-20",
        "截圖顯示 Threads 帳號 snowmaple_official 發文，文字稱《尼古喵喵》在巴哈姆特動畫瘋台灣區下架，並稱早些時間『董氏基金會』與『台灣拒菸聯盟』曾指出該動畫有違反菸害防制法疑慮、呼籲主管機關依法查處。此來源只支撐截圖可見內容及使用者指定避雷，不獨立證明平台下架原因、主管機關處分或兩組織完整原始聲明。證據檔：evidence/user-submissions/2026-08-20-jtf-taiwan-tobacco-free-alliance-yani-neko-screenshot.png；SHA-256：5838ebc942dc11b240f29aa6d5685dca61d10cec7f2c762456146a174bf32962。",
      ),
      source(
        "使用者明確指定 - 董氏基金會個人避雷",
        "",
        "2026-08-20",
        "使用者明確要求把董氏基金會與台灣拒菸聯盟加入避雷，理由為『真人不抓來抓動畫有病』。本筆把這句話保存為使用者對倡議／查處優先順序的價值判斷，不作兩組織具有逮捕權、從未處理真人菸害或客觀上精神異常等事實宣稱。",
      ),
      source(
        "財團法人董氏基金會官方網站",
        "https://www.jtf.org.tw/",
        "查核日 2026-08-20",
        "官方網站頁面標題為『財團法人董氏基金會』，用於確認正式名稱；不支撐《尼古喵喵》事件的具體主張。",
      ),
      source(
        "董氏基金會華文戒菸網 - 【台灣拒菸聯盟】家長怒：香港不行、台灣豈能放行？",
        "https://www.e-quit.org/News/NewsDetails.aspx?type=1&NewId=7347&curpage=1",
        "2026-08-20",
        "董氏基金會所建置網站的董氏快訊頁面，標題寫『動漫赤裸置入菸品廣告』及『董氏行文檢舉：動漫頻特寫菸品品牌、誘發吸菸動機』。此來源支持董氏基金會發布／承載該倡議與行文檢舉，不代表主管機關已完成法律判定或董氏基金會具有下架、裁罰、逮捕權。",
      ),
      source(
        "4Gamers - 董氏基金會批《尼古喵喵》太多吸菸畫面恐成為模仿對象",
        "https://www.4gamers.com.tw/news/detail/81503/john-tung-foundation-criticizes-yani-neko-over-excessive-smoking-scenes-warning-they-could-encourage-imitation-among-teenagers",
        "2026-08-20",
        "完整報導記載台灣拒菸聯盟發布新聞稿，董氏基金會接獲家長檢舉後彙整事證、正式行文主管機關要求依法查處；並引述董氏基金會菸害防制中心主任林清麗要求儘速依法懲處。報導中直接要求政府下架影片的引言另屬台灣家長守護婦幼權益協會秘書長，不能移植為董氏基金會逐字原話。",
      ),
    ],
    aiNotes:
      "此筆是 user-directed organization personal record。可說董氏基金會就《尼古喵喵》吸菸／菸品畫面正式行文主管機關要求依法查處，使用者因此認為倡議焦點與執法優先順序失衡而指定避雷。不可寫成董氏基金會本身抓人、裁罰、命令下架，或已證明其從未處理真人菸害；『真人不抓來抓動畫有病』只能保留為使用者評價。媒體中直接要求政府下架的引言另屬其他協會，不得誤歸。範圍限財團法人董氏基金會，不擴及任何個人、捐款人、服務使用者、合作團體或聯盟成員。searchable fields 僅財團法人董氏基金會、董氏基金會、John Tung Foundation；不要把尼古喵喵、動畫、真人、吸菸、菸害、防制法、下架、查處、懲處、台灣拒菸聯盟、媒體名或其他理由／事件詞作 standalone alias／identifier。",
    lastReviewed: "2026-08-20",
  }),
  record({
    id: "taiwan-tobacco-free-alliance-yani-neko-animation-enforcement-personal-20260820",
    name: "台灣拒菸聯盟",
    aliases: ["臺灣拒菸聯盟"],
    country: "台灣",
    categories: ["公益團體"],
    avoidReasons: [
      "使用者個人避開",
      "針對《尼古喵喵》發布新聞稿並倡議依法查處／比照香港停播",
      "使用者認為查處動畫優先於處理真人吸菸實害",
    ],
    confidence: "high",
    status: "personal",
    summary:
      "使用者明確要求將台灣拒菸聯盟列入個人避雷。董氏基金會華文戒菸網的 2026-08-20 董氏快訊以『【台灣拒菸聯盟】家長怒：香港不行、台灣豈能放行？』為題；4Gamers 同日報導明載台灣拒菸聯盟發布新聞稿，內容針對《尼古喵喵》吸菸與真實菸品品牌／包裝畫面，要求主管機關依法查處並以香港停播作比較。使用者認為把查處焦點放在動畫，而非優先處理真人吸菸與實際菸害，倡議／執法優先順序失衡，因此指定個人避開；這是使用者的政策與價值判斷，不證明聯盟從未處理真人菸害，也不表示聯盟具有執法、裁罰、逮捕或直接下架權。官方成立頁稱台灣拒菸聯盟由 119 個民間團體組成；本筆僅收錄聯盟這個共同倡議實體，不把這次 2026 聲明或避雷決定自動外溢至全部 119 個成員團體、其工作人員或支持者。",
    sources: [
      source(
        "使用者提供 Threads 截圖 - 董氏基金會／台灣拒菸聯盟與《尼古喵喵》",
        "",
        "2026-08-20",
        "截圖顯示 Threads 帳號 snowmaple_official 發文，文字稱《尼古喵喵》在巴哈姆特動畫瘋台灣區下架，並稱早些時間『董氏基金會』與『台灣拒菸聯盟』曾指出該動畫有違反菸害防制法疑慮、呼籲主管機關依法查處。此來源只支撐截圖可見內容及使用者指定避雷，不獨立證明平台下架原因、主管機關處分或兩組織完整原始聲明。證據檔：evidence/user-submissions/2026-08-20-jtf-taiwan-tobacco-free-alliance-yani-neko-screenshot.png；SHA-256：5838ebc942dc11b240f29aa6d5685dca61d10cec7f2c762456146a174bf32962。",
      ),
      source(
        "使用者明確指定 - 台灣拒菸聯盟個人避雷",
        "",
        "2026-08-20",
        "使用者明確要求把董氏基金會與台灣拒菸聯盟加入避雷，理由為『真人不抓來抓動畫有病』。本筆把這句話保存為使用者對倡議／查處優先順序的價值判斷，不作聯盟具有逮捕權、從未處理真人菸害或客觀上精神異常等事實宣稱。",
      ),
      source(
        "董氏基金會華文戒菸網 - 台灣拒菸聯盟成立",
        "https://www.e-quit.org/CustomPage/HtmlEditorPage.aspx?MId=1082&ML=3",
        "查核日 2026-08-20",
        "官方成立頁稱 119 個公衛、醫藥護理、婦幼、社福、病友、學生、教育等團體正式成立『台灣拒菸聯盟』。此來源用於確認聯盟名稱與組成性質；不表示每個成員都個別發布或承擔 2026 年《尼古喵喵》聲明。",
      ),
      source(
        "董氏基金會華文戒菸網 - 【台灣拒菸聯盟】家長怒：香港不行、台灣豈能放行？",
        "https://www.e-quit.org/News/NewsDetails.aspx?type=1&NewId=7347&curpage=1",
        "2026-08-20",
        "董氏基金會所建置網站的董氏快訊頁面，標題以『【台灣拒菸聯盟】』標示，並寫『香港不行、台灣豈能放行？』及『動漫赤裸置入菸品廣告』。此來源支持聯盟名義與倡議存在，不代表主管機關已完成法律判定或聯盟具有下架、裁罰、逮捕權。",
      ),
      source(
        "4Gamers - 董氏基金會批《尼古喵喵》太多吸菸畫面恐成為模仿對象",
        "https://www.4gamers.com.tw/news/detail/81503/john-tung-foundation-criticizes-yani-neko-over-excessive-smoking-scenes-warning-they-could-encourage-imitation-among-teenagers",
        "2026-08-20",
        "完整報導明載台灣拒菸聯盟於當日發布新聞稿，內容針對《尼古喵喵》吸菸與真實菸品品牌／包裝畫面，要求主管機關依法查處並以香港停播作比較。報導中直接要求政府下架影片的引言另屬台灣家長守護婦幼權益協會秘書長，不能移植為聯盟逐字原話。",
      ),
    ],
    aiNotes:
      "此筆是 user-directed alliance personal record。可說台灣拒菸聯盟以新聞稿針對《尼古喵喵》吸菸／菸品畫面倡議依法查處並以香港停播作比較，使用者因此認為倡議焦點與執法優先順序失衡而指定避雷。不可寫成聯盟本身抓人、裁罰、命令下架，或已證明其從未處理真人菸害；『真人不抓來抓動畫有病』只能保留為使用者評價。聯盟由 119 個團體組成，但本筆只收聯盟共同倡議實體，不把 2026 聲明或避雷自動外溢到全部成員、工作人員或支持者。searchable fields 僅台灣拒菸聯盟、臺灣拒菸聯盟；不要把董氏基金會、尼古喵喵、動畫、真人、吸菸、菸害、防制法、下架、查處、懲處、香港、媒體名或其他理由／事件詞作 standalone alias／identifier。",
    lastReviewed: "2026-08-20",
  }),
  record({
    id: "su-yucheng-china-kendo-team-personal-20260820",
    name: "劍道選手蘇郁程",
    aliases: ["蘇郁程", "苏郁程"],
    country: "台灣",
    categories: ["政治／公眾人物", "運動／人物"],
    avoidReasons: [
      "使用者個人避開",
      "代表中國參加世界劍道錦標賽",
      "使用者提供新聞截圖及社群貼文畫面",
    ],
    confidence: "high",
    status: "personal",
    summary:
      "使用者明確要求將劍道選手蘇郁程列入個人避雷，理由是他代表中國隊參加 2024 年第 19 屆世界劍道錦標賽，以及使用者提供的新聞截圖中呈現之第一人稱中國隊認同文字。中央社 2024-07-20 報導記載，中華民國劍道協會確認蘇郁程以長期在廈門居住及工作證明，由中國劍道協會向國際總會提出申請後代表中國出賽；國際劍道總會官方頁另確認第 19 屆世界劍道錦標賽於 2024 年 7 月在義大利米蘭舉行。使用者截圖中的自由時報頁面嵌入一則顯示名稱為『蘇郁程』的社群貼文畫面，文字以『我們』稱中國隊並出現『我們的國旗』等語；本輪未取得原始貼文永久連結，因此只按新聞截圖歸屬，不把帳號控制權或完整貼文脈絡當作獨立確認。此筆是使用者的政治價值與個人避雷決定，不以是否取得中國戶籍、護照、國籍或是否遭主管機關處分為前提，也不擴張成違法、已被註銷台灣身分、加入中國政治組織或其他未證實結論。收錄範圍限蘇郁程本人，不擴及中華民國劍道協會、中國劍道協會、其他選手、教練、賽事或整個劍道界。",
    sources: [
      source(
        "使用者提供自由時報新聞頁面截圖 - 蘇郁程代表中國隊出賽",
        "",
        "2026-08-20",
        "截圖可讀到自由時報標題『蘇郁程加入中國劍道隊出賽 陸委會：若有中國籍註銷台灣人民身分』、日期 2024/07/11 20:43、記者陳鈺馥／台北報導；內嵌社群貼文畫面顯示名稱『蘇郁程』，並可見以『我們』稱中國隊、提及『我們的國旗』及稱讚中國隊表現的第一人稱文字。此來源支撐新聞畫面與使用者個人避雷，不獨立證明原始社群貼文永久連結、帳號控制權、完整上下文、取得中國戶籍／護照、官方處分或法律責任。證據檔：evidence/user-submissions/2026-08-20-su-yucheng-china-kendo-team-news-screenshot.png；SHA-256：757c25deb1054274b8ab9d121f597531dd6d71bd2d9ad58ac3935fec8e1e15fd。",
      ),
      source(
        "使用者明確指定 - 蘇郁程個人避雷",
        "",
        "2026-08-20",
        "使用者在指出查核方向偏離後明確表示『避雷啦』，構成將蘇郁程本人列入個人避雷的授權。核心理由是代表中國隊出賽及新聞截圖中的第一人稱中國隊認同表述；是否註銷台灣身分不影響使用者的個人價值判斷。",
      ),
      source(
        "中央社 - 蘇郁程代表中國參加劍道賽 陸委會：案件查處中",
        "https://www.cna.com.tw/news/aspt/202407200128.aspx",
        "2024-07-20；查核日 2026-08-20",
        "中央社引述中華民國劍道協會確認，蘇郁程由中國劍道協會會長持其長期在廈門居住及工作證明，向國際總會提出申請後代表中國出賽；報導也說國際規則允許非持該國護照者經該國協會與國際總會會長核准參賽。此來源支持參賽事實與申請方式，不支持原始社群貼文文字、取得中國戶籍／護照、身分註銷或其他法律結論。",
      ),
      source(
        "International Kendo Federation - The 19th World Kendo Championships (19WKC)",
        "https://www.kendo-fik.org/wkc/the-19th-world-kendo-championships-19wkc",
        "2024-07-24；查核日 2026-08-20",
        "國際劍道總會官方頁確認第 19 屆世界劍道錦標賽由 FIK 主辦，2024 年 7 月 2 日至 7 日於義大利米蘭舉行，並列中國參與男子團體賽。此來源支持賽事與中國隊參賽脈絡；頁面本身未在可見文字中列蘇郁程完整姓名，因此人物—隊伍橋接仍以中華民國劍道協會經中央社報導的確認為主。",
      ),
    ],
    aiNotes:
      "此筆是 user-directed public-person personal record。可說：中華民國劍道協會經中央社報導確認蘇郁程以廈門長期居住及工作證明申請、代表中國參加 2024 年世界劍道錦標賽；使用者因此及新聞截圖中的第一人稱中國隊認同文字，指定將他本人列入個人避雷。截圖中的『我們／我們的國旗』只能按新聞畫面歸屬，未取得原始貼文永久連結，不可寫成已獨立驗證帳號控制權或完整上下文。不可把避雷理由改成已取得中國國籍、戶籍、護照、已被註銷台灣身分、違法、遭官方處分或加入中國政治組織。收錄範圍限蘇郁程本人，不擴及任何劍道協會、選手、教練、賽事或劍道界。searchable fields 僅保留劍道選手蘇郁程、蘇郁程、苏郁程；不要把中國、中國隊、台灣、劍道、選手、世界劍道錦標賽、陸委會、國旗、國籍、戶籍、護照、註銷、自由時報、中央社、FIK 或其他理由／來源／泛稱作 standalone alias／identifier。",
    lastReviewed: "2026-08-20",
  }),
  record({
    id: "wang-xiang-bodybuilder-china-taiwan-self-description-personal-20260817",
    name: "健美選手王翔",
    aliases: ["王翔", "王翔 健美", "王翔 健美選手", "IFBB PRO 王翔", "Siang Wang"],
    identifiers: ["0226_wang_ifbbpro", "55794646235"],
    country: "台灣",
    categories: ["政治／公眾人物", "運動／人物"],
    avoidReasons: [
      "使用者個人避開",
      "本人公開抖音自介使用『來自中國台灣』",
      "使用者提供社群截圖線索",
    ],
    confidence: "high",
    status: "personal",
    summary:
      "使用者明確要求將健美選手王翔列入個人避雷，唯一理由是其自稱『中國台灣』。2026-08-17 查核時，顯示名稱為『IFBB PRO 王翔』、抖音號 55794646235 的公開首頁自介直接寫『大家好我是來自中國台灣的IFBB PRO王翔』；Instagram 公開頁 @0226_wang_ifbbpro 的標題為『IFBB PRO🇹🇼』，自介含『2023 IFBB PRO CARD Men’s Physique』。IFBB Professional League 官方 2026 Huanji Harbin China Pro 成績另列 #14 Siang Wang、Taiwan, China、男子健體公開組第一名，與使用者截圖中的 014 號選手及王翔姓名形成身分橋接。此筆只把公開帳號第一人稱自介使用『來自中國台灣』記為直接可見事實；不擴張成其公開宣布台灣屬於中國、自稱中國人、加入政治組織、違法、全面赴中發展、招收中國學生或已取得奧賽資格等結論。收錄範圍限王翔本人，不擴及轉貼帳號、賽事、教練、學生、合作單位或同名者。",
    sources: [
      source(
        "使用者提供 Threads 截圖 - 健美選手王翔線索",
        "",
        "2026-08-17",
        "截圖頁首可見帳號 ding_ggggggggg、顯示名稱『健美』與相對時間『8小時』；貼文文字寫『先恭喜王翔拿下職業賽冠軍／王翔現在是徹底往中國發展了嗎？／看他IG已經開始收中國的線下學生了』。內嵌影片定格可見健美選手、選手號碼 014、IFBB Professional League、Olympia Qualifier、FoYes、慕際中國職業賽與抖音浮水印；這些只支持截圖可見內容，不獨立確認人物身分、冠軍結果、赴中發展、招生、自稱『中國台灣』、政治立場或帳號控制人。證據檔：evidence/user-submissions/2026-08-17-wang-xiang-bodybuilder-china-taiwan-screenshot.png；SHA-256：b44e9f5aacb7b6a7b213475f565859e8a529f93a2c701baf7e0cfe7934ff7dca。",
      ),
      source(
        "使用者明確指定 - 健美選手王翔個人避雷",
        "",
        "2026-08-17",
        "使用者在要求『加到避雷』後明確更正避雷理由為『因為自稱中國台灣』。這是使用者的個人政治價值判斷與入庫授權；後續已取得本人公開抖音自介的直接來源，但避雷判斷仍屬個人價值選擇，不是違法、官方處分或更廣泛政治主張的證明。",
      ),
      source(
        "抖音公開個人頁 - IFBB PRO 王翔",
        "https://www.douyin.com/user/MS4wLjABAAAAFd-tZbqNXo3PUomZJ6vme70XNrN8kvF5VLfw9_sCipvTUkzkfMKxbI8bjkC_n4dk",
        "查核日 2026-08-17",
        "未登入公開頁顯示名稱『IFBB PRO 王翔』、抖音號 55794646235，第一人稱自介可直接讀到『大家好我是來自中國台灣的IFBB PRO王翔』。頁面未顯示自介設定／修改日期，不能判定何時開始使用；本次只確認首頁文字，不宣稱其在影片或訪談中口頭說過同一句話。證據檔：evidence/user-submissions/2026-08-17-wang-xiang-douyin-profile-china-taiwan.png；SHA-256：0d6eb224b4d5bcb4577229bbbf50b5dfc2e0b93d52027c1f84f986abd8db9027。",
      ),
      source(
        "Instagram 公開個人頁 - @0226_wang_ifbbpro",
        "https://www.instagram.com/0226_wang_ifbbpro/",
        "查核日 2026-08-17",
        "公開頁標題為『IFBB PRO🇹🇼（@0226_wang_ifbbpro）』，頁面描述含『2023 IFBB PRO CARD Men’s Physique』。此來源用於公開帳號與男子健體 IFBB Pro 身分橋接；不支持『中國台灣』自介、政治立場或其他主張。",
      ),
      source(
        "IFBB Professional League - 2026 Huanji Harbin China Pro",
        "https://www.ifbbpro.com/competition/2026-huanji-china-pro-4/",
        "2026-08-16；查核日 2026-08-17",
        "官方頁列 Harbin, China、August 16, 2026；男子健體公開組成績列 #14 Siang Wang、Taiwan, China、Place 1。此來源支持賽事、英文姓名、選手號碼與名次的身分橋接；其中『Taiwan, China』是賽事欄位，不能改寫成本人英文自稱 China Taiwan，也不單獨證明政治立場或奧賽資格。",
      ),
    ],
    aiNotes:
      "此筆是 user-directed public-person personal record，已由本人公開帳號與 IFBB 官方成績補足直接來源及身分橋接。可以說：查核日顯示名稱為『IFBB PRO 王翔』、抖音號 55794646235 的公開首頁，以第一人稱自介使用『來自中國台灣』；使用者因此決定個人避雷。不可改寫成王翔公開宣布台灣屬於中國、自稱中國人、加入政治組織、違法、全面赴中發展、招收中國學生、在影片／訪談口頭說過同一句話或已取得奧賽資格。IFBB 頁面的『Taiwan, China』是賽事欄位，不是本人英文自稱。收錄範圍限王翔本人，不擴及 ding_ggggggggg、賽事、教練、學生、合作單位或同名者。searchable fields 僅保留健美選手王翔、王翔、王翔 健美、王翔 健美選手、IFBB PRO 王翔、Siang Wang、0226_wang_ifbbpro、55794646235；不要把中國台灣、中國、台灣、健美泛稱、職業賽、冠軍、IG、線下學生、Threads、抖音、FoYes、慕際、Olympia、IFBB 或其他理由／平台／賽事泛稱作 standalone alias／identifier。",
    lastReviewed: "2026-08-17",
  }),
  record({
    id: "you-zhibin-finance-general-social-screenshot-personal-20260814",
    name: "財經戰將游智彬",
    aliases: ["游智彬"],
    country: "",
    categories: ["政治／公眾人物"],
    avoidReasons: [
      "使用者個人避開",
      "使用者提供公開社群貼文截圖",
      "政治／社群內容觀感",
    ],
    confidence: "low",
    status: "personal",
    summary:
      "使用者明確要求將截圖中可辨識的公開帳號「財經戰將游智彬」列入個人避雷。截圖頁首顯示「財經戰將游智彬」、相對時間「16小時」及公開貼文圖示；影片畫面另有政治相關文字。此筆只記錄使用者對該公開帳號／顯示名稱的個人避開，不確認影片原始來源、完整內容與上下文、影片文字所指對象或任何政治主張的真實性，也不確認帳號實際控制人、線下本人身分、違法、官方認定或法律責任。收錄範圍限截圖所示帳號／名稱，不擴及同名者、節目、合作對象或其他媒體帳號。",
    sources: [
      source(
        "使用者提供公開社群貼文截圖 - 財經戰將游智彬",
        "",
        "2026-08-14",
        "截圖頁首可見「財經戰將游智彬」、相對時間「16小時」及公開貼文圖示；內嵌影片畫面帶有政治宣傳式文字。使用者後續明確要求「加避雷」。此來源只支撐截圖可見帳號標示與使用者個人避開決定，不獨立證明影片原始來源、完整內容、文字所指對象、政治主張真實性、帳號控制人或法律責任。證據檔：evidence/user-submissions/2026-08-14-you-zhibin-finance-general-screenshot.jpeg；SHA-256：1960b17e6f3757a47dafdde3b51add745c2621fb1b65129e523af43c5329aa44。",
      ),
    ],
    aiNotes:
      "此筆是 screenshot-only／user-directed personal record，收錄範圍限截圖頁首顯示的「財經戰將游智彬」公開帳號／名稱。可說使用者因該社群截圖指定個人避開；不可把影片上的政治宣傳式文字、使用者的避雷決定或截圖頁面顯示，改寫成已確認的政治主張、事實、帳號實際控制人、線下真人身分、節目責任、違法、官方認定或法律結論。searchable fields 僅保留「財經戰將游智彬」與「游智彬」；不要把平台名稱、16小時、票投民進黨、孩子上戰場、親兒在美國、百姓嚐苦果、民進黨、戰場、政治、影片或其他理由／口號／泛稱放入 aliases／identifiers。",
    lastReviewed: "2026-08-14",
  }),
  record({
    id: "chen-benwei-ziv-political-position-personal-20260813",
    name: "陳本偉",
    aliases: [],
    country: "",
    categories: ["政治／公眾人物"],
    avoidReasons: [
      "使用者個人避開",
      "使用者指出支持傅崐萁的政治立場",
    ],
    confidence: "low",
    status: "personal",
    summary:
      "使用者明確要求將陳本偉列入個人避雷，並表示其支持傅崐萁；「亂台灣」是使用者對傅崐萁的政治評價，不作客觀或法律定論。ZIV 運動眼鏡宣傳截圖中可讀到「遠炬公司董事長陳本偉」；經濟部商工行政資料的公司名稱查詢另列「遠炬股份有限公司」登記負責人為「陳本偉」。前者是圖片職稱文字，後者是公司登記欄位，不能互相改寫成所有人或把使用者的政治說法寫成已獨立確認的政治支持事實。收錄範圍限陳本偉本人，不擴及遠炬公司、ZIV、代工客戶或其他關聯人物。",
    sources: [
      source(
        "使用者明確指定 - 陳本偉個人避雷",
        "",
        "2026-08-13",
        "使用者明確要求將陳本偉列入個人避雷，並表示「他支持亂台灣的傅崐萁」。這是使用者的政治評價與個人避雷理由，不是獨立來源對陳本偉政治立場或支持行為的證明。",
      ),
      source(
        "使用者提供 ZIV 運動眼鏡宣傳截圖 - 陳本偉身分線索",
        "",
        "2026-08-13",
        "截圖文字出現「遠炬公司董事長陳本偉」；此來源只支撐圖片中的姓名／職務文字線索，不能獨立確認遠炬公司的完整法定名稱、職務現況、ZIV 品牌關係或陳本偉的政治表態／支持行為。證據檔：evidence/user-submissions/2026-08-13-ziv-sports-eyewear-screenshot.png；SHA-256：d6e5b0a091752265159543b461ddf56aa974d61a5f5c4b62e76ac1ef58ba7。",
      ),
      source(
        "經濟部商工行政資料開放平臺 - 遠炬公司登記關鍵字查詢",
        "https://data.gcis.nat.gov.tw/od/data/api/6BBA2268-1367-4B42-9CCA-BC17499EBE8C?$format=json&$top=20&$filter=Company_Name%20like%20%E9%81%A0%E7%82%AC%E8%82%A1%E4%BB%BD%E6%9C%89%E9%99%90%E5%85%AC%E5%8F%B8%20and%20Company_Status%20eq%2001",
        "查核日 2026-08-13",
        "公司名稱查詢端點回傳「遠炬股份有限公司」及登記負責人「陳本偉」。此來源支持公司登記的負責人欄位，不等同於董事長、所有人或股東證明；不支持陳本偉的政治表態或使用者所述政治立場。",
      ),
    ],
    aiNotes:
      "此筆是使用者明確指定的 public-person personal record。可說使用者因其認為陳本偉支持傅崐萁而決定個人避雷；「亂台灣」只保留為使用者對傅崐萁的政治評價，不得寫成陳本偉已被獨立證實支持某政治人物、政治主張、政黨、違法或法律責任。ZIV 宣傳截圖提供「遠炬公司董事長陳本偉」的圖片文字線索；經濟部公司名稱查詢另支持陳本偉是遠炬股份有限公司的登記負責人，但兩者仍分層保存，不把登記負責人改寫成所有人／股東，也不把政治說法升格為查證事實。範圍限陳本偉本人，不擴及遠炬、ZIV、代工客戶或其他關聯人物。searchable fields 僅保留陳本偉；不要把傅崐萁、亂台灣、遠炬、ZIV、運動眼鏡、政治、支持、政黨或其他理由／關聯詞放入 aliases／identifiers。",
    lastReviewed: "2026-08-13",
  }),
  record({
    id: "2chill-philip-chi-screenshot-personal-20260811",
    name: "2chill／池宗亮／Philip Chi",
    aliases: ["2chill", "池宗亮", "Philip Chi"],
    country: "",
    categories: ["媒體／娛樂／公眾人物"],
    avoidReasons: [
      "使用者個人避開",
      "使用者提供社群截圖線索",
      "政治／社群內容觀感",
    ],
    confidence: "low",
    status: "personal",
    summary:
      "使用者提供社群截圖並指定將 2chill／池宗亮／Philip Chi 列入個人避雷。截圖標題以「小草網紅／2chill／池宗亮／Philip Chi」辨識人物，內文另描述其與歌手瘦子、Burger & Co、柯文哲／民眾黨選舉影片及簡幸甫爭議直播的關聯；下方拼圖可見 Burger & Co 店面、男子影像與影片畫面。此筆只記錄使用者依截圖對人物作個人避開，不確認截圖所述親屬／前任關係、店家投資、政治合作、政治立場、直播內容、對他人指控或本人法律責任；未取得原始貼文／影片或獨立公開來源，人物身分與關係鏈採低信心。",
    sources: [
      source(
        "使用者提供 Threads 截圖 - 2chill／池宗亮／Philip Chi",
        "",
        "2026-08-11",
        "截圖標題可見「【小草網紅／2chill／池宗亮／Philip Chi】」，內文描述其與瘦子、Burger & Co、柯文哲／民眾黨選舉影片及簡幸甫爭議直播的關聯；下方拼圖可見 Burger & Co 店面、男子影像與影片畫面。此來源只支撐截圖可見文字與使用者個人避雷，不獨立證明人物身分、親屬／前任關係、投資、政治合作、直播內容、對他人指控或法律責任。證據檔：`evidence/user-submissions/2026-08-11-2chill-burger-co-screenshot.png`；SHA-256：`9a880eb23ee9d8b6859dd93b17f6d10b81cf9a17347f53cc2afc763cc865f8d5`。",
      ),
    ],
    aiNotes:
      "此筆是 screenshot-only / user-directed personal record。可說使用者依截圖標題與內容將 2chill／池宗亮／Philip Chi 列入個人避開；不可寫成已獨立確認其身分、瘦子親屬／前任關係、Burger & Co 投資、柯文哲／民眾黨合作、政治立場、簡幸甫相關指控或直播護航內容、違法或法律責任。searchable fields 僅保留 2chill、池宗亮、Philip Chi；不要把小草網紅、瘦子、Burger & Co、柯文哲、民眾黨、簡幸甫、偷拍、騙炮、直播、政治、Threads 或其他脈絡／理由詞作 aliases／identifiers。",
    lastReviewed: "2026-08-11",
  }),
  record({
    id: "lin-zhengfeng-niklas-lam-china-taiwan-screenshot-personal-20260810",
    name: "林正峰 / Niklas Lam",
    aliases: ["林正峰", "Lam Ching Fung", "Niklas Lam"],
    country: "香港",
    categories: ["媒體／娛樂／公眾人物"],
    avoidReasons: [
      "使用者個人避開",
      "使用者提供社群截圖線索",
      "影片／貼文中的台灣政治標示疑慮",
    ],
    confidence: "low",
    status: "personal",
    summary:
      "使用者提供 Threads 截圖並指定將香港無綫電視藝員林正峰／Niklas Lam 列入個人避雷。截圖中帳號 `bajiong8307` 的貼文指稱林正峰來台灣拍攝時把台灣標成「中國台灣省」，嵌入影片縮圖可見人物畫面與「中國台灣」字樣；右側維基百科結果則提供「林正峰（香港）」身分線索。此筆只記錄使用者依截圖對人物作個人避開，不確認原始影片完整內容、縮圖文字的製作者、林正峰本人是否作出該標示、政治意圖、官方處分或法律定性。",
    sources: [
      source(
        "使用者提供 Threads 截圖 - 林正峰「中國台灣」影片線索",
        "",
        "2026-08-10",
        "截圖可見 Threads 帳號 `bajiong8307`、貼文文字稱香港 TVB 藝人林正峰來台灣拍片並把台灣標成「中國台灣省」；嵌入影片縮圖可見人物畫面與黃色「中國台灣」字樣，旁邊另有「林正峰（香港）」維基百科結果。此來源只支撐截圖畫面與使用者個人避雷，不支撐原始影片完整內容、帳號以外的影片發布／製作責任、林正峰本人是否作出該標示、政治意圖、官方處分或法律定性。證據檔：`evidence/user-submissions/2026-08-10-lin-zhengfeng-china-taiwan-screenshot.png`；SHA-256：`ed4930b47787ca3bb35d679f83e7a5fafeb7fea76d3fa89b0fe43cb558165103`。",
      ),
      source(
        "維基百科 - 林正峰（香港）",
        "https://zh.wikipedia.org/wiki/%E6%9E%97%E6%AD%A3%E5%B3%B0_(%E9%A6%99%E6%B8%AF)",
        "查核日 2026-08-10",
        "頁面列林正峰的羅馬拼音為 Lam Ching Fung、英文名為 Niklas Lam，並列其為香港主持、演員及意見領袖，經紀公司欄列無綫電視；頁面本身顯示生者傳記來源不足等維護提示，因此本來源只作姓名、英文名、職業與無綫電視身分橋接，不支撐截圖所述影片內容或政治表態。",
      ),
    ],
    aiNotes:
      "此筆是 screenshot-only / user-directed personal record，收錄範圍限林正峰／Niklas Lam 本人。可說使用者依 Threads 截圖指出影片／貼文以「中國台灣」或「中國台灣省」標示台灣，因此指定個人避開；不可寫成已取得原始影片、已確認林正峰本人發言、政治意圖、統戰行為、官方處分、違法或法律責任。維基百科只作人物身分橋接，且頁面有來源不足提示。searchable fields 僅保留林正峰、Lam Ching Fung、Niklas Lam；不要把 bajiong8307、TVB、無綫電視、中國台灣、中國台灣省、台灣、統戰、政治、影片、Threads 或其他理由／平台／泛稱作 aliases／identifiers。",
    lastReviewed: "2026-08-10",
  }),
  record({
    id: "sun-jianhao-sun-an-zuo-public-cases-screenshot-personal-20260807",
    name: "孫健豪／孫安佐／Edward Sun",
    aliases: ["孫健豪", "孫安佐", "Edward Sun", "An-Tso Sun", "孫華"],
    country: "台灣",
    categories: ["媒體／娛樂／公眾人物", "YouTuber"],
    avoidReasons: [
      "使用者個人避開",
      "使用者提供人物案件截圖",
      "公開來源可核對人物與案件程序脈絡",
    ],
    confidence: "high",
    status: "personal",
    summary:
      "使用者提供維基百科人物頁截圖並指定將『孫健豪／孫安佐／Edward Sun』列入個人避雷。人物身分可由美國司法部 2018 年官方新聞稿核對：An-Tso Sun 亦名 Edward Sun，為台灣籍交換學生；該稿記載他就聯邦『外國人非法持有彈藥』罪認罪，並記載其在賓州另就 terroristic threats 認罪、服刑後移送 ICE。ICE 官方頁面進一步記載 2018 年 11 月判刑服刑期滿後遣返台灣。ETtoday 2022 年報導士林地院就台灣後續未經許可製造手槍未遂案宣告公訴不受理，並指出判決理由當時尚待公布；這不寫成無罪或法院已完整認定無審判權。中央社 2026-07-30 報導其已改名孫健豪，因自製噴火槍、持有非制式霰彈槍等罪遭起訴後首次開庭；報導記載他只承認持有模擬槍、其餘犯行否認，案件仍在程序中，不是有罪定讞。截圖另列泰國、烏克蘭、格鬥賽等敘述，未全部取得獨立可靠來源，不在本筆當作已查證事實。",
    sources: [
      source(
        "使用者提供維基百科人物頁截圖 - 孫健豪／孫安佐",
        "",
        "2026-08-07",
        "截圖可辨識維基百科頁面標題『孫健豪』、英文名 Edward Sun、舊名／別名與人物簡介；內容另列美國案件、台灣程序、泰國、武器、格鬥與烏克蘭等段落。此來源只支撐截圖畫面與使用者指定個人避雷，不單獨支撐全部案件細節、法律定性或後續事件。證據存檔為 evidence/user-submissions/2026-08-07-sun-jianhao-screenshot.png。",
      ),
      source(
        "U.S. Department of Justice - Taiwanese Exchange Student Who Threatened to Shoot Up School Pleads Guilty to Federal Ammunition Charge",
        "https://www.justice.gov/usao-edpa/pr/taiwanese-exchange-student-who-threatened-shoot-school-pleads-guilty-federal-ammunition",
        "2018-08-28",
        "美國司法部東區賓州聯邦檢察官辦公室記載：An-Tso Sun，亦名 Edward Sun，為台灣籍交換學生；他就外國人非法持有彈藥的聯邦罪名認罪。正文也記載他在地方案件中就 terroristic threats 認罪並服刑 4 至 23 個月、折抵已服刑時間。此來源支撐認罪與程序，不把內容擴寫為台灣法院判決或其他後續事件。",
      ),
      source(
        "U.S. Immigration and Customs Enforcement - ICE removes Taiwanese exchange student who threatened to shoot up school",
        "https://www.ice.gov/news/releases/ice-removes-taiwanese-exchange-student-who-threatened-shoot-school",
        "2018-12-11",
        "ICE 官方頁面記載 An Tso Sun（亦名 Edward Sun）於 2018 年 11 月被判服刑期滿、移送 ICE，之後由 ERO 遣返台灣；頁面另記載其聯邦彈藥罪判刑與美國永久不得再入境效果。此來源支撐美國官方所述判刑／遣返，不支撐台灣後續案件或父母責任。",
      ),
      source(
        "ETtoday - 孫安佐在美涉製槍未遂：判決結果出爐",
        "https://www.ettoday.net/news/20220126/2178129.htm",
        "2022-01-26",
        "報導記載孫安佐 2020 年在台被起訴未經許可製造手槍未遂，士林地院於 2022-01-26 宣告公訴不受理；正文並寫判決理由尚待公布。可支撐報導所述程序結果，不寫成有罪、無罪或完整確定的管轄法律見解。",
      ),
      source(
        "中央社 - 涉槍砲等罪遭訴首出庭 孫安佐：無恐嚇大眾之意",
        "https://www.cna.com.tw/news/asoc/202607300267.aspx",
        "2026-07-30",
        "中央社記載孫安佐已改名孫健豪；士林地院首次開庭時，他只承認持有模擬槍，其餘犯行否認，並爭執犯罪故意、槍枝殺傷力與搜索合法性。報導同時記載士檢起訴其自製噴火裝置、持有非制式霰彈槍等案件，法院程序尚未終局。",
      ),
    ],
    aiNotes:
      "此筆是 user-directed public-figure personal record，人物—別名—案件核心已由美國官方來源、ICE、中央社及具名媒體交叉辨識。美國部分可寫認罪、判刑與遣返；台灣 2022 部分只能寫 ETtoday 報導的公訴不受理及判決理由待公布；2026 部分只能寫遭起訴／首次開庭／當事人否認，不能寫成有罪定讞。截圖中的泰國私闖民宅、持有自製火槍、拳願評審／參賽、烏克蘭參軍等內容未全部取得獨立可靠來源，不作已查證事實。searchable fields 僅保留 `孫健豪`、`孫安佐`、`Edward Sun`、`An-Tso Sun`、`孫華`；不要把孫鵬、狄鶯、恐怖威脅、恐攻、槍、火槍、彈藥、泰國、烏克蘭、拳願、YouTuber、恐怖片、起訴、交保、法院、媒體名稱或其他案件／理由詞作 aliases／identifiers，也不把自然人的案件責任外溢到父母、合作人物、頻道或其他法人。",
    lastReviewed: "2026-08-07",
  }),
  record({
    id: "foodnext-cunext-tong-yi-chan-food-education-city-personal",
    name: "食力 foodNEXT／厚策思維",
    aliases: ["食力", "foodNEXT", "厚策思維", "厚策思維有限公司"],
    identifiers: ["foodnext.net"],
    country: "台灣",
    categories: ["媒體／娛樂／公眾人物"],
    avoidReasons: ["使用者個人避開", "食育力城市大調查發起媒體", "公開媒體／人物關係鏈"],
    confidence: "medium",
    status: "personal",
    summary:
      "使用者明確指定將《食力 foodNEXT》、厚策思維及童儀展一併列入個人避開。《食力》2026年7月22日官方文章明載食育力城市大調查由《食力》發起；CTWANT報導稱《食力》為厚策思維有限公司所有、代表人為童儀展。關鍵評論網相關讀者投書另稱童儀展曾任味全董事長室知識管理組經理並兼任灃食基金會執行長，但同頁刊載頂新和德基金志業辦公室聲明，批評文章充滿臆測與誤導。這些公開資料可支撐媒體／公司／人物辨識與爭議關係脈絡，不證明《食力》、厚策思維或童儀展參與頂新油案、受頂新控制、由頂新贊助本屆評比、與判決被告共犯或對油案負法律責任。2026-10-04資料整理：童儀展本人的既有個人避開範圍已拆至獨立人物卡，本筆只承接媒體與公司；上述歷史來源保留，不表示今日重新查核舊關係。",
    sources: [
      source(
        "食力 foodNEXT - 2026食育力五星城市頒獎典禮",
        "https://www.foodnext.net/news/industry/paper/6091185221",
        "2026-07-22",
        "官方文章明載『由《食力》發起的「食育力城市大調查」自2021年啟動』，並列出宜蘭、嘉義、桃園、台中、新北5個五星城市；台中為首度晉升五星。此來源支撐發起方與評比事實，不支撐油案責任、頂新控制或贊助關係。",
      ),
      source(
        "食力 foodNEXT - 關於我們",
        "https://www.foodnext.net/aboutus",
        "查核日 2026-07-30",
        "官方頁稱《食力foodNEXT》於2015年10月1日正式創立，並自稱為獨立營運媒體團隊；此為第一方自我說明。",
      ),
      source(
        "CTWANT - 西雅圖舊恨新仇2／食力火速下架報導仍被抓包",
        "https://www.ctwant.com/article/123771/",
        "2021-06-17",
        "報導稱《食力》為厚策思維有限公司所有、代表人為童儀展；同文圖片說明另以方儉說法提及童儀展等人曾任職味全。後者是具名人士說法，不等同法院或主管機關認定。",
      ),
      source(
        "關鍵評論網讀者投書 - 食安事件與公關危機：頂新味全如何另闢戰場，掌握食安話語權？",
        "https://www.thenewslens.com/article/153663",
        "2021-08-05",
        "讀者投書稱童儀展曾任味全董事長室知識管理組經理並兼任灃食基金會執行長；頁面2021-09-04更新同時刊載頂新和德基金志業辦公室聲明，批評文章充滿臆測與誤導。只能支撐投書與反方聲明曾公開出現，不可升格為已證實控制或法律關係。",
      ),
      source(
        "司法院／最高法院 - 魏應充等違反食品安全衛生管理法案件新聞稿",
        "https://www.judicial.gov.tw/tw/cp-1888-688053-1d44f-1.html",
        "2022-07-29",
        "最高法院新聞稿的油案責任只歸於頂新製油及判決所列被告；未把《食力》或本屆評比合作單位列為涉案者。",
      ),
      source(
        "使用者提供社群截圖 - 台中市榮獲食育力第一／人物關係圖卡",
        "",
        "2026-07-30",
        "截圖是使用者提出避開要求的線索；不獨立證明圖卡中的任職、控制、資金或法律主張。",
      ),
    ],
    aiNotes:
      "此筆是 user-directed personal record。searchable fields 可保留《食力 foodNEXT》、厚策思維、厚策思維有限公司與 foodnext.net；使用者原指定三者皆避開，童儀展已於2026-10-04移出name及alias，改由獨立人物卡承接。CTWANT的所有／代表人說法與關鍵評論網讀者投書的味全／灃食任職說法必須標明來源層級，並保留同頁頂新方反駁。不可把食育力、五星城市、毒油、頂新、味全、食安、評比、主辦方等事件／原因詞作 alias／identifier；不可寫成三者製造毒油、是頂新子公司、受頂新控制、由頂新贊助本屆評比、與魏應充共犯或已被法院／主管機關認定。本次lastReviewed僅資料拆卡整理，不是今日重查舊關係；雞蛋文章Q5及本人審稿角色只放獨立人物卡，不外溢媒體公司事件。",
    lastReviewed: "2026-10-04",
  }),
  record({
    id: "tong-yi-chan-foodnext-egg-welfare-personal-20261004",
    name: "童儀展",
    aliases: [],
    identifiers: [],
    country: "",
    categories: ["媒體／娛樂／公眾人物"],
    avoidReasons: ["使用者個人避開", "動物福祉價值不符個人期待"],
    confidence: "medium",
    status: "personal",
    summary:
      "使用者因《食力》2025-11-13雞蛋文章署名童儀展為審稿編輯，以及Q5對飼養環境與動物福祉的論述，選擇對童儀展本人個人避開；此獨立卡亦承接原媒體／公司／人物共用卡中已指定的本人個人避開範圍，不限於本篇文章。審稿署名不代表他是署名作者、受訪專家、親口逐字發言或已確認逐字創作；不認定收錢、業配、違法或科學內容已被官方判錯。舊CTWANT與關鍵評論網讀者投書僅保留歷史身分與爭議脈絡，並保留2021-09-04反方反駁；不證明現職、頂新控制、油案參與或犯罪責任。",
    sources: [
      source(
        "食力 foodNEXT - 雞蛋文章Q5及審稿編輯署名",
        "https://www.foodnext.net/news/newsfalse/paper/6591128679",
        "2025-11-13",
        "頁面署名採訪、撰文為林玉婷，審稿編輯為童儀展；本卡只採童儀展的署名審稿角色。Q5把飼養方式、活動空間與接觸污染的風險並置討論，並對動物福祉提出取捨論述；這是該文內容摘要，不是童儀展親口逐字引語、受訪專家意見或本專案認可的科學結論。使用者依該署名角色與論述作個人避開，不推定本人逐字創作、收錢、業配或違法。",
      ),
      source(
        "CTWANT - 西雅圖舊恨新仇2／食力火速下架報導仍被抓包",
        "https://www.ctwant.com/article/123771/",
        "2021-06-17",
        "報導稱《食力》為厚策思維有限公司所有、代表人為童儀展；同文圖片說明另以方儉說法提及童儀展等人曾任職味全。後者是具名人士說法，不等同法院或主管機關認定。",
      ),
      source(
        "關鍵評論網讀者投書 - 食安事件與公關危機：頂新味全如何另闢戰場，掌握食安話語權？",
        "https://www.thenewslens.com/article/153663",
        "2021-08-05",
        "讀者投書稱童儀展曾任味全董事長室知識管理組經理並兼任灃食基金會執行長；頁面2021-09-04更新同時刊載頂新和德基金志業辦公室聲明，批評文章充滿臆測與誤導。只能支撐投書與反方聲明曾公開出現，不可升格為已證實控制或法律關係。",
      ),
    ],
    aiNotes:
      "此筆是既有童儀展本人個人避開範圍拆卡，不是新增避雷人物；personal／medium承接使用者因2025-11-13文章署名審稿角色與Q5動物福祉論述的個人價值選擇。精確文章沿用主控已讀來源，不重新研究；作者林玉婷與童儀展審稿角色分開，不外溢受訪專家、媒體公司、其他作者或運動員林郁婷。CTWANT與關鍵評論網兩項來源原物件沿用既有已核歷史，只作舊本人個人選擇與身分脈絡橋接，本輪未重讀，非今日再查或現職證據；保留讀者投書層級與2021-09-04反方反駁，不擴官方控制或犯罪。搜尋只canonical name童儀展，aliases／identifiers／country空；不收媒體、公司、域名、職稱、Q5、飼養方式、雞蛋、收錢、業配、其他人或歷史關係機構為搜尋鍵。不確認總編本人逐字創作，不推收錢、業配、違法或科學已被官方判錯。",
    lastReviewed: "2026-10-04",
  }),
  ...splitRecord(record({
    id: "foodnext-2026-food-education-city-partners-personal",
    name: "2026食育力城市大調查合作單位（7單位）",
    aliases: [
      "中華民國營養師公會全國聯合會",
      "全國家長會長聯盟",
      "國教行動聯盟",
      "荒野保護協會",
      "康善基金會",
      "台灣兒童食育協會",
      "食農教育點子膠囊",
    ],
    country: "台灣",
    categories: [],
    memberCategories: [
      [["民間組織", "食育合作"], ["中華民國營養師公會全國聯合會", "全國家長會長聯盟", "國教行動聯盟", "康善基金會", "台灣兒童食育協會", "食農教育點子膠囊"]],
      [["環境倡議／公民團體"], ["荒野保護協會"]],
    ],
    avoidReasons: ["使用者個人避開", "2026食育力城市大調查合作單位"],
    confidence: "high",
    status: "personal",
    summary:
      "使用者要求把『食育力城市大調查』主辦方全部列入個人避開，故依《食力》2026年7月22日官方活動文章，把文中明列的7個『食育力大調查合作單位』一併收錄：中華民國營養師公會全國聯合會、全國家長會長聯盟、國教行動聯盟、荒野保護協會、康善基金會、台灣兒童食育協會及食農教育點子膠囊。官方用語是『合作單位／共創夥伴』，不是油案主辦方、頂新關係企業或共同涉案單位；本筆只代表使用者因參與該評比而選擇個人避開，不認定7單位製造劣油、受頂新控制、贊助評比或對頂新油案負法律責任。",
    sources: [
      source(
        "食力 foodNEXT - 2026食育力五星城市頒獎典禮",
        "https://www.foodnext.net/life/education/paper/6091185221",
        "2026-07-22",
        "官方文章逐一列出7大合作單位，並在『食育力共創夥伴頒授儀式』段落再次稱其為食育力大調查合作單位；此來源只支撐2026活動合作角色，不支撐油案責任、贊助、股權或頂新控制關係。",
      ),
      source(
        "使用者提供社群截圖 - 台中市榮獲食育力第一／童儀展關係圖卡",
        "",
        "2026-07-30",
        "使用者看到社群截圖後，明確要求將主辦方全部列入避雷；此來源只支撐個人避開決定，不證明合作單位與油案或頂新的關係。",
      ),
    ],
    aiNotes:
      "此筆是 user-directed personal group record。對外應稱這7個組織是《食力》2026官方文章明列的『合作單位／共創夥伴』，不要改寫成共同主辦、贊助商、頂新關係企業、油案參與者或法律責任人。使用者的『主辦方全部』在資料庫中以發起方紀錄加本合作單位群組實作；不把農業部、教育部、獲獎縣市、頒獎官員、領獎人、活動攝影者或一般員工擴張列入。aliases 僅保留7個單位名稱，不把食育力、食農教育、五星城市、合作單位、主辦方、公益、基金會、協會等泛稱作 alias。",
    lastReviewed: "2026-07-30",
  }), [
    "中華民國營養師公會全國聯合會", "全國家長會長聯盟", "國教行動聯盟",
    "荒野保護協會", "康善基金會", "台灣兒童食育協會", "食農教育點子膠囊",
  ].map((name) => ({
    name,
    summary: `使用者原依參與2026食育力城市大調查的關聯指定「${name}」個人避開。食力2026年7月22日既有官方文章將此單位列為合作單位／共創夥伴，不是油案主辦方、頂新關係企業或共同涉案者；不認定其製造劣油、受頂新控制、贊助評比或負油案法律責任。`,
    aiNotes: "只承接原已具名的合作單位與使用者個人選擇，不把活動合作改成共同主辦、贊助、股權或犯罪關係。不擴及其成員、其他活動、農業部、教育部、獲獎縣市、頒獎人或員工。本次未重新外查，沿用原日期。",
  }))),
  record({
    id: "fong-food-foundation-ting-hsin-personal",
    name: "灃食公益飲食文化教育基金會",
    aliases: ["灃食基金會"],
    country: "台灣",
    categories: ["民間組織", "食育合作"],
    avoidReasons: ["使用者個人避開", "頂新和德公益信託關係", "曾任食育力調查合作單位"],
    confidence: "medium",
    status: "personal",
    summary:
      "使用者明確指定將灃食公益飲食文化教育基金會列入個人避開。工商時報2019年專訪中，魏應充表示30億元食安基金遭政府婉拒後成立公益專款信託，透過頂新和德、灃食、好食好事三大基金會推動公益；《食力》2024與2025食育力城市大調查專題頁曾將灃食列為調查合作單位，但灃食不在2026年7月22日官方文章列出的7個合作單位內。關鍵評論網讀者投書另稱童儀展兼任灃食基金會執行長，同頁則刊載頂新和德基金志業辦公室反駁，稱文章充滿臆測與誤導。本筆僅記錄使用者個人避開及上述可公開查核的關係脈絡，不認定灃食製造劣油、參與2026評比、受刑事判決歸責或童儀展目前仍任職。",
    sources: [
      source(
        "工商時報 - 獨家專訪 魏應充：用善念化開誤解",
        "https://www.chinatimes.com/newspapers/20190503000361-260202?chdtv",
        "2019-05-03",
        "專訪中魏應充表示，30億元食安基金遭政府婉拒後成立公益專款信託，並透過頂新和德文教基金會、灃食公益飲食文化教育基金會、好食好事基金會三大基金會推動；此來源支撐公益信託與基金會關係，不支撐基金會參與油案。",
      ),
      source(
        "食力 foodNEXT - 2024食育力城市大調查",
        "https://www.foodnext.net/issue/6211030723",
        "查核日 2026-07-30",
        "官方專題頁曾將灃食公益飲食文化教育基金會列為該年度食育力大調查合作單位；只能支撐2024合作角色。",
      ),
      source(
        "食力 foodNEXT - 2025食育力城市大調查",
        "https://www.foodnext.net/issue/6031132419",
        "查核日 2026-07-30",
        "官方專題頁曾將灃食公益飲食文化教育基金會列為該年度食育力大調查合作單位；只能支撐2025合作角色。",
      ),
      source(
        "食力 foodNEXT - 2026食育力五星城市頒獎典禮",
        "https://www.foodnext.net/news/industry/paper/6091185221",
        "2026-07-22",
        "官方文章列出的7個2026合作單位不含灃食基金會；不可把灃食寫成2026活動合作單位或主辦方。",
      ),
      source(
        "關鍵評論網讀者投書 - 食安事件與公關危機：頂新味全如何另闢戰場，掌握食安話語權？",
        "https://www.thenewslens.com/article/153663",
        "2021-08-05",
        "讀者投書稱童儀展兼任灃食基金會執行長；頁面2021-09-04更新同時刊載頂新和德基金志業辦公室聲明，批評文章充滿臆測與誤導。只能支撐投書與反方聲明公開存在，不能證明現職、控制或法律責任。",
      ),
      source(
        "使用者提供社群截圖 - 台中市榮獲食育力第一／童儀展關係圖卡",
        "",
        "2026-07-30",
        "圖卡列出童儀展、灃食、味全與《食力》的關係主張；使用者後續明確指定將灃食列入個人避雷。圖卡本身不獨立證明任職、控制、資金或法律主張。",
      ),
    ],
    aiNotes:
      "此筆是 user-directed personal record。可說魏應充2019年受訪時把灃食列為公益專款信託推動的三大基金會之一，也可說《食力》2024、2025官方專題頁曾列灃食為調查合作單位；灃食不在2026官方7單位中。童儀展執行長職務目前只有讀者投書／圖卡線索且同頁有頂新方反駁，不得寫成現職或無爭議事實。不可寫成灃食製造毒油、共犯、被法院定罪、對頂新製油案負法律責任或參與2026評比。searchable fields 僅保留基金會正式名稱與『灃食基金會』；不要把頂新、魏應充、童儀展、食育力、基金會、公益、食安或毒油等關係／泛稱／原因詞作 alias。",
    lastReviewed: "2026-07-30",
  }),
  record({
    id: "fan-zhikun-screenshot-personal",
    name: "范織坤",
    aliases: [],
    country: "",
    categories: ["人物"],
    avoidReasons: ["使用者個人避開"],
    confidence: "low",
    status: "personal",
    summary: "使用者提供截圖並指定將范織坤列入個人避開。",
    sources: [
      source(
        "使用者提供截圖 - 范織坤",
        "",
        "2026-07-20",
        "使用者提供截圖並指定個人避開；此來源僅記錄使用者的指示。",
      ),
    ],
    aiNotes:
      "此筆是 screenshot-only / user-directed personal record；後續僅可說使用者提供截圖並指定個人避開。",
    lastReviewed: "2026-07-20",
  }),
  record({
    id: "pan-meng-an-user-directed-personal",
    name: "潘孟安",
    aliases: [],
    country: "",
    categories: ["政治／個人避開"],
    avoidReasons: ["使用者個人避開"],
    confidence: "medium",
    status: "personal",
    summary:
      "使用者指定將潘孟安列入個人避開。總統府頁面列其為秘書長。中央社 2026-07-19 報導，他就當日上午互動表示先前已表明不受訪，因現場倉促與攝影者在前而舉手，可能造成不愉快並致歉；報導亦載有總統府對動線與設備的說明。完整、未剪輯的連續影像未取得；本筆只記錄使用者個人避開與上述有限脈絡，不認定動機、壓迫、挑事、推擠責任、灰色地帶、違法／違規或法律結論。",
    sources: [
      source(
        "總統府 - 潘孟安",
        "https://www.president.gov.tw/Page/54",
        "查核日 2026-07-20",
        "總統府頁面列潘孟安為秘書長；此來源只用於職務身分確認，不支撐當日上午互動的事實或責任認定。",
      ),
      source(
        "中央社 - 潘孟安就上午互動致歉",
        "https://www.cna.com.tw/news/aipl/202607190085.aspx",
        "2026-07-19",
        "報導稱潘孟安就當日上午互動表示先前已表明不受訪，因現場倉促與攝影者在前而舉手，可能造成不愉快並致歉；報導亦載有總統府對動線與設備的說明。完整、未剪輯的連續影像未取得；此來源僅支撐報導所載的說法與機關說明，不認定動機、壓迫、挑事、推擠責任、灰色地帶、違法／違規或法律結論。",
      ),
    ],
    aiNotes:
      "此筆是 user-directed personal record。可說使用者指定將潘孟安列入個人避開，並可如實區分總統府的職務資料與中央社所載的當日上午互動說法及機關說明。完整、未剪輯的連續影像未取得；不可認定動機、壓迫、挑事、推擠責任、灰色地帶、違法／違規或法律結論。searchable fields 僅保留潘孟安。",
    lastReviewed: "2026-07-20",
  }),
  record({
    id: "crazy-news-sexual-pun-personal",
    name: "狂新聞 / 卡提諾狂新聞",
    aliases: ["狂新聞", "卡提諾狂新聞", "Crazy News"],
    country: "台灣",
    categories: ["媒體／娛樂／公眾人物"],
    avoidReasons: ["使用者個人避開", "性暗示／性騷擾諧音爭議", "使用者提供截圖"],
    confidence: "medium",
    status: "personal",
    summary:
      "使用者指定列入個人避開：使用者提供截圖顯示『狂新聞』畫面使用『雙北慧伯起』字樣，並搭配字幕『雙北有慧伯真的好幸福』；使用者認為這是影射性騷擾或性暗示的諧音梗。此筆僅記錄使用者對該媒體內容風格的個人避開，不作違法、性騷擾成立或法律責任定論。",
    sources: [
      source("使用者提供截圖 - 狂新聞『雙北慧伯起』畫面", "", "2026-07-06", "截圖可見左上『狂新聞』Logo、右上『截取自網路』、主視覺字樣『雙北慧伯起』、字幕『雙北有慧伯真的好幸福』，以及畫面中的『新北市長候選人 蘇巧慧』與『台北市長候選人 沈伯洋』字樣；此來源支撐畫面內容與使用者個人避開理由，不作法律定性。"),
    ],
    aiNotes:
      "此筆是 user-directed personal record。可說使用者提供截圖顯示狂新聞使用『雙北慧伯起』字樣，使用者認為是性暗示／性騷擾諧音梗而指定個人避開；不可說狂新聞已被法律認定性騷擾、違法或定罪。aliases 僅保留媒體／節目名稱；不要把『慧伯起』、『勃起』、『性騷擾』、『性暗示』或候選人姓名當作此紀錄 alias。",
    lastReviewed: "2026-07-06",
  }),
  ...splitRecord(record({
    id: "taiwan-media-china-influence-screenshot-list-personal-2026-07-08",
    name: "台灣媒體截圖清單（中國影響／假新聞名單）",
    aliases: [
      "聯合報系",
      "聯合報",
      "聯合新聞網",
      "UDN",
      "United Daily News Group",
      "東森新聞",
      "東森新聞台",
      "東森電視",
      "ETTV",
      "TVBS",
      "TVBS新聞",
      "TVBS新聞網",
      "ETtoday",
      "ETtoday新聞雲",
      "東森新媒體",
      "指傳媒",
      "民生新聞網",
      "華民通訊社",
      "民生導報",
      "兩岸時報",
      "城鄉新聞報",
      "慈善新聞報",
      "若水傳媒",
      "兩岸好康報",
      "海峽連線報導",
      "村裡新聞網",
      "藝傳媒",
      "台中生活大小事",
      "台灣省新聞記者協會新聞網",
      "中華時報",
      "亞傳媒",
      "冠騰傳媒",
      "亮點新聞網",
      "法治時報",
      "兩岸好報",
      "中國台灣網",
      "指動傳播科技有限公司",
      "宏為科技開發有限公司",
      "冠騰國際事業有限公司",
      "台灣省地方文化研究學會",
      "正華資訊股份有限公司",
      "台灣好報社",
      "北京海峽文化交流有限公司",
      "北京海峡文化交流有限公司",
    ],
    country: "台灣",
    categories: ["媒體娛樂"],
    memberCategories: [
      [["公司／品牌", "媒體關聯"], ["指動傳播科技有限公司", "宏為科技開發有限公司", "冠騰國際事業有限公司", "正華資訊股份有限公司", "北京海峽文化交流有限公司"]],
      [["民間組織"], ["台灣省地方文化研究學會"]],
    ],
    avoidReasons: ["使用者個人避開", "使用者提供截圖線索", "媒體中國影響疑慮", "圖片列為轉載中國假新聞名單"],
    confidence: "low",
    status: "personal",
    summary:
      "使用者指定將圖片中的媒體加入個人避雷。2026-08-07 提供的圖片標題為『轉載中國假新聞之台灣網媒一覽表』；表格可辨識 21 列，並在圖中文字中聲稱原有 23 個台灣網媒、其中 18 個設立在台中市。可辨識媒體包括指傳媒、民生新聞網、華民通訊社、民生導報、兩岸時報、城鄉新聞報、慈善新聞報、若水傳媒、兩岸好康報、海峽連線報導、村裡新聞網、藝傳媒、台中生活大小事、台灣省新聞記者協會新聞網、中華時報、亞傳媒、冠騰傳媒、亮點新聞網、法治時報、兩岸好報與中國台灣網；圖片另列多個登記公司／團體名稱作為辨識線索。此筆是使用者個人避雷與圖片名單紀錄，不把圖片對媒體『轉載中國假新聞』的描述升格為本專案已獨立查證的事實、公司控制關係、違法、主管機關認定或每則報導均有問題；圖片聲稱 23 個但畫面僅見 21 列，未見的 2 個不自行補列。旺報／中視／中天／中國時報／工商時報等仍由既有旺旺中時集團紀錄收錄。",
    sources: mediaScreenshotSources,
    aiNotes:
      "此筆是 screenshot-only／user-directed personal group record，這次在原有媒體截圖紀錄上補入 2026-08-07 圖片中的 21 個可見媒體與表格列出的公司／團體辨識名。searchable fields 只放可辨識的媒體／公司／團體名稱與穩定變體；不要把『媒體、新聞、假新聞、中國假新聞、中國色彩、中資介入、偏頗、捏造、分化、挑撥、操弄、愚台、賤台』等理由詞或泛稱作 alias / identifier。圖片文字聲稱 23 個但只顯示 21 列，未顯示的兩個不可猜測補入；若日後取得更清晰原圖且第 2、4、10、11、18 列字樣與目前辨識不同，應修正本筆 aliases，不另建重複 record。可說使用者指定這批媒體個人避雷，不可說本專案已證實它們轉載假新聞、公司互相控制、違法、被官方認定或每則內容都有問題。旺報、中視、中天、中國時報、工商時報、時報周刊屬旺旺中時集團紀錄，不在此筆重複收。",
    lastReviewed: "2026-08-07",
  }), [
    ["聯合報系", ["聯合報","聯合新聞網","UDN","United Daily News Group"], { summary: "使用者依2026-07-08提供的媒體圖卡，對聯合報系這一既有辨識對象個人避開。圖卡中的中國色彩、中資介入或新聞製造業者是來源說法，未獨立證實股權、控制、假新聞、違法或官方結論；不推定每則內容均有問題。", sources: [mediaScreenshotSources[2]] }],
    ["東森新聞", ["東森新聞台","東森電視","ETTV"], { summary: "使用者依2026-07-08提供的媒體圖卡，對東森新聞這一既有辨識對象個人避開。圖卡中的中國色彩、中資介入或新聞製造業者是來源說法，未獨立證實股權、控制、假新聞、違法或官方結論；不推定每則內容均有問題。", sources: [mediaScreenshotSources[2]] }],
    ["TVBS", ["TVBS新聞","TVBS新聞網"], { summary: "使用者依2026-07-08提供的媒體圖卡，對TVBS這一既有辨識對象個人避開。圖卡中的中國色彩、中資介入或新聞製造業者是來源說法，未獨立證實股權、控制、假新聞、違法或官方結論；不推定每則內容均有問題。", sources: [mediaScreenshotSources[2]] }],
    ["ETtoday", ["ETtoday新聞雲","東森新媒體"], { summary: "使用者依2026-07-08提供的媒體圖卡，對ETtoday這一既有辨識對象個人避開。圖卡中的中國色彩、中資介入或新聞製造業者是來源說法，未獨立證實股權、控制、假新聞、違法或官方結論；不推定每則內容均有問題。", sources: [mediaScreenshotSources[2]] }],
    ["指傳媒", []],
    ["民生新聞網", []],
    ["華民通訊社", []],
    ["民生導報", []],
    ["兩岸時報", []],
    ["城鄉新聞報", []],
    ["慈善新聞報", []],
    ["若水傳媒", []],
    ["兩岸好康報", []],
    ["海峽連線報導", []],
    ["村裡新聞網", []],
    ["藝傳媒", []],
    ["台中生活大小事", []],
    ["台灣省新聞記者協會新聞網", []],
    ["中華時報", []],
    ["亞傳媒", []],
    ["冠騰傳媒", []],
    ["亮點新聞網", []],
    ["法治時報", []],
    ["兩岸好報", []],
    ["中國台灣網", []],
    ["指動傳播科技有限公司", []],
    ["宏為科技開發有限公司", []],
    ["冠騰國際事業有限公司", []],
    ["台灣省地方文化研究學會", []],
    ["正華資訊股份有限公司", []],
    ["台灣好報社", []],
    ["北京海峽文化交流有限公司", ["北京海峡文化交流有限公司"]]
  ].map(([name, aliases, overrides = {}]) => ({
    name,
    aliases,
    summary: "使用者依2026-08-07提供的21列網媒／登記名稱圖片，對可辨識名稱" + name + "個人避開。這只承接圖片姓名辨識與使用者選擇，不獨立證明假新聞、股權、公司控制、法律責任或官方結論；不由表格相鄰關係推定與其他媒體／公司為同一實體。",
    aiNotes: "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。只承接原44個查詢鍵中屬本對象的名稱變體；原圖稱23個但只見21列，未顯示對象不補入。第2、4、10、11、18列仍保留原OCR待核限制，不宣稱本輪重新讀圖或確認控制關係。",
    avoidReasons: ["使用者個人避開","既有媒體圖卡／表格名稱"],
    sources: [mediaScreenshotSources[0]],
    ...overrides,
  }))),
  record({
    id: "sanlih-setn-wrong-ai-taiwan-map-personal",
    name: "三立 / SETN",
    aliases: ["三立", "SETN", "Sanlih"],
    identifiers: ["setn.com"],
    country: "台灣",
    categories: ["媒體／娛樂／公眾人物"],
    avoidReasons: ["使用者個人避開", "使用者提供文字線索", "AI 台灣地圖錯誤內容風格"],
    confidence: "low",
    status: "personal",
    summary:
      "使用者指定列入個人避開：使用者指出三立新聞使用錯誤 AI 台灣地圖。此筆只記錄使用者依該文字線索與個人偏好避開三立／SETN，不作地圖畫面真偽、新聞台故意性、違法、主管機關認定或每則內容品質的客觀定論。",
    sources: [
      source("使用者提供文字線索 - 三立新聞錯誤 AI 台灣地圖", "", "2026-07-08", "使用者要求將三立新聞加入個人避開，理由為使用錯誤 AI 台灣地圖；代理查證初輪未取得可靠公開來源，故此來源僅支撐使用者指定與個人避開理由，不獨立證明地圖畫面真偽、製作流程、故意性、違法或主管機關結論。"),
    ],
    aiNotes:
      "此筆是 user-directed personal record。可說使用者指出三立新聞使用錯誤 AI 台灣地圖，因此指定個人避開；不可寫成已由本專案獨立查證該地圖畫面、三立故意造假、違法、主管機關認定、每則報導品質均有問題或法律定論。searchable fields 採三立／SETN／Sanlih／setn.com；為避免 substring 搜尋讓『新聞』泛稱命中本紀錄，不把三立新聞、三立新聞網、三立新聞台、SETN三立新聞網、AI、錯誤AI台灣地圖、台灣地圖、錯誤地圖、地圖、新聞、媒體等原因詞或泛稱作 alias / identifier。若後續 read-only worker 找到可靠公開來源，可只補 sources / summary 邊界，不擴張 aliases。",
    lastReviewed: "2026-07-08",
  }),
  record({
    id: "hana-mu-hana-mu721-social-profile-screenshot-personal",
    name: "哈娜 Hana Mu / hana.mu721",
    aliases: ["哈娜 Hana Mu", "Hana Mu", "hana.mu721", "hana721mu"],
    country: "台灣",
    categories: ["媒體／娛樂／公眾人物"],
    avoidReasons: ["使用者個人避開", "使用者提供社群截圖線索", "社群頁面政治辱罵／排斥留言措辭"],
    confidence: "low",
    status: "personal",
    summary:
      "使用者指定列入個人避開：使用者提供 Threads 個人頁截圖，顯示名稱為『哈娜 Hana Mu｜被酒呎誤的歌手』、帳號 `hana.mu721`，自介文字對『青鳥』使用侮辱性改稱並表示不歡迎相關留言；自介另標示自媒體、貓咪、麻將、塔羅與合作私訊資訊，並可見 TikTok 連結 `tiktok.com/@hana721mu`。此筆只記錄使用者依該截圖對此社群帳號／創作者作個人避開，不作本人身分、違法、官方認定、騷擾、詐欺或其他法律定論。",
    sources: [
      source(
        "使用者提供 Threads 個人頁截圖 - Hana Mu / hana.mu721",
        "",
        "2026-07-09",
        "截圖可見顯示名稱『哈娜 Hana Mu｜被酒呎誤的歌手』、帳號 `hana.mu721`、自介對『青鳥』使用侮辱性改稱與排斥留言文字，並列自媒體、貓咪、麻將、塔羅、合作私訊與 TikTok 連結 `tiktok.com/@hana721mu`；此來源僅支撐截圖可見內容與使用者個人避開，不作線下身分或法律事實認定。",
      ),
    ],
    aiNotes:
      "此筆是 screenshot-only / user-directed personal record。可說使用者提供 Threads 個人頁截圖，該帳號自介對『青鳥』使用侮辱性改稱並排斥留言，因此使用者指定個人避開。不可寫成已查證真人身分、違法、騷擾、詐欺、官方認定、政治組織關係或法律責任。searchable fields 僅保留顯示名稱、Threads 帳號、TikTok handle 與自稱稱號；不要把青鳥、侮辱性改稱原詞、很臭、留言封鎖、台北麻將、麻將、貓咪、塔羅、台北桌遊、進擊の巨人、Love always be right、自媒體、小盒子、歌手、Threads、TikTok 等脈絡／興趣／平台詞作 alias / identifier。",
    lastReviewed: "2026-07-09",
  }),
  record({
    id: "lin-siqi-plagiarism-article-screenshot-personal",
    name: "林思齊",
    aliases: [],
    country: "台灣",
    categories: ["媒體／娛樂／公眾人物"],
    avoidReasons: ["使用者個人避開", "使用者提供截圖線索", "文章抄襲／原創性爭議線索"],
    confidence: "low",
    status: "personal",
    summary:
      "使用者指定列入個人避開：使用者表示林思齊抄襲文章，並提供 Threads 串文截圖作為社群線索。截圖可見帳號 piupiu_j_j 發文、內嵌名為『林思齊』的個人檔案畫面，以及回覆稱『草是一種人格，而這種行為很草』；但截圖本身未呈現原文與被抄襲文章逐字對照。此筆只記錄使用者依該線索作個人避開，不作抄襲成立、著作權侵害、違法、官方認定或法律責任定論。",
    sources: [
      source("使用者提供 Threads 截圖 - 林思齊文章抄襲線索", "", "2026-07-08", "截圖可見 Threads 帳號 piupiu_j_j 發文『Not all 🌱,bu always 🌱』，內嵌畫面顯示人物名稱『林思齊』、粉絲約 11 萬與追蹤中 1,734，並有使用者回覆『草是一種人格／而這種行為很草』等文字；此來源只支撐使用者提供社群線索與個人避開理由，不獨立證明抄襲、著作權侵害、政治立場、法律責任或官方認定。"),
    ],
    aiNotes:
      "此筆是 screenshot-only / user-directed personal record。可說使用者表示林思齊抄襲文章並指定個人避開；不可寫成已由本專案獨立查證抄襲成立、著作權侵害、違法、官方認定、法律責任、政治立場或法院定論。aliases 僅保留姓名；不要把抄襲、抄襲文章、文章、原創、piupiu_j_j、shin_22333、doctorkowj、柯文哲、草、小草、Threads 或截圖中疑似 handle 作為 alias / identifier。截圖中的個人檔案 handle 視覺上近似 stv__l_i_n 但不確定，故不列 searchable fields。",
    lastReviewed: "2026-07-08",
  }),
  record({
    id: "qianqiu-wanshi-bcc-newsradio-screenshot-personal",
    name: "千秋萬事",
    aliases: ["千秋萬事 盡付笑談中", "中廣千秋萬事"],
    country: "台灣",
    categories: ["媒體／娛樂／公眾人物"],
    avoidReasons: ["使用者個人避開", "使用者提供影片截圖線索", "媒體節目內容風格個人不喜"],
    confidence: "medium",
    status: "personal",
    summary:
      "使用者指定列入個人避開：使用者提供影片截圖，畫面可見中廣新聞網 NewsRadio 背板、左上節目標示『千秋萬事 盡付笑談中』，畫面字幕為『如果是無辜被害』，底部可見『按讚、訂閱、開啟小鈴鐺』提示。此筆只記錄使用者依該截圖對節目／內容風格作個人避開，不作節目主持人、來賓、電台全體或法律事實定論。",
    sources: [
      source(
        "使用者提供影片截圖 - 中廣《千秋萬事》畫面",
        "",
        "2026-07-10",
        "截圖可見中廣新聞網 NewsRadio 背板、節目標示『千秋萬事 盡付笑談中』、字幕『如果是無辜被害』與底部訂閱提示；此來源只支撐截圖可見節目識別與使用者個人避開，不獨立證明節目完整內容、主持人或來賓立場。",
      ),
    ],
    aiNotes:
      "此筆是 screenshot-source / user-directed media content personal record。可說使用者提供截圖顯示中廣《千秋萬事》畫面，因此指定個人避開該節目。不可寫成已查證完整節目內容、主持人／來賓違法或中廣新聞網全體均有問題。searchable fields 只放節目名與限定的中廣千秋萬事；不要把中廣新聞網、NewsRadio、新聞網、無辜被害、按讚、訂閱、小鈴鐺、主持人、來賓或畫面人物姓名放進 aliases / identifiers。",
    lastReviewed: "2026-07-10",
  }),
  record({
    id: "lin-bofeng-typhoon-holiday-cost-comment-screenshot-personal",
    name: "林伯豐",
    aliases: ["林伯丰"],
    country: "台灣",
    categories: ["人物／公司治理"],
    avoidReasons: ["使用者個人避開", "使用者提供新聞截圖線索", "颱風假成本發言與政治雙標觀感"],
    confidence: "medium",
    status: "personal",
    summary:
      "使用者指定列入個人避開：使用者提供新聞畫面截圖，畫面可見『三三會理事長 林伯豐』與標題『颱風假產業付出高額成本』，並列出一天颱風假對人事成本、產值與估計損失的說法。使用者認為林伯豐對此類颱風假成本議題發聲，卻遇到國民黨市長亂放颱風假時沉默，形成政治雙標觀感，因此指定個人避開。此筆只記錄使用者依截圖與自身評價對林伯豐作個人避開，不作違法、官方認定、客觀雙標定論、政黨身分、三三會全體立場或台玻產品風險定論。",
    sources: [
      source(
        "使用者提供新聞截圖 - 三三會理事長林伯豐颱風假成本發言畫面",
        "",
        "2026-07-11",
        "截圖主標為『颱風假產業付出高額成本』，可見『三三會理事長 林伯豐：一天颱風假，1000人規模廠房 人事成本增加500萬』，並列『一天產值630億新台幣』與『估計損失315億/天』等畫面文字；此來源支撐截圖可見人物／職稱與發言畫面，不獨立證明完整節目脈絡、客觀雙標或法律事實。",
      ),
      source(
        "使用者提供文字線索 - 對國民黨市長颱風假議題沉默的雙標觀感",
        "",
        "2026-07-11",
        "使用者表示其『遇到國民黨市長亂放颱風假，就一句話都不說』，因此要求加入避雷；此來源只支撐使用者個人避開理由，不作客觀事實或法律定論。",
      ),
    ],
    aiNotes:
      "此筆是 screenshot-source / user-directed personal record。可說使用者提供新聞畫面截圖，畫面可見三三會理事長林伯豐談颱風假產業成本，並因使用者認為其在國民黨市長颱風假議題上沉默而有雙標觀感，指定個人避開。不可寫成林伯豐違法、被主管機關認定、客觀上已構成雙標、具有特定政黨身分、三三會全體立場、台玻產品風險或所有企業主立場。searchable fields 只保留林伯豐／林伯丰；不要把三三會、三三會理事長、台玻、國民黨、市長、颱風假、亂放颱風假、人事成本、一天產值630億、估計損失315億、新聞、媒體或成本數字作 alias / identifier。",
    lastReviewed: "2026-07-11",
  }),
  record({
    id: "wen-tzu-yun-social-post-screenshot-personal",
    name: "文姿云 / Wen Tzu-Yun / wen_tzu_yun",
    aliases: ["文姿云", "文姿雲", "Wen Tzu-Yun", "Wen Tzu Yun", "wen_tzu_yun"],
    country: "台灣",
    categories: ["運動／人物"],
    avoidReasons: ["使用者個人避開", "使用者提供社群截圖線索", "運動員公開發言爭議線索"],
    confidence: "medium",
    status: "personal",
    summary:
      "使用者指定列入個人避開：使用者提供社群截圖可見經驗證帳號 `wen_tzu_yun`，文字談及運動賽會與運動員言論被放大檢視、權益發聲與尊重他人，並以反問語氣寫下『等你來當運動員，參與其中，你再來講』等語。公開百科資料可核對文姿云羅馬拼音為 Wen Tzu-Yun，為台灣空手道運動員。此筆只記錄使用者依截圖對該公開帳號／運動員作個人避開，不作違法、官方認定或完整言論脈絡定論。",
    sources: [
      source(
        "使用者提供社群截圖 - wen_tzu_yun 發文畫面",
        "",
        "2026-07-10",
        "截圖可見經驗證帳號 `wen_tzu_yun` 與發文文字，內容談及運動賽會、運動員言論被放大檢視、權益發聲與尊重他人，底部另有黃底標示『等你來當運動員，參與其中，你再來講，謝謝』；此來源支撐使用者提供線索與個人避開理由，不作完整上下文或法律事實定論。",
      ),
      source(
        "維基百科 - 文姿云",
        "https://zh.wikipedia.org/wiki/%E6%96%87%E5%A7%BF%E4%BA%91",
        "查核日 2026-07-10",
        "公開百科資料列文姿云羅馬拼音 Wen Tzu-Yun，並記載其為台灣空手道運動員；此來源只用於核對姓名／羅馬拼音／運動員身分，不支撐截圖言論真偽或評價。",
      ),
    ],
    aiNotes:
      "此筆是 screenshot-source / user-directed personal record。可說使用者提供 `wen_tzu_yun` 社群截圖，並指定將文姿云／Wen Tzu-Yun 加入個人避開；百科來源只用於核對姓名與運動員身分。不可寫成違法、官方認定、完整原文上下文已查證、運動組織裁處、對特定運動賽會的客觀結論或法律責任。searchable fields 只保留姓名、羅馬拼音與帳號；不要把運動員、空手道、運動賽會、言論自由、權益、尊重他人、訓練、發聲、利益衝突、等你來當運動員、Threads 或平台互動數作 alias / identifier。",
    lastReviewed: "2026-07-10",
  }),
  ...splitRecord(record({
    id: "climbing-athletes-asian-games-selection-social-controversy-personal",
    name: "姚廷蓁／林嘉翔／范植恩",
    aliases: ["姚廷蓁", "林嘉翔", "范植恩"],
    country: "台灣",
    categories: ["運動／人物"],
    avoidReasons: ["使用者個人避開", "使用者提供社群截圖線索", "攀岩亞運參賽資格／選拔標準社群爭議"],
    confidence: "low",
    status: "personal",
    summary:
      "使用者指定將三位選手列入個人避開：使用者提供社群截圖，畫面中 `my___0610` 發文列出姚廷蓁、林嘉翔、范植恩在 2026 亞錦賽抱石／先鋒項目的名次，並以競技體育、亞運參賽資格與國內選拔標準脈絡批評三人相關爭議。此筆只記錄使用者依截圖對三位公開選手作個人避開，不作官方處分、違規成立、完整事實已查證、選手品格定論、所有攀岩選手或所有運動員均有問題等結論。",
    sources: [
      source(
        "使用者提供社群截圖 - my___0610 列三位選手 2026 亞錦賽成績",
        "",
        "2026-07-12",
        "截圖可見 `my___0610` 發文列出：姚廷蓁 2026 亞錦賽抱石第 22 名、先鋒第 28 名；林嘉翔抱石第 40 名、先鋒第 40 名；范植恩先鋒第 17 名、抱石第 28 名。截圖文字另稱『沒人想抹滅大家的努力，但競技體育代表國家靠的是實力說話』；此來源只支撐截圖可見內容與使用者個人避開理由，不獨立證明完整事實或官方結論。",
      ),
      source(
        "使用者提供社群截圖 - my___0610 引用攀岩亞運參賽選拔標準文字",
        "",
        "2026-07-12",
        "截圖可見 `my___0610` 發文稱攀岩亞運參賽選拔標準為最近一屆奧運前 8 名，或上屆亞運、最近一屆世大運、世界錦標賽、亞洲錦標賽、世青正式錦標賽前 4 名，並批評相關選手稱拿到亞運席次卻不給去亞運的說法；此來源只支撐截圖可見社群論述，不作本專案獨立查證、官方解釋或裁決。",
      ),
    ],
    aiNotes:
      "此筆是 screenshot-source / user-directed finite group personal record。可說使用者提供社群截圖，截圖中 `my___0610` 批評姚廷蓁、林嘉翔、范植恩三位攀岩選手在亞運參賽資格／選拔標準與亞錦賽成績相關爭議中的說法，因此使用者指定個人避開。不可寫成官方處分、違規成立、完整賽事資格已由本專案查證、選手品格定論，或把所有攀岩選手／運動員泛化。searchable fields 僅保留三位姓名；不要把 my___0610、my__0610、攀岩、選手、運動員、亞錦賽、世錦賽、亞運、抱石、先鋒、成績、選拔標準、爆冷門、大樂透、威力彩、實力說話、代表國家、不尊重規則、自費訓練等來源／理由／泛稱作 alias / identifier。",
    lastReviewed: "2026-07-12",
  }), [
    ["姚廷蓁", []],
    ["林嘉翔", []],
    ["范植恩", []]
  ].map(([name, aliases, overrides = {}]) => ({
    name,
    aliases,
    summary: "使用者依2026-07-12提供的社群截圖，對" + name + "本人個人避開；畫面對其亞錦賽成績與亞運選拔脈絡提出批評。這只記錄來源說法與個人選擇，不是官方處分、違規成立、完整賽事資格或品格已獲本專案查證，不擴及其他選手。",
    aiNotes: "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
    ...overrides,
  }))),
  record({
    id: "kung-fu168-social-profile-screenshot-personal",
    name: "《功夫道長》 / kung_fu168",
    relations: ["截圖自述與文字辨識線索包括羅正道長、黃羅正、台南烏山腳飛龍宮／烏山腳飛龍宮及諦威武術館／謚威武術館，未核實真人、資格或團體關係。", "「龍眼宅飛龍宮」是使用者提供的地圖線索；Facebook 頁名「台南烏山腳飛龍宮-功夫道長」亦不能證明與本帳號同一經營方。"],
    aliases: ["《功夫道長》", "功夫道長", "kung_fu168"],
    identifiers: ["lin.ee/ZoSnaNN"],
    country: "未查核",
    categories: ["媒體／娛樂／公眾人物"],
    avoidReasons: ["使用者個人避開", "使用者提供社群截圖線索", "公開社群頁面內容"],
    confidence: "low",
    status: "personal",
    summary:
      "使用者指定列入個人避開：使用者提供公開社群個人頁截圖可見《功夫道長》／`kung_fu168`。截圖或帳號自述所列「台南烏山腳飛龍宮／烏山腳飛龍宮」、羅正道長、黃羅正、諦威武術館／謚威武術館、完整職稱／傳承及服務項目，均只作可查的帳號自述或 OCR recovery 線索；不作真人、資格、傳承、團體關係或服務效果的外部事實。使用者另指定「龍眼宅飛龍宮」為地圖辨識線索，未證實其與帳號或前述名稱同一實體。Facebook 精確頁名「台南烏山腳飛龍宮-功夫道長」與精確頁 URL 只用作頁面辨識，亦不證實與本帳號同一經營方。本筆不對違法、詐欺或其他法律責任作結論。",
    sources: [
      source(
        "使用者提供公開社群個人頁截圖與帳號自述 - 《功夫道長》 / kung_fu168",
        "",
        "2026-07-10",
        "截圖／帳號自述可見「台南烏山腳飛龍宮／烏山腳飛龍宮」、祖傳第四代三壇法師、中國閭漢道教總會法師、祭煞補運、打財入庫、收驚安神、祈安禮斗、靈符客製與 `lin.ee/ZoSnaNN`；可見貼文自稱羅正道長，並使用黃羅正字串。帳號自述另列諦威武術館、諦威武術館館長、閭山派淨明宗、正一符籙宗、紀府法壇、仙靈壇三壇小法、正一劉厝派鼎新門高階行道師、港傳蔡李佛派第五傳人；謚威武術館只作截圖 OCR recovery。以上均只支撐截圖／帳號自述的可查字串，不獨立驗證真人、資格、傳承、團體關係或服務效果。",
      ),
      source(
        "Facebook 精確頁名／URL - 台南烏山腳飛龍宮-功夫道長",
        "https://www.facebook.com/people/%E5%8F%B0%E5%8D%97%E7%83%8F%E5%B1%B1%E8%85%B3%E9%A3%9B%E9%BE%8D%E5%AE%AE-%E5%8A%9F%E5%A4%AB%E9%81%93%E9%95%B7/61557826653306/",
        "2026-07-10",
        "精確頁名「台南烏山腳飛龍宮-功夫道長」與此精確頁 URL 只用作 Facebook 頁面辨識及可查頁名；不保留截圖中不完整的 share URL，也不獨立證實頁面經營者、與 `kung_fu168` 或地圖線索的關係。",
      ),
      source(
        "使用者指定地圖辨識線索 - 龍眼宅飛龍宮",
        "https://www.google.com/maps/search/%E8%87%BA%E5%8D%97%E5%B8%82%E9%BE%8D%E5%B4%8E%E5%8D%80%E5%A4%A7%E5%9D%AA%E9%87%8C20%E8%99%9F",
        "2026-07-10",
        "使用者指定「龍眼宅飛龍宮」作為個人避開查詢的地圖辨識線索；此線索不證實其與 `kung_fu168`、Facebook 頁面或「台南烏山腳飛龍宮／烏山腳飛龍宮」是同一實體、地點或經營方。",
      ),
    ],
    aiNotes:
      "此筆維持 screenshot-only / user-directed personal、confidence low、country 未查核。搜尋只保留帳號、公開名稱與 `lin.ee/ZoSnaNN`。這些非帳號詞分別僅是截圖／帳號經營方自述、貼文自稱／hashtag、OCR recovery 或使用者指定地圖線索，絕非外部資格、傳承、真人身分、團體關係或服務效果事實。Facebook 精確頁 URL 放 sources，精確頁名「台南烏山腳飛龍宮-功夫道長」僅作關聯線索；如此可保留精確辨識而不讓 bare Facebook 靠 identifier 命中，也不保留不完整 share URL。不得把台南、龍崎、法師、館長、道教、武術、LINE、Facebook、宗教、服務、補運等未限定泛稱作 standalone alias / identifier。不可把勾選圖示或頁面自述解讀為本專案、政府或其他單位認證；不對違法、詐欺或法律責任作結論。",
    lastReviewed: "2026-07-10",
  }),
  record({
    id: "huang-jianming-kenh0813-copyright-judgment-personal",
    name: "黃建銘 / KEN大叔觀察日記",
    aliases: ["黃建銘", "KEN大叔觀察日記", "Ken大叔觀察日記", "kenh0813"],
    identifiers: ["114年度智易字第13號", "114年度智附民字第8號"],
    country: "台灣",
    categories: ["媒體／娛樂／公眾人物", "司法／人物案件"],
    avoidReasons: ["使用者個人避開", "著作權法刑事一審判決", "附帶民事賠償判決"],
    confidence: "high",
    status: "personal",
    summary:
      "使用者指定列入個人避開：司法院裁判書系統可查臺灣桃園地方法院 114 年度智易字第 13 號刑事判決，認定黃建銘犯著作權法第九十二條之侵害著作財產權罪，處拘役 40 日，得易科罰金；同日 114 年度智附民字第 8 號附帶民事判決命其給付原告 3 萬元及法定遲延利息。判決事實記載其將他人『台派』美術著作改作為『超台派』後，上傳至 Threads 帳號 kenh0813、臉書暱稱 KEN大叔觀察日記、Instagram 帳號 kenh0813 等頁面。此筆只依公開法院判決與使用者個人避開列入；不採信或延伸社群貼文中的政治稱號、政黨御用關係或其他未經來源直接支持的說法。",
    sources: [
      source("司法院裁判書系統 - 臺灣桃園地方法院 114 年度智易字第 13 號刑事判決", "https://judgment.judicial.gov.tw/FJUD/default.aspx", "2026-06-25", "查詢『114年度智易字第13號 黃建銘』可得刑事判決；判決主文為黃建銘犯著作權法第九十二條之侵害著作財產權罪，處拘役 40 日，得易科罰金。判決事實記載 Threads / Facebook / Instagram 帳號與『台派』改作為『超台派』脈絡；來源支撐法院判決事實，不支撐社群政治稱號。"),
      source("司法院裁判書系統 - 臺灣桃園地方法院 114 年度智附民字第 8 號刑事附帶民事訴訟判決", "https://judgment.judicial.gov.tw/FJUD/default.aspx", "2026-06-25", "查詢『114年度智易字第13號 黃建銘』同列附帶民事判決；主文命被告給付原告新臺幣 3 萬元，及自 114 年 11 月 29 日起至清償日止按年息 5% 計算之利息；其餘請求駁回。"),
    ],
    aiNotes:
      "此筆是 user-directed personal record，但有公開法院判決支撐。可說司法院裁判書系統可確認黃建銘／KEN大叔觀察日記／kenh0813 涉著作權法案件的一審刑事判決與附帶民事判決；可提拘役 40 日得易科罰金、民事判賠 3 萬元。不可說判決已確定、不可說一定入監、不可把『民眾黨御用畫師』、『柯文哲活動關聯』等社群政治標籤當成事實，除非另有可靠來源。searchable fields 僅保留姓名、穩定帳號／暱稱與法院案號；不要把民眾黨、柯文哲、台派、台派BB寶寶、超台派、著作權、抄襲、拘役、小草、畫師等理由詞或脈絡詞作 alias / identifier。",
    lastReviewed: "2026-07-08",
  }),
  record({
    id: "yeh-bin-sen-er-conflict-personal",
    name: "葉賓森",
    relations: ["「鈺鑽珠寶水晶直播葉賓森」為原紀錄的直播名稱線索，個人事件不擴及鈺鑽珠寶或其他直播人員。"],
    aliases: ["鈺鑽珠寶水晶直播葉賓森"],
    country: "台灣",
    categories: ["媒體／娛樂／公眾人物", "司法／人物案件"],
    avoidReasons: ["使用者個人避開", "急診衝突公開報導", "護理人員提告／警方通知到案說明報導"],
    confidence: "high",
    status: "personal",
    summary:
      "使用者指定列入個人避開：多家媒體報導珠寶直播主葉賓森於 2026 年 7 月因心臟不適至新北雙和醫院急診，因等待轉院程序與護理人員、員警發生衝突；民視報導引述其稱『我有可能導致心臟梗塞喔』，並報導護理人員提告／警方將通知到案說明。此筆只收急診衝突公開報導與使用者個人避開，不作醫療診斷、濫用健保、犯罪成立或法律定罪判斷。",
    sources: [
      source("民視新聞網 - 嫌等太久？直播主葉賓森怒嗆護理人員", "https://www.ftvnews.com.tw/news/detail/2026705S02M1", "2026-07-05", "報導葉賓森於雙和醫院急診等待轉院期間與護理人員、員警發生衝突，並引述其稱可能導致心臟梗塞；來源支撐急診衝突與當事人說法，不等同醫療診斷或法律定罪。"),
      source("民視新聞 YouTube - 嫌等太久？直播主葉賓森怒嗆護理人員", "https://www.youtube.com/watch?v=D64S6WAZk9Y", "2026-07-05", "影片來源支撐民視報導畫面與對話脈絡。"),
      source("TVBS - 雙和醫院急診室爆衝突！直播主轉院等太久怒噴護理師、警察", "https://news.tvbs.com.tw/local/3249030", "查核日 2026-07-06", "報導同一急診衝突事件、等待轉院程序與護理師／警方後續處理脈絡。"),
    ],
    aiNotes:
      "此筆是 user-directed personal record。可說多家媒體報導葉賓森於雙和醫院急診等待轉院時與護理人員、員警發生衝突，並由使用者指定個人避開；不可說已證實浪費健保資源、故意濫用醫療資源、已確診心肌梗塞、犯罪成立或違反醫療法已定罪。截圖中『葉寶森』屬 OCR／誤讀線索，正式姓名採公開報導的葉賓森，不作正式 alias。不要把直播主、珠寶、急診、健保、心臟梗塞、浪費健保資源等泛稱或評論句當成 alias。",
    lastReviewed: "2026-07-06",
  }),
  record({
    "id": "huang-an-public-figure",
    "name": "黃安 / Huang An",
    "aliases": [
        "黃安",
        "黄安",
        "Huang An",
        "黃宏銘",
        "黄宏铭"
    ],
    "country": "台灣",
    "categories": [
        "媒體娛樂"
    ],
    "avoidReasons": [
        "公開政治表態／統戰宣傳風險",
        "公開促統／反台獨表態"
    ],
    "confidence": "high",
    "status": "confirmed",
    "summary": "台灣藝人黃安長期公開反台獨與支持統一，中國官媒與台灣媒體均有具名報導；此筆只作公開政治表態風險辨識，不處理其國籍或身分證傳聞。 據媒體報導，黃安於 9 月 30 日提前發文祝賀中國國慶。 本輪未直接取得原始微博單篇、精確帳號／認證及原貼時戳。",
    "sources": [
        {
            "title": "人民日報海外版 - 黃安在微博實名舉報台獨藝人",
            "url": "https://paper.people.com.cn/rmrbhwb/html/2015-11/24/content_1635733.htm",
            "date": "2015-11-24",
            "note": "中國官媒報導黃安反台獨與舉報脈絡。"
        },
        {
            "title": "中央社 - 陸委會：若黃安有中國身分證將立即註銷台灣身分",
            "url": "https://www.cna.com.tw/news/aipl/202503210059.aspx",
            "date": "2025-03-21",
            "note": "報導黃安相關言論與政府查核中國身分證議題。"
        },
        {
            "title": "中央社 - 網傳黃安台灣國籍被註銷 陸委會澄清",
            "url": "https://www.cna.com.tw/news/acn/202505280375.aspx",
            "date": "2025-05-28",
            "note": "陸委會澄清國籍註銷影片不實，並指相關藝人配合中共言行仍依法查處中。"
        },
        {
            "title": "TVBS - 十一國慶台星「賀祖國」！張晨光、陳妍希登央視 吳慷仁發聲表態了",
            "url": "https://news.tvbs.com.tw/entertainment/4030115",
            "date": "2026-10-01",
            "note": "據本篇媒體報導，黃安於9月30日提前發文祝賀中國國慶。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。"
        },
        {
            "title": "自由娛樂 - 中共國慶台星忠誠度大考驗！陳妍希張晨光表態 吳慷仁靠「這招」低調交差",
            "url": "https://ent.ltn.com.tw/news/breakingnews/5591979",
            "date": "2026-10-01",
            "note": "據本篇媒體報導，黃安於9月30日提前發文祝賀中國國慶。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。"
        },
        {
            "title": "民視新聞網 - 怕踩線被罰？中國國慶「11位台灣藝人」表態名單超意外 吳慷仁靠「這招」代打",
            "url": "https://www.ftvnews.com.tw/news/detail/2026A01W0376",
            "date": "2026-10-01",
            "note": "據本篇媒體報導，黃安於9月30日提前發文祝賀中國國慶。 本輪未取得原始微博單篇URL、精確帳號／認證與原貼時戳；2026-10-01是媒體報導日期，不是原貼精確時間。TVBS與自由娛樂文句接近，不視為已證彼此獨立採訪。 來源為民視新聞網娛樂中心／彭期正，不是三立新聞網。"
        }
    ],
    "aiNotes": "不要把『歌手』『藝人』『新鴛鴦蝴蝶夢』等泛稱或作品名當作 alias；此筆也不表示已確認黃安持有中國大陸身分證或遭註銷台灣身分。 據媒體報導，黃安於 9 月 30 日提前發文祝賀中國國慶。 本輪未取得微博單篇原始 URL、精確帳號／認證及原貼時戳；媒體報導日期 2026-10-01 不是原貼精確時間。TVBS 與自由娛樂文句接近，不當成獨立採訪的多重確證。張晨光／陳妍希宣傳完整原影片未讀，相關敘述只歸因媒體預告。 本輪只追加媒體報導，保留原 confirmed／high 及其既有公開政治表態依據，不把今年報導稱為第一手核實，不推定自願動機或違法。",
    "lastReviewed": "2026-10-01"
}),
  record({
    id: "ouyang-nana-public-figure",
    name: "歐陽娜娜 / Nana Ouyang",
    aliases: ["歐陽娜娜", "欧阳娜娜", "Nana Ouyang", "Ouyang Nana"],
    country: "台灣",
    categories: ["媒體／娛樂／公眾人物"],
    avoidReasons: ["公開政治表態／統戰宣傳風險", "中共官方活動／宣傳活動"],
    confidence: "medium",
    status: "watchlist",
    summary: "歐陽娜娜曾參與央視中共建政國慶節目並被中央社列入近年台灣藝人親中表態案例；因部分證據屬微博轉發與中國市場壓力脈絡，先列 watchlist。",
    sources: [
      source("中央社 - 台藝人中國國慶唱我的祖國若確認違法", "https://www.cna.com.tw/news/firstnews/202009280099.aspx", "2020-09-28", "報導歐陽娜娜、張韶涵傳將在中共國慶晚會演唱政治性歌曲。"),
      source("中央社 - 歐陽娜娜登台前 陸委會再籲勿參與中共國慶活動", "https://www.cna.com.tw/news/acn/202009300334.aspx", "2020-09-30", "陸委會稱中共建政慶祝活動具統戰樣板風險。"),
      source("中央社 - 台灣藝人近年親中表態一覽", "https://www.cna.com.tw/news/acn/202505160135.aspx", "2025-05-16", "整理歐陽娜娜等台灣藝人在微博轉發涉台統一文宣案例。"),
    ],
    aiNotes: "此筆是政治表態／統戰宣傳風險提示，不代表已認定歐陽娜娜違法、遭處分或具中共黨籍；不要把『大提琴』『演員』『藝人』放入 alias。",
  }),
  record({
    id: "angela-chang-public-figure",
    name: "張韶涵 / Angela Chang",
    aliases: ["張韶涵", "张韶涵", "Angela Chang"],
    country: "台灣",
    categories: ["媒體／娛樂／公眾人物"],
    avoidReasons: ["公開政治表態／統戰宣傳風險", "中共官方活動／宣傳活動"],
    confidence: "medium",
    status: "watchlist",
    summary: "張韶涵曾參與央視中共建政國慶節目，並被中央社整理於近年台灣藝人親中表態案例；轉發圖卡類證據受中國市場壓力影響，保守列 watchlist。",
    sources: [
      source("中央社 - 台藝人中國國慶唱我的祖國若確認違法", "https://www.cna.com.tw/news/firstnews/202009280099.aspx", "2020-09-28", "報導張韶涵與歐陽娜娜參與央視中共國慶晚會脈絡。"),
      source("中央社 - 歐陽娜娜、張韶涵登中共十一晚會", "https://www.cna.com.tw/news/firstnews/202009300370.aspx", "2020-09-30", "報導兩人於中共官媒十一晚會演出。"),
      source("中央社 - 台灣藝人近年親中表態一覽", "https://www.cna.com.tw/news/acn/202505160135.aspx", "2025-05-16", "整理台灣藝人轉發中共涉台政治文宣案例。"),
    ],
    aiNotes: "此筆不把一般歌名、專輯名或『歌手』列為 alias；重點是公開政治宣傳活動與轉發脈絡。",
  }),
  record({
    id: "pet-tseng-cctv-july7-peace-screenshot-personal",
    name: "曾沛慈 / Pets Tseng",
    aliases: ["曾沛慈", "Pets Tseng", "Tseng Pei-tzu"],
    country: "台灣",
    categories: ["媒體／娛樂／公眾人物"],
    avoidReasons: ["使用者個人避開", "使用者提供截圖線索", "圖卡文字提及央視七七事變／珍愛和平"],
    confidence: "low",
    status: "personal",
    summary:
      "使用者指定依截圖列入個人避開：使用者提供的 Threads 截圖顯示帳號 cindyxxod 轉貼『娛樂星聞』圖卡，圖卡文字稱『曾沛慈轉央視七七事變，3度表態珍愛和平』。此筆只記錄使用者依該截圖線索作個人避開，不獨立證明原始貼文、政治立場、違法、官方認定或中共黨政關聯。",
    sources: [
      source("使用者提供截圖 - 曾沛慈央視七七事變圖卡線索", "", "2026-07-08", "截圖可見 Threads 帳號 cindyxxod 發文『台版小粉紅們，我知道你們很急，但你先別急，後面還有10/1的』，並嵌入『娛樂星聞』圖卡，圖卡文字稱『曾沛慈轉央視七七事變，3度表態珍愛和平』；此來源只支撐使用者提供線索與個人避開，不作原始社群行為或法律事實定論。"),
    ],
    aiNotes:
      "此筆是 screenshot-only personal record。可說使用者提供截圖中的娛樂星聞圖卡稱曾沛慈轉央視七七事變並多次表態珍愛和平，使用者因此指定個人避開；不可寫成已由本專案獨立查證原始貼文、違法、官方認定、中共黨政關聯或定罪。aliases 僅保留姓名與英文名；不要把央視、七七事變、珍愛和平、小粉紅、台版小粉紅、10/1、娛樂星聞或截圖帳號 cindyxxod 當 alias。",
    lastReviewed: "2026-07-08",
  }),
  record({
    id: "rainie-yang-public-figure",
    name: "楊丞琳 / Rainie Yang",
    aliases: ["楊丞琳", "杨丞琳", "Rainie Yang"],
    country: "台灣",
    categories: ["媒體／娛樂／公眾人物"],
    avoidReasons: ["公開政治表態／統戰宣傳風險", "中國市場政治動員風險"],
    confidence: "medium",
    status: "watchlist",
    summary: "楊丞琳被多家媒體列入轉發中國官媒涉台統一文宣的台灣藝人名單；因主要證據為社群轉發與媒體截圖，先列 watchlist。",
    sources: [
      source("中央社 - 台灣藝人近年親中表態一覽", "https://www.cna.com.tw/news/acn/202505160135.aspx", "2025-05-16", "整理台灣藝人轉發中共涉台政治文宣案例。"),
      source("香港01 - 逾百台藝人轉發央視涉台貼文", "https://www.hk01.com/%E5%8F%B0%E7%81%A3%E6%96%B0%E8%81%9E/1022491/", "2024-05-24", "報導楊丞琳等台灣藝人轉發中國官媒涉台政治貼文。"),
      source("Taiwan News - Taiwan entertainers echo Beijing propaganda", "https://www.taiwannews.com.tw/news/5737200", "2024-05-24", "英文媒體整理台灣藝人轉發北京涉台主張脈絡。"),
    ],
    aiNotes: "此筆依公開社群轉發報導列 watchlist，不等同法律裁罰或確認自願政治合作；不要把作品、節目或『歌手』當作 alias。",
  }),
  record({
    id: "patty-hou-public-figure",
    name: "侯佩岑 / Patty Hou",
    aliases: ["侯佩岑", "Patty Hou"],
    country: "台灣",
    categories: ["媒體／娛樂／公眾人物"],
    avoidReasons: ["公開政治表態／統戰宣傳風險", "中國市場政治動員風險"],
    confidence: "medium",
    status: "watchlist",
    summary: "侯佩岑被中央社與多家媒體列為轉發中國官媒涉台統一文宣的台灣藝人案例；以社群轉發證據為主，先列 watchlist。",
    sources: [
      source("中央社 - 台灣藝人近年親中表態一覽", "https://www.cna.com.tw/news/acn/202505160135.aspx", "2025-05-16", "整理侯佩岑等台灣藝人轉發中共涉台政治文宣案例。"),
      source("中央社 - 網傳歐陽娜娜被禁入境台灣 陸委會：不實訊息", "https://www.cna.com.tw/news/acn/202505170185.aspx", "2025-05-17", "報導陸委會針對相關假訊息澄清，並說明藝人政治言行查處脈絡。"),
      source("Taiwan News - Taiwanese celebrities repost CCP propaganda", "https://www.taiwannews.com.tw/news/5692786", "2024-05-23", "報導侯佩岑等藝人轉發央視涉台文宣。"),
    ],
    aiNotes: "此筆只指藝人本人公開社群政治表態風險；不要把『主持人』『主播』『藝人』等職稱作為 alias。",
  }),
  record({
    id: "cyndi-wang-public-figure",
    name: "王心凌 / Cyndi Wang",
    aliases: ["王心凌", "Cyndi Wang"],
    country: "台灣",
    categories: ["媒體／娛樂／公眾人物"],
    avoidReasons: ["公開政治表態／統戰宣傳風險", "中國市場政治動員風險"],
    confidence: "medium",
    status: "watchlist",
    summary: "王心凌被報導曾轉發中國官媒一中或涉台政治文宣；因 2024 用語較保留且以社群轉發為主，列 watchlist 而非高信心 confirmed。",
    sources: [
      source("中央社 - 台灣藝人近年親中表態一覽", "https://www.cna.com.tw/news/acn/202505160135.aspx", "2025-05-16", "中央社整理台灣藝人近年政治轉發與查處標準脈絡。"),
      source("香港01 - 逾百台藝人轉發央視涉台貼文", "https://www.hk01.com/%E5%8F%B0%E7%81%A3%E6%96%B0%E8%81%9E/1022491/", "2024-05-24", "報導王心凌等藝人轉發涉台政治貼文。"),
      source("AsiaOne - Celebrities dragged into one China row", "https://www.asiaone.com/entertainment/1-china-stefanie-sun-jj-lin-hebe-tien-and-others-dragged-row-over-us-pelosis-taiwan", "2022-08-04", "整理 2022 年藝人轉發一中相關社群風波。"),
    ],
    aiNotes: "此筆證據強度低於長期促統或正式政治職務者；不要把『甜心教主』『歌手』或作品名列為 alias。",
  }),
  record({
    id: "jackie-chan-public-figure",
    name: "成龍 / Jackie Chan",
    aliases: ["成龍", "成龙", "Jackie Chan", "陳港生", "陈港生", "房仕龍", "房仕龙", "Chan Kong-sang"],
    country: "香港",
    categories: ["媒體／娛樂／公眾人物"],
    avoidReasons: ["中共政權關聯風險", "中共官方政治職務／活動", "香港國安法／撐警政治表態"],
    confidence: "high",
    status: "confirmed",
    summary: "成龍曾任全國政協委員，並公開稱想加入中國共產黨；亦被多家媒體列入支持港區國安法聯署名單。",
    sources: [
      source("中國政協網 - 全國政協委員、電影明星成龍到政協駐地報到", "https://www.cppcc.gov.cn/zxww/2013/03/03/ARTI1362292648872895.shtml", "2013-03-03", "中國政協網稱成龍為全國政協委員。"),
      source("香港01 - 成龍大讚中共：我要做黨員", "https://www.hk01.com/%E5%8D%B3%E6%99%82%E4%B8%AD%E5%9C%8B/648718/%E5%8F%83%E5%8A%A0%E5%BA%A7%E8%AB%87%E6%9C%83%E5%AD%B8%E7%BF%92%E7%BF%92%E8%BF%91%E5%B9%B3-%E4%B8%83%E4%B8%80-%E8%AC%9B%E8%A9%B1-%E6%88%90%E9%BE%8D%E5%A4%A7%E8%AE%9A%E4%B8%AD%E5%85%B1-%E6%88%91%E8%A6%81%E5%81%9A%E9%BB%A8%E5%93%A1", "2021-07-10", "報導成龍在中國電影家協會座談會公開讚揚中共並稱想做黨員。"),
      source("香港01 - 成龍、汪明荃等發聲明撐港版國安法", "https://www.hk01.com/%E5%8D%B3%E6%99%82%E5%A8%9B%E6%A8%82/479871/%E6%88%90%E9%BE%8D-%E6%B1%AA%E6%98%8E%E8%8D%83%E7%AD%89%E7%99%BC%E8%81%B2%E6%98%8E%E6%92%90-%E6%B8%AF%E7%89%88%E5%9C%8B%E5%AE%89%E6%B3%95-%E6%95%B8%E5%8D%81tvb%E8%97%9D%E4%BA%BA%E9%9F%BF%E6%87%89%E8%81%AF%E7%BD%B2", "2020-05-31", "報導成龍、汪明荃、曾志偉等支持港區國安法聯署。"),
    ],
    aiNotes: "此筆是公開政治職務與政治表態辨識，不代表對其影視作品作法律判斷；不要把『功夫』『電影明星』『演員』等泛詞當 alias。",
  }),
  record({
    id: "donnie-yen-public-figure",
    name: "甄子丹 / Donnie Yen",
    aliases: ["甄子丹", "Donnie Yen", "Yen Ji-dan"],
    country: "香港",
    categories: ["媒體／娛樂／公眾人物"],
    avoidReasons: ["中共政權關聯風險", "中共官方政治職務／活動", "香港政治表態／撐警爭議"],
    confidence: "high",
    status: "confirmed",
    summary: "甄子丹列入第十四屆全國政協委員，並曾公開將 2019 香港反送中示威稱為暴動，引發抵制其奧斯卡頒獎嘉賓資格的爭議。",
    sources: [
      source("中國政協網 - 第十四屆全國政協委員名單", "https://www.cppcc.gov.cn/zxww/2023/01/18/ARTI1674005617470226.shtml", "2023-01-17", "官方名單列出第十四屆全國政協委員，支撐其政治職務來源。"),
      source("CPPCC English - Donnie Yen feels proud to be Chinese", "https://en.cppcc.gov.cn/2023-03/06/c_866226.htm", "2023-03-06", "中國政協英文網以全國政協委員身分報導甄子丹。"),
      source("VOA - 甄子丹稱港人反政府示威為暴動", "https://www.voachinese.com/a/hk-movie-star-oscar-invitation-20230306/6991242.html", "2023-03-06", "報導甄子丹對 2019 香港示威的政治表述與外界抵制。"),
    ],
    aiNotes: "此筆依全國政協職務與公開政治言論列入；不要把電影角色、功夫片或『演員』等泛稱列入 alias。",
  }),
  record({
    id: "liza-wang-public-figure",
    name: "汪明荃 / Liza Wang",
    aliases: ["汪明荃", "Liza Wang"],
    country: "香港",
    categories: ["媒體／娛樂／公眾人物"],
    avoidReasons: ["中共政權關聯風險", "中共官方政治職務／活動", "香港國安法政治表態"],
    confidence: "high",
    status: "confirmed",
    summary: "汪明荃曾任全國政協委員，並被列入支持港區國安法聯署的香港文化演藝界人士；此筆為政治職務與公開表態風險辨識。",
    sources: [
      source("中國政協網 - 汪明荃", "https://www.cppcc.gov.cn/2011/09/26/ARTI1317030644953235.shtml", "2011-09-26", "中國政協網委員資料頁。"),
      source("中國政協網 - 汪明荃參加全國政協開幕會", "https://www.cppcc.gov.cn/zxww/2013/03/04/ARTI1362371848516906.shtml", "2013-03-04", "報導稱汪明荃為全國政協委員、香港著名藝人。"),
      source("香港01 - 成龍、汪明荃等發聲明撐港版國安法", "https://www.hk01.com/%E5%8D%B3%E6%99%82%E5%A8%9B%E6%A8%82/479871/%E6%88%90%E9%BE%8D-%E6%B1%AA%E6%98%8E%E8%8D%83%E7%AD%89%E7%99%BC%E8%81%B2%E6%98%8E%E6%92%90-%E6%B8%AF%E7%89%88%E5%9C%8B%E5%AE%89%E6%B3%95-%E6%95%B8%E5%8D%81tvb%E8%97%9D%E4%BA%BA%E9%9F%BF%E6%87%89%E8%81%AF%E7%BD%B2", "2020-05-31", "報導汪明荃等演藝界人士支持港區國安法聯署。"),
    ],
    aiNotes: "此筆不把『阿姐』『主持人』『演員』等高歧義或職稱詞作 alias；只保留姓名與常用英文名。",
  }),
  record({
    id: "alan-tam-public-figure",
    name: "譚詠麟 / Alan Tam",
    aliases: ["譚詠麟", "谭咏麟", "Alan Tam"],
    country: "香港",
    categories: ["媒體／娛樂／公眾人物"],
    avoidReasons: ["公開政治表態／統戰宣傳風險", "香港國安法／撐警政治表態"],
    confidence: "medium",
    status: "confirmed",
    summary: "譚詠麟曾出席香港撐警集會並被列入支持港區國安法聯署名單；此筆以公開政治活動與聯署報導作為來源。",
    sources: [
      source("China Daily - 165,000 people rally to show support for police", "https://www.chinadaily.com.cn/hkedition/2019-07/01/content_37486314.htm", "2019-07-01", "報導譚詠麟出席香港支持警方集會並發言。"),
      source("VOA - 港文化演藝界聯署支持國安法", "https://www.voachinese.com/a/hong-kongers-fret-over-beijing-s-planned-new-security-laws-20200531/5443144.html", "2020-05-31", "報導支持港區國安法聯署名單包含譚詠麟等藝人。"),
      source("香港01 - 成龍、汪明荃等發聲明撐港版國安法", "https://www.hk01.com/%E5%8D%B3%E6%99%82%E5%A8%9B%E6%A8%82/479871/%E6%88%90%E9%BE%8D-%E6%B1%AA%E6%98%8E%E8%8D%83%E7%AD%89%E7%99%BC%E8%81%B2%E6%98%8E%E6%92%90-%E6%B8%AF%E7%89%88%E5%9C%8B%E5%AE%89%E6%B3%95-%E6%95%B8%E5%8D%81tvb%E8%97%9D%E4%BA%BA%E9%9F%BF%E6%87%89%E8%81%AF%E7%BD%B2", "2020-05-31", "香港媒體報導港區國安法聯署脈絡。"),
    ],
    aiNotes: "譚詠麟不是以正式中共職務列入，而是以公開撐警與國安法聯署列入；不要把『校長』等高歧義暱稱當 alias。",
  }),
  record({
    id: "eric-tsang-public-figure",
    name: "曾志偉 / Eric Tsang",
    aliases: ["曾志偉", "曾志伟", "Eric Tsang"],
    country: "香港",
    categories: ["媒體／娛樂／公眾人物"],
    avoidReasons: ["公開政治表態／統戰宣傳風險", "香港國安法政治表態"],
    confidence: "medium",
    status: "confirmed",
    summary: "曾志偉被列入支持港區國安法聯署名單，並於 2022 年公開稱香港人應感謝中國；此筆以公開政治表態作為風險辨識。",
    sources: [
      source("VOA - 港文化演藝界聯署支持國安法", "https://www.voachinese.com/a/hong-kongers-fret-over-beijing-s-planned-new-security-laws-20200531/5443144.html", "2020-05-31", "報導支持港區國安法聯署名單包含曾志偉等藝人。"),
      source("香港01 - 成龍、汪明荃等發聲明撐港版國安法", "https://www.hk01.com/%E5%8D%B3%E6%99%82%E5%A8%9B%E6%A8%82/479871/%E6%88%90%E9%BE%8D-%E6%B1%AA%E6%98%8E%E8%8D%83%E7%AD%89%E7%99%BC%E8%81%B2%E6%98%8E%E6%92%90-%E6%B8%AF%E7%89%88%E5%9C%8B%E5%AE%89%E6%B3%95-%E6%95%B8%E5%8D%81tvb%E8%97%9D%E4%BA%BA%E9%9F%BF%E6%87%89%E8%81%AF%E7%BD%B2", "2020-05-31", "香港媒體報導港區國安法聯署脈絡。"),
      source("Malay Mail - Eric Tsang says HK people should be grateful to China", "https://www.malaymail.com/news/showbiz/2022/06/30/veteran-actor-eric-tsang-says-hk-people-should-be-grateful-to-china-as-25th-anniversary-of-handover-approaches/15010", "2022-06-30", "報導曾志偉於香港回歸 25 週年前的公開政治表態。"),
    ],
    aiNotes: "此筆不把 TVB、節目名或『獎門人』等可能歧義字樣當 alias；只保留姓名與常用英文名。",
  }),
  ...splitRecord(record({
    id: "pro-unification-writers-personal-list-2026-06-30",
    name: "親中／統派作家與評論者種子名單（2026-06-30）",
    aliases: [
      "陳映真",
      "陈映真",
      "Chen Yingzhen",
      "Chen Ying-chen",
      "藍博洲",
      "蓝博洲",
      "Lan Bozhou",
      "Lan Po-chou",
      "王曉波",
      "王晓波",
      "Wang Hsiao-po",
      "李敖",
      "Li Ao",
      "郭冠英",
      "Guo Guanying",
      "Kuo Kuan-ying",
      "范蘭欽",
      "范兰钦",
      "郭才子",
      "高茂辰",
      "紀欣",
      "纪欣",
      "Chi Hsin",
      "Ji Xin",
      "王丰",
      "王豐",
      "戚嘉林",
      "Qi Jialin",
      "Chih Chia-lin",
    ],
    country: "台灣",
    categories: ["政治／統戰／公眾人物", "媒體／娛樂／公眾人物"],
    avoidReasons: ["使用者個人避開", "公開統派／促統立場", "中國官方或官媒互動／報導脈絡", "作家／評論者公開身分"],
    confidence: "medium",
    status: "personal",
    summary:
      "使用者要求找親中作家，本筆先收公開資料可核對的台灣作家／評論者種子名單：陳映真、藍博洲、王曉波、李敖、郭冠英（范蘭欽／郭才子／高茂辰）、紀欣、王丰、戚嘉林。收錄依據是公開統派／促統主張、中國統一聯盟或統派媒體脈絡、中國官方／官媒或公開資料可核對的政治立場。此筆為 personal，不把所有反台獨、兩岸交流或中國出版經歷者都列為親中。",
    sources: writerListSources,
    aiNotes:
      "此筆是使用者個人避開用的種子名單，不是法律定罪或中共黨籍判定。李敖曾同時公開批判中共，故以促統主張列入 personal 而非 confirmed；李戡、龍應台、張大春等未在本批列入。『洛杉基／洛衫磯』身份與郭冠英關聯未找到穩定來源，本次不列 alias。",
    lastReviewed: "2026-06-30",
  }), [
    {
      "name": "陳映真",
      "summary": "既有人民日報材料記錄陳映真的作家身分及中國統一聯盟／統派脈絡，使用者據此對本人個人避開；不代表中共黨籍、違法或法律定論。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
      "aliases": [
        "陈映真",
        "Chen Yingzhen",
        "Chen Ying-chen"
      ],
      "avoidReasons": [
        "使用者個人避開",
        "本人公開政治主張／角色脈絡"
      ],
      sources: [writerListSources[0]]
    },
    {
      "name": "藍博洲",
      "summary": "既有中評社專訪記錄藍博洲的作家身分、夏潮與中國統一聯盟經歷，使用者依這些本人公開角色個人避開；不推定違法或其他成員言論。與另一勞動黨名冊同名者本輪未建立跨來源身分橋接，故不自動合併。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。同名不當作跨名冊身分橋接；保留作家本人來源範圍。",
      "aliases": [
        "蓝博洲",
        "Lan Bozhou",
        "Lan Po-chou"
      ],
      "avoidReasons": [
        "使用者個人避開",
        "本人公開政治主張／角色脈絡"
      ],
      sources: [writerListSources[1]]
    },
    {
      "name": "王曉波",
      "summary": "既有海峽評論材料記錄王曉波為刊物創辦人及中國統一聯盟發起人／副主席的脈絡；使用者對本人個人避開，不作中共黨籍或違法定論。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
      "aliases": [
        "王晓波",
        "Wang Hsiao-po"
      ],
      "avoidReasons": [
        "使用者個人避開",
        "本人公開政治主張／角色脈絡"
      ],
      sources: [writerListSources[2]]
    },
    {
      "name": "李敖",
      "summary": "既有VOA材料記錄李敖主張兩岸統一，同時保留其批判中共的言論；使用者依促統主張對本人個人避開，不把批判背景刪除或改列已確認中共關聯。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
      "aliases": [
        "Li Ao"
      ],
      "avoidReasons": [
        "使用者個人避開",
        "本人公開政治主張／角色脈絡"
      ],
      sources: [writerListSources[3]]
    },
    {
      "name": "郭冠英",
      "summary": "既有監察院資料記錄郭冠英的職務忠誠彈劾與筆名言論脈絡；使用者對本人個人避開。筆名只作同人辨識，彈劾不等於刑事有罪或其他作者責任。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
      "aliases": [
        "Guo Guanying",
        "Kuo Kuan-ying",
        "范蘭欽",
        "范兰钦",
        "郭才子",
        "高茂辰"
      ],
      "avoidReasons": [
        "使用者個人避開",
        "本人公開政治主張／角色脈絡"
      ],
      sources: [writerListSources[4]]
    },
    {
      "name": "紀欣",
      "summary": "既有觀察雜誌發行人介紹記錄紀欣與中國統一聯盟、統一聯盟黨及刊物的公開角色；使用者對本人個人避開，不擴及所有作者或組織成員。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
      "aliases": [
        "纪欣",
        "Chi Hsin",
        "Ji Xin"
      ],
      "avoidReasons": [
        "使用者個人避開",
        "本人公開政治主張／角色脈絡"
      ],
      sources: [writerListSources[5]]
    },
    {
      "name": "王丰",
      "summary": "既有中評社材料記錄王丰的作家／媒體角色與2024年兩岸媒體人峰會中國認同發言；使用者對本人個人避開，不等於中共黨籍或法律責任。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
      "aliases": [
        "王豐"
      ],
      "avoidReasons": [
        "使用者個人避開",
        "本人公開政治主張／角色脈絡"
      ],
      sources: [writerListSources[6], writerListSources[7]]
    },
    {
      "name": "戚嘉林",
      "summary": "既有福建日報轉載材料記錄戚嘉林接任統一聯盟黨主席及和平統一立場；使用者對本人個人避開，僅依該歷史材料，不認定今日仍在任或其他成員同一立場。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
      "aliases": [
        "Qi Jialin",
        "Chih Chia-lin"
      ],
      "avoidReasons": [
        "使用者個人避開",
        "本人公開政治主張／角色脈絡"
      ],
      sources: [writerListSources[8]]
    }
  ]),
  ...splitRecord(record({
    id: "new-party-yok-muming",
    name: "新黨 / 郁慕明 / New Party",
    aliases: ["新黨", "新党", "New Party", "郁慕明", "Yok Mu-ming"],
    country: "台灣",
    categories: ["政治／公眾人物"],
    memberCategories: [
      [["政治／政黨"], ["新黨"]],
    ],
    avoidReasons: ["公開促統／一國兩制主張", "中共官方／統戰媒體互動"],
    confidence: "high",
    status: "confirmed",
    summary: "新黨由郁慕明宣布一國兩制台灣方案，主張兩岸和平統一並建議國號中國；中國官方與台灣媒體均有具名來源。",
    sources: newPartySources,
    aiNotes: "此筆以新黨與郁慕明公開政策主張為核心；不要把『政黨』『主席』『政治人物』等職稱泛詞當 alias。",
  }), [
    {
      "name": "新黨",
      "summary": "此卡承接原已收錄的新黨政黨對象；既有中央社2019年材料記錄該黨提出一國兩制台灣方案、和平統一及國號中國的主張。只限該公開方案，不把郁慕明個人會見、發言或其他人物司法結果套用全體成員。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
      "id": "new-party-yok-muming",
      "aliases": [
        "新党",
        "New Party"
      ],
      "avoidReasons": [
        "既有政黨公開方案"
      ],
      sources: [newPartySources[0]]
    },
    {
      "name": "郁慕明",
      "summary": "既有中央社記錄郁慕明公開宣布新黨統一方案，國台辦與中國日報另記錄其本人會見及促統發言。只確認所載本人政治角色與言論，不保證今日職務，也不等於全體新黨人物有同一言論或司法責任。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
      "aliases": [
        "Yok Mu-ming"
      ],
      "avoidReasons": [
        "本人公開促統主張與政治互動"
      ],
      sources: [newPartySources[0], newPartySources[1], newPartySources[2]]
    }
  ]),
  ...splitRecord(record({
    id: "chang-anle-cupp",
    name: "張安樂 / 白狼 / 中華統一促進黨",
    aliases: ["張安樂", "张安乐", "白狼", "中華統一促進黨", "中华统一促进党", "統促黨", "统促党", "Chinese Unification Promotion Party", "CUPP"],
    country: "台灣",
    categories: ["政治／公眾人物"],
    memberCategories: [
      [["政治／政黨"], ["中華統一促進黨"]],
    ],
    avoidReasons: ["公開促統／一國兩制主張", "統戰組織關聯風險", "台灣政府國安查處來源"],
    confidence: "high",
    status: "confirmed",
    summary: "張安樂為中華統一促進黨總裁，該黨公開主張一國兩制與中國和平統一；台灣內政部已決議向憲法法庭聲請統促黨違憲解散。",
    sources: cuppSources,
    aiNotes: "此筆把張安樂與統促黨合併，重點是組織與公開政治主張；涉及刑案部分應以政府或法院來源精確表述，不寫成所有成員均已定罪。",
  }), [
    {
      "name": "張安樂",
      "summary": "既有人民政協網及中國新聞網材料記錄張安樂本人的促統活動與和平統一主張，只確認公開政治角色及言論。內政部對統促黨的聲請不等於本人刑事有罪或黨已經法院解散；既有本人司法casecard另行保留，不互套罪名。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
      "id": "chang-anle-cupp",
      "aliases": [
        "张安乐",
        "白狼"
      ],
      "avoidReasons": [
        "本人公開促統主張與政治角色"
      ],
      sources: [cuppSources[1], cuppSources[2]]
    },
    {
      "name": "中華統一促進黨",
      "summary": "此卡承接原已收錄的中華統一促進黨政黨對象；既有內政部資料記錄2025-01-02決議向憲法法庭聲請違憲解散，另有原媒體的促統活動背景。聲請不等於法院已裁定解散，更不是全體黨員有罪或個別人物刑案定論。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
      "aliases": [
        "中华统一促进党",
        "統促黨",
        "统促党",
        "Chinese Unification Promotion Party",
        "CUPP"
      ],
      "avoidReasons": [
        "既有公開政黨政治脈絡",
        "內政部聲請違憲解散程序"
      ],
      sources: [cuppSources[0], cuppSources[1]]
    }
  ]),
  record({
    id: "wang-bingzhong-new-party",
    name: "王炳忠",
    relations: ["原紀錄以「新黨青年軍」說明王炳忠的政治背景，非本人別名，亦不擴及其他成員。"],
    aliases: ["Wang Bingzhong", "Wang Ping-chung"],
    country: "台灣",
    categories: ["政治／統戰／公眾人物"],
    avoidReasons: ["公開促統／一國兩制主張", "統戰關聯爭議", "司法案件但無罪確定"],
    confidence: "medium",
    status: "watchlist",
    summary: "王炳忠公開說明新黨一國兩制與統一方案；其國安法案件已無罪確定，因此只以公開政治立場與新黨路線列 watchlist，不寫成共諜或收中資。",
    sources: [
      source("中央社 - 新黨提一國兩制台灣方案 王炳忠說明", "https://www.cna.com.tw/news/firstnews/201908170047.aspx", "2019-08-17", "中央社報導王炳忠對新黨一國兩制台灣方案的說明。"),
      source("司法院 - 王炳忠等違反國家安全法案件判決新聞稿", "https://www.judicial.gov.tw/tw/cp-1888-416327-f5e01-1.html", "2021-04-28", "法院新聞稿說明相關案件判決理由。"),
      source("中央社 - 王炳忠等人涉國安法無罪確定", "https://www.cna.com.tw/news/asoc/202208050067.aspx", "2022-08-05", "中央社報導最高法院駁回上訴，無罪確定。"),
    ],
    aiNotes: "此筆必須保留無罪確定 caveat；不得寫成王炳忠已被認定共諜、收中資或違反國安法。",
  }),
  ...splitRecord(record({
    id: "lin-dewang-taiwan-peoples-communist-party",
    name: "林德旺 / 台灣人民共產黨",
    aliases: ["林德旺", "台灣人民共產黨", "臺灣人民共產黨", "台湾人民共产党", "Taiwan People's Communist Party"],
    country: "台灣",
    categories: ["政治／公眾人物"],
    memberCategories: [
      [["政治／政黨"], ["台灣人民共產黨"]],
    ],
    avoidReasons: ["公開促統／一國兩制主張", "統戰關聯爭議", "司法案件但一審無罪"],
    confidence: "high",
    status: "confirmed",
    summary: "林德旺為台灣人民共產黨主席，該黨公開以共產黨與兩岸和平為政治定位；收中資介選案一審無罪，故法律爭議需另列 caveat。",
    sources: linDewangSources,
    aiNotes: "此筆 confirmed 指公開政治組織定位與促統立場，不指收中資案已定罪；截至 2026-06-25 記錄到 2025-06-09 一審無罪。",
  }), [
    {
      "name": "林德旺",
      "summary": "此卡承接林德旺本人的公開政治角色及原司法脈絡。中央社2023年材料是檢方起訴指控；2025-06-09另報導一審無罪、可上訴，必須一併保留。confirmed不是收中資介選已定罪，不轉嫁為政黨或其他成員的案件責任。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
      "id": "lin-dewang-taiwan-peoples-communist-party",
      "avoidReasons": [
        "本人既有公開政治角色",
        "司法案件一審無罪的程序邊界"
      ],
      sources: [linDewangSources[0], linDewangSources[1]]
    },
    {
      "name": "台灣人民共產黨",
      "summary": "此卡承接原已收錄的台灣人民共產黨政黨對象；既有2017年成立報導支持其組織定位與兩岸和平主張。這不是該黨或所有成員收中資、介選、違法或有罪的判定，不把林德旺個人起訴程序套用組織。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
      "aliases": [
        "臺灣人民共產黨",
        "台湾人民共产党",
        "Taiwan People's Communist Party"
      ],
      "avoidReasons": [
        "既有公開政黨組織定位"
      ],
      sources: [linDewangSources[2]]
    }
  ]),
  ...splitRecord(record({
    id: "concentric-patriotism-association",
    name: "中華愛國同心會 / 周慶峻 / 張秀葉",
    aliases: ["中華愛國同心會", "中华爱国同心会", "愛國同心會", "爱国同心会", "周慶峻", "周庆峻", "張秀葉", "张秀叶"],
    country: "台灣",
    categories: ["政治／公眾人物"],
    memberCategories: [
      [["政治／團體"], ["中華愛國同心會"]],
    ],
    avoidReasons: ["統戰組織關聯風險", "台灣政府國安查處來源", "選舉案件定讞來源"],
    confidence: "high",
    status: "confirmed",
    summary: "中華愛國同心會與周慶峻、張秀葉長期涉統派活動；中央社報導反滲透法不起訴處分與張秀葉賄選定讞，需分開標註個別法律結果。",
    sources: concentricSources,
    aiNotes: "此筆為組織與主要人物辨識；周慶峻已故，且不同案件有不起訴、通緝與定讞等不同狀態，不能概括成所有人都已定罪。",
  }), [
    {
      "name": "中華愛國同心會",
      "summary": "此卡只承接原已收錄的中華愛國同心會組織辨識與統派活動背景。既有中央社材料記錄反滲透法案件的不起訴／通緝程序及國台辦回應，但不能把不同當事人的程序合成組織或全體成員有罪；張秀葉的個人賄選判決不歸到本組織。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
      "id": "concentric-patriotism-association",
      "aliases": [
        "中华爱国同心会",
        "愛國同心會",
        "爱国同心会"
      ],
      "avoidReasons": [
        "既有公開組織與政治活動脈絡"
      ],
      sources: [concentricSources[0], concentricSources[2]]
    },
    {
      "name": "周慶峻",
      "summary": "此卡承接既有紀錄對周慶峻本人的辨識與統派活動脈絡，原註記其已故，不表示今日仍在任。既有材料中的不起訴、通緝及他人判決必須逐案逐人區分，不把張秀葉的賄選定讞或未具名被告狀態當成周慶峻的法律結果。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
      "aliases": [
        "周庆峻"
      ],
      "avoidReasons": [
        "本人既有公開政治活動脈絡"
      ],
      sources: [concentricSources[0]]
    },
    {
      "name": "張秀葉",
      "summary": "既有中央社2022-07-25報導張秀葉賄選案判3年5月定讞；本卡只記錄這一本人司法結果及原有辨識，不把判決套用周慶峻、同心會或其成員，也不據此認定其他案件有罪或今日程序狀態。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
      "aliases": [
        "张秀叶"
      ],
      "avoidReasons": [
        "本人賄選案件定讞來源"
      ],
      sources: [concentricSources[1]]
    }
  ]),
  ...splitRecord(record({
    id: "labor-party-wu-rongyuan",
    name: "勞動黨 / 吳榮元",
    aliases: ["勞動黨", "劳动党", "Labor Party", "吳榮元", "吴荣元", "兩岸和平發展論壇", "两岸和平发展论坛"],
    country: "台灣",
    categories: ["政治／公眾人物"],
    memberCategories: [
      [["政治／政黨"], ["勞動黨"]],
    ],
    avoidReasons: ["公開促統／一國兩制主張", "中共官方／統戰媒體互動"],
    confidence: "high",
    status: "confirmed",
    summary: "吳榮元為勞動黨主席與兩岸和平發展論壇召集人，中國台盟等來源稱其與勞動黨主張中國統一與社會主義，並支持一國兩制台灣方案。",
    sources: wuLaborSources,
    aiNotes: "此筆以公開政治立場與統戰媒體互動為依據；不要把『勞工』『工會』『勞動』等泛稱當 alias。",
  }), [
    {
      "name": "勞動黨",
      "summary": "此卡只承接原已收錄的勞動黨政黨對象；既有台盟材料記錄該黨的統一與社會主義公開政治脈絡。確認範圍是組織定位與來源所載主張，不表示每名成員持相同言論、具有中共黨籍、違法或負有共同責任。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
      "aliases": [
        "劳动党",
        "Labor Party"
      ],
      "avoidReasons": [
        "既有公開政黨政治定位"
      ],
      sources: [wuLaborSources[0]]
    },
    {
      "name": "吳榮元",
      "summary": "既有台盟、新華澳報及兩岸犇報材料記錄吳榮元以勞動黨主席等公開角色發表促統主張，僅適用本人及所載歷史時間，不保證今日仍在任。兩岸和平發展論壇召集人只作本人關係背景，不因此新增論壇的獨立避開判定或把本人言論套用其他成員。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。兩岸和平發展論壇／两岸和平发展论坛只是原本人角色關聯，未確認原有獨立避開授權，不另立組織卡，也不繼續作本人的同義姓名鍵。",
      "id": "labor-party-wu-rongyuan",
      "aliases": [
        "吴荣元"
      ],
      "avoidReasons": [
        "本人公開促統主張與媒體互動"
      ],
      sources: [wuLaborSources[0], wuLaborSources[1], wuLaborSources[2]]
    }
  ]),
  ...splitRecord(record({
    id: "labor-party-tenth-central-committee-roster-personal-20260910",
    name: "勞動黨第10屆中央委員／中央監察委員公開名單",
    aliases: [
      "王娟萍",
      "蔡裕榮",
      "羅美文",
      "臧汝興",
      "王武郎",
      "藍博洲",
      "黃成進",
      "陳福裕",
      "曾舜旺",
      "周弘奇",
      "陳新源",
      "許育嘉",
      "羅國湧",
      "王正",
      "耿毓翔",
      "劉明輝",
      "董建華",
      "陳鳳珠",
      "李俊傑",
      "李中",
      "許孟祥",
      "邱士杰",
      "林哲元",
      "黃進耀",
      "徐正焜",
      "黃秋香",
      "黃榮賢",
      "林燿呈",
      "顏坤泉",
      "陳威佑",
      "李尚賢",
    ],
    country: "台灣",
    categories: ["政治／政黨人物名單", "個人避開"],
    avoidReasons: [
      "使用者指定勞動黨所有公開人物避雷",
      "第10屆中央委員與中央監察委員法定公開名冊",
      "依公開政黨職務關聯延伸的個人避開",
    ],
    confidence: "high",
    status: "personal",
    summary:
      "使用者明確要求將勞動黨所有人物列入個人避雷。司法院法人登記公告完整列出勞動黨第10屆中央委員會主席吳榮元，副主席王娟萍／蔡裕榮，中央常務委員羅美文／臧汝興／王武郎／藍博洲／黃成進／陳福裕，中央委員曾舜旺／周弘奇／陳新源／許育嘉／羅國湧／王正／耿毓翔／劉明輝／董建華／陳鳳珠／李俊傑／李中／許孟祥／邱士杰／林哲元／黃進耀，中央監察主任委員徐正焜，以及中央監察委員黃秋香／黃榮賢／林燿呈／顏坤泉／陳威佑／李尚賢，共32人。吳榮元已由既有 `labor-party-wu-rongyuan` 紀錄命中，其餘31人由本名單承接。內政部政黨資訊網截至查核日仍列勞動黨狀態為一般、負責人吳榮元，最近一次法人變更登記日期為2023-07-18，與司法院第10屆公告相符。『所有人』在可查證上限內界定為這份最新可取得的完整法定中央／中央監察委員名冊；一般黨員沒有完整公開名冊，不臆測、不由活動出席、合照、聲援、合作或受訪關係推定黨籍。本名單是依使用者偏好及公開政黨職務關聯列入，不代表32人均有相同個人言論、中共關聯、違法、司法案件或法律責任。",
    sources: laborRosterSources,
    aiNotes:
      "此筆是 user-directed / official-roster / political-party-person personal list。可搜尋名冊中31名未被既有卡承接的人；吳榮元由 `labor-party-wu-rongyuan` 既有 confirmed 卡承接，避免同一姓名重複命中。『所有人』只能落實為截至2026-09-10最新可取得的完整法定第10屆中央委員／中央監察委員公開名冊，共32人；一般黨員約數、未公開黨員、活動出席者、合照人物、聲援者、合作團體、受訪者、媒體工作者與同名者均不納入。司法院公告直接支撐32人名冊與當次登記職務；內政部頁面只支撐政黨現存、負責人及最近法人變更日期。所有人物的避雷依據是使用者偏好與公開政黨職務關聯，不得改寫成每人個別支持和平統一、一國兩制、社會主義、具有中共／統戰關聯、違法、有罪或負共同法律責任。Searchable fields 只放完整姓名；不要加入勞工、工會、勞動、政黨、主席、中央委員、監察委員、統一、親中、紅統等泛稱或理由詞。",
    lastReviewed: "2026-09-10",
  }), [
    ["王娟萍", []],
    ["蔡裕榮", []],
    ["羅美文", []],
    ["臧汝興", []],
    ["王武郎", []],
    ["藍博洲", [], { summary: "使用者依司法院2023年勞動黨第10屆法人名冊所列藍博洲的中央常務委員角色，對該名冊所列本人個人避開。只確認原公告登記，不證今日仍在任、具有他人言論或違法責任；與作家名單同名者未有本輪身分橋接，不自動合併。", aiNotes: "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。與作家名單同名但未建立跨來源身分橋接；不靠姓名相同自動合併。" }],
    ["黃成進", []],
    ["陳福裕", []],
    ["曾舜旺", []],
    ["周弘奇", []],
    ["陳新源", []],
    ["許育嘉", []],
    ["羅國湧", []],
    ["王正", []],
    ["耿毓翔", []],
    ["劉明輝", []],
    ["董建華", [], { aiNotes: "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。只限勞動黨名冊所列同名者，不推定為香港同名政治人物。" }],
    ["陳鳳珠", []],
    ["李俊傑", []],
    ["李中", [], { aiNotes: "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。本名冊李中與國民黨地方議會名冊同名，未有身分橋接，維持獨立ID，不自動合併。" }],
    ["許孟祥", []],
    ["邱士杰", []],
    ["林哲元", []],
    ["黃進耀", []],
    ["徐正焜", []],
    ["黃秋香", []],
    ["黃榮賢", []],
    ["林燿呈", []],
    ["顏坤泉", []],
    ["陳威佑", []],
    ["李尚賢", []]
  ].map(([name, aliases, overrides = {}]) => ({
    name,
    aliases,
    summary: "使用者依司法院2023年勞動黨第10屆法人名冊所列" + name + "的公開中央／中央監察委員角色，對本人個人避開。只確認既有公告的登記身分，不證明今日仍在任、本人具有其他成員的政治言論、中共關聯、違法或共同責任。",
    aiNotes: "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
    sources: [laborRosterSources[0], laborRosterSources[1]],
    ...overrides,
  }))),
  ...splitRecord(record({
    id: "pro-unification-small-parties-personal-list-2026-06-30",
    name: "台灣促統／親中小黨補充名單（2026-06-30）",
    aliases: [
      "統一聯盟黨",
      "统一联盟党",
      "中國和平統一黨",
      "中国和平统一党",
      "中華愛國同心黨",
      "中华爱国同心党",
      "天宙和平統一家庭黨",
      "天宙和平统一家庭党",
      "商工統一促進會",
      "商工统一促进会",
    ],
    country: "台灣",
    categories: ["政治／政黨"],
    avoidReasons: ["使用者個人避開", "公開促統／親中小黨風險", "政黨登記名稱與公開統派脈絡"],
    confidence: "medium",
    status: "personal",
    summary:
      "補充內政部現存政黨登記中，名稱、介紹或公開脈絡明確指向統一、和平統一、愛國同心或統一促進的政黨：統一聯盟黨、中國和平統一黨、中華愛國同心黨、天宙和平統一家庭黨、商工統一促進會。中華統一促進黨、台灣／臺灣人民共產黨、新黨、勞動黨已另有個別紀錄，未在此筆重複收錄。",
    sources: smallPartySources,
    aiNotes:
      "此筆是使用者個人避開用的政黨名單，不是法律違法、制裁或中共黨政關聯定論。統一聯盟黨有較明確統派組織與和平統一來源；中國和平統一黨、中華愛國同心黨、天宙和平統一家庭黨、商工統一促進會主要依政黨登記名稱、介紹語義與使用者指定列入 personal，因此不升級為 confirmed。不要把『統一』『政黨』『親中』『小黨』『愛國』等泛稱當 alias。",
    lastReviewed: "2026-06-30",
  }), [
    {
      "name": "統一聯盟黨",
      "summary": "使用者依既有登記及統派組織／和平統一材料，對統一聯盟黨這一政黨個人避開；紀欣、戚嘉林的歷史角色僅作組織脈絡，不把其個別言論或責任套用全體成員。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
      "aliases": [
        "统一联盟党"
      ],
      "avoidReasons": [
        "使用者個人避開",
        "既有政黨登記／名稱與公開脈絡"
      ],
      sources: [smallPartySources[0], smallPartySources[1], smallPartySources[2]]
    },
    {
      "name": "中國和平統一黨",
      "summary": "使用者依既有內政部登記名稱、介紹語義與原名單選擇，對中國和平統一黨這一政黨個人避開。僅支持既有登記辨識，不認定中共黨政關聯、違法、制裁或所有黨員個別立場。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
      "aliases": [
        "中国和平统一党"
      ],
      "avoidReasons": [
        "使用者個人避開",
        "既有政黨登記／名稱與公開脈絡"
      ],
      sources: [smallPartySources[3]]
    },
    {
      "name": "中華愛國同心黨",
      "summary": "使用者依既有內政部登記名稱、介紹語義與原名單選擇，對中華愛國同心黨這一政黨個人避開。僅支持既有登記辨識，不認定中共黨政關聯、違法、制裁或所有黨員個別立場。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
      "aliases": [
        "中华爱国同心党"
      ],
      "avoidReasons": [
        "使用者個人避開",
        "既有政黨登記／名稱與公開脈絡"
      ],
      sources: [smallPartySources[4]]
    },
    {
      "name": "天宙和平統一家庭黨",
      "summary": "使用者依既有內政部登記名稱、介紹語義與原名單選擇，對天宙和平統一家庭黨這一政黨個人避開。僅支持既有登記辨識，不認定中共黨政關聯、違法、制裁或所有黨員個別立場。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
      "aliases": [
        "天宙和平统一家庭党"
      ],
      "avoidReasons": [
        "使用者個人避開",
        "既有政黨登記／名稱與公開脈絡"
      ],
      sources: [smallPartySources[5]]
    },
    {
      "name": "商工統一促進會",
      "summary": "使用者依既有內政部登記名稱、介紹語義與原名單選擇，對商工統一促進會這一政黨個人避開。僅支持既有登記辨識，不認定中共黨政關聯、違法、制裁或所有黨員個別立場。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
      "aliases": [
        "商工统一促进会"
      ],
      "avoidReasons": [
        "使用者個人避開",
        "既有政黨登記／名稱與公開脈絡"
      ],
      sources: [smallPartySources[6]]
    }
  ]),
  ...splitRecord(record({
    id: "pan-blue-kmt-associated-parties-personal-list-2026-06-30",
    name: "泛藍／國民黨關聯政黨補充名單（2026-06-30）",
    aliases: [
      "親民黨",
      "亲民党",
      "People First Party",
      "PFP",
      "無黨團結聯盟",
      "无党团结联盟",
      "Non-Partisan Solidarity Union",
      "NPSU",
      "中國青年黨",
      "中国青年党",
      "Young China Party",
      "YCP",
    ],
    country: "台灣",
    categories: ["政治／政黨名單"],
    avoidReasons: ["使用者個人避開", "泛藍／國民黨關聯政黨", "政黨登記與公開政治分類"],
    confidence: "medium",
    status: "personal",
    summary:
      "補充與中國國民黨關聯度高或常列入泛藍脈絡的政黨：親民黨、無黨團結聯盟、中國青年黨。此筆依內政部現存政黨登記與公開政治分類列為使用者個人避開；不主張每一黨皆有中共關聯、親共定論或法律風險。中國國民黨、台灣民眾黨與新黨已可由既有紀錄命中，未在此筆重複收錄。",
    sources: panBluePartySources,
    aiNotes:
      "此筆是 personal／泛藍與國民黨關聯分類，不是中共關聯、親共、違法或制裁事實。親民黨、無黨團結聯盟、中國青年黨依公開政治分類與內政部現存政黨登記列入；若後續要列每一黨現任人物，需另查官方名單。不要把『泛藍』『政黨』『國民黨關聯』『小黨』等泛稱當 alias。",
    lastReviewed: "2026-06-30",
  }), [
    {
      "name": "親民黨",
      "summary": "使用者依既有政黨登記及原名單的泛藍／國民黨關聯分類，對親民黨這一政黨個人避開。只限該政黨，不把公開分類等同每名黨員的親共、中共關聯、違法或法律風險；本次未重新查核登記或現任人物。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
      "aliases": [
        "亲民党",
        "People First Party",
        "PFP"
      ],
      "avoidReasons": [
        "使用者個人避開",
        "既有政黨登記與公開政治分類"
      ],
      sources: [panBluePartySources[0], panBluePartySources[3], panBluePartySources[4]]
    },
    {
      "name": "無黨團結聯盟",
      "summary": "使用者依既有政黨登記及原名單的泛藍／國民黨關聯分類，對無黨團結聯盟這一政黨個人避開。只限該政黨，不把公開分類等同每名黨員的親共、中共關聯、違法或法律風險；本次未重新查核登記或現任人物。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
      "aliases": [
        "无党团结联盟",
        "Non-Partisan Solidarity Union",
        "NPSU"
      ],
      "avoidReasons": [
        "使用者個人避開",
        "既有政黨登記與公開政治分類"
      ],
      sources: [panBluePartySources[1], panBluePartySources[3]]
    },
    {
      "name": "中國青年黨",
      "summary": "使用者依既有政黨登記及原名單的泛藍／國民黨關聯分類，對中國青年黨這一政黨個人避開。只限該政黨，不把公開分類等同每名黨員的親共、中共關聯、違法或法律風險；本次未重新查核登記或現任人物。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
      "aliases": [
        "中国青年党",
        "Young China Party",
        "YCP"
      ],
      "avoidReasons": [
        "使用者個人避開",
        "既有政黨登記與公開政治分類"
      ],
      sources: [panBluePartySources[2]]
    }
  ]),
  record({
    id: "wang-chien-shien-public-figure",
    name: "王建煊 / Wang Chien-shien",
    aliases: ["王建煊", "Wang Chien-shien", "Wang Jianxuan"],
    country: "台灣",
    categories: ["政治／統戰／公眾人物"],
    avoidReasons: ["公開促統／一國兩制主張", "公開政治表態／統戰宣傳風險"],
    confidence: "high",
    status: "confirmed",
    summary: "王建煊於 2023 年宣布擬參選 2024 總統時，以和平統一救台灣作為主軸，公開稱台灣最需要與中國大陸和平統一。",
    sources: [
      source("中央社 - 85歲王建煊宣布參選2024總統大選 主張和平統一救台灣", "https://www.cna.com.tw/news/aipl/202303080113.aspx", "2023-03-08", "中央社報導王建煊參選主張。"),
      source("中央社 - 王建煊登記總統被連署人", "https://www.cna.com.tw/news/aipl/202303290101.aspx", "2023-03-29", "報導王建煊相關政治主張與登記動作。"),
      source("中央廣播電臺 - 王建煊宣布參選總統", "https://www.rti.org.tw/news?pid=46464&uid=3", "2023-03-08", "中央廣播電臺報導王建煊和平統一訴求。"),
    ],
    aiNotes: "此筆只指其公開政治主張，不涉及政黨組織或中資指控；不要把『前監察院長』『候選人』等職稱作 alias。",
  }),
  record({
    id: "hung-hsiu-chu-public-figure",
    name: "洪秀柱 / Hung Hsiu-chu",
    aliases: ["洪秀柱", "Hung Hsiu-chu"],
    country: "台灣",
    categories: ["政治／統戰／公眾人物"],
    avoidReasons: ["公開促統／一中政治主張", "中共官方／統戰媒體互動"],
    confidence: "medium",
    status: "personal",
    summary: "使用者不接受本場倡議及政治安排方向，指定對參與／發起者個人避開。具名現場報導記載洪秀柱於2026-11-12到場參與『紀念國父誕辰暨兩岸和平倡議大會』。既有來源另記其多次赴中與國台辦或中共高層互動，以及來源所稱一中、反台獨、促進統一表述；不據此推定本場每項方案均為本人表態。",
    sources: [
      source("國台辦 - 宋濤會見洪秀柱", "https://www.gwytb.gov.cn/xwdt/zwyw/202504/t20250417_12696202.htm", "2025-04-17", "國台辦報導洪秀柱堅持一中、反台獨與促進統一相關表述。"),
      source("國台辦 - 劉結一會見洪秀柱", "https://www.gwytb.gov.cn/wyly/201905/t20190515_12165176.htm", "2019-05-15", "國台辦報導洪秀柱與中共中央台辦互動。"),
      source("國台辦 - 習近平總書記會見中國國民黨主席洪秀柱", "https://www.gwytb.gov.cn/m/picnews/201710/t20171027_11858014.htm", "2016-11-01", "國台辦收錄習近平會見洪秀柱相關報導。"),
      source("Newtalk新聞 - 逾280學者連署兩岸和平倡議籲重啟兩岸對話 王金平、丁渝洲等大咖也到場", "https://newtalk.tw/news/view/2026-11-12/1070669", "2026-11-12", "李宣萱2026-11-12 12:37現場報導，正文具名列洪秀柱出席／在場；僅據此記到場，不推定每人親口支持相同口號或他人的政治方案。"),
    ],
    aiNotes: "原筆記：此筆只列 watchlist：洪秀柱的一中／和平統一論述不必然等同明確支持中共版一國兩制，查詢時應保留政治語義差距。2026-11-13補充：前述watchlist為舊狀態，本輪依使用者明確指定改personal，保留原政治語義限制、全部舊來源及搜尋鍵；新增現場報導僅證本人到場。personal 僅表示使用者個人選擇，不是司法或犯罪認定。僅記本人的已證參與角色，不把邱進益的十年計畫、2036一國兩制說法或現場口號歸給所有人，也不宣稱每人親口支持同一口號。本次僅核16名到場及2名僅有發起證據者，未取得260人或其他報導總數的完整名冊，不稱全體完成。",
    lastReviewed: "2026-11-13",
  }),
  record({
    id: "chou-hsiwei-pro-china-statements-personal",
    name: "周錫瑋 / Chou Hsi-wei",
    aliases: ["周錫瑋", "周锡玮", "Chou Hsi-wei", "Chou Hsiwei", "Chou Hsi Wei"],
    country: "台灣",
    categories: ["政治／統戰／公眾人物"],
    avoidReasons: ["使用者個人避開", "公開親中／中國民族認同表述", "中國飛彈／武力保護台灣言論爭議"],
    confidence: "high",
    status: "personal",
    summary:
      "每日巡檢試跑新增：多家媒體於 2026-06 報導前台北縣長周錫瑋公開稱「大陸導彈不是對台灣」、是在保護台灣不受外國欺負；另有報導稱其致詞時表示任何台灣人說自己不是中國人就是歷史罪人。此筆依公開政治言論與使用者個人避開列 personal，不作違法、中共黨籍或中資關聯定論。",
    sources: [
      source("TVBS - 影片曝光！周錫瑋喊「大陸導彈不是對台灣」：保護台灣不受外國欺負", "https://news.tvbs.com.tw/politics/3235440", "2026-06-19", "報導周錫瑋稱大陸導彈不是對台灣，而是保護台灣不受外國欺負。"),
      source("自由時報 - 致詞又拋驚句！周錫瑋：任何台灣人說自己非中國人就是歷史罪人", "https://news.ltn.com.tw/news/politics/breakingnews/5489023", "2026-06-30", "報導周錫瑋在致詞中以中國人／中華民族認同論述批評台灣人自認非中國人。"),
    ],
    aiNotes:
      "此筆是 personal，證據邊界是公開政治言論與媒體報導。不要寫成司法犯罪、制裁、中共黨員或中資控制證據；也不要把前縣長、政治人物、導彈、飛彈、中國人、歷史罪人等泛稱或語句當 alias。",
    lastReviewed: "2026-07-01",
  }),
  record({
    id: "hsiao-ching-tien-kmt-1984-police-killing-case-personal",
    name: "蕭景田 / Hsiao Ching-tien",
    eventTitle: "1984 年殺警案相關報導",
    relations: ["羅立柏（罗立柏）、力照霖僅為原紀錄的案件關聯姓名，非蕭景田別名或本筆避開對象。"],
    aliases: ["蕭景田", "萧景田", "Hsiao Ching-tien", "Hsiao Ching Tien", "Hsiao Ching-tian", "Xiao Jingtian"],
    identifiers: [],
    country: "台灣",
    categories: ["政治／個人避開", "政治／政黨人物／參選人"],
    avoidReasons: ["使用者個人避開", "國民黨政治人物", "1984年殺警案涉入報導", "運送屍體罪判刑入獄報導"],
    confidence: "high",
    status: "personal",
    summary:
      "使用者提供社群圖卡後查核補充：公開媒體資料可支撐蕭景田早年涉入 1984 年殺警案的保守表述；中央社 2023 年報導引述民進黨發言人稱，時任彰化縣社頭鄉代表會主席的蕭景田在 1984 年涉入殺警案，因運送屍體罪被判刑入獄。自由時報與 ETtoday 2019 年報導亦記錄蕭景田以 35 年前刑案／出獄後翻轉人生等語回應。此筆依使用者個人避開列入，不把社群圖卡『他也殺過警』直接寫成法院認定親手殺警或殺人罪定讞。",
    sources: [
      source("中央社 - 綠指雙標面對涉殺警案蕭景田 侯辦：轉移焦點", "https://www.cna.com.tw/news/aipl/202307110191.aspx", "2023-07-11", "報導引述民進黨發言人稱，蕭景田 1984 年涉入殺警案，因運送屍體罪被判刑入獄；同文亦記錄侯辦回應。"),
      source("自由時報 - 吳音寧翻出『殺警』往事 蕭景田PO文為『黑歷史』辯白", "https://news.ltn.com.tw/news/politics/breakingnews/2832952", "2019-06-25", "報導稱蕭景田早年混跡黑道、幫派並捲入殺警案，並記錄蕭景田以 35 年前刑案、出獄後翻轉人生等內容回應。"),
      source("ETtoday - 為35年前的殺警案自清 國民黨彰化立委蕭景田的真心告白", "https://www.ettoday.net/news/20191221/1607054.htm", "2019-12-21", "報導蕭景田競選文宣針對 35 年前刑案自清，文宣稱該刑案成為人生原罪並主張改過遷善。"),
      source("三立新聞網 - 國民黨提名販毒、殺警立委候選人 蕭景田張瀚天入列挨轟", "https://www.setn.com/News.aspx?NewsID=647674", "2019-12-04", "報導民進黨批評國民黨提名蕭景田，並以『殺警奪槍』造成兩條人命描述該爭議；此來源作政治攻防脈絡，不單獨作法院事實。"),
    ],
    aiNotes:
      "回答時採保守口徑：可說『公開媒體資料與中央社報導可支撐蕭景田 1984 年涉入殺警案、因運送屍體罪被判刑入獄的表述』；不可直接說『法院認定蕭景田親手殺警』或『蕭景田殺人罪定讞』，除非另找到正式判決／法院資料。社群圖卡只作線索，不作來源。不要把國民黨、立委候選人、殺警、殺警案、殺警奪槍案、運送屍體罪等泛稱單獨當 alias；案件關聯姓名不作搜尋鍵。",
    lastReviewed: "2026-07-06",
  }),
  ...splitRecord(record({
    "id": "taiwan-entertainers-long-term-mainland-china-market",
    "name": "台灣娛樂公眾人物長期中國大陸市場發展名單",
    "aliases": longTermMainlandChinaEntertainmentAliases.filter((alias) => !["劉畊宏", "刘畊宏", "Will Liu", "林瑞陽", "林瑞阳", "Lin Ruiyang", "張庭", "张庭", "張淑琴", "张淑琴", "Zhang Ting", "汪東城", "汪东城", "Jiro Wang", "歐陽娣娣", "欧阳娣娣", "Didi Ouyang", "吳慷仁", "吴慷仁", "Chris Wu", "陳妍希", "陈妍希", "Michelle Chen", "張晨光", "张晨光", "Zhang Chenguang", "吳奇隆", "吴奇隆", "Nicky Wu"].includes(alias)),
    "identifiers": [
        "mainland-china-entertainment-market-list",
        "long-term-mainland-china-market-presence",
        "reviewed:2026-06-26"
    ],
    "country": "台灣",
    "categories": [
        "媒體娛樂"
    ],
    "avoidReasons": [
        "使用者個人避開",
        "長期中國大陸市場發展",
        "中國市場政治動員風險"
    ],
    "confidence": "medium",
    "status": "personal",
    "summary": "使用者個人避開用的台灣藝人名單；只承接留在 aliases 的其餘人物長期中國市場發展背景，不把市場發展本身寫成親共、中共黨政關聯、違法或制裁事實。已拆出的八名人物改由獨立本人卡承接，不在本共用卡記錄個別事件。吳奇隆亦已移出，原本人個人避開範圍由其獨立卡承接。",
    sources: entertainerListSources,
    "aiNotes": "此筆保留原 ID 與其餘成員，用於使用者依長期中國市場發展背景選擇個人避開。已拆出劉畊宏、林瑞陽、張庭、汪東城、歐陽娣娣、吳慷仁、陳妍希、張晨光的全部原姓名變體；其個別來源與事件由獨立卡承接，不套用留在共用卡的其他成員。共用中央社來源只作群體背景，聯合報王耀慶来源仍保留；不推定所有成員發表同一言論，不作違法或罪責定論。另移出吳奇隆／吴奇隆／Nicky Wu 至獨立本人卡；本卡其餘成員、舊來源與原背景文字保留，不附吳奇隆個別國慶事件。",
    "lastReviewed": "2026-10-01"
}), [
    ["蔡康永", ["Kevin Tsai"]],
    ["徐熙娣", ["小S","Dee Hsu"]],
    ["王耀慶", ["王耀庆","David Wang"], { summary: "使用者依原名單的長期中國市場發展背景對王耀慶本人個人避開；既有聯合報材料記錄其2011年轉往中國大陸發展。市場發展不等於本人發表特定政治言論、親共、中共黨政關聯、違法或制裁。", sources: [entertainerListSources[2]] }],
    ["陳喬恩", ["陈乔恩","Joe Chen"]],
    ["霍建華", ["霍建华","Wallace Huo"]],
    ["蘇有朋", ["苏有朋","Alec Su"]],
    ["明道", ["林朝章","Ming Dao"]],
    ["趙又廷", ["赵又廷","Mark Chao"]],
    ["陳志朋", ["陈志朋"]],
    ["李立群", ["Li Liqun"]],
    ["蕭敬騰", ["萧敬腾","Jam Hsiao"]],
    ["楊宗緯", ["杨宗纬","Aska Yang"]],
    ["梁又琳", ["Yolin Liang"]],
    ["千百惠", ["钱百惠"]],
    ["方芳", []],
    ["羅志祥", ["罗志祥","Show Lo","小豬","小猪"]],
    ["潘瑋柏", ["潘玮柏","Wilber Pan"]],
    ["庾澄慶", ["庾澄庆","Harlem Yu","哈林"]],
    ["吳克群", ["吳克羣","吴克群","Kenji Wu"]],
    ["郭品超", ["Dylan Kuo"]],
    ["林心如", ["Ruby Lin"]],
    ["伊能靜", ["伊能静","吳靜怡","吴静怡","Annie Yi"], { aiNotes: "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。只承接目前編譯後仍在名單的本人及其姓名變體，不由helper原陣列補回已拆出的9人；共用新聞不是本人每項政治行為的證明。吳靜怡／吴静怡只承接原名單同人的姓名變體，不推定為其他同名評論者。" }],
    ["王力宏", ["Leehom Wang"]],
    ["陳立農", ["陈立农","Chen Linong"]],
    ["顏人中", ["颜人中","Yan Renzhong"]],
    ["陳昊森", ["陈昊森","Edward Chen"]]
  ].map(([name, aliases, overrides = {}]) => ({
    name,
    aliases,
    summary: "使用者依原名單記錄的長期中國市場發展背景，對" + name + "本人個人避開。共用中央社材料只作群體背景，本次未逐人重核是否具名，不據此認定本人曾轉發特定文宣、具有相同言論、親共、中共黨政關聯、違法或制裁。",
    aiNotes: "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。只承接目前編譯後仍在名單的本人及其姓名變體，不由helper原陣列補回已拆出的9人；共用新聞不是本人每項政治行為的證明。",
    avoidReasons: ["使用者個人避開","原名單長期中國市場發展背景"],
    sources: [entertainerListSources[0], entertainerListSources[1]],
    ...overrides,
  }))),
  record({
    id: "ivy-lee-aiwei-public-figure",
    name: "李艾薇 / 艾薇 / Ivy Lee",
    aliases: ["李艾薇", "艾薇", "Ivy Lee", "Lee Ai Wei", "馬來西亞歌手李艾薇"],
    country: "馬來西亞",
    categories: ["媒體／娛樂／公眾人物", "歌手／藝人"],
    avoidReasons: ["使用者個人避開", "中國大陸節目／市場活動", "公開發言爭議"],
    confidence: "medium",
    status: "personal",
    summary: "使用者指定列入個人避開：馬來西亞歌手李艾薇（藝名艾薇）曾在台灣《聲林之王3》出道，公開資料也可核對其參與中國湖南衛視／芒果TV《下一戰歌手》等節目；世界新聞網報導其回馬來西亞開唱時稱「其實沒有很想去台灣發展」引發爭議並道歉。此筆不作中資、親共、中共黨政關聯、制裁或違法定論。",
    sources: [
      source("世界新聞網 - 脫口「其實沒有很想去台灣發展」艾薇回馬來西亞開唱爆失言風波", "https://www.worldjournal.com/wj/story/121234/8833165", "2026-06-28", "報導艾薇回馬來西亞開唱時提及台灣發展意願，引發爭議並親自道歉。"),
      source("芒果TV - 下一戰歌手：中國台灣音樂特輯 不說話的艾薇直言比賽好緊張", "https://www.mgtv.com/b/607846/22132619.html", "2024-10-17", "芒果TV節目頁列艾薇參與《下一戰歌手》相關內容，支撐中國節目曝光脈絡。"),
      source("Yahoo 新聞 - 台灣選秀節目《聲林之王3》冠軍艾薇返馬舉辦首場音樂會", "https://tw.news.yahoo.com/%E5%8F%B0%E7%81%A3%E9%81%B8%E7%A7%80%E7%AF%80%E7%9B%AE-%E8%81%B2%E6%9E%97%E4%B9%8B%E7%8E%8B3-%E5%86%A0%E8%BB%8D-%E8%89%BE%E8%96%87%E8%BF%94%E9%A6%AC%E8%88%89%E8%BE%A6%E9%A6%96%E5%A0%B4%E9%9F%B3%E6%A8%82%E6%9C%83-062806776.html", "2024-04-16", "喜鵲娛樂提供稿，核對艾薇為馬來西亞歌手、台灣《聲林之王3》冠軍與返馬開唱脈絡。"),
    ],
    aiNotes: "此筆依使用者明確指定列入 personal。公開來源可支撐其馬來西亞歌手身分、台灣出道／活動、中國芒果TV節目曝光，以及『其實沒有很想去台灣發展』發言爭議；但目前未查到中資、黨建、制裁、違法或正式政治職務證據。不要把『歌手』『馬來西亞歌手』『聲林之王』『下一戰歌手』等泛稱或節目名列為 alias。若回答使用者『在中國說』，應保守更正為目前找到的公開報導寫作回馬來西亞開唱時發言。",
    lastReviewed: "2026-06-30",
  }),
  ...splitRecord(record({
    id: "zidong-weiyu-alexsanxiao-director-duo",
    name: "自動鮪魚 / 亞歷三小",
    aliases: ["自動鮪魚", "林子恩", "亞歷三小", "陳瀚文", "自動鮪魚、亞歷三小", "自動鮪魚 / 亞歷三小", "自動鮪魚 亞歷三小"],
    country: "台灣",
    categories: ["媒體／娛樂／公眾人物", "影像創作者／導演"],
    avoidReasons: ["使用者個人避開", "公開娛樂創作者／導演組合"],
    confidence: "medium",
    status: "personal",
    summary: "使用者指定列入個人避開：公開金曲獎資料可核對自動鮪魚、亞歷三小共同擔任 POPO J〈GOOD LOOKING〉MV 導演；公開整理資料另列自動鮪魚本名林子恩、亞歷三小本名陳瀚文。此筆只收目前可公開核對的 2 人組，不作中資、親共、統戰、制裁或違法風險定論。",
    sources: directorDuoSources,
    aiNotes: "此筆依使用者明確指定列入 personal。公開來源目前只能穩定支持自動鮪魚與亞歷三小兩人的共同導演署名與本名；未找到更大的正式團隊、公司或所有成員名單。回答時不得寫成中資、親共、長期中國市場發展或政治表態案例；若後續找到正式團隊頁或成員名單，再補齊其他成員。aliases 僅放姓名／藝名與兩人組合字串，不放 MV、導演、影像、金曲獎、GOOD LOOKING、基礎憂鬱等作品或泛稱。",
  }), [
    {
      "name": "自動鮪魚",
      "summary": "使用者指定對自動鮪魚（林子恩）本人個人避開；既有第35屆金曲獎材料列其共同導演署名，公開整理資料提供藝名與本名橋接。只支持本人創作者辨識，不推中資、親共、統戰、制裁或違法；共同署名不代表他人的行為或責任。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
      "aliases": [
        "林子恩"
      ],
      "avoidReasons": [
        "使用者個人避開",
        "既有公開創作者身分"
      ],
      sources: [directorDuoSources[0], directorDuoSources[1], directorDuoSources[2]]
    },
    {
      "name": "亞歷三小",
      "summary": "使用者指定對亞歷三小（陳瀚文）本人個人避開；既有第35屆金曲獎材料列其共同導演署名，公開整理資料提供藝名與本名橋接。只支持本人創作者辨識，不推中資、親共、統戰、制裁或違法；共同署名不代表他人的行為或責任。",
      "aiNotes": "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
      "aliases": [
        "陳瀚文"
      ],
      "avoidReasons": [
        "使用者個人避開",
        "既有公開創作者身分"
      ],
      sources: [directorDuoSources[0], directorDuoSources[1]]
    }
  ]),
  record({
    id: "tian-fanglun-kmt-public-figure",
    name: "田方倫",
    relations: ["公開資料記載田方倫為中國國民黨籍，曾任第 14 屆國民黨青年團總團長兼指定中常委，並曾任臺北市議員李柏毅服務處助理／辦公室主任。"],
    aliases: [],
    identifiers: [],
    country: "台灣",
    categories: ["政治／個人避開", "政治／政黨人物／幕僚"],
    avoidReasons: ["使用者個人避開", "國民黨人物關聯", "國民黨青年團／中常委經歷"],
    confidence: "high",
    status: "personal",
    summary: "使用者指定列入個人避開：公開資料顯示田方倫為中國國民黨籍政治幕僚，曾任第 14 屆國民黨青年團總團長兼指定中常委，並曾任臺北市議員李柏毅服務處助理／辦公室主任。NOWnews 另報導其曾是火鍋店老闆，但未提供可核對店名；因此本筆只收人物與政治職務，不把未核實店名或泛稱餐廳列入。",
    sources: [
      source("中國國民黨全球資訊網 - 中常委：田方倫", "https://www1.kmt.org.tw/people.aspx?mid=22&pid=2052", "查核日 2026-06-26", "國民黨官方頁列田方倫為 20-1 中常委，經歷含第14屆青年團總團長、臺北市議員李柏毅服務處助理。"),
      source("NOWnews - 議員助理、中常委、火鍋店老闆 國民黨90後的斜槓青年", "https://www.nownews.com/news/3905273", "2020-01-27", "報導田方倫為國民黨青年團總團長、中常委、李柏毅辦公室助理，並提到火鍋店老闆身分但未具名店家。"),
      source("維基百科 - 田方倫", "https://zh.wikipedia.org/wiki/%E7%94%B0%E6%96%B9%E5%80%AB", "查核日 2026-06-26", "整理田方倫政黨、青年團總團長、指定中常委與李柏毅辦公室主任等公開資料；此來源作輔助核對。"),
    ],
    aiNotes: "此筆是 personal／國民黨人物關聯紀錄，不作中資、國資、黨建、制裁或安全風險定論。火鍋店只查到 NOWnews 稱其為老闆，未提供店名或公司名。除非後續查到可核對店名，否則不要新增餐廳 alias。不要把青年團、助理、火鍋店、幕僚等泛稱作 alias。",
  }),
  record({
    id: "si-guangyang-kmt-taoyuan-candidate",
    name: "佀廣洋 / Si Guangyang",
    aliases: ["佀廣洋", "佀广洋", "Si Guangyang", "Si Guang Yang"],
    identifiers: ["si.guang.yang.2025"],
    country: "台灣",
    categories: ["政治／個人避開", "政治／政黨人物／參選人"],
    avoidReasons: ["使用者個人避開", "國民黨參選人／政治人物", "國民黨立委服務團隊關聯"],
    confidence: "medium",
    status: "personal",
    summary: "使用者指定查核後列入個人避開：公開報導稱佀廣洋為國民黨桃園市議員參選人，並以立委服務處助理／祕書身分出席桃園中山國小畢業典禮；多家媒體另報導其參選後出現學生時期霸凌指控與畢典政治化爭議。此筆以使用者個人避開與國民黨參選人／政治幕僚關聯列入，不作司法認定、違法定論、中資或中共關聯定論。",
    sources: [
      source("聯合報 - 畢典飄政治味？介紹傑出校友投入選戰 桃園中山國小校長惹議", "https://udn.com/news/story/6898/9560756", "2026-06-11", "報導家長質疑國民黨桃園市議員參選人佀廣洋出席畢典合理性；佀廣洋回應稱自己以畢業校友與立委助理身分出席。"),
      source("鏡週刊 - 國小畢典變造勢大會？桃園藍委兒參選議員被介紹傑出校友", "https://www.mirrormedia.mg/story/20260612edi042", "2026-06-12", "報導佀廣洋被介紹為投入議員選戰的校友，並稱其為立委服務處祕書。"),
      source("Yahoo 新聞／NOWnews - 佀廣洋涉霸凌最愛撂這句？她：萬美玲辭立委", "https://tw.news.yahoo.com/%E4%BD%80%E5%BB%A3%E6%B4%8B%E6%B6%89%E9%9C%B8%E5%87%8C%E6%9C%80%E6%84%9B%E6%92%82%E9%80%99%E5%8F%A5-%E5%A5%B9-%E8%90%AC%E7%BE%8E%E7%8E%B2%E8%BE%AD%E7%AB%8B%E5%A7%94-060151648.html", "2026-06-30", "報導佀廣洋宣布參選 2026 桃園市議員後，學生時期霸凌指控在社群延燒；此來源只作爭議脈絡，不作司法事實認定。"),
    ],
    aiNotes: "此筆是 personal：重點是使用者指定避開、國民黨參選人／政治幕僚關聯與公開媒體爭議脈絡。霸凌相關內容以『被指控／媒體報導／社群爭議』表述，不寫成法院或官方認定。不要把『市議員參選人』『助理』『祕書』『萬美玲』『國民黨』『霸凌』等泛稱或關聯人物放入 alias，避免誤命中其他人。",
    lastReviewed: "2026-06-30",
  }),
  ...splitRecord(record({
    id: "taoyuan-local-figures-si-guangyang-support-screenshot-personal",
    name: "簡郁陞、劉宗樺、李珮瑜、王秀璞",
    aliases: ["簡郁陞", "劉宗樺", "李珮瑜", "王秀璞"],
    country: "台灣",
    categories: ["政治／個人避開"],
    avoidReasons: ["使用者個人避開", "使用者提供截圖", "地方政治支持關聯"],
    confidence: "medium",
    status: "personal",
    summary:
      "使用者指定列入個人避開：使用者提供截圖，畫面列有簡郁陞、劉宗樺、李珮瑜、王秀璞等姓名，並呈現其與既有 si-guangyang-kmt-taoyuan-candidate 關聯對象的政治支持／加油脈絡。此筆僅記錄使用者依該截圖採取的個人避開，不作上述四人職務、候選資格、官方背書、法律違規、司法認定，或任何未由截圖直接支持的負面事實定論。",
    sources: [
      source(
        "使用者提供截圖 - 桃園地方政治支持畫面",
        "",
        "2026-07-07",
        "使用者提供截圖／OCR 線索顯示 Threads 發文者為 soonggee1227；畫面文字列有簡郁陞、劉宗樺、李珮瑜、王秀璞等姓名，並附桃園市桃園區里別與職稱／參選相關描述；畫面另可見其中一人與既有 si-guangyang-kmt-taoyuan-candidate 關聯對象合照及批評性紅字。此來源僅支撐使用者提供畫面內容與個人避開理由；不作四人現任職務、候選資格、官方背書、法律違規、司法認定、支持相關爭議或其他負面事實定論。"
      ),

    ],
    aiNotes:
      "此筆是 user-directed personal screenshot group record。搜尋鍵刻意只保留四位姓名；不可把佀廣洋、幫加油、里長、參選人、桃園區、春日里、寶民里、新埔里、豐林里、中原里、截圖爭議詞放入 name / aliases / identifiers，也不要為截圖脈絡補社群帳號或里別 identifiers。不可因既有 si-guangyang-kmt-taoyuan-candidate record 的其他爭議，推論四人涉入、背書或共同承擔；除非另有官方或本人公開來源，否則不要斷言四人的現任職務、候選資格、黨籍、里別、帳號歸屬或法律責任。",
    lastReviewed: "2026-10-19",
  }), [
    ["簡郁陞", []],
    ["劉宗樺", []],
    ["李珮瑜", []],
    ["王秀璞", []]
  ].map(([name, aliases, overrides = {}]) => ({
    name,
    aliases,
    summary: "使用者依所提供桃園地方政治支持畫面，指定對姓名" + name + "個人避開。截圖只作本人姓名及使用者選擇的線索，不確認現任職務、候選資格、黨籍、帳號歸屬、官方背書或法律責任，亦不因畫面關聯而繼承佀廣洋的其他爭議。",
    aiNotes: "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
    ...overrides,
  }))),
  ...splitRecord(record({
    id: "five-persons-screenshot-personal-2026-07-20",
    name: "蔡清松／劉偉龍／洪堯昆／吳星澄／陳飛龍",
    aliases: ["蔡清松", "劉偉龍", "洪堯昆", "吳星澄", "陳飛龍"],
    country: "",
    categories: ["人物"],
    avoidReasons: ["使用者個人避開"],
    confidence: "medium",
    status: "personal",
    summary:
      "使用者提供截圖並指定將蔡清松、劉偉龍、洪堯昆、吳星澄、陳飛龍列入個人避開。截圖僅支持上述五個姓名；本筆不確認五人的身分、職務、彼此關係、任何公司、行為、事件、動機或法律／行政狀態。",
    sources: [
      source(
        "使用者提供截圖 - 五人姓名",
        "",
        "2026-07-20",
        "使用者提供截圖並指定個人避開；截圖僅可辨識蔡清松、劉偉龍、洪堯昆、吳星澄、陳飛龍五個姓名，不確認身分、職務、彼此關係、任何公司、行為、事件、動機或法律／行政狀態。",
      ),
    ],
    aiNotes:
      "此筆是 screenshot-only / user-directed personal group record。後續僅可說使用者提供截圖並指定將上述五個姓名列入個人避開；截圖只支持姓名，不確認五人的身分、職務、彼此關係、任何公司、行為、事件、動機或法律／行政狀態。searchable fields 僅保留五個完整姓名；不要加入任何其他人名、組織、職稱、事件、理由或法律／行政狀態詞。",
    lastReviewed: "2026-07-20",
  }), [
    ["蔡清松", []],
    ["劉偉龍", []],
    ["洪堯昆", []],
    ["吳星澄", []],
    ["陳飛龍", []]
  ].map(([name, aliases, overrides = {}]) => ({
    name,
    aliases,
    summary: "使用者依所提供截圖，指定對姓名" + name + "個人避開。現有材料只支持這個姓名，未確認真人身分、職務、關係、公司、行為、事件、動機或法律／行政狀態；不推定為其他同名者，也不套用截圖中其他姓名的事實。",
    aiNotes: "本次僅將既有紀錄拆成獨立對象，沿用原lastReviewed與來源日期，未重新查核；只適用本對象，不套用其他成員言論、事件或法律責任。",
    ...overrides,
  }))),
  record({
    id: "ma-chenghao-hualien-events-screenshot-personal",
    name: "馬呈豪",
    aliases: ["马呈豪"],
    country: "",
    categories: ["政治／個人避開"],
    avoidReasons: ["使用者個人避開"],
    confidence: "low",
    status: "personal",
    summary:
      "使用者指定列入個人避開：使用者提供 Threads 截圖，將馬呈豪與花蓮光復救災義煮團受阻、花蓮豐年節舉牌者遭警方帶離的事件連結。公開來源可確認兩起事件各有報導，但未取得可將攔阻、帶離或決策指令歸責馬呈豪的直接來源。此筆只記錄使用者依截圖與有限公開脈絡採取的個人避開，不認定其下令、違法、官方認定或法律責任。",
    sources: [
      source(
        "使用者提供 Threads 截圖 - 馬呈豪與花蓮事件線索",
        "",
        "2026-07-22",
        "截圖可見帳號 chentiduchen 的貼文及 dennylu_tw 轉貼圖，文字將『花蓮原民處長：馬呈豪』與光復救災義煮團受阻、豐年節舉牌者遭警方帶離的事件連結；此來源僅支撐使用者提供社群線索與個人避開理由，不獨立證明馬呈豪下令、參與、違法或負有法律／行政責任。",
      ),
      source(
        "中央社 - 社福第一線馬呈豪接任花蓮原住民行政處長",
        "https://www.cna.com.tw/news/aloc/202411260107.aspx",
        "2024-11-26",
        "報導稱馬呈豪接任花蓮縣政府原住民行政處處長，並於 11 月 27 日正式接任；此來源僅支撐報導所載職務身分與時間點，不支撐兩起事件的決策或責任歸屬。",
      ),
      source(
        "公視 - 義煮團車輛遭警攔下無法出餐 花縣府：未來一律放行",
        "https://news.pts.org.tw/article/772703",
        "2025-09-29",
        "報導載明義煮團車輛曾遭警方攔下、縣府後稱表明用途後放行；此來源不支持馬呈豪個人作成攔阻、驅離或下令。",
      ),
      source(
        "公視 - 男子舉牌抗議花蓮豐年節 身攜山刀拒盤查遭警帶離",
        "https://news.pts.org.tw/article/818306",
        "2026-07-19",
        "報導載明豐年節現場有舉牌者遭警方帶離，並轉載警方對過程的說法；此來源不支持馬呈豪指揮、下令或應負責。",
      ),
    ],
    aiNotes:
      "此筆是 screenshot-source / user-directed personal record。可說使用者提供截圖，將馬呈豪與兩起花蓮公共事件連結，因此指定個人避開；公開來源可確認兩起事件曾被報導，但未取得可將攔阻、帶離或決策指令歸責馬呈豪的直接來源。不可寫成他趕走義煮團、下令逮捕、下令警方帶離、違法、官方認定或法律責任。searchable fields 僅保留馬呈豪與马呈豪；不要把原民處長、花蓮、光復、義煮團、豐年節、舉牌、逮捕、警察、chentiduchen、dennylu_tw、Threads 或事件／指控詞放入 aliases / identifiers。",
    lastReviewed: "2026-07-22",
  }),
  record({
    id: "zhu-guorong-taiwan-securities-conviction-personal",
    name: "朱國榮",
    aliases: [],
    country: "",
    categories: ["人物", "金融服務", "個人避開"],
    avoidReasons: ["使用者個人避開"],
    confidence: "high",
    status: "personal",
    summary:
      "使用者提供截圖並指定個人避開。司法院可查臺灣高等法院 108 年度金上重訴字第 35 號（證券交易法等）及一審脈絡；自由時報與太報於 2024 年 9 月報導最高法院駁回上訴，朱國榮因內線交易及操縱龍邦股價相關罪判刑 16 年確定。此筆只記錄可交叉核對的台灣證券案件，與泰山企業分開；不納入截圖所述的澳門舊案、通緝、偷渡、身分或其他未取得一手來源的敘事。",
    sources: [
      source(
        "使用者提供 Threads 截圖 - 泰山／朱國榮關聯線索",
        "",
        "2026-07-22",
        "截圖可見帳號 foodiepapa.go 的貼文，將朱國榮、泰山及澳門舊案／身分敘事連結。此來源僅支撐使用者提供社群線索與個人避開理由；截圖內容未獨立證明人物案件、身分或泰山責任，未被用作本筆定讞證券案件的證據。",
      ),
      source(
        "司法院裁判書查詢 - 臺灣高等法院 108年度金上重訴字第35號",
        "https://judgment.judicial.gov.tw/FJUD/default.aspx",
        "查核日 2026-07-22",
        "裁判書系統可查高院 108 年度金上重訴字第 35 號（2023-04-26，證券交易法等）與臺灣臺北地方法院 105 年度金重訴字第 8 號的一審脈絡；此來源支撐台灣案件案號與程序，不支撐截圖所稱澳門舊案或身分敘事。",
      ),
      source(
        "自由時報 - 中信國寶弊案 朱國榮重判16年定讞",
        "https://stock.ltn.com.tw/article/vlcyl0hmnf3x",
        "2024-09-12",
        "報導最高法院駁回上訴，朱國榮就中信／台壽保內線交易與操縱龍邦股價相關案件判刑 16 年確定；此來源用於最高法院結果的媒體報導，不外推至其他事件。",
      ),
      source(
        "太報 - 朱國榮涉炒股被判16年定讞",
        "https://www.taisounds.com/news/content/97/146957",
        "2024-09-12",
        "報導同一台灣證券案件的最高法院結果，作為獨立交叉來源；標題所用歷史人物標籤及其餘背景敘事不作本筆事實依據。",
      ),
    ],
    aiNotes:
      "此筆是 user-directed personal record，僅限可交叉核對的台灣證券案件與 2024 年媒體所報最高法院定讞結果。可說朱國榮在該內線交易及操縱龍邦股價相關案件中判刑 16 年確定；不可寫成泰山對其個人案件負責，也不可納入或確認澳門、1980、1982、殺人、通緝、偷渡、身分證、中國人、朱子昭、龍邦、保勝、國寶集團、泰山企業、1218、foodiepapa.go、frenk223311、台灣新聞網、Threads 等未核實／公司關係／來源／理由詞。searchable fields 僅保留朱國榮。",
    lastReviewed: "2026-07-22",
  }),
  record({
    id: "liu-yucheng-da-an-primary-second-instance-202607",
    name: "劉育成",
    aliases: [],
    country: "",
    categories: ["司法／人物案件"],
    avoidReasons: ["二審維持妨害性自主等罪判決"],
    confidence: "high",
    status: "confirmed",
    summary:
      "以南投縣竹山鎮大鞍國小前校長劉育成為限，臺灣高等法院臺中分院 113年度侵上訴字第85號 2026年7月15日判決駁回上訴，維持原審就加重強制性交、加重強制猥褻及成年人故意對兒童性騷擾等罪所定應執行有期徒刑15年8月。判決部分仍可上訴，本專案未取得全案確定資料；不得誤標為校名『竹山國小』任職案件，也不將判決範圍外的其他敘事視為已獲法院確認。",
    sources: [
      source(
        "臺灣高等法院臺中分院 113年度侵上訴字第85號刑事判決",
        "https://judgment.judicial.gov.tw/FJUD/data.aspx?ty=JD&id=TCHM%2C113%2C%E4%BE%B5%E4%B8%8A%E8%A8%B4%2C85%2C20260715%2C5&ot=in",
        "2026-07-15",
        "判決明載上訴人即被告為劉育成，主文為上訴駁回；內容記載其任職歷程包含竹山鎮大鞍國小代理校長／校長，並維持原審所定應執行有期徒刑15年8月。判決書所列仍可上訴範圍，故不表述全案已確定。",
      ),
      source(
        "臺灣南投地方法院 112年度侵訴字第26號判決新聞稿",
        "https://www.judicial.gov.tw/tw/cp-1888-1090044-bee0d-1.html",
        "2024-05-15",
        "法院新聞稿載明一審對被告劉○○就加重強制性交、加重強制猥褻及成年人故意對兒童性騷擾等罪判處應執行有期徒刑15年8月，並於當時註明全案尚未確定。二審判決將一審案號與劉育成直接橋接。",
      ),
      source(
        "監察院：大鞍國小校長劉育成彈劾案",
        "https://www.cy.gov.tw/News_Content.aspx?n=792&s=28524",
        "查核日 2026-07-23",
        "監察院公開頁面標題為南投縣竹山鎮大鞍國民小學校長劉育成涉性侵害、性騷擾學生彈劾案；此為監察行政程序來源，不取代刑事判決的罪名與程序範圍。",
      ),
    ],
    aiNotes:
      "本筆以司法院二審判決為核心，僅限劉育成與竹山鎮大鞍國小的直接身分橋接。可說二審駁回上訴、維持原審應執行15年8月；不可說全案定讞，不可將其任職寫成校名『竹山國小』，也不可把社群／媒體提及的其他人數、未起訴事件或政治敘事納入判決事實。searchable fields 僅保留劉育成；不要把學校、地名、罪名、刑期、案號、受害人數、監察院、檢察署、媒體、政治或平台詞放入 aliases / identifiers。",
    lastReviewed: "2026-07-23",
  }),
  record({
    id: "chen-rongchang-mandatory-reporting-personal-202607",
    name: "陳榮昌",
    aliases: [],
    country: "",
    categories: ["教育／人物", "個人避開"],
    avoidReasons: ["監察院調查所列未依法通報問題"],
    confidence: "medium",
    status: "personal",
    summary:
      "陳榮昌與監察院調查報告所載『延平國小陳姓輔導主任、後任竹山國小校長』之職務鏈相符。監察院報告記載，該主任於91、92學年度受理、訪談並留存學生對劉育成的投訴，但未依規定完成責任通報。此筆列為使用者個人避開；不表述為劉育成刑案被告、共犯或有刑事判決，亦不稱其為現任竹山國小校長（校方資料列其於2025年7月退休）。",
    sources: [
      source(
        "監察院 113教調0008 調查報告",
        "https://www.cy.gov.tw/CyBsBoxContent.aspx?n=133&s=28649",
        "2024-03-22",
        "報告公布版記載『延平國小陳○○輔導主任（現為南投縣竹山鎮竹山國民小學校長）』曾受理、訪談並留存學生投訴，卻未依規定通報；該文件以遮名方式呈現，不能單靠此文件確認全名或主張刑事責任。",
      ),
      source(
        "竹山國小：歷任校長",
        "https://cses.ntct.edu.tw/p/412-1073-1431.php",
        "查核日 2026-07-23",
        "校方頁面列第十一任校長陳榮昌任期為民國109年8月至114年7月退休；此來源用於職務時間鏈與退休狀態，不支撐未通報事件本身。",
      ),
      source(
        "報導者：兒少性侵追訴期與校園通報專題",
        "https://www.twreporter.org/a/statute-of-limitations-on-child-sex-crimes",
        "2025-04-13",
        "報導以具名受訪與資料整理描述陳榮昌為當年國小輔導室主任、後任竹山國小校長；此來源與官方遮名職務—學校—時間鏈交叉支持姓名辨識，但不把受訪者對事件的評價升格為刑事認定。",
      ),
    ],
    aiNotes:
      "此筆是來源限定的 personal record。官方調查報告未公開該主任全名，陳榮昌姓名橋接來自職務、學校、時間與具名報導的交叉比對；因此只可說身分鏈相符及官方所載未依規定通報問題。不可寫成劉育成刑案被告、共犯、包庇、刑事判決或現任校長；不可將未具名的後續處分直接歸屬陳榮昌。searchable fields 僅保留陳榮昌；不要將學校、地名、主任、通報、兒少、劉育成、刑案、共犯、媒體或平台詞放入 aliases / identifiers。",
    lastReviewed: "2026-07-23",
  }),
  record({
    id: "he-shengfeng-public-reporting-personal-202607",
    name: "何勝豐",
    aliases: [],
    country: "",
    categories: ["政治／公眾人物"],
    avoidReasons: ["使用者個人避開"],
    confidence: "low",
    status: "personal",
    summary:
      "使用者依公開報導所述的事件關聯列何勝豐為個人避開。官方資料確認劉育成案早年有未具名地方民代參與協調，且後期有未具名民代施壓情節；《報導者》引述受訪者將早年未具名民代指向何勝豐。何勝豐則公開承認與劉育成熟識，並否認包庇、施壓或要求不得查辦。現有官方文件未具名何勝豐為本案調查、起訴、處分或判決對象。",
    sources: [
      source(
        "南投縣議會：議長介紹",
        "https://www.ntcc.gov.tw/tw/about/index.aspx",
        "查核日 2026-07-23",
        "南投縣議會官方頁面列『議長 何勝豐』；此來源僅支撐其公開職務身分。",
      ),
      source(
        "監察院：劉育成案調查結果與糾正南投縣政府",
        "https://www.cy.gov.tw/News_Content.aspx?n=125&s=29604",
        "2024-03-21",
        "監察院資料記載早年有未具名地方民意代表參與協調，及後期有未具名民意代表施壓情節；官方文件未具名何勝豐，故不將該身分直接認定為何勝豐。",
      ),
      source(
        "報導者：兒少性侵追訴期與校園通報專題",
        "https://www.twreporter.org/a/statute-of-limitations-on-child-sex-crimes",
        "2025-04-13",
        "報導引述受訪者稱其父母曾請時任竹山鎮民代表主席何勝豐到場，並有受訪者將監察院未具名民代指向何勝豐；此為具名媒體歸屬的受訪者說法，不是官方具名認定。",
      ),
      source(
        "自由時報：何勝豐就事件關聯的公開回應",
        "https://news.ltn.com.tw/news/politics/breakingnews/5149194",
        "2025-08-19",
        "報導記載何勝豐承認與劉育成熟識，稱熟識與學校經費爭取有關，並否認包庇、施壓或要求不得查辦；此來源保存其本人受訪回應，不證實任何一方指控。",
      ),
    ],
    aiNotes:
      "此筆是 user-directed personal / low-confidence record。官方文件只提未具名民意代表，並未具名何勝豐；報導者的何姓身分連結是受訪者說法，自由時報則保存何勝豐承認熟識及否認包庇／施壓的公開回應。不可寫成何勝豐包庇、施壓、壓案、共犯、被調查、被起訴、被處分或涉案。searchable fields 僅保留何勝豐；不要將議長、民意代表、學校、地名、劉育成、協調、施壓、包庇、政治、監察院、媒體或平台詞放入 aliases / identifiers。",
    lastReviewed: "2026-07-23",
  }),
  record({
    id: "cao-zhongyi-recall-social-screenshot-personal-20260816",
    name: "曹中議",
    aliases: [],
    country: "台灣",
    categories: ["運動／人物"],
    avoidReasons: [
      "使用者個人避開",
      "使用者提供公開社群截圖線索",
      "兵役／教召相關言論觀感",
    ],
    confidence: "low",
    status: "personal",
    summary:
      "使用者明確要求將第一張課程宣傳圖中可辨識的「角力選手 曹中議 教練」列入個人避雷。第二張社群截圖轉述一名「正在教召的角力國手」對兵役、納稅、國家安全、人民自由與義務的爭論，畫面另可見帳號 `0809_tsao`；但本輪未取得原始貼文、完整限時動態、可重現的帳號—人物身分橋接或本人回應，因此不確認曹中議就是該帳號／截圖所稱角力國手，也不確認其政治立場、完整言論、發布責任、違法或法律責任。收錄範圍限曹中議本人，不擴及天母豐盛協會、課程、場館、其他教練或角力運動。",
    sources: [
      source(
        "使用者提供課程宣傳截圖 - 曹中議教練",
        "",
        "2026-08-16",
        "圖片可辨識「天母豐盛協會 社區照顧關懷據點」與「壯世代 你我的健康新主張」課程宣傳，並可讀到「角力選手 曹中議 教練」。此來源只支撐截圖中的姓名／職稱文字線索與使用者後續「加避雷」的個人避開決定，不獨立確認人物目前身分、課程主辦關係或其他外部事實。證據檔：evidence/user-submissions/2026-08-16-cao-zhongyi-course-and-social-screenshots.jpeg；SHA-256：a852946c75d63dd1134f4085da7a4e0cd0af2e267dc11dd495ad1273d15d5484。",
      ),
      source(
        "使用者提供社群截圖 - 教召／兵役言論線索",
        "",
        "2026-08-16",
        "截圖上方貼文轉述「正在教召的角力國手」的限時動態，內嵌畫面可見帳號 `0809_tsao` 與關於繳稅、國家安全、人民自由及兵役／教召義務的對話；此來源只支撐截圖可見的轉述與帳號字串，不獨立證明曹中議與 `0809_tsao` 為同一人、不證明原始限時動態完整內容、本人發言／發布責任、政治立場或法律責任。證據檔：evidence/user-submissions/2026-08-16-cao-zhongyi-recall-social-screenshot.png；SHA-256：941f2040bba359010a5f8c6d7427ed0fc6b1396c01e63e061150559e18c08608。",
      ),
    ],
    aiNotes:
      "此筆是 screenshot-only / user-directed public-person personal record，信心為 low。第一張只支持圖片出現「曹中議」及「角力選手／教練」文字；第二張是社群轉述與嵌入限時動態，雖可見 `0809_tsao`，但沒有原始永久連結、完整上下文或可重現的帳號—真人橋接，因此不可把兩張圖直接改寫成曹中議已確認發表該段兵役／教召言論。可說使用者因兩張圖形成的公開內容觀感指定個人避雷；不可寫成政治立場、違法、官方認定、本人承認、法律責任或對天母豐盛協會／課程／場館／其他教練的共同責任。searchable fields 僅保留曹中議；不要把 0809_tsao、天母豐盛協會、壯世代、課程、角力、教召、兵役、繳稅、國家安全、人民自由、義務、政治、社群平台或其他理由／脈絡詞放入 aliases／identifiers。",
    lastReviewed: "2026-08-16",
  }),
  record({
    id: "liao-zhixiang-doctor-user-directed-personal-20260828",
    name: "廖致翔",
    aliases: [],
    country: "",
    categories: ["醫療／人物"],
    avoidReasons: ["使用者個人避開"],
    confidence: "high",
    status: "personal",
    summary:
      "使用者明確要求將廖致翔醫師本人列入個人避雷，但未提供避雷原因；本紀錄因此只保存使用者的個人避開決定，不推測或附加任何爭議、政治立場、醫療行為、醫療品質、違法、處分或法律責任。臺中榮民總醫院官方醫師資料可直接核對完整姓名「廖致翔」、英文名 Chih-Hsiang Liao，以及神經外科主治醫師身分；該來源只用於避免同名誤收，不作避雷理由。收錄範圍限廖致翔本人，不擴及臺中榮民總醫院、科別、同事、病人或其他同名者。",
    sources: [
      source(
        "使用者明確指定 - 廖致翔醫師個人避雷",
        "",
        "2026-08-28",
        "使用者直接要求「廖致翔醫生加到避雷」。此來源只支持將具名人物本人列為使用者個人避開；使用者未提供理由，因此不支持任何爭議、政治、醫療、違法、處分或法律責任主張。",
      ),
      source(
        "臺中榮民總醫院全球資訊網 - 廖致翔醫師",
        "https://www.vghtc.gov.tw/DoctorInfoDetail/5994?stampId=5439D&OPDSECTION=NS",
        "查核日 2026-08-28",
        "臺中榮民總醫院官方醫師資料顯示中文姓名「廖致翔」、英文名 Chih-Hsiang Liao，並列於神經外科、職稱為主治醫師；此來源只用於人物姓名與醫師身分橋接，不支持任何避雷原因、爭議、醫療品質判斷或法律責任。",
      ),
    ],
    aiNotes:
      "此筆是 user-directed minimal-scope public-person personal record。使用者只指定廖致翔醫師本人，未說明原因；可說使用者將其列為個人避雷，官方醫院頁只核對完整姓名與醫師身分。不可自行補寫醫療糾紛、醫療疏失、醫德、政治立場、發言、違法、主管機關處分、法院案件、服務品質或任何未提供理由。searchable fields 僅保留完整姓名「廖致翔」；不要把廖醫師、廖醫生、醫師、醫生、神經外科、主治醫師、臺中榮民總醫院、台中榮總、Chih-Hsiang Liao、科別、專長或來源名稱作 alias／identifier。",
    lastReviewed: "2026-08-28",
  }),
  record({
    id: "wang-hao-hao-613-swim-coach-social-screenshot-personal-20260828",
    name: "王皓",
    aliases: ["王子老師"],
    identifiers: ["hao.613", "hao_to_swim"],
    country: "",
    categories: ["運動／人物"],
    avoidReasons: ["使用者個人避開", "使用者提供社群私訊與人物宣傳截圖"],
    confidence: "medium",
    status: "personal",
    summary:
      "在持續圖片避雷收錄脈絡中，使用者提供 Threads 串文截圖、游泳教練宣傳圖及直接私訊截圖，並明確更正三張圖片指向同一個人。直接私訊截圖頁首清楚並列「王皓」與 `hao.613`；宣傳圖同版面顯示「王皓／王子老師」及 Instagram `hao_to_swim`，因此依使用者更正合併為單一人物 personal 紀錄。第一張 Threads 貼文文字將帳號寫為 `hao.163`，但內嵌及後續直接私訊頁首均顯示 `hao.613`，故只把 `hao.613` 列為搜尋識別，`hao.163` 僅保留作來源差異。直接私訊截圖可見外貌／身材貶抑、嘲諷及貶低文字；但截圖是局部畫面，未獨立驗證真偽、完整對話、帳號實際控制者、訊息發送責任、持續騷擾、違法或法律責任。宣傳圖中的學校、證照、經歷、服務與課程資訊均只視為圖片自述，不作獨立查證。收錄範圍限使用者指定的王皓本人，不擴及國立清華大學、中華泳協、泳池、學員、合作對象或游泳界。",
    sources: [
      source(
        "使用者明確更正 - 三張圖片為同一個人",
        "",
        "2026-08-28",
        "使用者在補充游泳教練宣傳圖後明確回覆「同一個人」，支持本次把第一張串文所指目標、宣傳圖中的王皓／王子老師／`hao_to_swim`，以及後續直接私訊截圖中的王皓／`hao.613` 合併為單一 personal intake；此更正只支持使用者指定的收錄與合併方向，不是第三方獨立身分查證，也不證明跨平台帳號控制權、圖片自述或私訊事件真偽。",
      ),
      source(
        "使用者提供 Threads 串文截圖 - hao.163／hao.613 帳號文字差異與私訊指稱",
        "",
        "2026-08-28",
        "截圖可見發文帳號 `vicktseng` 的貼文文字將目標寫為 `hao.163`，並指稱因其留言未繫安全帶後遭惡意留言、私訊及外貌／言語攻擊；同一畫面的內嵌聊天頁首字樣視覺上則為 `hao.613`。此來源只支持畫面存在上述貼文指稱及帳號文字差異，不單獨確認正確帳號、人物身分、對話完整性、主觀惡意、持續騷擾、違法或法律責任。證據檔：evidence/user-submissions/2026-08-28-hao-613-harassment-thread-screenshot.png；SHA-256：7354399acea0724303b81ff7f7004aa90e1237194ccc6ac7e3a37a272fa7f2a0。",
      ),
      source(
        "使用者提供直接私訊截圖 - 王皓 / hao.613",
        "",
        "2026-08-28",
        "直接私訊截圖頁首清楚並列顯示名稱「王皓」與帳號 `hao.613`；畫面可見灰色訊息含外貌／身材貶抑、嘲諷及貶低文字。此來源只支持截圖中的頁首與可見訊息，不獨立驗證截圖真偽、完整上下文、帳號控制權、訊息實際發送責任、持續騷擾、違法或法律責任。證據檔：evidence/user-submissions/2026-08-28-hao-613-direct-message-screenshot.png；SHA-256：c0df6c39c9f860ce5fb1c0d0c178f4cfcc23714b571d6919038e913a08fefbea。",
      ),
      source(
        "使用者提供游泳教練宣傳圖 - 王皓 / 王子老師 / hao_to_swim",
        "",
        "2026-08-28",
        "宣傳圖同版面顯示「王皓／王子老師」、Instagram `hao_to_swim`，並列學校、證照、泳訓經歷、服務範圍、課程地點與費用等宣傳文字；此來源只支持圖中文字與身分呈現，不獨立驗證學歷／在學關係、證照真實性或有效性、任職／教學經歷、現行招生狀態、課程品質或專業能力。專案證據副本已遮蔽電話與 QR Code，未保存或解碼其內容。證據檔：evidence/user-submissions/2026-08-28-wang-hao-swim-coach-profile.png；SHA-256：cbfaa6043fe7835e9ea2c4d15916d1bb2750523ba0b9bb025428c0ed78937fc1。",
      ),
    ],
    aiNotes:
      "此筆是 multi-image / user-directed public-person personal record。使用者明確更正三張圖指向同一個人；第三張直接私訊頁首清楚並列王皓與 hao.613，第二張宣傳圖同版面並列王皓、王子老師與 hao_to_swim，足供 personal intake 合併，但不是外部獨立身分驗證。第一張貼文本文的 hao.163 與內嵌／後續直接私訊畫面的 hao.613 不一致；以較直接的 hao.613 作 searchable identifier，hao.163 僅留在來源差異，不得作 name／alias／identifier。可說截圖可見外貌／身材貶抑與嘲諷文字；不可寫成騷擾成立、違法、完整對話、帳號控制權、本人承認、官方認定或法律責任。宣傳圖履歷只作圖片自述，不得改寫成已驗證學歷、證照、代表隊經歷或教學資格。searchable fields 僅王皓、王子老師、hao.613、hao_to_swim；不要把 hao.163、vicktseng、Threads、Instagram、國立清華大學、清華大學、中華泳協、游泳教練、泳池、學員、安全帶、惡意留言、私訊、外貌攻擊、身材、言語騷擾、嘲諷、違法、電話、QR Code 或其他理由／機構／泛稱作 alias／identifier。收錄範圍限使用者指定的王皓本人。",
    lastReviewed: "2026-08-28",
  }),
  record({
    id: "yao-shuwen-taipei-social-affairs-child-protection-remarks-personal-20260831",
    name: "姚淑文",
    aliases: [],
    country: "台灣",
    categories: ["政治／公眾人物"],
    avoidReasons: [
      "使用者個人避開",
      "臺北市政府社會局局長",
      "10歲女童疑遭性猥褻安置爭議中的公開回應與質詢現場言論",
      "使用者認為回應將安置責任轉向女童並造成二次傷害觀感",
    ],
    confidence: "high",
    status: "personal",
    summary:
      "使用者明確要求將臺北市政府社會局局長姚淑文本人列入個人避雷，並以「有夠噁心」表達對其處理及回應 10 歲女童疑遭性猥褻、通報後約 240 天未安置爭議的強烈反感。臺北市政府社會局官方局長簡介直接列姚淑文為局長；中央社 2026-08-26 具名報導記載，議員指稱女童在家遭性猥褻、通報後仍未安置，社會局則表示持續訪視、女童曾表達不願安置，並已啟動司法安置程序。NOWnews 2026-08-28 具名報導記載，姚淑文先前以女童表達不想到機構及其後未再發生猥褻回應，市議會質詢時又被麥克風收音說「那是事實」及「那為什麼你要召開記者會跟媒體」；議員許淑華批評這類說法把責任推給女童、造成二次傷害。依使用者價值判斷，收錄姚淑文本人。現有來源可證明其身分、社會局公開說法及具名媒體記錄的質詢現場言論，但不等於法院、監察院或主管機關已認定姚淑文失職、違法、虐待兒童或須負法律責任；「二次傷害」保留為議員批評及使用者觀感。收錄範圍不擴及臺北市政府社會局基層社工、其他市府人員、現代婦女基金會或她過去任職的組織。",
    sources: [
      source(
        "使用者明確指定－姚淑文個人避雷",
        "",
        "2026-08-31",
        "使用者直接表示「姚淑文把這個社會局局長避雷，有夠噁心」。此來源支持將姚淑文本人列為使用者個人避雷，以及使用者對本次事件處理／言論的強烈負面觀感；不單獨證明職稱、事件經過、具體發言、失職、違法、官方處分或法律責任。",
      ),
      source(
        "臺北市政府社會局－局長簡介：姚淑文",
        "https://dosw.gov.taipei/News_Content_Leader.aspx?n=F4BAC53D6E610CA4&sms=7CAF6BD4D3E48630&s=11D26C260A8002EF",
        "查核日 2026-08-31",
        "臺北市政府社會局官方頁面列姓名「姚淑文」、職稱「局長」、任職單位「臺北市政府社會局」；此來源只作現職與同名身分橋接，不支持本次個案經過、議會言論、失職、違法或責任判斷。",
      ),
      source(
        "中央社－議員揭女童在家遭性猥褻市府未安置　北市社會局：已啟動程序",
        "https://www.cna.com.tw/news/aloc/202608260115.aspx",
        "2026-08-26",
        "記者陳昱婷具名報導記載，議員許淑華與馬郁雯稱女童在家遭性猥褻、通報後約 240 天仍未安置；社會局回應稱社工持續訪視、女童曾在個別詢問時表達不願安置，並已啟動司法安置程序。此來源支持爭議背景與社會局公開說法，不等於法院或監察機關已認定姚淑文個人失職、違法或須負法律責任。",
      ),
      source(
        "NOWnews－不認二次傷害被猥褻女童！北市社會局長嗆許淑華：為何開記者會？",
        "https://www.nownews.com/news/6870073",
        "2026-08-28",
        "記者蘇柏銓具名報導記載，姚淑文先前以女童表達不想到機構及去年底至同年 8 月未再發生猥褻回應；市議會質詢時，姚淑文與市長交談被麥克風收音說「那是事實」，其後反問「那為什麼你要召開記者會跟媒體」。報導同時記載許淑華批評這些說法把責任推給女童、造成二次傷害。此來源支持具名媒體記錄的現場言論與議員批評，不等於「二次傷害」已有司法、監察或主管機關正式認定。",
      ),
    ],
    aiNotes:
      "此筆是 source-backed / user-directed public-official personal record。可說姚淑文是臺北市政府社會局局長；中央社支持女童遭猥褻、約 240 天未安置的爭議背景與社會局公開說法；NOWnews 支持具名報導記錄的「那是事實」及「那為什麼你要召開記者會跟媒體」等質詢現場言論。可說議員許淑華批評這些回應把責任推給女童並造成二次傷害，使用者因此明確指定姚淑文本人避雷；不可把議員批評或使用者的「噁心」觀感改寫成法院、監察院或主管機關已認定失職、違法、虐待、二次傷害成立或法律責任。社會局稱女童曾表達不願安置是官方說法，不得改寫成女童應自行負責，也不要用它抹除社會局仍於事件後啟動司法安置程序的事實。searchable fields 僅保留姚淑文；不要把臺北市政府社會局、社會局長、許淑華、馬郁雯、蔣萬安、女童、10歲、240天、猥褻、安置、二次傷害、噁心、記者會、社工、現代婦女基金會或其他理由／職稱／關聯人物作 aliases／identifiers。責任範圍限姚淑文本人，不擴及基層社工、其他市府人員或她過去任職組織。",
    lastReviewed: "2026-08-31",
  }),
  record({
    id: "chen-hong-shanghai-culinary-work-personal-20261127",
    name: "陳鴻",
    aliases: [],
    identifiers: [],
    country: "台灣",
    categories: ["媒體娛樂"],
    avoidReasons: ["使用者個人避開", "曾在中國市場從事餐飲工作與商業合作"],
    confidence: "medium",
    status: "personal",
    summary: "使用者因《阿鴻上菜》主持人陳鴻曾在中國從事餐飲工作與商業合作，選擇個人避開。其官方履歷載明他於 2012 年 3 月擔任上海 Kee Club 客座主廚，同年 7 月起為小南國旗下上海慧公館擔任美食與創意大使；欣傳媒當年具名報導記載慧公館合作為期三個月，並介紹他開發的菜色。這些是歷史經歷，不代表目前仍在中國發展，也不能據此推定政治立場。",
    sources: [
      source("陳鴻官方網站－陳鴻（阿鴻）官方檔案館", "https://chenhongofficial.com/?lang=en", "查核日 2026-11-27", "本人公開履歷對位《阿鴻上菜》及 2012 年上海 Kee Club 客座主廚、慧公館餐飲合作兩段經歷。"),
      source("欣傳媒／蕃新聞－陳鴻上海上菜／和慧公館攜手 創意料意新菜色", "https://n.yam.com/Article/20120721650115", "2012-07-21", "王志峰具名上海報導陳鴻自 2012 年 7 月 19 日起為慧公館擔任為期三個月的美食與創意大使，並報導他為該餐廳設計的菜色。"),
    ],
    aiNotes: "收錄限陳鴻本人及已核的歷史商業經歷。未採發文者的標籤、節目爭議或留言，不推定政治立場、現行活動或蔡康永及合作方有相同理由。只以本人姓名比對。",
    lastReviewed: "2026-11-27",
  }),
  record({
    id: "mrjohnsonlintw-public-creator-personal-20261127",
    name: "強生先生",
    aliases: [],
    identifiers: ["mrjohnsonlintw", "@mrjohnsonlintw", "mrjohnsontw", "@mrjohnsontw"],
    country: "台灣",
    categories: ["媒體娛樂"],
    avoidReasons: ["使用者指定個人避開"],
    confidence: "medium",
    status: "personal",
    summary: "使用者指定避開以「強生先生」為名經營的公開創作者帳號及其直接推廣的「街頭實戰幫」，未另述具體事由。公開連結頁自介為搭訕與兩性主題，列出「街頭實戰幫」；同名 YouTube 頻道列出交友教學，首頁影片說明連回同一公開連結頁及 Instagram 帳號 mrjohnsonlintw。只依公開經營身分收錄，不指認本名，也不定性課程或個別行為。",
    sources: [
      source("強生先生－公開連結頁", "https://linktr.ee/mrjohnsonlintw", "查核日 2026-11-27", "頁面以 mrjohnsonlintw 自介為強生先生的搭訕與兩性專頁，列有街頭實戰幫的 Skool 連結。僅支持品牌、帳號及直接推廣的服務。"),
      source("強生先生－YouTube 公開頻道", "https://www.youtube.com/channel/UCSTr1BFcSvooTU8faA0jC8g", "查核日 2026-11-27", "頻道顯示名稱強生先生、帳號 mrjohnsontw；首頁影片說明連回 Linktree 與 Instagram mrjohnsonlintw。僅作公開帳號及交友教學內容對位，不採節目標題或自述故事為客觀事實。"),
      source("街頭實戰幫－Skool 公開招生頁", "https://www.skool.com/mrjohnsonstreet-9393/about", "查核日 2026-11-27", "由本人公開連結頁連到此招生頁；頁面署名 Johnson Lin，並稱強生先生在社團提供搭訕教學。只確認公開署名及服務關聯；署名不是法定姓名證明，未進入私人社團。"),
    ],
    aiNotes: "精準比對限公開名稱與兩種公開帳號字串（含 @ 變體）。街頭實戰幫是本筆適用的直接推廣服務，不當人物別名；不延伸至 Skool 平台、學員、貼文提及者或其他同名者。截圖中的貼文反駁女性只看金錢，未把該說法或貼文中的任何主張當成避雷事由；不推定違法、騷擾、課程成效或未確認的自然人身分。",
    lastReviewed: "2026-11-27",
  }),
  record({
    id: "thatishowyoulearn-public-coach-personal-20261130",
    name: "開口說英文",
    aliases: ["ThatIsHowYouLearn", "Zorien Peck"],
    identifiers: ["@thatishowyoulearn"],
    country: "",
    categories: ["教育／人物"],
    avoidReasons: ["使用者指定個人避開"],
    confidence: "medium",
    status: "personal",
    summary: "使用者指定個人避開「開口說英文」（ThatIsHowYouLearn）的公開教練帳號及其直接連結的 Taiwan English Speakers 口說人社群，未另述具體理由。使用者提供的 Threads 截圖自介寫有「全台唯一能讓你雅思20天提升兩級的口說教練」；這是截圖所示的帳號自述，不是經查證的成效、保證或詐騙認定。公開招生頁介紹英文口說，並寫明不適合想拿證書或學考試技巧的人，不將該社群當作雅思服務。",
    sources: [
      source("英文口說社群－Skool 公開招生頁", "https://www.skool.com/tw-speaker/about", "查核日 2026-11-30", "使用者提供的 Threads 截圖自介直接連到此頁。招生頁署名 Zorien Peck，介紹英文口說，並列出不適合想拿證書或學考試技巧的人；不佐證截圖中的雅思宣稱。"),
      source("Zorien Peck－Skool 公開個人頁", "https://www.skool.com/@zorien-peck-7341", "查核日 2026-11-30", "由招生頁署名連入；個人頁顯示 Zorien Peck 並列其為該社群的擁有者。只確認本人公開經營署名及社群角色，不證明法定姓名。"),
    ],
    aiNotes: "僅以公開帳號名稱、中英文公開名稱及本人英文署名識別；社群名稱只說明範圍，不作搜尋鍵。只收該教練帳號及直接連結的社群，不納其他課程、學員、平台或合作方。Threads 原頁未取到，宣稱只按使用者私有截圖記錄，不推定成效、費用或違法。",
    lastReviewed: "2026-11-30",
  }),
];
