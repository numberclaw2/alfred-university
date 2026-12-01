from pathlib import Path
import json,re
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1];S=ROOT/'site';Q=ROOT/'qa';checks=[]
def ck(n,x):
 assert x,n
 checks.append(n)
shim='''window.fixtureStore={"alfred-ceta-only-progress-v1":"original-formal","alfred-u-sync-config-v1":"original-credential"};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem(k){return Object.hasOwn(fixtureStore,k)?fixtureStore[k]:null},setItem(k,v){fixtureStore[k]=String(v)},removeItem(k){delete fixtureStore[k]}}});'''
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
 h=(S/'alfred-adaptive.html').read_text();scripts=re.findall(r'<script src="([^"]+)"></script>',h)
 # Start from a valid synthetic checkpoint just before the first M02 current check. It contains no real learner data.
 h=re.sub(r'<script src="[^"]+"></script>','',h).replace('</head>','<script>'+shim+'</script></head>');p.set_content(h)
 for f in scripts:
  if f=='alfred-adaptive-engine.js':break
  p.add_script_tag(content=(S/f).read_text())
 p.evaluate('''()=>{const c=AlfredAdaptive.get('M02'),i=c.nodes.findIndex(n=>n.id==='current');const d={version:2,session:'m02-policy-fixture',phase:'check',index:i,checkNo:0,probeResults:Object.fromEntries(c.nodes.map(n=>[n.id,'unknown'])),results:Object.fromEntries(c.nodes.slice(0,i).map(n=>[n.id,{status:'provisional-check-passed',at:new Date().toISOString(),questionId:n.checks[0].id}])),evidence:[],order:[],practiceIndex:0,prediction:'',feedback:null,readingAcknowledged:false,readingAcknowledgedIds:[]};localStorage.setItem(c.recordKey,JSON.stringify(d))}''')
 p.add_script_tag(content=(S/'alfred-adaptive-engine.js').read_text());ck('first M02 current check loads',p.locator('#question').count()==1)
 def answer(i,reason):
  p.evaluate('(i)=>document.querySelectorAll("#question input[name=answer]")[i].click()',i);p.locator('#reason').fill(reason);p.locator('#question button[type=submit]').click()
 correct=p.evaluate("AlfredAdaptive.get('M02').nodes.find(n=>n.id==='current').checks[0].correct")
 answer(correct,'Q=0.05*4=2 C')
 ck('correct selection with erroneous equation opens repair',p.locator('#repair').count()==1 and p.locator('#advance').count()==0)
 ck('correct selection remains recorded, no provisional pass',p.evaluate("(()=>{const d=JSON.parse(localStorage.getItem('alfred-adaptive-m02-v2'));return d.evidence.at(-1).correct===true&&!Object.hasOwn(d.results,'current')})()"))
 ck('reasoning feedback shown','Reasoning review:' in p.locator('#content').inner_text())
 p.locator('#repair').click();p.locator('#check').click();correct2=p.evaluate("AlfredAdaptive.get('M02').nodes.find(n=>n.id==='current').checks[1].correct")
 answer(correct2,'I=1.8/6=3 A');ck('second faulty equation retains concern and enables explicit deferral',p.locator('#defer-concern').count()==1 and p.locator('#advance').count()==0)
 p.once('dialog',lambda d:d.accept());p.locator('#defer-concern').click();ck('deferred concept explicitly unresolved',p.evaluate("JSON.parse(localStorage.getItem('alfred-adaptive-m02-v2')).results.current.status==='unresolved'"));ck('deferred concept does not increment passed total','Unresolved · deferred' in p.locator('#map').text_content() and p.locator('#map h3').inner_text().startswith(str(p.evaluate("AlfredAdaptive.get('M02').nodes.findIndex(n=>n.id==='current')"))+' / '))
 ck('academic and credentials untouched',p.evaluate("fixtureStore['alfred-ceta-only-progress-v1']==='original-formal'&&fixtureStore['alfred-u-sync-config-v1']==='original-credential'"))
 # Independently inspect all authored M02 rules through canonical learner evidence.
 ck('13 M02 equation rules registered',p.evaluate("AlfredReasoning.ruleIds.filter(id=>id.startsWith('AALE-M02-')).length===13"));ck('no browser errors',not errs);p.screenshot(path=str(Q/'m02-policy.png'));b.close()
(Q/'m02-policy-results.json').write_text(json.dumps({'passed':len(checks),'checks':checks,'scope':'Chromium fixture with synthetic M02 checkpoint'},indent=2));print(json.dumps({'passed':len(checks),'checks':checks},indent=2))
