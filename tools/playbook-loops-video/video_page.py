# Builds a deterministic, scriptable Playbook Designer prototype for the Playbook Loops video.
import importlib.util, json
spec = importlib.util.spec_from_file_location("b", "/home/claude/figma/build.py"); b = importlib.util.module_from_spec(spec); spec.loader.exec_module(b)
C, I, svg = b.C, b.I, b.svg
PINK = "#C25A8C"; PINK_BODY = "#F6E9EF"

def tile(name, ic, col):
    icon = svg(I[ic], 22, col, fill=(ic == 'spark'))
    return f'<div class="tile" id="tile-{name.replace(" ","")}" style="height:74px;border-radius:10px;background:{C["tile"]};border:2px solid {C["border"]};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px">{icon}<span style="font-size:15px;font-weight:600;color:{C["text"]}">{name}</span></div>'

TABS = [('Triggers','trig',C['yellow']),('Actions','act',C['blue']),('Flow','flow','#C58AF9'),('Blocks','blocks',C['teal']),('Loops','loop',PINK),('AI Agents','spark','#E3E3E3')]
tiles = ''.join(tile(*t) for t in TABS)
actions_body = b.label('6 Results found') + ''.join(b.result_row(a, '#4F7FD0', 'act') for a in ['Get Alert Entities','Enrich IP','Create Ticket','Run Query','Send Email','Close Case'])
loops_body = b.label('1 Result found') + f'<div id="row-loop">{b.result_row("For Each Loop", PINK, "loop", True)}</div>'
agents_body = (b.label('26 Results found') + b.label('Built-in Google SecOps',15,C['text'],600) + b.group_head('Google SecOps AI Agents', True) +
    ''.join(f'<div id="ag-{i}">{b.agent_row(a)}</div>' for i, a in enumerate(['Analyze and Structure Output','Ask SecOps Agent','Chronicle - Run Threat Hunt','Enrichment Agent','Triage and Investigation Agent'])) +
    f'<div style="border-top:1px solid {C["border"]};margin-top:8px;padding-top:12px">{b.label("Connected External Agents",14,C["text"],600)}</div>' + b.group_head('Anthropic Claude Agents', sub=True) + b.group_head('Google Cloud Vertex AI Agents', sub=True))

step_panel = f'''<div id="step" style="width:380px;flex-shrink:0;background:{C['panel']};border-right:1px solid {C['hair']};overflow:hidden">
 <div style="width:380px">
  <div style="padding:18px 20px 0">
    <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px"><span style="font-size:19px;font-weight:600;color:{C['text']}">Step Selection</span>{svg(I['close'],18,C['muted'])}</div>
    <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:10px">{tiles}</div>
    <div style="display:flex;align-items:center;gap:10px;padding:16px 4px 12px;border-bottom:1px solid {C['border']};margin-top:8px">{svg(I['search'],18,C['muted'])}<span style="font-size:15px;color:{C['faint']}">Search...</span></div>
  </div>
  <div id="body-Actions" class="pbody" style="padding:14px 20px;display:flex;flex-direction:column;gap:8px">{actions_body}</div>
  <div id="body-Loops" class="pbody" style="padding:14px 20px;display:none;flex-direction:column;gap:8px">{loops_body}</div>
  <div id="body-AIAgents" class="pbody" style="padding:14px 20px;display:none;flex-direction:column;gap:8px">{agents_body}</div>
 </div></div>'''

def nd(id_, title, body, head, bodybg, ic, w=166, dark=False, extra=''):
    n = b.node(title, body, head, bodybg, ic, w, dark)
    return f'<div id="{id_}" class="cnode" style="position:relative;flex-shrink:0{extra}">{n}<span class="ok" style="position:absolute;top:-9px;right:-9px;width:22px;height:22px;border-radius:50%;background:{C["success"]};display:flex;align-items:center;justify-content:center;opacity:0">{svg(I["check"],13,"#0F2E1A",sw=3)}</span></div>'

def cn(id_): return f'<div id="{id_}" class="cconn" style="flex-shrink:0">{b.conn()}</div>'
drop = lambda id_, w=166: f'<div id="{id_}" style="flex-shrink:0;width:{w}px;height:95px;border:1.5px dashed rgba(255,255,255,.6);border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:600;color:{C["text"]}">Drag a step over here</div>'

