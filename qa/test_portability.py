from pathlib import Path
import json,re,threading
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler
from functools import partial
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[1];S=ROOT/'site';Q=ROOT/'qa';checks=[]
def ck(n,x):
 assert x,n
 checks.append(n)
shim='''window.fixtureStore={"alfred-ceta-only-progress-v1":"formal-record","alfred-u-progress-v2":"legacy-record","alfred-u-sync-config-v1":"private-credential"};Object.defineProperty(window,"localStorage",{configurable:true,value:{getItem(k){return Object.hasOwn(fixtureStore,k)?fixtureStore[k]:null},setItem(k,v){fixtureStore[k]=String(v)},removeItem(k){delete fixtureStore[k]}}});'''
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']);p=b.new_page(viewport={'width':1100,'height':850});errs=[];p.on('pageerror',lambda e:errs.append(str(e)));h=(S/'alfred-portability.html').read_text();scripts=re.findall(r'<script src="([^"]+)"></script>',h);p.set_content(re.sub(r'<script src="[^"]+"></script>','',h).replace('</head>','<script>'+shim+'</script></head>'));[p.add_script_tag(content=(S/f).read_text()) for f in scripts]
 p.evaluate('''()=>{window.g=AlfredKnowledge.create(AlfredKnowledgeData);window.m=AlfredLearner.create(g,AlfredAdaptive,localStorage);window.p1=AlfredPlanner.create(g,m,AlfredAdaptive,localStorage);window.api=AlfredPortability;window.mem=(seed={})=>{const x=new Map(Object.entries(seed));return {getItem:k=>x.get(k)??null,setItem:(k,v)=>x.set(k,String(v)),removeItem:k=>x.delete(k),dump:()=>Object.fromEntries(x)}};window.expectThrow=fn=>{try{fn();return false}catch{return true}}}''')
 ck('empty source exports no academic records',p.evaluate('Object.keys(api.backup(localStorage).records).length===0'))
 ck('41 allowlisted record groups',p.evaluate('api.keys.length===41'))
 p.evaluate('''()=>{const key='alfred-adaptive-m02-v2';localStorage.setItem(key,JSON.stringify({version:2,session:'fixture',phase:'intro',index:0,checkNo:0,probeResults:{},results:{},evidence:[],order:[],practiceIndex:0,prediction:'',feedback:null,readingAcknowledged:false,readingAcknowledgedIds:[]}));const d=AlfredCoach.deck(g,localStorage);d.add('M03:ohm');d.rate('M03:ohm','recalled');AlfredStudyTools.plans(g,p1,localStorage).save('M03:ohm','Fixture plan',[],'Study one goal');AlfredStudyTools.sketches(g,localStorage).save('M03:ohm',[[[0.1,0.2],[0.3,0.4]]],'Fixture');AlfredModuleRoute.create(g,m,p1,localStorage).open('M03');AlfredGoalSession.create(g,m,p1,localStorage).start('M03:ohm');window.packet=api.backup(localStorage)}''')
 ck('backup captures actual session, route, plan, sketch and deck',p.evaluate('Object.keys(packet.records).length===6'))
 ck('credential and academic key excluded',p.evaluate('!JSON.stringify(packet).includes("private-credential")&&!JSON.stringify(packet).includes("formal-record")&&!JSON.stringify(packet).includes("legacy-record")'))
 ck('preflight and identical reimport',p.evaluate('()=>{const t=mem();const r=api.inspect(t,packet);if(r.add.length!==6||Object.keys(t.dump()).length)return false;api.restore(t,packet);return api.inspect(t,packet).same.length===6&&Object.entries(packet.records).every(([k,v])=>t.getItem(k)===v)}'))
 ck('different destination fails closed',p.evaluate('()=>{const k=Object.keys(packet.records)[0],t=mem({[k]:"conflict"});return api.inspect(t,packet).conflicts.length===1&&expectThrow(()=>api.restore(t,packet))&&Object.keys(t.dump()).length===1&&t.getItem(k)==="conflict"}'))
 ck('foreign key rejected',p.evaluate('()=>expectThrow(()=>api.validate({...packet.records,"alfred-u-sync-config-v1":"{}"}))'))
 ck('malformed M02 rejected',p.evaluate('()=>expectThrow(()=>api.validate({...packet.records,"alfred-adaptive-m02-v2":"{}"}))'))
 ck('malformed plan rejected',p.evaluate('()=>expectThrow(()=>api.validate({...packet.records,"alfred-approved-plans-v1":JSON.stringify({version:1,items:[{id:"bad"}]})}))'))
 ck('storage failure rolls back newly written keys',p.evaluate('()=>{const t=mem(),real=t.setItem;let count=0;t.setItem=(k,v)=>{if(++count===2)throw Error("quota");real(k,v)};return expectThrow(()=>api.restore(t,packet))&&Object.keys(t.dump()).length===0}'))
 ck('export and restore preserve academic bytes',p.evaluate('fixtureStore["alfred-u-sync-config-v1"]==="private-credential"&&fixtureStore["alfred-ceta-only-progress-v1"]==="formal-record"'))
 # actual file control on a fresh destination
 packet=p.evaluate('packet');p.evaluate('()=>{for(const k of api.keys)localStorage.removeItem(k)}');p.locator('#import-file').set_input_files({'name':'snapshot.json','mimeType':'application/json','buffer':json.dumps(packet).encode()});p.wait_for_function('document.getElementById("preview").textContent.includes("New record groups: 6")');ck('file-input preflight has not applied data',p.evaluate('api.keys.every(k=>localStorage.getItem(k)===null)'));p.once('dialog',lambda d:d.accept());p.locator('#restore').click();ck('actual restore controls succeeded',p.locator('#notice').inner_text().startswith('Restored 6'));ck('actual restore bytes match',p.evaluate('(q)=>Object.entries(q.records).every(([k,v])=>localStorage.getItem(k)===v)',packet));p.screenshot(path=str(Q/'portability-desktop.png'));ck('no browser fixture errors',not errs);b.close()
report={'passed':len(checks),'checks':checks,'scope':'Chromium fixture only'};(Q/'portability-results.json').write_text(json.dumps(report,indent=2));print(json.dumps(report,indent=2))
