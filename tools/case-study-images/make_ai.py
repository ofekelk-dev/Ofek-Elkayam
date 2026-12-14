import sys; sys.path.insert(0,'../playbook-loops-video'); sys.path.insert(0,'.')
import build as B
from build import *
import make as M   # reuses left-anchored canvas patch
PURPLE='#C58AF9'; PURPLE_BODY='#F3E8FD'
def sized(html,h): return html.replace('width:1600px;height:900px', f'width:1600px;height:{h}px',1)
AGENT = lambda t,b: node(t,b,None,None,dark=True)
def at(x,y,html): return f'<div style="position:absolute;left:{x}px;top:{y}px">{html}</div>'
def line(x1,y1,x2,y2):
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="#9A9AA2" stroke-width="1.5"/><circle cx="{(x1+x2)/2}" cy="{(y1+y2)/2}" r="4.5" fill="{C["app"]}" stroke="{C["primary"]}" stroke-width="2"/>'
def path(d, mid):
    return f'<path d="{d}" fill="none" stroke="#9A9AA2" stroke-width="1.5"/><circle cx="{mid[0]}" cy="{mid[1]}" r="4.5" fill="{C["app"]}" stroke="{C["primary"]}" stroke-width="2"/>'
def pill(t, bg, fg): return f'<span style="display:inline-flex;align-items:center;height:22px;padding:0 10px;border-radius:11px;background:{bg};color:{fg};font-size:11px;font-weight:600">{t}</span>'
def badge(html): return f'<div style="position:absolute;top:-12px;right:-6px">{html}</div>'
def btn(t, primary=True, grad=False):
    bg = 'linear-gradient(90deg,#8A5CF6,#4F7FE8)' if grad else (C['primary'] if primary else 'transparent')
    fg = '#fff' if grad else (C['onPrimary'] if primary else C['primary'])
    bd = 'none' if primary or grad else f'1.5px solid {C["primary"]}'
    ic = svg(I['spark'],14,'#fff',True) if grad else ''
    return f'<span style="height:38px;padding:0 18px;border-radius:19px;background:{bg};border:{bd};color:{fg};font-size:14px;font-weight:600;display:inline-flex;align-items:center;gap:8px">{ic}{t}</span>'
NW_, NH_ = B.NW, round(B.NW/1.75)

