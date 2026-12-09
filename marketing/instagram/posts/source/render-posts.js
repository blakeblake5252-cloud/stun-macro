const { chromium } = require('playwright');
(async () => {
  const out = process.argv[2];
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1100, height: 1400 }, deviceScaleFactor: 1 });
  const errs = [];
  p.on('console', m => m.type() === 'error' && errs.push(m.text()));
  await p.goto('file://' + __dirname + '/posts.html');
  await p.waitForLoadState('networkidle');
  await p.evaluate(() => document.fonts.ready);
  const ids = await p.$$eval('section.s', s => s.map(x => x.id));
  for (const id of ids) await p.locator('#' + id).screenshot({ path: `${out}/${id}.png` });
  const fonts = await p.evaluate(() => [...document.fonts].filter(f => f.status === 'loaded').map(f => f.family + f.weight));
  console.log(ids.join(' '), '\nfonts:', [...new Set(fonts)].join(','), '\nerrors:', errs.join(' | '));
  await b.close();
})();
