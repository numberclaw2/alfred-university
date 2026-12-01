/* Phase 6I: bounded, formative instructional adaptation. No model or self-review grants mastery. */
(()=>{'use strict';const KEY='alfred-adaptation-consent-v1',need=(x,m)=>{if(!x)throw Error(m)};
function create(graph,model,reasoning,storage){
 function approvals(){const raw=storage.getItem(KEY);if(raw===null)return {raw,ids:[]};const d=JSON.parse(raw);need(d?.version===1&&Array.isArray(d.ids)&&d.ids.length<=2000&&d.ids.every(x=>typeof x==='string')&&new Set(d.ids).size===d.ids.length,'Invalid adaptation preferences');return {raw,ids:d.ids};}
 function approved(id){return approvals().ids.includes(id);}
 function setApproved(id,allow){need(typeof allow==='boolean','Explicit choice required');need(reasoning.review(id),'No saved validated external review');const {raw,ids}=approvals();const next=allow?[...new Set([...ids,id])]:ids.filter(x=>x!==id);need(next.length<=2000,'Adaptation preferences full');need(storage.getItem(KEY)===raw,'Preferences changed; retry');storage.setItem(KEY,JSON.stringify({version:1,ids:next}));return allow;}
 // Only the latest distinct, unassisted scored response per concept can guide the plan.
 // Later independent attempts supersede a concern, without asserting it was resolved.
 function latest(id){const seen=new Set();let last=null;for(const e of model.load().events.slice().sort((a,b)=>Date.parse(a.at)-Date.parse(b.at))){if(typeof e.correct!=='boolean')continue;const fresh=!seen.has(e.questionId)&&!e.repeat&&!e.assisted;seen.add(e.questionId);if(fresh&&e.conceptId===id)last=e;}return last;}
 function recommend(id){need(graph.get(id),'Unknown concept');const e=latest(id);if(!e||!e.reasoning.trim()||!reasoning.eligible().some(x=>x.id===e.id))return null;const local=reasoning.evaluate(e.id);const out=(kind,method,detail,prerequisites,focus)=>({eventId:e.id,conceptId:id,kind,method,detail,prerequisites,focus,advisory:true});
 if(local.reasoningStatus==='calculation-review')return out('calculation','bounded-equation',local.detail,false,'Recompute the same setup, check units, then try a fresh check.');
 if(local.reasoningStatus==='relationship-review')return out('relationship','bounded-equation',local.detail,true,'Revisit the governing relationship; investigate only relevant immediate prerequisites.');
 if(local.reasoningStatus==='equation-supported'&&!e.correct)return out('selection','bounded-equation',local.detail,false,'Reconcile the selected answer with the written result before revisiting prerequisites.');
 return null; // Only bounded local equation findings guide progression.
 }
 return Object.freeze({approved,setApproved,recommend,key:KEY});
}globalThis.AlfredAdaptation=Object.freeze({create,key:KEY});})();
