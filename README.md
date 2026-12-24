# Edison Dai｜旅拍影像典藏與授權（Astro + GitHub Pages v4）

專為 **Edison Dai** 打造的男性紳士風格旅拍影像典藏庫，聚焦於**既有旅拍影像授權**，並於 **v4** 進一步簡化為**「只維護精簡 `meta.json`，其餘自動從照片檔名與 EXIF 產生」**的零腳本工作流：

- **精簡 6 欄位 `meta.json`**：每個旅程資料夾僅需 `refPrefix`、`title`、`date`、`location`、`featured`、`description`，不再需要手動維護 `captions`、`cover` 或 `seriesNumber`（封面預設取檔名排序第一張，系列序號依 `date` 新到舊自動編號）。
- **檔名自動轉顯示標題與授權編號**：`src/lib/albums.ts` 會自動擷取照片檔名編號（優先支援 Sony `DSC01183.jpg`、`_DSC01183.jpg`、`DSC01183-Edit.jpg` 等格式），並組合 `refPrefix` 顯示為 **`KYO01183`**、授權參考編號 **`ED-KYO-01183`**。
- **建置時自動讀取 EXIF（排除 GPS）**：透過 `exifr` 直接在開發／建置階段讀取焦段、光圈、快門與 ISO（明確設定 `gps: false`），免去額外 `scripts/` 同步腳本。
- **卡片與索引清晰分工**：圖牆卡片左側顯示精簡序號（`01`、`02`⋯⋯）搭配 **`KYO01183`** 避免資訊重複；燈箱檢視器、授權洽詢連結（`?ref=ED-KYO-01183`）及 `/all/` 的索引清單則完整保留 **`ED-KYO-01183`**。
- **紳士書房／象牙畫廊雙主題與軟性保護**：預設深炭灰藍（`#0D1014`）＋煙燻黃銅金（`#C2A072`）＋象牙紙色（`#EBE6DD`），支援切換淺色畫廊、裱框留白／無邊滿版、雜誌策展／瀑布流／齊平畫冊，以及前端右鍵／拖曳提示保護（非 DRM 加密）。

---

## 本機快速啟動

1. 確認本機已安裝 **Node.js**（建議使用官方支援的 LTS 版本）與 npm：

   ```bash
   node -v
   npm -v
   ```

2. 安裝依賴並啟動開發伺服器（此步驟會安裝 `astro` 與 `exifr` 並產生／更新 `package-lock.json`，**請務必一起 commit 到 GitHub**）：

   ```bash
   npm install
   npm run dev
   ```

3. 瀏覽器開啟終端機顯示的預覽網址（例如 `http://localhost:4321/travel-gallery/`）。

> 若建置時提示缺少圖片處理套件 `sharp`，再執行 `npm install sharp` 即可。

---

## 更換成自己的旅拍照片

1. **替換固定主圖（`src/assets/studio/`）**
   - `hero.jpg`：首頁滿版主視覺（建議 16:9 或 3:2 橫幅、長邊約 `2400 px`）
   - `portrait.jpg`：授權頁個人形象照（建議 3:4 直幅、長邊約 `1200 × 1600 px`）

2. **替換旅拍系列（`src/assets/trips/`）**
   - 刪除範例的 `2026-kyoto`、`2026-fukuoka`、`2026-seoul`，新建英文小寫資料夾（如 `2027-tokyo`）。
   - 建議將 A7R6 等高畫素照片匯出為**長邊 `2048–2400 px`、JPEG 品質 `82–88%`、sRGB 色彩空間**，並在 Lightroom／Photoshop 中繼資料選擇「**除位置資訊外皆包含（移除 GPS）**」，以保留光圈／快門／焦段讓網站自動讀取，同時保護高解析原檔與拍攝座標。
   - **避免同資料夾編號重複**：例如同時放入 `DSC01183.jpg` 與 `DSC01183-2.jpg` 會擷取到相同的 `01183`，建置時終端機會顯示警告訊息。

3. **建立精簡 `meta.json`**（僅需這 6 個欄位）：

   ```json
   {
     "refPrefix": "KYO",
     "title": "京都暮色紀行",
     "date": "2026-10",
     "location": "Kyoto, Japan",
     "featured": true,
     "description": "這趟旅程的簡短文字介紹。"
   }
   ```

   *(註：壓縮檔內附的 `DSC01183.jpg` 等範例圖為離線繪製示意圖，本身不含 EXIF，因此預覽時不會顯示拍攝參數；換成你的實拍 JPEG 後就會自動讀出。)*

---

## 上線前設定與部署至 GitHub Pages

1. **修改網址設定（`astro.config.mjs`）**
   - `site` 改為 `https://你的帳號.github.io`（或自訂網域）。
   - 若 Repo 為子站（如 `travel-gallery`），將 `base` 改為 `'/你的Repo名稱'`（大小寫須一致）；若為主站 Repo 或自訂網域，請刪除或註解 `base`。

2. **確認聯絡資訊與設定抽屜（`src/lib/config.ts`）**
   - 已預填 `Edison Dai`、`killerbryant@gmail.com`、Instagram 與 Threads `@killerbryant`。
   - 正式公開前若不想顯示右上角「版面設定」按鈕，可先調好版面按「複製設定碼」覆蓋 `DEFAULT_SETTINGS`，再將 `showSettingsButton` 設為 `false`。

3. **本機建置測試並推送**

   ```bash
   npm run build
   npm run preview
   ```

   確認首頁、`/all/`（圖牆／索引清單）、各系列內頁與 `/licensing/` 皆無 404 後，推送至 GitHub **Public** Repo（記得保留 `public/.nojekyll` 與 `package-lock.json`；本機若有先前殘留的根目錄 `.nojekyll`、`AGENTS.md`、`.vscode/` 或舊的 `scripts/` 資料夾可直接刪除）：

   ```bash
   git add .
   git commit -m "feat: 升級至 v4（精簡 meta.json + 自動擷取 DSC 編號與 EXIF）"
   git push origin main
   ```

4. 確認 GitHub Repo 的 **Settings → Pages → Build and deployment → Source** 為 **GitHub Actions**，等待 **Actions** 跑完亮綠勾即可上線。

---

## 版本與容量提醒

- `package.json` 的套件範圍為 `astro: ^5.1.0` 與 `exifr: ^7.1.3`，`.github/workflows/deploy.yml` 採用近年常見 Action 主版本標籤（`@v3`–`@v5`）；執行 `npm install` 或 Actions 時若提示版本調整需求，請依終端機訊息與官方文件微調。
- 免費版 GitHub Pages 單檔上限通常為 100 MB、站台容量一般建議控制在 1 GB 以內。
