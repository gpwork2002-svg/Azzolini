// Makes site/cv/gabriel-azzolini-paiva-cv.pdf from the built CV page.
// Run after build.py: node tools/cv-pdf.js
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage();
  const cv = path.resolve(__dirname, '../site/cv/index.html');
  await p.goto('file://' + cv);
  // The PDF stands alone: name on top, no links that only make sense on the site.
  await p.evaluate(() => {
    document.title = 'Gabriel Azzolini Paiva - CV';
    const h = document.querySelector('main h1');
    h.textContent = 'Gabriel Azzolini Paiva';
    h.insertAdjacentHTML('afterend', '<p style="margin:0 0 4px"><b>Curriculum Vitae</b></p>');
    const dl = document.querySelector('main a[href$=".pdf"]');
    if (dl.previousSibling) dl.previousSibling.remove();
    dl.remove();
    document.querySelector('.cv a[href="../papers/"]').closest('p').remove();
  });
  await p.pdf({ path: path.resolve(__dirname, '../site/cv/gabriel-azzolini-paiva-cv.pdf'), format: 'Letter', scale: 0.96, // keeps it to one page
    margin: { top: '0.4in', bottom: '0.4in', left: '0.4in', right: '0.4in' }, printBackground: false });
  await b.close();
})();
