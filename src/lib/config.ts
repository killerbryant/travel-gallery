export type LayoutMode = 'grid' | 'masonry' | 'editorial';
export type CaptionMode = 'always' | 'hover' | 'hidden';
export type ThemeMode = 'light' | 'dark';

export interface GallerySettings {
  theme: ThemeMode;
  layout: LayoutMode;
  colsDesktop: number;
  colsMobile: number;
  gap: number;
  radius: number;
  captionMode: CaptionMode;
}

export const SITE_INFO = {
  title: '旅途風景',
  subtitle: '記錄每次出遊的光影與記憶',
  footerText: '旅途風景 · Built with Astro',
  // 若上線後不想讓訪客看到右上角「版面設定」抽屜按鈕，改成 false 即可
  showSettingsButton: true,
};

// 在「版面設定」調整滿意後，按下「複製設定碼」並覆蓋下面物件，就能變成所有訪客看到的預設版面
export const DEFAULT_SETTINGS: GallerySettings = {
  theme: 'light',
  layout: 'masonry',
  colsDesktop: 3,
  colsMobile: 2,
  gap: 16,
  radius: 10,
  captionMode: 'always',
};
