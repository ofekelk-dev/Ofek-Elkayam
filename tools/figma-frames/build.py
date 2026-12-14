# Generates editable SecOps "new dark" Playbook Loops screens as static HTML for html_to_figma.
C = dict(app="#18181B", bar="#1D1D21", rail="#1D1D21", panel="#202024", card="#26262B", tile="#2A2A2F",
         border="#3E3E45", hair="#2E2E34", text="#E8E8EA", muted="#A0A0A8", faint="#6E6E76",
         primary="#A8C7FA", onPrimary="#0B1D3A", loop="#C25A8C", loopBody="#F6E9EF",
         yellow="#FDD663", yellowBody="#FFF6D5", blue="#8AB4F8", blueBody="#E8F0FE",
         teal="#6FD3C2", tealBody="#E2F6F2", agent="#8E91F0", success="#81C995")

def svg(path, size=18, color=None, fill=False, sw=1.8):
    color = color or C["muted"]
    if fill:
        return f'<svg width="{size}" height="{size}" viewBox="0 0 24 24" fill="{color}">{path}</svg>'
    return f'<svg width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="{color}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round">{path}</svg>'

I = dict(
 menu='<path d="M4 6h16M4 12h16M4 18h16"/>',
 trig='<path d="M12 3l9 9-9 9-9-9z"/><path d="M12 8l4 4-4 4-4-4z"/>',
 act='<path d="M5 4l14 8-14 8z"/><path d="M9 12l2 2 4-4"/>',
 flow='<rect x="3" y="9" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M9 12h3V6h3M12 12v6h3"/>',
 blocks='<rect x="3" y="9" width="18" height="11" rx="1.5"/><path d="M7 9V6h4v3M13 9V6h4v3"/>',
 loop='<path d="M7 7h9a4 4 0 010 8H9"/><path d="M11 18l-3-3 3-3"/><path d="M7 7a4 4 0 00-1 7.5"/>',
 spark='<path d="M9 7l3.5 5L9 17l-3.5-5z"/><path d="M17 3l1.4 2.6L21 7l-2.6 1.4L17 11l-1.4-2.6L13 7l2.6-1.4z"/><circle cx="16" cy="18" r="2"/>',
 search='<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
 close='<path d="M6 6l12 12M18 6L6 18"/>',
 chevD='<path d="M6 9l6 6 6-6"/>', chevU='<path d="M6 15l6-6 6 6"/>',
 plus='<path d="M12 5v14M5 12h14"/>', move='<path d="M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3"/>',
 undo='<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 010 12h-3"/>', redo='<path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 000 12h3"/>',
 fit='<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', branch='<circle cx="6" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="12" r="2"/><path d="M6 8v8M8 6h4a4 4 0 014 4v0"/>',
 info='<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>', bell='<path d="M6 16V11a6 6 0 0112 0v5l2 2H4z"/><path d="M10 20a2 2 0 004 0"/>',
 flask='<path d="M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3"/>', shield='<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
 folder='<path d="M3 7h6l2 2h10v10H3z"/>', case='<rect x="4" y="7" width="16" height="13" rx="2"/><path d="M9 7V5h6v2"/>',
 radar='<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 12l6-6"/>', gear='<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
 chart='<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>', tag='<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
 play='<path d="M7 5l12 7-12 7z"/>', reset='<path d="M4 12a8 8 0 108-8H8"/><path d="M8 1L5 4l3 3"/>', check='<path d="M5 12l5 5 9-10"/>',
 cube='<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>', user='<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/>',
 bolt='<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', clock='<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', flag='<path d="M5 21V4h11l-2 4 2 4H5"/>',
 doc='<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>', globe='<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/>',
)

def topbar():
    return f'''<div style="height:56px;background:{C['bar']};display:flex;align-items:center;gap:16px;padding:0 20px;border-bottom:1px solid {C['hair']}">
  {svg(I['menu'],22,C['text'])}
  {svg(I['shield'],24,'#F2B8B5',True)}
  <span style="font-size:20px;color:{C['text']};font-weight:500">Google SecOps</span>
  <span style="width:1px;height:22px;background:{C['border']}"></span>
  <span style="font-size:17px;color:{C['text']};font-weight:600">Playbooks</span>
  <span style="flex:1"></span>
  {svg(I['info'],20,C['text'])}{svg(I['flask'],20,C['text'])}{svg(I['bell'],20,C['text'])}{svg(I['spark'],20,C['primary'],True)}
  <span style="width:30px;height:30px;border-radius:50%;background:#5BB974;color:#0F2E1A;font-size:12px;font-weight:700;display:flex;align-items:center;justify-content:center">OE</span>
</div>'''

