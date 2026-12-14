const D = __DATA__;
const FAM = 'Google Sans Flex';
const W = { 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold' };
for (const s of new Set(Object.values(W))) await figma.loadFontAsync({ family: FAM, style: s });
let page = figma.root.children.find(p => p.name === 'Playbook Loops — new dark theme');
if (!page) { page = figma.createPage(); page.name = 'Playbook Loops — new dark theme'; }
await figma.setCurrentPageAsync(page);
const col = (c) => ({ r: c[0], g: c[1], b: c[2] });
const ids = [];
function build(n, parent) {
  let node;
  if (n.t === 'v') {
    node = figma.createNodeFromSvg(D.svgs[n.s]);
    node.name = 'icon';
    parent.appendChild(node); node.x = n.x; node.y = n.y;
    return node;
  }
  if (n.t === 'x') {
    node = figma.createText();
    parent.appendChild(node);
    node.fontName = { family: FAM, style: W[n.fw] || (n.fw >= 600 ? 'SemiBold' : 'Regular') };
    node.fontSize = n.fs;
    node.characters = n.s;
    node.name = n.s.slice(0, 40);
    if (n.c) node.fills = [{ type: 'SOLID', color: col(n.c), opacity: n.c[3] }];
    if (n.lh) node.lineHeight = { unit: 'PIXELS', value: n.lh };
    if (n.al === 'center') node.textAlignHorizontal = 'CENTER';
    if (n.wrap) { node.textAutoResize = 'HEIGHT'; node.resize(Math.max(n.w, 1), Math.max(n.h, 1)); }
    else node.textAutoResize = 'WIDTH_AND_HEIGHT';
    node.x = n.x; node.y = n.y;
    return node;
  }
  node = figma.createFrame();
  parent.appendChild(node);
  node.name = n.n || 'frame';
  node.resize(Math.max(n.w, 0.01), Math.max(n.h, 0.01));
  node.x = n.x; node.y = n.y;
  const fills = [];
  if (n.bg) fills.push({ type: 'SOLID', color: col(n.bg), opacity: n.bg[3] });
  if (n.gr) fills.push({ type: 'GRADIENT_LINEAR', gradientTransform: [[1, 0, 0], [0, 1, 0]], gradientStops: n.gr.map((c, i) => ({ position: i / (n.gr.length - 1), color: { r: c[0], g: c[1], b: c[2], a: c[3] } })) });
  node.fills = fills;
  if (n.bc) {
    node.strokes = [{ type: 'SOLID', color: col(n.bc), opacity: n.bc[3] }];
    node.strokeAlign = 'INSIDE';
    const [t, r, b, l] = n.bw;
    if (t === r && r === b && b === l) node.strokeWeight = t;
    else { node.strokeTopWeight = t; node.strokeRightWeight = r; node.strokeBottomWeight = b; node.strokeLeftWeight = l; }
    if (n.dash) node.dashPattern = [5, 4];
  }
  if (n.r) node.cornerRadius = n.r;
  if (n.sh && n.sh[0]) node.effects = [{ type: 'DROP_SHADOW', color: { r: n.sh[0][0], g: n.sh[0][1], b: n.sh[0][2], a: n.sh[0][3] }, offset: { x: n.sh[1], y: n.sh[2] }, radius: n.sh[3], spread: 0, visible: true, blendMode: 'NORMAL' }];
  node.clipsContent = !!n.clip;
  for (const k of n.k || []) build(k, node);
  return node;
}
const root = build(D.root, page);
root.x = __X__; root.y = 0; root.clipsContent = true;
ids.push(root.id);
return { pageId: page.id, frameId: root.id, name: root.name, w: root.width, h: root.height, nodes: root.findAll(() => true).length };
