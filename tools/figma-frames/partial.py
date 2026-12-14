import json, re, sys
def sub(screen, paths):
    d = json.load(open(f'screen{screen}.json'))
    out = []; svgs = []; idx = {}
    def walk(n):
        n = dict(n)
        for k in ('x','y','w','h'):
            if k in n: n[k] = round(n[k])
        for k in ('bg','bc','c'):
            if n.get(k): n[k] = [round(v,2) for v in n[k]]
        if 'gr' in n: n['gr'] = [[round(v,2) for v in c] for c in n['gr']]
        if 'sh' in n and n['sh'][0]: n['sh'][0] = [round(v,2) for v in n['sh'][0]]
        if n.get('t') == 'f' and n.get('n') in ('div','span'): n.pop('n')
        if 'n' in n: n['n'] = n['n'][:28]
        if n.get('t') == 'x' and n.get('al') in ('start','left'): n.pop('al')
        if n.get('t') == 'v':
            s = re.sub(r'\s+',' ', d['svgs'][n['s']]).replace(' xmlns="http://www.w3.org/2000/svg"','')
            if s not in idx: idx[s] = len(svgs); svgs.append(s)
            n['s'] = idx[s]
        if 'k' in n: n['k'] = [walk(k) for k in n['k']]
        return n
    for p in paths:
        n = d['root']
        for i in p: n = n['k'][i]
        out.append(walk(n))
    return {'parts': out, 'svgs': svgs}
BUILDER = open('figma_builder.js').read()
fn = BUILDER[BUILDER.index('const col ='):BUILDER.index('const root = build(D.root, page);')]
fn = fn.replace("node = figma.createNodeFromSvg(D.svgs[n.s]);","node = figma.createNodeFromSvg(D.svgs[n.s].replace('<svg ','<svg xmlns=\"http://www.w3.org/2000/svg\" '));")
HEAD = "const FAM = 'Google Sans Flex';\nconst W = { 400: 'Regular', 500: 'Medium', 600: 'SemiBold', 700: 'Bold' };\nfor (const s of new Set(Object.values(W))) await figma.loadFontAsync({ family: FAM, style: s });\nconst page = await figma.getNodeByIdAsync('68:2');\nif (!page || page.type !== 'PAGE') return { error: 'page missing' };\nawait figma.setCurrentPageAsync(page);\n"
def emit(screen, paths, body, out):
    D = sub(screen, paths)
    js = 'const D = ' + json.dumps(D, separators=(',',':')) + ';\n' + HEAD + '\n'.join(l.strip() for l in fn.split('\n')) + '\n' + body
    open(out,'w').write(js); print(out, len(js))
if __name__ == '__main__':
    # screen 1 (AI Agents): body of step panel + canvas flow
    emit(1, [[1,1,1],[1,2,3,0]], '''
const base = await figma.getNodeByIdAsync('68:3');
if (!base || base.type !== 'FRAME') return { error: 'base missing' };
const s = base.clone(); page.appendChild(s); s.x = 1700; s.y = 0; s.name = 'Playbook Designer — AI Agents';
const main = s.children[1], step = main.children[1], right = main.children[2];
const grid = step.children[0].children[1];
const loops = grid.children[4], ai = grid.children[5];
const on = { fills: [{type:'SOLID',color:{r:0.2,g:0.2,b:0.23}}], strokes:[{type:'SOLID',color:{r:0.94,g:0.94,b:0.95}}], w:2 };
const off = { fills: [{type:'SOLID',color:{r:0.17,g:0.17,b:0.18}}], strokes:[{type:'SOLID',color:{r:0.24,g:0.24,b:0.27}}], w:1 };
loops.fills = off.fills; loops.strokes = off.strokes; loops.strokeWeight = off.w;
ai.fills = on.fills; ai.strokes = on.strokes; ai.strokeWeight = on.w;
step.children[1].remove(); build(D.parts[0], step);
const canvas = right.children[3]; canvas.children[0].remove(); build(D.parts[1], canvas);
return { frameId: s.id, nodes: s.findAll(() => true).length };
''', 'p1.js')
