#!/usr/bin/env node
/**
 * 協助為新增的旅程資料夾自動產生 meta.json 範本（零外部套件依賴）
 * 用法：npm run new-meta -- 2026-tokyo
 */
import fs from 'node:fs';
import path from 'node:path';

const slug = process.argv[2];
if (!slug) {
  console.error('請提供旅程資料夾名稱，例如：npm run new-meta -- 2026-tokyo');
  process.exit(1);
}

const tripDir = path.resolve('src/assets/trips', slug);
if (!fs.existsSync(tripDir)) {
  console.error(`找不到資料夾：${tripDir}`);
  process.exit(1);
}

const metaPath = path.join(tripDir, 'meta.json');
if (fs.existsSync(metaPath)) {
  console.error(`meta.json 已存在：${metaPath}（為避免覆蓋已停止）`);
  process.exit(1);
}

const files = fs
  .readdirSync(tripDir)
  .filter((name) => /\.(jpe?g|png|webp)$/i.test(name))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

const captions = {};
for (const file of files) {
  captions[file] = {
    title: file.replace(/\.[^.]+$/, ''),
    note: '',
  };
}

const meta = {
  title: slug,
  date: '',
  location: '',
  description: '',
  cover: files[0] ?? '',
  captions,
};

fs.writeFileSync(metaPath, JSON.stringify(meta, null, 2) + '\n', 'utf8');
console.log(`已建立：${metaPath}（共掃描 ${files.length} 張圖片）`);
