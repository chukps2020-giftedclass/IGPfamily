// 家長預約網頁設定：只放 GAS 網址（公開網址，不是密碼）
window.IGP_CONFIG = {
  GAS_URL: 'https://script.google.com/macros/s/AKfycbxQ7Vq16BVyH6pWGZuX6pyWlwcOycSk1wLM42_4RvnR6XZcVEaPp3s8IpHcTKQB6S4N/exec'
};
// 測試模式：網址加上 ?test=1 時只檢查不寫入
window.IGP_DRY_RUN = /[?&]test=1(&|$)/.test(location.search);
