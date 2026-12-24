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
  brandSub: 'TRAVEL & PORTRAIT',
  title: 'Edison Dai｜旅拍影像典藏與授權',
  description: 'Edison Dai 個人旅拍影像典藏庫，收錄日本與韓國等地之城市、海岸與街景紀錄，提供數位、印刷與典藏輸出影像授權。',

  // 首頁主視覺文案（依語意明確分成兩行，避免不同螢幕寬度出現不自然斷行）
  heroEyebrow: 'TRAVEL PHOTOGRAPHY · IMAGE LICENSING',
  heroHeadlineLines: [
    '拾起遠方的風與光，',
    '在快門裡緩緩顯影。',
  ],
  heroHeadline: '拾起遠方的風與光，在快門裡緩緩顯影。',
  heroSubheadline: 'Edison Dai — 旅拍紀實・光影拾人・既有影像授權',
  availability: '僅提供既有旅拍影像授權・非承接委託攝影',

  // 聯絡與社群資訊（僅透過圖示顯示，不在畫面直接列出文字）
  email: 'killerbryant@gmail.com',
  location: 'Taiwan',
  socials: [
    { label: 'Instagram', handle: '@killerbryant', url: 'https://www.instagram.com/killerbryant/' },
    { label: 'Threads', handle: '@killerbryant', url: 'https://www.threads.net/@killerbryant' },
  ],

  // 頁尾版權聲明
  copyrightName: 'Edison Dai',
  copyrightNote: 'All Rights Reserved',

  // 首頁「精選系列」每次進入從「光影拾人」與「光影典藏」中隨機挑選幾組顯示（預設 1 = 每次隨機挑 1 組；0 = 顯示全部）
  featuredDisplayCount: 1,

  // 功能開關
  // 正式公開時若不希望訪客看到右上角「版面設定」抽屜按鈕，改成 false 即可
  showSettingsButton: true,
  // 軟性影像保護（攔截圖片右鍵與拖曳並顯示版權提示；註：瀏覽器層級僅為防呆嚇阻，非 DRM 加密）
  protectImages: true,
};

export const ABOUT_BIO = [
  '我是 Edison Dai，喜歡在陌生的城市裡放慢腳步，用相機接住轉瞬即逝的光線、街角與神情。',
  '對我而言，拍照不是為了收集熱鬧的景點，而是替某個安靜的傍晚、一陣海風或一段真實的眼神，留下一處還能回頭張望的地方。',
  '這個網站收錄了歷年來的旅拍與人像隨筆；其中旅拍作品開放數位、出版與空間陳列等既有影像授權，人像作品則僅供瀏覽欣賞。',
];

export const ABOUT_NOTES = [
  {
    roman: 'I',
    title: '偏愛的光線',
    titleEn: 'LIGHT & TONE',
    description: '比起張揚的色彩，更喜歡日落前的餘韻、陰雨天的濕潤石板，以及沉穩克制的明暗層次。',
  },
  {
    roman: 'II',
    title: '行走的方式',
    titleEn: 'PLACES & STILLNESS',
    description: '習慣在無人的巷弄與海邊多停留一會，等城市褪去喧囂，畫面自然會說出它的節奏。',
  },
  {
    roman: 'III',
    title: '留白的習慣',
    titleEn: 'QUIET COMPOSITION',
    description: '保留適度的呼吸感與空間比例，希望每一張照片都能在久看之後，仍留有一點安靜的溫度。',
  },
];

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
    detail: '於精選系列或光影典藏瀏覽作品，每幅照片與燈箱皆附有專屬參考編號（例如 ED-KYO-01183）。',
  },
  {
    step: '02',
    title: '點擊信箱圖示說明範圍',
    detail: '透過頁面上的信箱圖示來信，註明作品編號、預期用途（數位／印刷／輸出）、使用地區與授權期間。',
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
