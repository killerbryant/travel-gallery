export type LayoutMode = 'editorial' | 'masonry' | 'grid';
export type MatStyle = 'mat' | 'borderless';
export type CaptionMode = 'always' | 'hover' | 'hidden';
export type ThemeMode = 'light' | 'dark';

export interface GallerySettings {
  theme: ThemeMode;
  layout: LayoutMode;
  matStyle: MatStyle;
  colsDesktop: number;
  colsMobile: number;
  gap: number;
  radius: number;
  captionMode: CaptionMode;
}

export const SITE_INFO = {
  brandEn: 'EDISON DAI',
  brandSub: 'TRAVEL PHOTOGRAPHY',
  title: 'Edison Dai｜旅拍影像典藏與授權',
  description: 'Edison Dai 個人旅拍影像典藏庫，收錄日本與韓國等地之城市、海岸與街景紀錄，提供數位、印刷與典藏輸出影像授權。',

  // 首頁主視覺文案
  heroEyebrow: 'TRAVEL PHOTOGRAPHY · IMAGE LICENSING',
  heroHeadline: '在遠方的靜默光影裡，留存值得典藏的時刻。',
  heroSubheadline: 'Edison Dai — 旅拍影像紀實・數位與出版影像授權',
  availability: '僅提供既有旅拍影像授權・非承接委託攝影',

  // 聯絡與社群資訊（僅保留 IG 與 Threads）
  email: 'killerbryant@gmail.com',
  location: 'Taiwan',
  socials: [
    { label: 'Instagram', handle: '@killerbryant', url: 'https://www.instagram.com/killerbryant/' },
    { label: 'Threads', handle: '@killerbryant', url: 'https://www.threads.net/@killerbryant' },
  ],

  // 頁尾版權聲明
  copyrightName: 'Edison Dai',
  copyrightNote: 'All Rights Reserved · 影像授權洽詢 killerbryant@gmail.com',

  // 功能開關
  // 正式公開時若不希望訪客看到右上角「版面設定」抽屜按鈕，改成 false 即可
  showSettingsButton: true,
  // 軟性影像保護（攔截圖片右鍵與拖曳並顯示版權提示；註：瀏覽器層級僅為防呆嚇阻，非 DRM 加密）
  protectImages: true,
};

export const LICENSING_SCOPE = [
  {
    roman: 'I',
    title: '數位與媒體授權',
    titleEn: 'DIGITAL & EDITORIAL',
    description: '適用於網站專題、電子報、社群圖文、線上媒體報導與旅遊內容平台之單次或期間授權。',
  },
  {
    roman: 'II',
    title: '印刷與出版授權',
    titleEn: 'PRINT & PUBLICATION',
    description: '適用於雜誌、書籍、旅遊刊物、攝影畫冊、海報及實體展覽主視覺等印刷輸出用途。',
  },
  {
    roman: 'III',
    title: '收藏輸出與專屬授權',
    titleEn: 'FINE ART & EXCLUSIVE',
    description: '適用於空間陳列掛畫、無酸藝術微噴輸出，或特定期間與地區範圍之專屬使用權洽談。',
  },
];

export const LICENSING_STEPS = [
  {
    step: '01',
    title: '挑選作品並記下編號',
    detail: '於精選系列或影像典藏瀏覽作品，每幅照片與燈箱皆附有專屬參考編號（例如 ED-KYO-01183）。',
  },
  {
    step: '02',
    title: '來信說明使用範圍',
    detail: '寄信至 killerbryant@gmail.com，註明作品編號、預期用途（數位／印刷／輸出）、使用地區與授權期間。',
  },
  {
    step: '03',
    title: '確認報價與交付高解析檔',
    detail: '雙方確認授權範圍與條件後，提供無浮水印之高解析度影像檔案（sRGB JPEG／TIFF）供該次授權使用。',
  },
];

export const LICENSING_TERMS = [
  {
    label: 'SCOPE',
    value: '僅提供站內既有旅拍影像授權，不承接任何外拍或現場委託任務。',
  },
  {
    label: 'USAGE',
    value: '所有影像均依約定之用途、地區與期間授權，禁止未經許可之二次轉售、再授權或投入 AI 模型訓練。',
  },
  {
    label: 'CREDIT',
    value: '編輯與媒體類用途原則上請標註影像來源為 © Edison Dai；去署名或特殊使用請於來信時一併說明。',
  },
  {
    label: 'PRIVACY',
    value: '網站公開展示版本均採壓縮尺寸並已移除拍攝地點 GPS 座標；正式交付依授權規格另行提供。',
  },
];

export const PHOTOGRAPHER_BIO = [
  'Edison Dai，長期以影像記錄日本、韓國等地的城市黃昏、海岸輪廓與街巷光影。偏好沉穩克制的色調與乾淨俐落的構圖比例，讓畫面在喧囂之外保有呼吸與留白。',
  '本網站作為個人旅拍影像典藏與授權索引。若編輯刊物、數位媒體、空間陳列或設計專案需使用站內既有影像，歡迎記下照片參考編號來信洽詢授權。',
];

// 在右上角「版面設定」調整滿意後，按下「複製設定碼」並覆蓋此物件，即可套用至所有訪客預設畫面
export const DEFAULT_SETTINGS: GallerySettings = {
  theme: 'dark',
  layout: 'editorial',
  matStyle: 'mat',
  colsDesktop: 3,
  colsMobile: 1,
  gap: 24,
  radius: 0,
  captionMode: 'always',
};
