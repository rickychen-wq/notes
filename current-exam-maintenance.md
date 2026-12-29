# 本次段考（2026-12）維護說明

2026-12-16 改版：首頁與單字頁換成暖色、襯線標題、底部毛玻璃列的新介面，並新增 4500 12-2。

## 頁面
- `index.html` + `home.js`：首頁。依台灣時間打招呼，有權限的帳號才看得到本次段考卡片。
- `en-mag-202612-u1-3.html`：雜誌 U1～U3（26 主單字＋9 片語）。
- `en-4500-202612.html`：4500 本次段考範圍，12-2（p.254–260，51 主單字＋8 片語）、13-1（p.264–268，42 主單字＋5 片語）、13-2（p.270–274，37 主單字＋3 片語）。首頁用 `?unit=13-1` 直接進該課。
- `login.html`、`me.html`、`history.html`、`manage.html`：只換外觀（CSS 樣式層、theme-color、字體），程式沒動。
- `en-book-202612.html`：課本單字，L7（34 主單字含衍生字、29 片語、13 補充字）、L8（32、PART C 6 組片語、9）；單字裡的「搭配」不收成片語。收藏／錯字在 `users/<uid>.book202612`，成績編號 `m3b-`；加 L9 就在 `en-book-202612-data.js` 後面加區塊。

## 共用模組
- `vocab-app.js`：單字頁的畫面與測驗流程，兩頁共用。各頁的 `en-*.js` 只放設定（pageId、成績編號、題庫、Store）。
- `vocab-grade.js`：純比對函式（片語佔位字、英式拼法），測試也直接用它。
- `ui.css`：首頁與單字頁的設計系統；`app-shell.css`、`account-pages.css`、`study-v2.css` 底部各有一段改版外觀層。

## 權限與資料（沒改的部分）
- 登入、`auth-gate.js`、`firebase-core.js`、`firestore.rules` 都沒改。`auth-prelude.js` 只把新頁加進「目前頁面」清單。
- 兩頁共用同一份開放名單 `settings/system.mag202612AllowedUids`（本次段考名單），管理員在任一單字頁按「管理」即可設定。
- 雜誌：收藏／錯字在 `users/<uid>.mag202612`，成績編號是 `m3-`（跟改版前一樣）。
- 4500：收藏／錯字在 `users/<uid>.vocab202612`，成績編號是 `m3w-`，本機暫存前綴是 `nx:vocab-202612:<uid>:`。

## 之後加新範圍（例如 14-1）
1. 在 `en-4500-202612-data.js` 的 `SOURCE_UNITS` 後面加一個 `{id:'14-1', ...}` 區塊（格式同 12-2）。
2. 更新 `en-4500-202612.js` 的 `expected`（總字數、範圍數），並更新 `?v=` 版本號。`bankVersion` 只有在改動舊字的編號時才要換（換了會清掉未完成的測驗）。
3. 更新首頁卡片和單字頁標題區的字數；`scripts/test-4500-202612-browser.mjs` 的清單也要一起改。

## 測試
```sh
npm run validate
node scripts/test-exam-archive.mjs
npm run test:current   # 需要 Playwright；可設 TEST_CHROMIUM_PATH
```
