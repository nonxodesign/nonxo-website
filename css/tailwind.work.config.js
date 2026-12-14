// work.html 專用。blocklist：這些字只出現在 JS / 註解裡、不是真的 class，排除以免產生多餘規則（與原本 CDN 輸出一致）
module.exports = {
  content: ["./work.html"],
  blocklist: ["container", "antialiased", "backdrop-filter", "blur", "border", "collapse", "filter", "invert", "resize", "transform", "transition", "visible"]
};