def rail(active=4):
    icons = ['folder','case','shield','radar','gear','branch','tag','chart','doc','user']
    out = ''
    for i, k in enumerate(icons):
        on = i == active
        out += f'<div style="width:40px;height:40px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:{"#33343A" if on else "transparent"}">{svg(I[k],19,C["text"] if on else C["muted"])}</div>'
    return f'<div style="width:60px;background:{C["rail"]};border-right:1px solid {C["hair"]};display:flex;flex-direction:column;align-items:center;gap:8px;padding-top:14px">{out}</div>'

TABS = [('Triggers','trig',C['yellow']),('Actions','act',C['blue']),('Flow','flow','#C58AF9'),('Blocks','blocks',C['teal']),('Loops','loop','#C25A8C'),('AI Agents','spark','#E3E3E3')]

def step_selection(active, body, width=380):
    tiles = ''
    for name, ic, col in TABS:
        on = name == active
        icon = svg(I[ic],22,col,fill=(ic=='spark'))
        tiles += f'''<div style="height:78px;border-radius:10px;background:{"#33343A" if on else C["tile"]};border:{"2px solid #F1F1F3" if on else "1px solid "+C["border"]};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:7px">{icon}<span style="font-size:15px;font-weight:600;color:{C["text"]}">{name}</span></div>'''
    return f'''<div style="width:{width}px;background:{C['panel']};border-right:1px solid {C['hair']};display:flex;flex-direction:column">
  <div style="padding:18px 20px 0">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px"><span style="font-size:19px;font-weight:600;color:{C['text']}">Step Selection</span>{svg(I['close'],18,C['muted'])}</div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">{tiles}</div>
    <div style="display:flex;align-items:center;gap:10px;padding:16px 4px 12px;border-bottom:1px solid {C['border']};margin-top:8px">{svg(I['search'],18,C['muted'])}<span style="font-size:15px;color:{C['faint']}">Search...</span></div>
  </div>
  <div style="padding:14px 20px;display:flex;flex-direction:column;gap:8px">{body}</div>
</div>'''

def result_row(label, color, ic, selected=False):
    return f'''<div style="display:flex;height:44px;border-radius:7px;overflow:hidden;border:1px solid {color if selected else C['border']};background:{C['tile']}">
  <div style="width:44px;background:{color};display:flex;align-items:center;justify-content:center">{svg(I[ic],18,'#FFFFFF')}</div>
  <div style="flex:1;display:flex;align-items:center;padding:0 14px;font-size:15px;font-weight:600;color:{C['text']}">{label}</div></div>'''

def agent_row(label):
    return f'''<div style="height:44px;border-radius:7px;border:1px solid {C['agent']};background:#2C2C3C;display:flex;align-items:center;gap:12px;padding:0 14px">{svg(I['spark'],16,C['text'],True)}<span style="font-size:15px;font-weight:600;color:{C['text']}">{label}</span></div>'''

def group_head(label, open_=False, sub=False):
    return f'''<div style="display:flex;align-items:center;gap:12px;padding:{"10px 0" if not sub else "12px 0"};{"border-bottom:1px solid "+C['hair'] if sub else ""}">{svg(I['spark'],20,C['text'],True)}<span style="flex:1;font-size:{16 if not sub else 15}px;font-weight:600;color:{C['text']}">{label}</span>{svg(I['chevU' if open_ else 'chevD'],18,C['muted'])}</div>'''

def label(t, size=14, color=None, weight=500):
    return f'<div style="font-size:{size}px;font-weight:{weight};color:{color or C["muted"]}">{t}</div>'

