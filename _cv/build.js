// CV（PDF）の作成: node _cv/build.js
// _cv/cv.html を files/Wataru_Yoshida_CV.pdf にし、旧サイトと同じURLにも同じものを置く。
// Playwright と、日本語フォント（Ubuntuでは fonts-noto-cjk）が必要。
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const root = path.join(__dirname, '..');
  const out = path.join(root, 'files/Wataru_Yoshida_CV.pdf');
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('file://' + path.join(__dirname, 'cv.html'));
  await page.pdf({
    path: out,
    format: 'A4',
    margin: { top: '24mm', bottom: '22mm', left: '27mm', right: '27mm' },
    displayHeaderFooter: true,
    headerTemplate: '<span></span>',
    footerTemplate: '<div style="width:100%;text-align:center;font:9pt serif"><span class="pageNumber"></span></div>',
  });
  await browser.close();
  fs.copyFileSync(out, path.join(root, 'wp-content/uploads/2024/03/Wataru_Yoshida_CVJanuary2024.pdf'));
})();
