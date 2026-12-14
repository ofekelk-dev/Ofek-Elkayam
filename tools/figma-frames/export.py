import asyncio, json, sys
from playwright.async_api import async_playwright
JS = r'''
(frameEl) => {
  const rgb = (s) => { const m = s && s.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(',').map(x => parseFloat(x)); const a = p.length > 3 ? p[3] : 1; if (a === 0) return null; return [+(p[0]/255).toFixed(3), +(p[1]/255).toFixed(3), +(p[2]/255).toFixed(3), +a.toFixed(2)]; };
  const R = (v) => Math.round(v * 10) / 10;
  const svgs = []; const svgIdx = {};
  function node(el, ox, oy) {
    const cs = getComputedStyle(el); const r = el.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) return null;
    const n = { x: R(r.left - ox), y: R(r.top - oy), w: R(r.width), h: R(r.height) };
    if (el.tagName.toLowerCase() === 'svg') {
      const s = el.outerHTML; if (!(s in svgIdx)) { svgIdx[s] = svgs.length; svgs.push(s); }
      n.t = 'v'; n.s = svgIdx[s]; return n;
    }
    n.t = 'f';
    const bg = rgb(cs.backgroundColor); if (bg) n.bg = bg;
    const gi = cs.backgroundImage; if (gi && gi.startsWith('linear-gradient')) { const cols = [...gi.matchAll(/rgba?\([^)]+\)/g)].map(m => rgb(m[0])); if (cols.length >= 2) n.gr = cols; }
    const bw = ['Top','Right','Bottom','Left'].map(s => parseFloat(cs['border' + s + 'Width']) || 0);
    if (bw.some(v => v > 0)) {
      const side = ['Top','Right','Bottom','Left'][bw.findIndex(v => v > 0)];
      const bc = rgb(cs['border' + side + 'Color']);
      if (bc) { n.bc = bc; n.bw = bw; if (cs['border' + side + 'Style'] === 'dashed') n.dash = 1; }
    }
    const rad = parseFloat(cs.borderTopLeftRadius) || 0; if (rad) n.r = Math.min(rad, r.height / 2, r.width / 2);
    if (cs.boxShadow && cs.boxShadow !== 'none') { const m = cs.boxShadow.match(/(rgba?\([^)]+\))\s+(-?[\d.]+)px\s+(-?[\d.]+)px\s+([\d.]+)px/); if (m) n.sh = [rgb(m[1]), +m[2], +m[3], +m[4]]; }
    if (cs.overflow === 'hidden') n.clip = 1;
    const kids = [];
    for (const c of el.childNodes) {
      if (c.nodeType === 3) {
        const txt = c.textContent.replace(/\s+/g, ' ').trim(); if (!txt) continue;
        const rg = document.createRange(); rg.selectNodeContents(c); const tr = rg.getBoundingClientRect();
        const lines = Math.round(tr.height / parseFloat(cs.lineHeight === 'normal' ? parseFloat(cs.fontSize) * 1.25 : cs.lineHeight));
        kids.push({ t: 'x', x: R(tr.left - r.left), y: R(tr.top - r.top), w: R(tr.width) + 2, h: R(tr.height), s: txt, fs: parseFloat(cs.fontSize), fw: parseInt(cs.fontWeight), c: rgb(cs.color), lh: cs.lineHeight === 'normal' ? null : parseFloat(cs.lineHeight), wrap: lines > 1 ? 1 : 0, al: cs.textAlign });
      } else if (c.nodeType === 1) { const k = node(c, r.left, r.top); if (k) kids.push(k); }
    }
    if (kids.length) n.k = kids;
    // name
    const txt = el.innerText ? el.innerText.trim().split('\n')[0].slice(0, 40) : '';
    n.n = el.dataset.name || txt || el.tagName.toLowerCase();
    return n;
  }
  const root = node(frameEl, frameEl.getBoundingClientRect().left, frameEl.getBoundingClientRect().top);
  root.x = 0; root.y = 0;
  return { root, svgs };
}
'''
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg = await b.new_page(viewport={'width': 1700, 'height': 1000})
        await pg.goto('file:///home/claude/figma/playbook-loops-screens.html'); await pg.wait_for_timeout(600)
        fr = pg.locator('.frame')
        for i in range(await fr.count()):
            d = await fr.nth(i).evaluate(JS)
            s = json.dumps(d, separators=(',', ':'))
            open(f'screen{i}.json', 'w').write(s)
            print(i, d['root']['n'], len(s), 'svgs', len(d['svgs']), 'svgchars', sum(len(x) for x in d['svgs']))
        await b.close()
asyncio.run(main())