# ── 1. Agentic automation + Response Agent ─────────────────────────────
y0=150
flow1 = f'''<div style="position:relative;width:1020px;height:420px">
<svg width="1020" height="420" style="position:absolute;left:0;top:0">
 {line(NW_, y0+NH_/2, 250, y0+NH_/2)}
 {line(250+NW_, y0+NH_/2, 500, y0+NH_/2)}
 {path(f"M{500+NW_} {y0+NH_/2} C {500+NW_+40} {y0+NH_/2}, {750-40} 40+{NH_/2}, 750 {40+NH_/2}".replace('40+'+str(NH_/2), str(40+NH_/2)), (738, 40+NH_/2+2))}
 {path(f"M{500+NW_} {y0+NH_/2} C {500+NW_+40} {y0+NH_/2}, {750-40} {290+NH_/2}, 750 {290+NH_/2}", (738, 290+NH_/2-2))}
</svg>
{at(0,y0, node('Alert Trigger','Runs when a new alert is grouped to a case.',C['yellow'],C['yellowBody'],'trig'))}
{at(250,y0, '<div style="position:relative">'+AGENT('Triage and Investigation Agent','Investigates the alert, gathers evidence and returns a verdict with its reasoning.')+badge(pill('Completed','#1F3A2B','#81C995'))+'</div>')}
{at(500,y0, node('Verdict is True Positive?','Routes the playbook on the agent verdict and confidence.',PURPLE,PURPLE_BODY,'flow'))}
{at(750,40, '<div style="position:relative">'+AGENT('Response Agent','Builds a response plan and runs containment actions.')+badge(pill('Running','#3A3320','#FDD663'))+'</div>')}
{at(750,290, node('Close Case','Closes false positives with the agent summary as the reason.',C['blue'],C['blueBody'],'act'))}
<div style="position:absolute;left:676px;top:110px">{pill('Yes',C['card'],C['text'])}</div>
<div style="position:absolute;left:676px;top:300px">{pill('No',C['card'],C['text'])}</div>
</div>'''
step = lambda t, d, state: f'''<div style="display:flex;gap:12px;padding:14px 0;border-top:1px solid {C['hair']}"><span style="width:26px;height:26px;border-radius:50%;background:rgba(168,199,250,.14);display:flex;align-items:center;justify-content:center;flex-shrink:0">{svg(I['shield'],14,C['primary'])}</span><div style="flex:1"><div style="font-size:14px;font-weight:600;color:{C['text']}">{t}</div><div style="font-size:12.5px;line-height:1.5;color:{C['muted']};margin-top:3px">{d}</div></div>{state}</div>'''
drawer = f'''<div style="position:absolute;top:56px;right:0;bottom:0;width:440px;background:{C['panel']};border-left:1px solid {C['border']};box-shadow:-12px 0 40px rgba(0,0,0,.45);padding:22px 24px">
 <div style="display:flex;align-items:center;gap:10px">{svg(I['spark'],20,C['primary'],True)}<span style="flex:1;font-size:19px;font-weight:500;color:{C['text']}">Gemini Investigation</span>{svg(I['close'],18,C['muted'])}</div>
 <div style="margin-top:22px;padding:16px;border-radius:12px;background:{C['card']}">
  <div style="display:flex;justify-content:space-between;align-items:center"><span style="font-size:13px;color:{C['muted']}">Verdict</span>{pill('High confidence','#26262B',C['muted'])}</div>
  <div style="font-size:22px;font-weight:600;color:#F28B82;margin-top:6px">True positive</div>
  <div style="font-size:13px;line-height:1.55;color:{C['text']};margin-top:10px">A privileged container was launched by a service account that has not been used in 90 days, followed by outbound traffic to a known malicious IP.</div>
 </div>
 <div style="display:flex;align-items:center;justify-content:space-between;margin-top:24px"><span style="font-size:15px;font-weight:600;color:{C['text']}">Response plan</span><span style="font-size:12px;color:{C['muted']}">Response Agent</span></div>
 <div style="margin-top:8px">{step('Isolate host','gke-node-prod-4 · via EDR integration', pill('Needs approval','#3A3320','#FDD663'))}{step('Disable service account','svc-build-runner@project.iam', pill('Done','#1F3A2B','#81C995'))}{step('Block IP 185.220.101.4','Firewall integration', pill('Done','#1F3A2B','#81C995'))}</div>
 <div style="display:flex;gap:10px;margin-top:18px">{btn('Approve')}{btn('Review plan',False)}</div>
</div>'''
img1 = sized(designer('agents', '', f'<div style="margin-right:440px">{flow1}</div>', right=drawer, step_open=False, unsaved=False), 1000)

# ── 2. Generate a playbook with Gemini ─────────────────────────────────
prompt_pane = f'''<div style="width:400px;background:{C['panel']};border-right:1px solid {C['hair']};padding:22px 22px;display:flex;flex-direction:column;gap:16px">
 <div style="display:flex;align-items:center;gap:10px">{svg(I['spark'],20,'#A58BFA',True)}<span style="flex:1;font-size:19px;font-weight:500;color:{C['text']}">Create playbook with Gemini</span>{svg(I['close'],18,C['muted'])}</div>
 <div style="font-size:13px;line-height:1.55;color:{C['muted']}">Describe the trigger, the steps and the outcome you expect.</div>
 <div style="border:1.5px solid #8A7CF0;border-radius:12px;padding:16px;min-height:250px;background:#1E1E26;font-size:15px;line-height:1.6;color:{C['text']}">When a phishing alert is created, enrich the sender domain and every URL in the email. Run the Triage and Investigation Agent. If the verdict is true positive, block the sender, delete the email from all inboxes and notify the SOC channel. Otherwise close the case.</div>
 <div style="display:flex;justify-content:flex-end">{btn('Generate Playbook',grad=True)}</div>
 <div style="margin-top:auto;padding:14px;border-radius:10px;background:{C['card']};font-size:12.5px;line-height:1.5;color:{C['muted']}">Gemini builds triggers, actions, blocks and conditions. Review the preview before creating the playbook.</div>
</div>'''
gy=150
gen_nodes = [node('Phishing Alert','Runs when an email alert is grouped to a case.',C['yellow'],C['yellowBody'],'trig'),
  node('Enrich Domain & URLs','Looks up the sender domain and URLs in threat intelligence.',C['teal'],C['tealBody'],'blocks'),
  AGENT('Triage and Investigation Agent','Investigates the alert and returns a verdict.'),
  node('Is True Positive?','Branches on the agent verdict.',PURPLE,PURPLE_BODY,'flow')]
