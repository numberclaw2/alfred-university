from pathlib import Path
import json,re
from playwright.sync_api import sync_playwright
S=Path(__file__).resolve().parents[1]/'site'; checks=[]
def ck(n,x):
 assert x,n
 checks.append(n)
shim='''window.fixtureStore={};Object.defineProperty(window,'localStorage',{configurable:true,value:{getItem(k){return Object.hasOwn(fixtureStore,k)?fixtureStore[k]:null},setItem(k,v){fixtureStore[k]=String(v)},removeItem(k){delete fixtureStore[k]}}});'''
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--disable-dev-shm-usage']); p=b.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.set_content('<html><head><script>'+shim+'</script></head><body><main></main></body></html>')
 for f in ['alfred-knowledge-data.js','alfred-knowledge-core.js','alfred-coach.js','alfred-dialogue.js']:p.add_script_tag(content=(S/f).read_text())
 p.evaluate('''()=>{window.g=AlfredKnowledge.create(AlfredKnowledgeData);window.d=AlfredDialogue.create(g,localStorage);AlfredDialogue.setContext('M03:ohm','teach')}''')
 ck('no connected AI global',p.evaluate('typeof AlfredAI==="undefined" && typeof AlfredCloud==="undefined"'));p.locator('#alfred-dialogue-open').click();ck('offline activities visible',p.locator('#coach-number').count()==1 and p.locator('#coach-card-add').count()==1);ck('no AI or handoff buttons',p.locator('#coach-prepare,#alfred-dialogue-ai-prepare,#alfred-dialogue-reply').count()==0)
 p.get_by_role('button',name='Explain this proposition').click();ck('authored explanation shown',p.evaluate('document.querySelector("#alfred-dialogue").textContent.includes(g.get("M03:ohm").claim)'));p.locator('#coach-card-add').click();ck('recall card saved',p.evaluate('AlfredCoach.deck(g,localStorage).list().some(c=>c.id==="M03:ohm")'));p.evaluate('AlfredDialogue.setContext("M03:ohm","check")');ck('uncommitted check locks panel',p.locator('#alfred-dialogue-open').is_disabled() and not p.locator('#alfred-dialogue').is_visible());ck('historical notes readable without new external writes',p.evaluate('''()=>{const k=AlfredDialogue.key;const old=JSON.parse(localStorage.getItem(k));old.turns.push({origin:'M03:ohm',topic:'M03:ohm',kind:'external',question:'Old note',reply:'Archived text',at:new Date().toISOString()});localStorage.setItem(k,JSON.stringify(old));return d.history('M03:ohm').some(t=>t.kind==='external')&&(()=>{try{d.add('M03:ohm','M03:ohm','external','new','text');return false}catch{return true}})()}'''));ck('no browser errors',not errors);b.close()
print(json.dumps({'passed':len(checks),'checks':checks},indent=2))