LS = nd('n-ls','For Each Loop_1_Start','Iterate over an array of entities, events or list items',PINK,PINK_BODY,'loop',166)
LE = nd('n-le','For Each Loop_1_End','Returns the results of the loop',PINK,PINK_BODY,'loop',166)
AG = nd('n-ag','Enrichment Agent','Enriches each entity with threat intel and context.',None,None,'spark',166,True)
canvas_inner = f'''<div id="flow" style="position:absolute;left:40px;top:50%;transform:translateY(-50%);display:flex;align-items:center">
 {nd('n-tag','Tag Name','Adds a tag to the case when the playbook starts.',C['yellow'],C['yellowBody'],'tag')}{cn('c1')}
 {nd('n-act','Get Alert Entities','Collects all entities attached to the alert.',C['blue'],C['blueBody'],'act')}{cn('c2')}
 {drop('drop1')}
 <div id="scope" style="display:none;align-items:center;padding:16px 14px;border:1.5px dashed {PINK}AA;border-radius:14px;background:{PINK}12;position:relative">
   {LS}{cn('c3')}{drop('drop2')}{AG}{cn('c4')}{LE}
 </div>
</div>'''

opts = ''.join(f'<div class="opt" id="opt-{o}" style="padding:10px 14px;font-size:15px;color:{C["text"]}">{o}</div>' for o in ['Entities','Events','List items'])
config = f'''<div id="config" style="position:absolute;top:0;right:0;bottom:0;width:560px;background:{C['panel']};border-left:1px solid {C['border']};box-shadow:-12px 0 40px rgba(0,0,0,.45);display:flex;flex-direction:column;transform:translateX(110%)">
  <div style="height:64px;background:{PINK};display:flex;align-items:center;gap:12px;padding:0 22px">{svg(I['loop'],24,'#FFFFFF')}<span style="flex:1;font-size:21px;font-weight:500;color:#fff">For Each Loop</span>{svg(I['close'],22,'#FFFFFF')}</div>
  <div style="padding:22px 26px;flex:1">
    <div style="font-size:22px;font-weight:600;color:{C['text']}">For Each Loop_1</div>
    <div style="font-size:15px;line-height:1.5;color:{C['text']};margin-top:12px">Use a for-each loop to iterate over an array of entities, events or list items and execute action or series of actions</div>
    <div style="display:flex;gap:40px;margin-top:22px;border-bottom:1px solid {C['border']}"><span style="font-size:16px;font-weight:600;color:{C['primary']};padding:0 20px 12px;border-bottom:3px solid {C['primary']}">Parameters</span><span style="font-size:16px;font-weight:600;color:{C['text']};padding-bottom:12px">Settings</span></div>
    <div style="font-size:15px;line-height:1.5;color:{C['text']};margin:18px 0 6px">The loop is limited to 1000 iterations. In the Settings tab, define whether the playbook should stop or skip if that number is exceeded.</div>
    <div style="display:flex;align-items:center;gap:16px;padding:16px 0;border-bottom:1px solid {C['hair']};position:relative"><span style="width:170px;font-size:15px;font-weight:600;color:{C['text']}">Loop over *</span>{svg(I['info'],18,C['muted'])}
      <div id="dd" style="flex:1;height:42px;border:1px solid {C['border']};border-radius:6px;display:flex;align-items:center;justify-content:space-between;padding:0 14px;font-size:15px;color:{C['text']}"><span id="dd-val" style="color:{C['faint']}">Select</span>{svg(I['chevD'],16,C['muted'])}</div>
      <div id="dd-menu" style="position:absolute;left:206px;right:0;top:62px;background:#2C2C31;border:1px solid {C['border']};border-radius:8px;box-shadow:0 10px 30px rgba(0,0,0,.5);opacity:0;z-index:5">{opts}</div>
    </div>
    <div style="display:flex;align-items:center;gap:16px;padding:16px 0;border-bottom:1px solid {C['hair']}"><span style="width:170px;font-size:15px;font-weight:600;color:{C['text']}">Entities</span>{svg(I['info'],18,C['muted'])}<div style="flex:1;height:42px;border:1px solid {C['border']};border-radius:6px;display:flex;align-items:center;justify-content:space-between;padding:0 14px;font-size:15px;color:{C['text']}">All entities{svg(I['chevD'],16,C['muted'])}</div></div>
  </div>
  <div style="display:flex;justify-content:flex-end;gap:12px;padding:20px 26px"><span style="height:42px;padding:0 24px;border-radius:21px;border:1.5px solid {C['primary']};color:{C['primary']};font-size:15px;font-weight:600;display:flex;align-items:center">Cancel</span><span id="cfg-save" style="height:42px;padding:0 28px;border-radius:21px;background:{C['primary']};color:{C['onPrimary']};font-size:15px;font-weight:600;display:flex;align-items:center">Save</span></div>
</div>'''

