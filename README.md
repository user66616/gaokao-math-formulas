# 新高考高中數學 · 全章節公式與破題寶典

完整覆蓋中國大陸現行新高考（2019 版課標 · 人教 A 版 **必修第一、二冊 + 選擇性必修第一、二、三冊**）全部 **5 冊 18 章**的高中數學核心公式定理（95 組）、二級結論與秒殺／避坑技巧（45 條）、幾何與函數視覺化 SVG 圖解（13 幅）以及對應高考真題／典型母題互動精講（33 道）。

## 🍎 Apple Human Interface Guidelines (HIG) 介面與手機適配設計

- **雙層材質架構（Functional Layer vs. Content Layer）**：頂部導覽工具列與手機底部懸浮膠囊標籤列（Tab Bar）採用 **Liquid Glass** 半透明動態毛玻璃材質；內容卡片與「Equation Slate（公式石板）」嚴格使用不透明分組表面（`--bg-cell` / `--bg-grouped`），確保長篇閱讀與數學符號清晰銳利。
- **原生級 iPhone / 手機端深度適配（`< 900px`）**：
  - 完整適配 Dynamic Island 與底部 Home Indicator 安全區域（`viewport-fit=cover` + `env(safe-area-inset-*)`）。
  - 底部懸浮 **5 欄單詞膠囊 Tab Bar**（`章節` · `技巧` · `收藏` · `考情` · `搜尋`），所有觸控熱區均達 **≥ 44 × 44 pt**。
  - 點擊頂部章節膠囊即可呼出帶拖拽橫條（Grabber）與**手勢下滑關閉**的 **iOS Bottom Sheet 章節目錄**，單手即可在 5 冊 18 章間秒速切換。
  - 長公式支援原生慣性橫向滑動（`-webkit-overflow-scrolling: touch`）且絕不撐破頁面寬度；搜尋輸入框採用 `17pt` 字級防止 iOS Safari 自動放大視口。
- **寬螢幕自適應雙欄（`≥ 900px`）**：自動轉為 macOS / iPadOS 雙欄 Split View（左側固定教材目錄側邊欄 ＋ 右側閱讀畫布）。
- **無障礙與自動深色模式**：全套文字色彩對比度於亮色與深色系統外觀下均通過 **WCAG AA ≥ 4.5:1** 實測驗證，並完整支援 `prefers-color-scheme`、`prefers-reduced-motion`、`prefers-reduced-transparency` 與 `prefers-contrast: more`。

## ✨ 核心學習功能

1. **主動回憶「默寫」遮罩模式**：一鍵模糊遮蓋全站公式與二級結論，點擊單張公式石板即可揭曉核對並標記「已掌握」。
2. **互動式高考例題自測**：單選題即時批改；多選題完整模擬**新高考 6 分制（少選得部分分、有錯選 0 分）**判分，配備「查看提示」與「展開詳解與秒殺復盤」。
3. **繁／簡雙向即時無損切換 + 離線 KaTeX 數學字體引擎 + A4 講義列印**。

## 🚀 本地啟動

```bash
cd /Users/carolzhao/.gemini/antigravity/scratch/gaokao-math-formulas
python3 -m http.server 8788
```

瀏覽器開啟 `http://localhost:8788`（或直接開啟 `index.html`）。