flow2 = f'''<div style="position:relative;width:1060px;height:430px">
<svg width="1060" height="430" style="position:absolute;left:0;top:0">
 {''.join(line(i*228+NW_, gy+NH_/2, (i+1)*228, gy+NH_/2) for i in range(3))}
 {path(f"M{3*228+NW_} {gy+NH_/2} C {3*228+NW_+30} {gy+NH_/2}, {912-30} {30+NH_/2}, 912 {30+NH_/2}", (888, 30+NH_/2+10))}
 {path(f"M{3*228+NW_} {gy+NH_/2} C {3*228+NW_+30} {gy+NH_/2}, {912-30} {290+NH_/2}, 912 {290+NH_/2}", (888, 290+NH_/2-10))}
</svg>
{''.join(at(i*228, gy, n) for i,n in enumerate(gen_nodes))}
{at(912,30, node('Block Sender & Purge','Blocks the sender and deletes the email from all inboxes.',C['blue'],C['blueBody'],'act'))}
{at(912,290, node('Close Case','Closes the case with the investigation summary.',C['blue'],C['blueBody'],'act'))}
</div>'''
preview_bar = f'''<div style="position:absolute;left:20px;right:20px;top:20px;display:flex;align-items:center;gap:12px;padding:12px 16px;border-radius:12px;background:rgba(138,92,246,.12);border:1px solid rgba(165,139,250,.45)">{svg(I['spark'],16,'#A58BFA',True)}<span style="flex:1;font-size:14px;font-weight:600;color:{C['text']}">Preview · 6 steps generated by Gemini</span>{btn('Edit prompt',False)}{btn('Create Playbook')}</div>'''
def gcanvas(inner, extra=''):
    return f'''<div style="flex:1;position:relative;overflow:hidden;background-color:{C['app']};background-image:radial-gradient(rgba(255,255,255,.06) 1px, transparent 1px);background-size:22px 22px;display:flex;align-items:center;padding-left:40px">{preview_bar}<div style="transform:scale(.88);transform-origin:left center;margin-top:60px">{inner}</div>{extra}</div>'''
B.canvas = gcanvas
img2 = sized(designer('gemini', prompt_pane, flow2, step_open=False, unsaved=True), 1000)
B.canvas = M._canvas

# ── 3. AI Output Mapping step ──────────────────────────────────────────
my=200
map_nodes=[node('Alert Trigger','Runs when a new alert is grouped to a case.',C['yellow'],C['yellowBody'],'trig'),
  AGENT('Triage and Investigation Agent','Investigates the alert and returns a verdict with its reasoning.'),
  '<div style="border-radius:9px;box-shadow:0 0 0 3px #8E91F055, 0 0 18px #8E91F066">'+AGENT('AI Output Mapping_1','Extracts values from the agent response into structured playbook outputs.')+'</div>',
  node('Case Comment','Adds the mapped verdict and summary to the case wall.',C['blue'],C['blueBody'],'act')]
