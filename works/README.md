# 作品案例頁怎麼更新

每個案子 = `works/` 裡的一個 `.js` 檔，網址是 `case.html?p=<檔名>`。

## 新增一個案子
1. 複製 `works/_template.js`，改名成英文小寫，例如 `works/ase40.js`
2. 照範本裡的註解填文字、圖片路徑，用不到的版塊直接刪
3. 打開 `case.html?p=ase40` 看結果（雙擊 case.html 開也可以，再在網址後面加 `?p=ase40`）

## 讓每個案子長得不一樣
- `theme`：每案自己的主色、主視覺底色、預設亮 / 暗模式
- `hero.style`：`full` 全幅影像、`split` 左字右影像、`type` 純大字
- `blocks`：版塊自由組合排序。可用的有 statement、chapter、text、media、gallery、scenes、story、feature、html
- `css` / `script`：真的需要時，可以只替這個案子加樣式或特效

## 不用改的檔案
`case.html`、`css/case.css`、`js/case.js` 是所有案子共用的模板。

## 素材建議
大張 PNG 和 GIF 很重（故宮案的 GIF 有 18 到 38 MB）。GIF 換成 mp4、PNG 換成 jpg 或 webp，載入會快很多。路徑直接改成新檔名就好。
