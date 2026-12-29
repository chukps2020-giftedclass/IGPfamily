// LINE 內建瀏覽器 → 跳到手機預設瀏覽器（與舊 GAS 版相同做法）
(function () {
  var ua = navigator.userAgent || navigator.vendor || window.opera;
  if (!/Line/i.test(ua)) return;
  var already = /[?&]openExternalBrowser=1(&|$)/.test(location.search);
  var url = location.href.replace(/([?&])openExternalBrowser=1(&|$)/, '$1').replace(/[?&]$/, '');
  if (already) {
    // 已經請 LINE 開外部瀏覽器但沒成功：不再重複跳轉，直接顯示引導畫面
  } else if (/android/i.test(ua)) {
    location.href = 'intent://' + url.replace(/^https?:\/\//, '') + '#Intent;scheme=https;end';
  } else {
    location.href = url + (url.indexOf('?') > -1 ? '&' : '?') + 'openExternalBrowser=1';
  }
  document.addEventListener('DOMContentLoaded', function () {
    var overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(15,23,42,0.98);color:#fff;z-index:2147483647;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:20px;text-align:center;font-family:sans-serif;backdrop-filter:blur(8px);';
    overlay.innerHTML = '<div style="background:#1e293b;padding:30px;border-radius:16px;max-width:320px;width:100%;box-shadow:0 20px 25px -5px rgba(0,0,0,0.5),0 8px 10px -6px rgba(0,0,0,0.1);"><div style="font-size:48px;margin-bottom:15px;">🧭</div><h2 style="margin:0 0 15px 0;font-size:22px;color:#38bdf8;font-weight:bold;">請切換至手機瀏覽器</h2><p style="margin:0;font-size:15px;color:#cbd5e1;line-height:1.7;text-align:left;">LINE 內部瀏覽器會導致預約系統無法順利運作。<br><br>📍 請點擊畫面右下角的 <b>⋯</b> 或分享圖示<br>📍 選擇 <b>「以預設瀏覽器開啟」</b></p></div>';
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';
  });
})();