flow3 = f'<div style="transform:scale(.82);transform-origin:left center">{flow(map_nodes)}</div>'
row = lambda f,t,src: f'''<div style="display:grid;grid-template-columns:150px 90px 1fr;gap:12px;align-items:center;padding:11px 0;border-top:1px solid {C['hair']};font-size:14px;color:{C['text']}"><span style="font-family:ui-monospace,Menlo,monospace;font-size:13px">{f}</span><span style="color:{C['muted']}">{t}</span><span style="height:34px;border:1px solid {C['border']};border-radius:6px;display:flex;align-items:center;padding:0 10px;font-size:13px;color:{C['muted']};overflow:hidden;white-space:nowrap">{src}</span></div>'''
panel3 = f'''<div style="position:absolute;top:56px;right:0;bottom:0;width:600px;background:{C['panel']};border-left:1px solid {C['border']};box-shadow:-12px 0 40px rgba(0,0,0,.45);display:flex;flex-direction:column">
 <div style="height:64px;background:#4A4C8C;display:flex;align-items:center;gap:12px;padding:0 22px">{svg(I['spark'],22,'#FFFFFF',True)}<span style="flex:1;font-size:21px;font-weight:500;color:#fff">AI Output Mapping</span>{svg(I['close'],22,'#FFFFFF')}</div>
 <div style="padding:22px 26px;flex:1">
  <div style="font-size:22px;font-weight:600;color:{C['text']}">AI Output Mapping_1</div>
  <div style="font-size:15px;line-height:1.5;color:{C['text']};margin-top:10px">Turn an agent's free-text response into fields that later steps, conditions and loops can use.</div>
  <div style="display:flex;align-items:center;gap:16px;margin-top:22px"><span style="width:150px;font-size:15px;font-weight:600;color:{C['text']}">Source *</span><div style="flex:1;height:42px;border:1px solid {C['border']};border-radius:6px;display:flex;align-items:center;justify-content:space-between;padding:0 14px;font-size:15px;color:{C['text']}">Triage and Investigation Agent{svg(I['chevD'],16,C['muted'])}</div></div>
  <div style="display:flex;justify-content:space-between;align-items:center;margin-top:26px;margin-bottom:6px"><span style="font-size:15px;font-weight:600;color:{C['text']}">Output fields</span><span style="font-size:13px;color:{C['primary']};font-weight:600">+ Add field</span></div>
  <div style="display:grid;grid-template-columns:150px 90px 1fr;gap:12px;font-size:12px;color:{C['faint']};padding:6px 0">{''.join(f'<span>{h}</span>' for h in ['Field','Type','Extract from response'])}</div>
  {row('verdict','String','Final verdict of the investigation')}{row('confidence','Number','Confidence score, 0–100')}{row('malicious_iocs','List','Entities marked as malicious')}{row('summary','String','Two-sentence summary for analysts')}
  <div style="margin-top:20px;padding:14px 16px;border-radius:10px;background:#141416;font-family:ui-monospace,Menlo,monospace;font-size:12.5px;line-height:1.7;color:{C['muted']}"><span style="color:{C['faint']}">// Preview</span><br>{{ "verdict": <span style="color:#F28B82">"TRUE_POSITIVE"</span>, "confidence": <span style="color:#FDD663">92</span>,<br>&nbsp;&nbsp;"malicious_iocs": [<span style="color:#81C995">"185.220.101.4"</span>], ... }}</div>
 </div>
 <div style="display:flex;justify-content:flex-end;gap:12px;padding:20px 26px">{btn('Cancel',False)}{btn('Save')}</div>
</div>'''
img3 = sized(designer('mapping', playbook_list(), f'<div style="margin-top:-80px">{flow3}</div>', right=panel3, step_open=False), 1000)

for name, h in [('ai-agents-response',img1),('ai-gemini-generate',img2),('ai-output-mapping',img3)]:
    open(f'{name}.html','w').write(f'''<!DOCTYPE html><html><head><meta charset="utf-8"><style>@font-face{{font-family:'Google Sans';src:url(/home/claude/figma/video/fonts/gs.woff2) format('woff2');font-weight:100 900}}*{{box-sizing:border-box;margin:0}}body{{margin:0}}</style></head><body>{h}</body></html>''')
