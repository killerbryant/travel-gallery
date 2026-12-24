import { defineConfig } from 'astro/config';

export default defineConfig({
  // TODO: 改成你的 GitHub Pages 網域（結尾不要加斜線）
  site: 'https://YOUR_USERNAME.github.io',

  // TODO: 若 Repo 是子站（例如 travel-gallery），請保留並改成 '/你的Repo名稱'（注意大小寫一致）
  // 若 Repo 名稱就是 'YOUR_USERNAME.github.io'（個人主站）或已綁定自訂網域，請刪除或註解下面這一行
  base: '/travel-gallery',

  // 與 GitHub Pages 目錄式網址保持一致，避免重新整理出現 404
  trailingSlash: 'always',
});