def header_card(title="GCP Anomalous Access", unsaved=False, sim=False):
    meta = ''.join(f'<span style="display:flex;align-items:center;gap:7px;font-size:14px;color:{C["text"]}">{svg(I[i],16,C["muted"])}{t}</span>' for i,t in [('flag','Alert'),('doc','Default'),('globe','All Environments'),('clock','2026-12-08 13:15:34')])
    return f'''<div style="margin:16px 20px 0;background:{C['card']};border-radius:12px;padding:16px 20px;display:flex;gap:20px;align-items:flex-start">
  <div style="flex:1">
    <div style="display:flex;align-items:center;gap:12px">{toggle(True,40)}<span style="font-size:22px;font-weight:600;color:{C['text']}">{title}</span></div>
    <div style="display:flex;gap:22px;margin-top:12px">{meta}</div>
  </div>
  <div style="width:230px;height:62px;border:1px solid {C['border']};border-radius:8px;padding:10px 12px;font-size:13px;color:{C['faint']}">Add Description</div>
  <div style="display:flex;align-items:center;gap:14px;padding-top:6px">
    <span style="display:flex;align-items:center;gap:8px;font-size:14px;color:{C['text']}">Simulator {toggle(sim,36)}</span>
    {svg(I['user'],18,C['muted'])}{svg(I['clock'],18,C['muted'])}
    <span style="height:36px;padding:0 20px;border-radius:18px;background:{C['primary']};color:{C['onPrimary']};font-size:14px;font-weight:600;display:flex;align-items:center">Save</span>
  </div>
</div>'''

def toggle(on, w=36, color=None):
    h = w//2+2
    return f'<span style="width:{w}px;height:{h}px;border-radius:{h}px;background:{(color or C["primary"]) if on else "#4A4A50"};position:relative;display:inline-block"><span style="position:absolute;top:2px;left:{w-h+2 if on else 2}px;width:{h-4}px;height:{h-4}px;border-radius:50%;background:{C["onPrimary"] if on else "#C8C8CC"}"></span></span>'

def toolbar(step_open=True, unsaved=False, sim=False):
    btn = lambda ic: f'<span style="width:38px;height:38px;border-radius:50%;background:#3A3B41;display:flex;align-items:center;justify-content:center">{svg(I[ic],17,C["text"])}</span>'
    left = f'''<span style="height:40px;padding:0 20px;border-radius:20px;background:{C['primary']};color:{C['onPrimary']};font-size:15px;font-weight:500;display:flex;align-items:center;gap:8px">{svg(I['plus'],16,C['onPrimary'])}{"Close Step Selection" if step_open else "Open Step Selection"}</span>'''
    mid = f'<span style="height:34px;padding:0 16px;border-radius:17px;background:{C["teal"]};color:#0B2E28;font-size:14px;font-weight:600;display:flex;align-items:center;gap:6px">{svg(I["bolt"],14,"#0B2E28")}Simulator is on</span>' if sim else ''
    right = (f'<span style="font-size:14px;font-weight:600;color:{C["text"]}">Changes unsaved</span>' if unsaved else '') + \
        f'<span style="height:40px;padding:0 18px;border-radius:20px;background:linear-gradient(90deg,#8A5CF6,#4F7FE8);color:#fff;font-size:15px;font-weight:600;display:flex;align-items:center;gap:8px">{svg(I["spark"],16,"#fff",True)}Edit with Gemini</span>'
    return f'''<div style="display:flex;align-items:center;gap:10px;padding:16px 20px">{left}{btn('move')}{btn('branch')}{btn('fit')}{btn('undo')}{btn('redo')}<span style="flex:1;display:flex;justify-content:center">{mid}</span>{right}</div>'''

NW, NH = 196, 112
def node(title, body, head, bodybg, ic='tag', w=None, dark=False, glow=False):
    w = w or NW
    h = round(w/1.75)
    darkhead = head in (C['yellow'],C['blue'],C['teal'])
    tc = '#202124' if darkhead else '#FFFFFF'
    clamp = 'display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden'
    if dark:
        hb, bb, tc, bc, border = '#2C2C3C', '#2C2C3C', C['text'], C['muted'], f'1.5px solid {C["agent"]}'
        icon = svg(I['spark'],12,C['text'],True)
    else:
        hb, bb, bc, border = head, bodybg, '#3C3C40', f'1.5px solid {head}'
        icon = svg(I[ic],12,tc)
    sh = f'0 0 0 3px {head}55, 0 0 18px {head}66' if glow else '0 2px 8px rgba(0,0,0,.35)'
    return f'''<div style="width:{w}px;height:{h}px;flex-shrink:0;border-radius:7px;overflow:hidden;border:{border};box-shadow:{sh};display:flex;flex-direction:column;background:{bb}"><div style="height:26px;flex-shrink:0;background:{hb};padding:0 8px;display:flex;align-items:center;gap:6px;{"border-bottom:1px solid #3D3D55" if dark else ""}">{icon}<span style="flex:1;font-size:10.5px;font-weight:600;color:{tc};white-space:nowrap;overflow:hidden;text-overflow:ellipsis">{title}</span>{svg(I['info'],11,tc)}</div><div style="flex:1;position:relative;padding:7px 9px 0;font-size:9.5px;line-height:1.4;color:{bc}"><div style="{clamp}">{body}</div><span style="position:absolute;right:8px;bottom:5px;font-size:9px;font-weight:700;color:{bc};opacity:.7">A</span></div></div>'''