def res(id_, t, time, ic, indent=0):
    return f'''<div id="{id_}" style="display:flex;align-items:center;gap:14px;padding:11px 18px 11px {18+indent}px;border-top:1px solid {C['hair']};opacity:0"><span style="width:24px;height:24px;border-radius:50%;background:rgba(129,201,149,.15);display:flex;align-items:center;justify-content:center">{svg(I[ic],14,C['success'])}</span><div style="flex:1"><div style="font-size:14px;font-weight:600;color:{C['text']}">{t}</div><div style="font-size:12px;color:{C['faint']};margin-top:2px">{time}</div></div><span style="height:32px;padding:0 14px;border-radius:6px;background:#3A3B41;color:{C['text']};font-size:13px;font-weight:600;display:flex;align-items:center">View Results</span></div>'''
sim = f'''<div id="sim" style="position:absolute;left:40px;right:40px;bottom:0;height:372px;background:{C['panel']};border:1px solid {C['border']};border-bottom:none;border-radius:12px 12px 0 0;overflow:hidden;transform:translateY(105%)">
  <div style="display:flex;align-items:center;gap:14px;padding:14px 18px"><span style="font-size:15px;font-weight:600;color:{C['text']}">Choose Case</span><div style="width:330px;height:36px;border:1px solid {C['border']};border-radius:6px;display:flex;align-items:center;justify-content:space-between;padding:0 12px;font-size:13px;color:{C['text']}">#11 Data Exfiltration - 2025-04-22 11:04:19{svg(I['chevD'],14,C['muted'])}</div><span id="run" style="height:36px;padding:0 18px;border-radius:18px;background:{C['primary']};color:{C['onPrimary']};font-size:14px;font-weight:600;display:flex;align-items:center;gap:6px">{svg(I['play'],13,C['onPrimary'],True)}Run</span><span style="flex:1"></span><span style="display:flex;align-items:center;gap:6px;font-size:14px;color:{C['text']}">{svg(I['cube'],16,C['muted'])}Entities: 3</span></div>
  {res('r1','Tag Name','2026-12-08 13:15:40','tag')}{res('r2','Get Alert Entities','2026-12-08 13:15:40','act')}{res('r3','For Each Loop_1_Start','2026-12-08 13:15:41','loop')}
  <div id="r4" style="display:flex;align-items:center;gap:10px;padding:10px 18px;border-top:1px solid {C['hair']};font-size:14px;font-weight:600;color:{C['text']};opacity:0">{svg(I['chevD'],16,C['muted'])}Loop Iteration <span id="iter" style="color:{PINK};min-width:46px">1 of 3</span>
    <span id="prev" style="width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center">{svg('<path d="M15 6l-6 6 6 6"/>',16,C['text'])}</span><span id="next" style="width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center">{svg('<path d="M9 6l6 6-6 6"/>',16,C['text'])}</span>
    <span id="entity" style="margin-left:10px;padding:3px 10px;border-radius:12px;background:#2E2E34;font-size:12px;font-weight:500;color:{C['muted']}">185.220.101.4</span></div>
  {res('r5','Enrichment Agent','2026-12-08 13:15:42','spark',28)}
</div>'''

def toggle_html(id_):
    return f'<span id="{id_}" style="width:36px;height:20px;border-radius:10px;background:#4A4A50;position:relative;display:inline-block"><span class="knob" style="position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#C8C8CC"></span></span>'

