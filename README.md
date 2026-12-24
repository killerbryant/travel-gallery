# 旅途風景｜Astro RWD 個人旅遊相簿

這是一套可直接部署到 **GitHub Pages** 的靜態旅遊攝影相簿模板，具備以下特色：

- **資料夾即相簿**：只要在 `src/assets/trips/` 新增旅程資料夾並放入照片，建置時就會自動產生首頁卡片、獨立旅程頁與跨旅程篩選頁（`/all/`）。
- **自動最佳化圖片**：建置時自動將圖片轉換為多尺寸 WebP 與 `srcset`，列表載入縮圖、燈箱載入大圖。
- **三種 RWD 版面與即時客製抽屜**：支援**網格齊平 / 瀑布流 / 雜誌交錯**、**淺色畫廊 / 深色暗房**、桌機與手機欄數、間距、圓角與卡片資訊顯示模式；調整滿意後可一鍵複製設定碼貼回 `src/lib/config.ts`。
- **完整燈箱體驗**：支援鍵盤左右鍵、`Esc`、手機滑動切換、資訊開關與相鄰圖片預載。
- **內建範例素材**：`src/assets/trips/` 內含 3 趟旅程、共 12 張離線繪製的混比例範例示意圖，解壓後即可直接預覽排版效果，確定要放自己照片時直接刪除替換即可。

---

## 快速開始（本機預覽）

1. 確認本機已安裝 **Node.js**（建議使用目前官方支援的 LTS 版本）與 npm：

   ```bash
   node -v
   npm -v
   ```

2. 安裝依賴並啟動開發伺服器（此步驟會自動產生 `package-lock.json`，**請務必一起 commit 到 GitHub**）：

   ```bash
   npm install
   npm run dev
   ```

3. 瀏覽器開啟終端機顯示的網址（例如 `http://localhost:4321/travel-gallery/`）。

> 若執行建置時終端機提示缺少圖片處理套件 `sharp`，再執行 `npm install sharp` 即可。

---

## 客製你的網站與預設版面

1. **修改網址設定**：編輯 `astro.config.mjs`
   - `site` 改為 `https://你的帳號.github.io`
   - 若 Repo 為子站（如 `travel-gallery`），將 `base` 改為 `'/你的Repo名稱'`
   - 若 Repo 就是主站（`你的帳號.github.io`），請刪除或註解 `base` 那一行

2. **修改站名與預設版面**：編輯 `src/lib/config.ts`
   - 你可以先在瀏覽器點開右上角**「版面設定」**即時調整樣式，再按**「複製設定碼」**覆蓋 `DEFAULT_SETTINGS`。
   - 正式公開後若不想顯示「版面設定」按鈕，把 `showSettingsButton` 改為 `false` 即可。

---

## 新增出遊照片

1. 在 `src/assets/trips/` 底下新建英文小寫資料夾（例如 `2026-tokyo/`），放入照片。
   - **重要**：照片請放 `src/assets/` 內（不要放 `public/`），否則不會自動壓圖轉 WebP。
   - 建議先從修圖軟體匯出長邊約 **2000–2500 px** 的 JPEG，並**移除 GPS 位置標籤**再放入公開 Repo。
2. （選填）產生該資料夾的 `meta.json` 範本並編輯標題、日期、地點與拍攝參數：

   ```bash
   npm run new-meta -- 2026-tokyo
   ```

3. 本機測試正式建置結果：

   ```bash
   npm run build
   npm run preview
   ```

---

## 部署至 GitHub Pages

1. 在 GitHub 建立一個 **Public** Repo（免費方案通常需要公開 Repo 才能使用 Pages）。
2. 在本機推送程式碼（記得確認 `package-lock.json` 有包含在 commit 內）：

   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "feat: 初始化 Astro RWD 旅遊相簿"
   git remote add origin https://github.com/你的帳號/travel-gallery.git
   git push -u origin main
   ```

3. 進入 GitHub Repo 的 **Settings → Pages → Build and deployment**，將 **Source** 改為 **GitHub Actions**。
4. 切到 **Actions** 頁籤等待 `build` 與 `deploy` 都亮綠勾，即可從 Settings → Pages 顯示的網址瀏覽。

---

## 注意事項

- `package.json` 的 Astro 版本範圍與 `.github/workflows/deploy.yml` 內的 Action 標籤（如 `@v4`）以近年常見設定撰寫，若實際執行時提示版本過舊或相容問題，請對照 Astro 與 GitHub Actions 官方文件微調。
- 免費版 GitHub Pages 單檔上限通常為 100 MB，網站容量一般建議控制在 1 GB 以內；若日後照片數量龐大，可改將原圖存放至 Cloudflare R2 等物件儲存空間。
