// Renders the Advanced Blocker popup with stubbed extension APIs and places it on a branded card.
// Usage (from a checkout of T012code/blocker_extenion, adblocker folder at its root):
//   python3 -m http.server 8765 &   # serve the extension so module scripts load
//   node path/to/blocker-card.cjs <output.jpg>
const { chromium } = require('playwright');
const OUT = process.argv[2] || 'advanced-blocker.jpg';
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 380, height: 640 }, deviceScaleFactor: 2, colorScheme: 'dark' });
  await p.addInitScript(() => {
    const store = {};
    window.chrome = {
      storage: { local: { get: async () => ({}), set: async () => {} }, onChanged: { addListener() {} } },
      tabs: { query: async () => [{ id: 1, url: 'https://news.example.com' }], reload() {} },
      runtime: { sendMessage: async (m) => ({ ok: true, result: m.type === 'tabInfo' ? { web: true, host: 'news.example.com', blocked: 47 } : {} }), openOptionsPage() {}, getURL: (x) => x },
    };
  });
  await p.goto('http://localhost:8765/src/popup/popup.html');
  await p.waitForTimeout(800);
  const h = await p.evaluate(() => document.body.scrollHeight);
  await p.setViewportSize({ width: 380, height: h });
  const bw = await p.evaluate(() => Math.ceil(document.body.getBoundingClientRect().width)); await p.screenshot({ path: require('path').join(require('os').tmpdir(), 'blocker-popup.png'), clip: { x: 0, y: 0, width: bw, height: h } });
  // Branded card around it
  const c = await b.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: 1 });
  const img = require('fs').readFileSync(require('path').join(require('os').tmpdir(), 'blocker-popup.png')).toString('base64');
  const icon = require('fs').readFileSync('icons/icon-128.png').toString('base64');
  await c.setContent(`<html><body style="margin:0;width:1600px;height:1000px;background:radial-gradient(120% 100% at 80% 20%,#2F5BEA 0%,#1a2246 55%,#121829 100%);font-family:Archivo,system-ui,sans-serif;display:flex;align-items:center;overflow:hidden">
    <div style="padding-left:110px;width:760px;color:#EEF3FF">
      <img src="data:image/png;base64,${icon}" style="width:120px;height:120px;border-radius:26px">
      <div style="font-size:92px;font-weight:700;letter-spacing:-0.03em;line-height:1;margin-top:40px">Layo's Advanced<br>Blocker</div>
      <div style="font-size:36px;color:#B8C6E6;margin-top:28px;line-height:1.35">Ads, trackers and malware blocked.<br>Chrome &amp; Edge extension.</div>
    </div>
    <img src="data:image/png;base64,${img}" style="width:520px;border-radius:24px;box-shadow:0 40px 100px -20px rgba(0,0,0,.6);margin-left:90px;rotate:3deg">
  </body></html>`);
  await c.waitForTimeout(400);
  await c.screenshot({ path: OUT, type: 'jpeg', quality: 90 });
  await b.close();
})();