def drop(w=None):
    return f'<div style="width:{NW}px;height:{NH}px;flex-shrink:0;border:1.5px dashed rgba(255,255,255,.55);border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:10.5px;font-weight:600;color:{C["text"]}">Drag a step over here</div>'

def conn():
    return f'<div style="display:flex;align-items:center"><span style="width:22px;height:1.5px;background:#9A9AA2"></span><span style="width:9px;height:9px;border-radius:50%;border:2px solid {C["primary"]}"></span><span style="width:22px;height:1.5px;background:#9A9AA2"></span></div>'

def flow(items):
    return '<div style="display:flex;align-items:center">' + conn().join(items) + '</div>'

def canvas(inner, extra=''):
    return f'''<div style="flex:1;position:relative;background-color:{C['app']};background-image:radial-gradient(rgba(255,255,255,.06) 1px, transparent 1px);background-size:22px 22px;display:flex;align-items:center;justify-content:center">{inner}{extra}</div>'''

TAG = lambda: node('Tag Name','Adds a tag to the case when the playbook starts.',C['yellow'],C['yellowBody'],'tag')
ACT = lambda t='Name of Action', b='Enrich the alert with threat intelligence.': node(t,b,C['blue'],C['blueBody'],'act')
LS = lambda: node('For Each Loop_1_Start','Use a for-each loop to iterate over an array of entities, events or list items and execute action or series of actions',C['loop'],C['loopBody'],'loop',220)
LE = lambda: node('For Each Loop_1_End','This returns the results of the loop',C['loop'],C['loopBody'],'loop',200)

def designer(name, left, canvas_inner, right='', step_open=True, unsaved=False, sim=False, bottom=''):
    return f'''<div class="frame" data-name="{name}" style="width:1600px;height:900px;background:{C['app']};font-family:'Google Sans',Inter,sans-serif;display:flex;flex-direction:column;overflow:hidden;position:relative">
{topbar()}
<div style="flex:1;display:flex;min-height:0">{rail()}{left}
  <div style="flex:1;display:flex;flex-direction:column;min-width:0;position:relative">{header_card(sim=sim)}
    <div style="padding:14px 20px 0"><span style="font-size:17px;font-weight:600;color:{C['text']};padding:0 6px 10px;border-bottom:3px solid {C['text']};display:inline-block">Playbook</span></div>
    {toolbar(step_open,unsaved,sim)}{canvas(canvas_inner)}{bottom}
  </div>
</div>{right}</div>'''

def playbook_list():
    rows = ''.join(f'''<div style="display:flex;align-items:center;gap:12px;padding:14px 18px;border-bottom:1px solid {C['hair']}">{svg(I['user'],17,C['muted'])}<div style="flex:1"><div style="font-size:14px;font-weight:600;color:{C['text']}">{n}</div><div style="font-size:12px;color:{C['faint']};margin-top:3px">By Megan Taylor</div></div>{svg(I['bolt'],15,C['muted'])}<span style="width:8px;height:8px;border-radius:50%;background:{C['success']}"></span></div>''' for n in ['Privileged Container Launched','GCP Anomalous Access','Name of playbook','Name of playbook','Name of playbook'])
    return f'''<div style="width:300px;background:{C['panel']};border-right:1px solid {C['hair']}"><div style="display:flex;align-items:center;justify-content:space-between;padding:16px 18px"><span style="font-size:16px;font-weight:600;color:{C['text']}">Show All (12)</span>{svg(I['plus'],18,C['muted'])}</div><div style="display:flex;align-items:center;gap:8px;margin:0 18px 6px;padding-bottom:10px;border-bottom:1px solid {C['border']}">{svg(I['search'],16,C['muted'])}<span style="font-size:14px;color:{C['faint']}">Search</span></div>{rows}</div>'''

