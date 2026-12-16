const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { createServer } = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const contentTypes = {
  '.css': 'text/css', '.html': 'text/html', '.js': 'application/javascript',
  '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml',
  '.webp': 'image/webp', '.zip': 'application/zip', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg'
};

const server = createServer((request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    let filename = path.resolve(root, '.' + pathname);
    if (filename !== root && !filename.startsWith(root + path.sep)) {
      response.writeHead(403).end();
      return;
    }
    if (fs.existsSync(filename) && fs.statSync(filename).isDirectory()) filename = path.join(filename, 'index.html');
    if (!fs.existsSync(filename) || !fs.statSync(filename).isFile()) {
      response.writeHead(404).end('Not found');
      return;
    }
    response.writeHead(200, { 'Content-Type': contentTypes[path.extname(filename)] || 'application/octet-stream' });
    fs.createReadStream(filename).pipe(response);
  } catch {
    response.writeHead(400).end('Bad request');
  }
});

(async () => {
  let browser;
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  try {
    const base = `http://127.0.0.1:${server.address().port}`;
    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();

    // Simulate only the published Tally loader and form; never submit an application.
    await context.route('https://tally.so/**', route => route.fulfill({
      contentType: 'text/html',
      body: '<!doctype html><title>Mock form</title><p>Mock only; no submission.</p>'
    }));
    await context.route('https://tally.so/widgets/embed.js', route => route.fulfill({
      contentType: 'application/javascript',
      body: `(() => { const init = () => document.querySelectorAll('iframe:not([data-tally-src])').forEach(frame => { if (frame.src.startsWith('https://tally.so/embed/') && frame.src.includes('dynamicHeight=1')) { frame.dataset.tallyEmbedWidgetInitialized='1'; frame.style.height='500px'; } }); window.Tally={loadEmbeds:init}; init(); })();`
    }));
    await context.route('https://www.youtube-nocookie.com/**', route => route.fulfill({
      contentType: 'text/html', body: '<!doctype html><title>Mock video</title>'
    }));

    const page = await context.newPage();
    for (const width of [320, 390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      for (const route of ['/explore/', '/options/', '/partners/', '/apply/', '/embed/', '/', '/how-it-works/', '/faq/', '/about/']) {
        const response = await page.goto(base + route);
        assert.equal(response.status(), 200, route);
        assert.ok(await page.locator('h1').count(), route);
        assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), route + ' horizontal overflow at ' + width);
      }
    }

    // Validate artwork downloads and decoded images at each breakpoint.
    for(const width of [320,390,768,1440]){
      await page.setViewportSize({width,height:900});
      for(const [route,selector] of [['/','.purpose-art-card'],['/explore/','.purpose-art-card'],['/options/','.option-card'],['/partners/','.category-download-card']]){
        await page.goto(base+route);
        const cards=page.locator(selector);assert.equal(await cards.count(),8,route);
        for(const card of await cards.all()){
          const image=card.locator('img.funding-art');await image.scrollIntoViewIfNeeded();
          // Lazy image loading may not have started when scrollIntoView resolves.
          // Wait for the actual element to finish loading before decoding; do not skip decoding failures.
          const imagePath=await image.getAttribute('src');
          await page.waitForFunction(src=>Array.from(document.images).some(el=>el.getAttribute('src')===src&&el.complete&&el.naturalWidth>0),imagePath,{timeout:15000}).catch(error=>{throw Error(route+' '+width+' '+imagePath+' did not load: '+error.message);});
          await image.evaluate(el=>el.decode()).catch(error=>{throw Error(route+' '+width+' '+imagePath+' decode failed: '+error.message);});
          assert.equal(await image.evaluate(el=>el.naturalWidth),959);
          assert.equal(await image.evaluate(el=>el.naturalHeight),540);
          assert.equal(await image.getAttribute('loading'),'lazy');
          assert.ok(await image.evaluate(el=>el.getBoundingClientRect().width<=el.parentElement.getBoundingClientRect().width+1));
        }
        assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),route+' artwork overflow');
      }
    }
    await page.goto(base+'/partners/');
    const downloads=page.locator('#category-artwork a[download]');assert.equal(await downloads.count(),9);
    for(const link of await downloads.all()){
      const expected=(await link.getAttribute('href')).split('/').pop();const pending=page.waitForEvent('download');await link.click();const item=await pending;assert.equal(item.suggestedFilename(),expected);assert.equal(await item.failure(),null);assert.deepEqual(fs.readFileSync(await item.path()),fs.readFileSync(path.join(root,'assets/funding-category',expected)));
    }
    await context.grantPermissions(['clipboard-read','clipboard-write']);
    const first=page.locator('.category-download-card').first();await first.locator('summary').click();await first.locator('[data-copy-caption]').click();assert.ok((await first.locator('.caption-status').innerText()).includes('Caption copied'));assert.equal(await page.evaluate(()=>navigator.clipboard.readText()),await first.locator('textarea').inputValue());
    assert.ok((await first.locator('textarea').inputValue()).includes('[YOUR TRACKED FUNDING LINK]'));
    const slug = 'p-' + 'a'.repeat(32);
    await page.goto(base + '/explore/?ref=' + slug + '&utm_source=News&email=private');
    const category=new URL(await page.locator('[data-anchor="marketplace-capital"]').getAttribute('href'));assert.equal(category.hash,'#marketplace-capital');assert.equal(category.searchParams.get('referral_code'),slug);assert.equal(category.searchParams.has('email'),false);
    await page.locator('.hero .actions a').first().click();
    assert.equal(new URL(page.url()).pathname, '/apply/');
    const frame = page.locator('#funding-tally-form');
    await page.waitForFunction(() => document.querySelector('iframe')?.dataset.resizeState === 'dynamic');
    const src = new URL(await frame.getAttribute('src'));
    assert.equal(src.searchParams.get('referral_code'), slug);
    assert.equal(src.searchParams.get('utm_source'), 'News');
    assert.equal(src.searchParams.has('email'), false);
    assert.equal(await frame.getAttribute('data-tally-src'), null);
    assert.equal(await frame.getAttribute('title'), 'Funding for ANY Reason application form');

    await page.goto(base + '/');
    assert.ok(await page.locator('#play-video').count());
    await page.goto(base + '/?referral_code=' + slug + '&utm_source=News&email=private');
    await page.waitForURL('**/embed/**');
    const legacy = new URL(page.url());
    assert.equal(legacy.searchParams.get('referral_code'),slug);
    assert.equal(legacy.searchParams.has('email'),false);
    await page.waitForFunction(() => document.querySelector('#funding-tally-form')?.dataset.resizeState === 'dynamic');
    await page.goto(base + '/?utm_source=News&referral_code=invalid');
    assert.ok(await page.locator('#play-video').count());
    const parent = await context.newPage();
    await parent.goto('http://localhost:'+server.address().port+'/options/');
    await parent.evaluate(url=>{const f=document.createElement('iframe');f.id='legacy-frame';f.src=url;document.body.appendChild(f)},base+'/?utm_source=Frame&email=private');
    const child=parent.frameLocator('#legacy-frame');
    await child.locator('#funding-tally-form[data-resize-state="dynamic"]').waitFor();
    const nested=new URL(await child.locator('#funding-tally-form').getAttribute('src'));
    assert.equal(nested.searchParams.get('utm_source'),'Frame');assert.equal(nested.searchParams.has('email'),false);
    await parent.close();
    await page.goto(base+'/options/?referral_code='+slug);
    await page.locator('nav[aria-label="Main navigation"] a').first().click();
    await page.waitForURL('**/explore/**');
    assert.ok(await page.locator('#play-video').count());

    await page.goto(base + '/options/');
    await page.locator('[data-filter="Business"]').click();
    assert.equal(await page.locator('.option-card:visible').count(), 2);
    await page.goto(base + '/explore/');
    await page.locator('#play-video').click();
    assert.ok(await page.locator('#video iframe').count());
    assert.ok((await page.locator('#video iframe').getAttribute('src')).includes('cozs13CTPzg'));
    await page.locator('#play-commercial').click();
    assert.ok((await page.locator('#commercial-video iframe').getAttribute('src')).includes('iWW-BG0VmCI'));
    await page.goto(base+'/faq/?referral_code='+slug+'&utm_source=News&email=private');
    const direct=new URL(await page.locator('nav[aria-label="Main navigation"] [data-route="/embed/"]').getAttribute('href'));
    assert.equal(direct.searchParams.get('referral_code'),slug);assert.equal(direct.searchParams.has('email'),false);
    await page.goto(base + '/partners/');
    assert.ok(await page.locator('#embed-code').inputValue());
    console.log('Browser smoke passed; Tally and video are simulated, not live acceptance.');
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
})().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
