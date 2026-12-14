# 首頁與 Work 頁的 Tailwind CSS

index.html 和 work.html 不再用 `cdn.tailwindcss.com` 在瀏覽器裡即時編譯，改用預先產生好的 CSS，載入快很多，進場動畫也不會被卡：

- index.html → `css/tailwind-index.css`（設定檔 `css/tailwind.config.js`）
- work.html → `css/tailwind-work.css`（設定檔 `css/tailwind.work.config.js`）

## 什麼時候要重新產生
只有在該頁裡用到「之前沒用過的 Tailwind class」時（例如新加 `mt-7`、`text-[13px]`）。
只改文字、圖片、影片路徑、works-data.js 都不用。

## 怎麼重新產生（需要 Node.js）
在網站資料夾執行：

    npx tailwindcss@3 -c css/tailwind.config.js -o css/tailwind-index.css --minify
    npx tailwindcss@3 -c css/tailwind.work.config.js -o css/tailwind-work.css --minify

重新產生後把該頁 `<link>` 的 `?v=` 數字加 1。或直接請 Claude 幫你重新產生。

## 緊急退回
把頁面裡的 `<link rel="stylesheet" href="./css/tailwind-index.css…">`（或 tailwind-work.css）
換回
    <script src="https://cdn.tailwindcss.com"></script>
就會回到原本的即時編譯模式。