# ── Screens
s1 = designer('Playbook Designer — Loops',
    step_selection('Loops', label('1 Result found') + result_row('For Each Loop', C['loop'], 'loop', True)),
    flow([TAG(), ACT(), LS(), drop(160), LE()]), unsaved=True)

agents = (label('26 Results found') + label('Built-in Google SecOps',15,C['text'],600) + group_head('Google SecOps AI Agents', True) +
          ''.join(agent_row(a) for a in ['Analyze and Structure Output','Ask SecOps Agent','Chronicle - Run Threat Hunt','Enrichment Agent','Triage and Investigation Agent']) +
          f'<div style="border-top:1px solid {C["border"]};margin-top:8px;padding-top:12px;display:flex;justify-content:space-between">{label("Connected External Agents",14,C["text"],600)}{svg(I["info"],16,C["muted"])}</div>' +
          group_head('Anthropic Claude Agents', sub=True) + group_head('Google Cloud Vertex AI Agents', sub=True))
s2 = designer('Playbook Designer — AI Agents', step_selection('AI Agents', agents),
    flow([TAG(), LS(), node('Enrichment Agent','Enriches each entity in the loop with threat intelligence and context.',None,None,w=200,dark=True), LE()]), unsaved=True)

field = lambda lab, val, req=False: f'''<div style="display:flex;align-items:center;gap:16px;padding:16px 0;border-bottom:1px solid {C['hair']}"><span style="width:200px;font-size:15px;font-weight:600;color:{C['text']}">{lab}{" *" if req else ""}</span>{svg(I['info'],18,C['muted'])}<div style="flex:1;height:42px;border:1px solid {C['border']};border-radius:6px;display:flex;align-items:center;justify-content:space-between;padding:0 14px;font-size:15px;color:{C['text']}">{val}{svg(I['chevD'],16,C['muted'])}</div></div>'''
config = f'''<div style="position:absolute;top:56px;right:0;bottom:0;width:600px;background:{C['panel']};border-left:1px solid {C['border']};box-shadow:-12px 0 40px rgba(0,0,0,.45);display:flex;flex-direction:column">
  <div style="height:64px;background:{C['loop']};display:flex;align-items:center;gap:12px;padding:0 22px">{svg(I['loop'],24,'#FFFFFF')}<span style="flex:1;font-size:21px;font-weight:500;color:#fff">For Each Loop</span>{svg(I['close'],22,'#FFFFFF')}</div>
  <div style="padding:22px 26px;flex:1">
    <div style="font-size:22px;font-weight:600;color:{C['text']}">For Each Loop_1</div>
    <div style="font-size:15px;line-height:1.5;color:{C['text']};margin-top:12px">Use a for-each loop to iterate over an array of entities, events or list items and execute action or series of actions</div>
    <div style="display:flex;gap:40px;margin-top:22px;border-bottom:1px solid {C['border']}"><span style="font-size:16px;font-weight:600;color:{C['primary']};padding:0 20px 12px;border-bottom:3px solid {C['primary']}">Parameters</span><span style="font-size:16px;font-weight:600;color:{C['text']};padding-bottom:12px">Settings</span></div>
    <div style="font-size:15px;line-height:1.5;color:{C['text']};margin:18px 0 6px">The loop is limited to 1000 iterations. In the Settings tab, define whether the playbook should stop or skip if that number is exceeded.</div>
    {field('Loop over','Entities',True)}{field('Entities','All entities')}
  </div>
  <div style="display:flex;justify-content:flex-end;gap:12px;padding:20px 26px"><span style="height:42px;padding:0 24px;border-radius:21px;border:1.5px solid {C['primary']};color:{C['primary']};font-size:15px;font-weight:600;display:flex;align-items:center">Cancel</span><span style="height:42px;padding:0 28px;border-radius:21px;background:{C['primary']};color:{C['onPrimary']};font-size:15px;font-weight:600;display:flex;align-items:center">Save</span></div>
</div>'''
s3 = designer('For Each Loop — Configuration panel', playbook_list(),
    f'<div style="margin-right:600px">'+flow([ACT('Case Comment_1','Add a comment to the case the current alert has been grouped to.'), LS(), drop(160)])+'</div>', right=config, step_open=False)

