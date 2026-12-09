// Uso: node render.js post.json pasta_saida
// Gera um PNG 1080x1080 por slide no padrão visual do @easyinfrait.
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const esc = s => String(s ?? '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
// *texto* = destaque verde | **texto** = negrito branco | [[texto]] = trecho "errado" em vermelho (em exemplos)
// Em exemplos de código só vale [[...]] (asteriscos ficam literais, ex.: cron)
const fmtCode = s => esc(s).replace(/\[\[(.+?)\]\]/g,'<span class="bad">$1</span>');
const fmt = s => esc(s)
  .replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')
  .replace(/\*(.+?)\*/g,'<span class="g">$1</span>')
  .replace(/\[\[(.+?)\]\]/g,'<span class="bad">$1</span>');

const CSS = `
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1080px;background:#0a0c0b;color:#f2f5f3;font-family:'Inter',sans-serif;-webkit-font-smoothing:antialiased}
.s{position:relative;width:1080px;height:1080px;padding:88px;display:flex;flex-direction:column}
.top{position:absolute;top:80px;left:88px;right:88px;display:flex;justify-content:space-between;align-items:center;font-family:'JetBrains Mono',monospace}
.eye{color:#4ade80;font-size:25px;letter-spacing:.2em;text-transform:uppercase;font-weight:500}
.handle{color:#5b635f;font-size:22px}
.body{margin:auto 0;width:100%}
h1,h2{font-family:'Inter Display','Inter',sans-serif;font-weight:800;letter-spacing:-.045em;line-height:1.04}
h1{font-size:92px}
h2{font-size:62px}
.g{color:#4ade80}
b{color:#fff;font-weight:700}
.sub{color:#8d9692;font-size:32px;line-height:1.4;margin-top:30px}
.num{font-family:'Inter Display';font-weight:800;font-size:150px;line-height:1;color:#4ade80;letter-spacing:-.04em;margin-bottom:26px}
.box{margin-top:48px;background:#111513;border:1.5px solid #1d2420;border-radius:18px;padding:30px 34px}
.box .lb{font-family:'Inter';font-size:19px;letter-spacing:.14em;color:#6b7470;font-weight:600;margin-bottom:16px}
.box pre{font-family:'JetBrains Mono',monospace;font-size:26px;line-height:1.6;color:#d6ddd9;white-space:pre-wrap}
.bad{color:#f87171;background:rgba(248,113,113,.14);border-radius:5px;padding:0 4px}
.list{margin-top:46px;display:flex;flex-direction:column;gap:38px}
.it{display:flex;gap:30px;align-items:flex-start}
.dot{flex:none;width:58px;height:58px;border-radius:50%;background:#4ade80;color:#06230f;font-weight:800;font-size:27px;display:flex;align-items:center;justify-content:center}
.it h3{font-size:36px;font-weight:700;letter-spacing:-.015em;margin-top:4px}
.it p{font-size:25px;color:#8d9692;margin-top:6px;line-height:1.35}
.foot{position:absolute;left:88px;right:88px;bottom:80px;border-top:1.5px solid #1d2420;padding-top:28px}
.foot .lb{font-size:19px;letter-spacing:.14em;color:#6b7470;font-weight:600;margin-bottom:16px}
.chips{display:flex;flex-wrap:wrap;gap:14px}
.chip{border:1.5px solid #252d29;background:#121614;border-radius:999px;padding:9px 22px;font-size:22px;color:#c3cac6}
.logo{font-family:'JetBrains Mono';font-weight:700;font-size:44px;color:#f2f5f3;margin-bottom:40px}
.logo i{font-style:normal;color:#4ade80}
.cta{display:inline-block;margin-top:44px;background:#4ade80;color:#06230f;font-weight:800;font-size:30px;border-radius:14px;padding:20px 34px}
`;

function slideHTML(sl, i, total, handle){
  const top = `<div class="top"><div class="eye">${esc(sl.eyebrow)}</div><div class="handle">@${esc(handle)}</div></div>`;
  let body = '';
  if (sl.type === 'cover') {
    body = `<h1>${fmt(sl.title)}</h1>${sl.subtitle?`<div class="sub">${fmt(sl.subtitle)}</div>`:''}`;
  } else if (sl.type === 'point') {
    body = `${sl.number!=null?`<div class="num">${esc(sl.number)}</div>`:''}<h2>${fmt(sl.title)}</h2>
      ${sl.text?`<div class="sub" style="font-size:30px;margin-top:20px">${fmt(sl.text)}</div>`:''}
      ${sl.example?`<div class="box"><div class="lb">${esc(sl.exampleLabel||'EXEMPLO')}</div><pre>${fmtCode(sl.example)}</pre></div>`:''}`;
  } else if (sl.type === 'list') {
    body = `<h2>${fmt(sl.title)}</h2><div class="list">${(sl.items||[]).map((it,k)=>
      `<div class="it"><div class="dot">${k+1}</div><div><h3>${fmt(it.title)}</h3>${it.text?`<p>${fmt(it.text)}</p>`:''}</div></div>`).join('')}</div>`;
  } else if (sl.type === 'cta') {
    body = `<div class="logo">&gt;if<i>_</i></div><h2>${fmt(sl.title)}</h2>${sl.text?`<div class="sub">${fmt(sl.text)}</div>`:''}${sl.button?`<div class="cta">${esc(sl.button)}</div>`:''}`;
  }
  const foot = sl.chips?.length ? `<div class="foot"><div class="lb">${esc(sl.chipsLabel||'SOLUÇÕES')}</div><div class="chips">${sl.chips.map(c=>`<span class="chip">${esc(c)}</span>`).join('')}</div></div>` : '';
  const bodyStyle = sl.chips?.length ? 'style="margin:150px 0 auto"' : '';
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${CSS}</style></head><body><div class="s">${top}<div class="body" ${bodyStyle}>${body}</div>${foot}</div></body></html>`;
}

(async () => {
  const [,, input, outDir] = process.argv;
  const post = JSON.parse(fs.readFileSync(input,'utf8'));
  fs.mkdirSync(outDir,{recursive:true});
  const browser = await chromium.launch();
  const page = await browser.newPage({viewport:{width:1080,height:1080}, deviceScaleFactor:1});
  for (let i=0;i<post.slides.length;i++){
    await page.setContent(slideHTML(post.slides[i], i, post.slides.length, post.handle||'easyinfrait'));
    await page.evaluate(() => document.fonts.ready);
    const f = path.join(outDir, `slide-${String(i+1).padStart(2,'0')}.png`);
    await page.screenshot({path:f});
    console.log(f);
  }
  await browser.close();
})();
