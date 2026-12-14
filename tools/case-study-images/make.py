import sys; sys.path.insert(0,'../playbook-loops-video')
import build as B
from build import *
def _canvas(inner, extra=''):
    return f'''<div style="flex:1;position:relative;overflow:hidden;background-color:{C['app']};background-image:radial-gradient(rgba(255,255,255,.06) 1px, transparent 1px);background-size:22px 22px;display:flex;align-items:center;justify-content:flex-start;padding-left:48px">{inner}{extra}</div>'''
B.canvas = _canvas
def sized(html, h): return html.replace('width:1600px;height:900px', f'width:1600px;height:{h}px',1)

# 1. cover — Loops tab open, building a loop
cover = sized(designer('cover', step_selection('Loops', label('1 Result found') + result_row('For Each Loop', C['loop'], 'loop', True)),
    flow([TAG(), ACT(), LS(), drop(), LE(), drop()]), unsaved=True), 900)

# 2. designing-for-complexity — config panel
s3 = designer('config', playbook_list(),
    '<div style="transform:scale(.86);transform-origin:left center;margin-left:-20px">'+flow([TAG(), ACT('Case Comment_1','Add a comment to the case the current alert has been grouped to.'), node('For Each Loop_1_Start','Use a for-each loop to iterate over an array of entities, events or list items and execute action or series of actions',C['loop'],C['loopBody'],'loop',glow=True)])+'</div>',
    right=B.config, step_open=False)
design = sized(s3, 1067)

# 3. simulator — iteration hierarchy (content from the original image)
res = lambda t, time, ic='check', indent=0, extra='': f'''<div style="display:flex;align-items:center;gap:14px;padding:11px 18px 11px {18+indent}px;border-top:1px solid {C['hair']}"><span style="width:26px;height:26px;border-radius:50%;background:rgba(111,211,194,.15);display:flex;align-items:center;justify-content:center">{svg(I[ic],14,C['teal'])}</span><div style="flex:1"><div style="font-size:14px;font-weight:600;color:{C['text']};display:flex;align-items:center;gap:10px">{t}{extra}</div><div style="font-size:12px;color:{C['faint']};margin-top:2px">{time}</div></div><span style="height:32px;padding:0 14px;border-radius:6px;background:#3A3B41;color:{C['text']};font-size:13px;font-weight:600;display:flex;align-items:center">View Results</span></div>'''
chip = f'<span style="display:inline-flex;align-items:center;gap:4px;padding:1px 8px;border:1px solid {C["border"]};border-radius:10px;font-size:12px;color:{C["muted"]}">{svg(I["doc"],11,C["muted"])}2</span>'
sim_panel = f'''<div style="position:absolute;left:120px;right:120px;bottom:0;height:372px;background:{C['panel']};border:1px solid {C['border']};border-bottom:none;border-radius:12px 12px 0 0;overflow:hidden">
  <div style="display:flex;align-items:center;gap:14px;padding:14px 18px"><span style="font-size:15px;font-weight:600;color:{C['text']}">Choose Case</span><div style="width:340px;height:36px;border:1px solid {C['border']};border-radius:6px;display:flex;align-items:center;justify-content:space-between;padding:0 12px;font-size:13px;color:{C['text']}">#11 Data Exfiltration - 2025-04-22 11:04:19{svg(I['chevD'],14,C['muted'])}</div><span style="height:36px;padding:0 18px;border-radius:18px;background:{C['primary']};color:{C['onPrimary']};font-size:14px;font-weight:600;display:flex;align-items:center;gap:6px">{svg(I['play'],13,C['onPrimary'],True)}Run</span><span style="flex:1"></span><span style="display:flex;align-items:center;gap:6px;font-size:14px;color:{C['text']}">{svg(I['cube'],16,C['muted'])}Entities</span></div>
  <div style="display:flex;align-items:center;gap:14px;padding:11px 18px;border-top:1px solid {C['hair']}"><span style="width:26px;height:26px;border-radius:50%;background:rgba(111,211,194,.15);display:flex;align-items:center;justify-content:center">{svg(I['check'],14,C['teal'])}</span><span style="font-size:14px;font-weight:600;color:{C['text']}">All</span><span style="font-size:13px;color:{C['muted']}">The trigger successfully matched the chosen test case</span></div>
  {res('Siemplify_Change Alert Priority','2026-12-08 13:15:39','shield')}
  {res('For Each Loop_1_Start','2026-12-08 13:15:40','loop')}
  <div style="display:flex;align-items:center;gap:10px;padding:10px 18px;border-top:1px solid {C['hair']};font-size:14px;font-weight:600;color:{C['text']}">{svg(I['chevD'],16,C['muted'])}Loop Iteration <span style="color:{C['loop']}">2 of 3</span><span style="display:flex;gap:6px;margin-left:6px">{svg('<path d="M15 6l-6 6 6 6"/>',16,C['text'])}{svg('<path d="M9 6l6 6-6 6"/>',16,C['text'])}</span></div>
  {res('Condition_1','2026-12-08 13:15:41','branch',30,chip)}
</div>'''
nodes = [node('Alert Trigger Value','The trigger activates when a "Privileged Container Launched" event is detected from GCP. Scans logs using the Chronicle API.',C['yellow'],C['yellowBody'],'trig'),
 node('Siemplify_Change Alert Priority','This step extracts key information from the raw alert data.',C['blue'],C['blueBody'],'shield'),
 node('Enrichment','This block enriches assets and gathers additional context about the event using Cloud IOC, GCE, VPC.',C['teal'],C['tealBody'],'blocks'),
 node('For Each Loop_1_Start','This loop iterates through each role assigned to the user identified in the Cloud IAM query.',C['loop'],C['loopBody'],'loop'),
 node('Were any high-risk roles identified?','Checks if any iteration of the loop returned a high-risk role, indicating potential privilege escalation.',C['blue'],C['blueBody'],'branch'),
 node('For Each Loop_1_End','This returns the results of the loop',C['loop'],C['loopBody'],'loop')]
sim = sized(designer('sim', playbook_list(), f'<div style="margin-top:-330px;transform:scale(.79);transform-origin:left center">{flow(nodes)}</div>', step_open=False, sim=True, bottom=sim_panel), 1067)

for name, h in [('cover',cover),('designing-for-complexity',design),('simulator',sim)]:
    open(f'{name}.html','w').write(f'''<!DOCTYPE html><html><head><meta charset="utf-8"><style>@font-face{{font-family:'Google Sans';src:url(/home/claude/figma/video/fonts/gs.woff2) format('woff2');font-weight:100 900}}*{{box-sizing:border-box;margin:0}}body{{margin:0}}</style></head><body>{h}</body></html>''')