res = lambda t, time, ic='check', indent=0: f'''<div style="display:flex;align-items:center;gap:14px;padding:12px 18px 12px {18+indent}px;border-top:1px solid {C['hair']}"><span style="width:24px;height:24px;border-radius:50%;background:rgba(111,211,194,.15);display:flex;align-items:center;justify-content:center">{svg(I[ic],14,C['teal'])}</span><div style="flex:1"><div style="font-size:14px;font-weight:600;color:{C['text']}">{t}</div><div style="font-size:12px;color:{C['faint']};margin-top:2px">{time}</div></div><span style="height:32px;padding:0 14px;border-radius:6px;background:#3A3B41;color:{C['text']};font-size:13px;font-weight:600;display:flex;align-items:center">View Results</span></div>'''
sim_panel = f'''<div style="position:absolute;left:60px;right:60px;bottom:0;height:250px;background:{C['panel']};border:1px solid {C['border']};border-bottom:none;border-radius:12px 12px 0 0;overflow:hidden">
  <div style="display:flex;align-items:center;gap:14px;padding:14px 18px"><span style="font-size:15px;font-weight:600;color:{C['text']}">Choose Case</span><div style="width:330px;height:36px;border:1px solid {C['border']};border-radius:6px;display:flex;align-items:center;justify-content:space-between;padding:0 12px;font-size:13px;color:{C['text']}">#11 Data Exfiltration - 2025-04-22 11:04:19{svg(I['chevD'],14,C['muted'])}</div><span style="height:36px;padding:0 18px;border-radius:18px;background:{C['primary']};color:{C['onPrimary']};font-size:14px;font-weight:600;display:flex;align-items:center;gap:6px">{svg(I['play'],13,C['onPrimary'],True)}Run</span><span style="flex:1"></span><span style="display:flex;align-items:center;gap:6px;font-size:14px;color:{C['text']}">{svg(I['cube'],16,C['muted'])}Entities</span></div>
  {res('For Each Loop_1_Start','2026-12-08 13:15:40','loop')}
  <div style="display:flex;align-items:center;gap:10px;padding:10px 18px;border-top:1px solid {C['hair']};font-size:14px;font-weight:600;color:{C['text']}">{svg(I['chevD'],16,C['muted'])}Loop Iteration <span style="color:{C['primary']}">2 of 3</span></div>
  {res('Enrichment Agent','2026-12-08 13:15:41','spark',28)}
</div>'''
s4 = designer('Simulator — loop iteration results', playbook_list(),
    f'<div style="margin-top:-150px">{flow([TAG(), LS(), node("Enrichment Agent","Enriches each entity in the loop with threat intelligence and context.",None,None,w=200,dark=True), LE(), ACT("Close Case","Closes the case after all items were processed.")])}</div>',
    step_open=False, sim=True, bottom=sim_panel)

# Step Selection states sheet
panels = ''.join(f'<div style="height:820px;display:flex">{step_selection(t, b, 360)}</div>' for t, b in [
    ('Loops', label('1 Result found') + result_row('For Each Loop', C['loop'], 'loop', True)),
    ('AI Agents', agents),
    ('Actions', label('4 Results found') + ''.join(result_row(a, C['blue'], 'act') for a in ['Enrich IP','Create Ticket','Run Query','Send Alert'])),
])
s5 = f'''<div class="frame" data-name="Step Selection — states" style="width:1200px;height:900px;background:#111113;font-family:'Google Sans',Inter,sans-serif;display:flex;gap:30px;padding:40px;box-sizing:border-box">{panels}</div>'''

html = f'''<!DOCTYPE html><html><head><meta charset="utf-8"><title>Playbook Loops — new dark theme</title>
<style>*{{box-sizing:border-box;margin:0}} body{{background:#0E0E10;padding:40px;display:flex;flex-direction:column;gap:80px}}</style></head>
<body>{s1}{s2}{s3}{s4}{s5}</body></html>'''
open('/home/claude/figma/playbook-loops-screens.html','w').write(html)
print(len(html))