header = b.header_card().replace(b.toggle(False,36), toggle_html('simtog'))
btn = lambda ic: f'<span style="width:38px;height:38px;border-radius:50%;background:#3A3B41;display:flex;align-items:center;justify-content:center">{svg(I[ic],17,C["text"])}</span>'
toolbar = f'''<div style="display:flex;align-items:center;gap:10px;padding:16px 20px"><span id="stepbtn" style="height:40px;padding:0 20px;border-radius:20px;background:{C['primary']};color:{C['onPrimary']};font-size:15px;font-weight:500;display:flex;align-items:center;gap:8px">{svg(I['plus'],16,C['onPrimary'])}<span id="stepbtn-l">Close Step Selection</span></span>{btn('move')}{btn('branch')}{btn('fit')}{btn('undo')}{btn('redo')}
<span style="flex:1;display:flex;justify-content:center"><span id="simpill" style="height:34px;padding:0 16px;border-radius:17px;background:{C['teal']};color:#0B2E28;font-size:14px;font-weight:600;display:flex;align-items:center;gap:6px;opacity:0">{svg(I['bolt'],14,'#0B2E28')}Simulator is on</span></span>
<span id="unsaved" style="font-size:14px;font-weight:600;color:{C['text']};opacity:0;margin-right:10px">Changes unsaved</span><span style="height:40px;padding:0 18px;border-radius:20px;background:linear-gradient(90deg,#8A5CF6,#4F7FE8);color:#fff;font-size:15px;font-weight:600;display:flex;align-items:center;gap:8px">{svg(I['spark'],16,'#fff',True)}Edit with Gemini</span></div>'''

chrome = f'''<div style="height:40px;background:#2A2A2E;display:flex;align-items:center;gap:8px;padding:0 14px;border-bottom:1px solid #111">
 <span style="width:12px;height:12px;border-radius:50%;background:#FF5F57"></span><span style="width:12px;height:12px;border-radius:50%;background:#FEBC2E"></span><span style="width:12px;height:12px;border-radius:50%;background:#28C840"></span>
 <span style="margin-left:18px;height:30px;padding:0 14px;border-radius:8px 8px 0 0;background:#1D1D21;display:flex;align-items:center;gap:8px;font-size:12px;color:{C['text']}">{svg(I['shield'],13,'#F2B8B5',True)}Playbooks – Google SecOps</span></div>'''

cursor = '''<div id="cur" style="position:absolute;left:0;top:0;z-index:50;pointer-events:none"><div id="ripple" style="position:absolute;left:-18px;top:-18px;width:36px;height:36px;border-radius:50%;border:2px solid rgba(168,199,250,.9);opacity:0"></div>
<svg width="24" height="30" viewBox="0 0 24 30" style="position:absolute;left:-3px;top:-2px;filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))"><path d="M3 2l17 15.5-7.6.6 4.4 9.3-3.4 1.6-4.3-9.4L3 25z" fill="#fff" stroke="#000" stroke-width="1.4" stroke-linejoin="round"/></svg></div>
<div id="ghost" style="position:absolute;z-index:49;opacity:0;pointer-events:none"></div>'''

html = f'''<!DOCTYPE html><html><head><meta charset="utf-8"><style>*{{box-sizing:border-box;margin:0}}body{{width:1600px;height:1000px;overflow:hidden;background:{C['app']};font-family:'Google Sans',Inter,sans-serif}}
@font-face{{font-family:'Google Sans';font-weight:400;src:url('fonts/gs.woff2') format('woff2')}}@font-face{{font-family:'Google Sans';font-weight:500;src:url('fonts/gs.woff2') format('woff2')}}@font-face{{font-family:'Google Sans';font-weight:700;src:url('fonts/gs.woff2') format('woff2')}}
</style></head><body><div id="app" style="position:relative;width:1600px;height:1000px;display:flex;flex-direction:column">
{chrome}{b.topbar()}
<div style="flex:1;display:flex;min-height:0;position:relative">{b.rail()}{step_panel}
  <div style="flex:1;display:flex;flex-direction:column;min-width:0;position:relative">{header}
    <div style="padding:14px 20px 0"><span style="font-size:17px;font-weight:600;color:{C['text']};padding:0 6px 10px;border-bottom:3px solid {C['text']};display:inline-block">Playbook</span></div>
    {toolbar}
    <div id="canvas" style="flex:1;position:relative;overflow:hidden;background-color:{C['app']};background-image:radial-gradient(rgba(255,255,255,.06) 1px, transparent 1px);background-size:22px 22px">{canvas_inner}{sim}</div>
  </div>{config}
</div>{cursor}</div>
<script src="timeline.js"></script></body></html>'''
open('/home/claude/figma/video/index.html', 'w').write(html)
print('ok', len(html))
