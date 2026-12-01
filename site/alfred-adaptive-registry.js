/* AALE content contract v1: only explicitly registered instructional modules. */
(()=>{'use strict';
 const modules=new Map(),keys=new Set();
 const str=x=>typeof x==='string'&&x.trim().length>0;
 const arr=x=>Array.isArray(x)&&x.every(str)&&new Set(x).size===x.length;
 const need=(ok,msg)=>{if(!ok)throw new Error('Adaptive module rejected: '+msg)};
 function validate(c){
  need(c&&c.schemaVersion===1&&/^M(0[1-9]|1[0-9]|2[0-8])$/.test(c.moduleId),'schema or instructional module ID');
  need([c.title,c.introTitle,c.baseline].every(str)&&Number.isSafeInteger(c.recordVersion)&&c.recordVersion>0&&c.recordKey===`alfred-adaptive-${c.moduleId.toLowerCase()}-v${c.recordVersion}`,'metadata or record isolation');
  need(arr(c.pageOrder)&&c.pageOrder.length&&arr(c.objectiveIds)&&c.objectiveIds.length,'page and objective IDs');
  need(Array.isArray(c.sources)&&c.sources.length&&c.sources.every(s=>str(s.label)&&typeof s.url==='string'&&/^https:\/\//.test(s.url)),'source links');
  const g=c.sourceGuard;need(g&&/^ALFRED_CETA_[A-Z0-9_]+_STATUS$/.test(g.statusGlobal)&&str(g.reviewStatus)&&Number.isSafeInteger(g.questionCount)&&g.questionCount>0&&arr(g.requiredQuestionIds)&&arr(g.requiredReadingIds),'source guard');
  need(Array.isArray(c.nodes)&&c.nodes.length>0,'empty nodes');
  const seen=new Set(),qs=new Set(),pages=new Set(),objectives=new Set();
  function question(q){need(q&&str(q.id)&&!qs.has(q.id)&&str(q.prompt)&&arr(q.choices)&&q.choices.length>=2&&Number.isInteger(q.correct)&&q.correct>=0&&q.correct<q.choices.length&&str(q.why)&&Array.isArray(q.wrong)&&q.wrong.length===q.choices.length&&q.wrong.every((x,i)=>typeof x==='string'&&(i===q.correct||str(x))),'invalid or duplicated question');qs.add(q.id)}
  for(const n of c.nodes){need(n&&/^[a-z0-9][a-z0-9_-]*$/.test(n.id)&&!seen.has(n.id)&&arr(n.deps)&&n.deps.every(x=>seen.has(x)),'node ID or non-topological dependency');need([n.name,n.claim,n.formula,n.teach,n.predict].every(str)&&c.pageOrder.includes(n.page)&&arr(n.objectives)&&n.objectives.length&&n.objectives.every(x=>c.objectiveIds.includes(x))&&typeof n.readingCheckpoint==='boolean','node content or mapping');question(n.probe);need(Array.isArray(n.checks)&&n.checks.length>=2,'two distinct checks required');n.checks.forEach(question);question(n.practice);seen.add(n.id);pages.add(n.page);n.objectives.forEach(x=>objectives.add(x));}
  need(c.pageOrder.every(x=>pages.has(x))&&c.objectiveIds.every(x=>objectives.has(x)),'incomplete coverage');
  const cp=c.nodes.filter(n=>n.readingCheckpoint), readings=Array.isArray(c.readings)?c.readings:c.reading?[{...c.reading,id:g.requiredReadingIds[0]}]:[];
  need(!c.readings||!c.reading,'ambiguous reading format');
  need(arr(readings.map(r=>r.id))&&readings.every(r=>cp.some(n=>n.id===r.conceptId)&&[r.title,r.description,r.task].every(str))&&cp.every(n=>readings.some(r=>r.conceptId===n.id))&&readings.length===g.requiredReadingIds.length&&g.requiredReadingIds.every(id=>readings.some(r=>r.id===id)),'reading checkpoint contract');
  return true;
 }
 function freeze(o){if(o&&typeof o==='object'){Object.values(o).forEach(freeze);Object.freeze(o)}return o}
 function register(c){validate(c);need(!modules.has(c.moduleId)&&!keys.has(c.recordKey),'duplicate registration');const copy=freeze(JSON.parse(JSON.stringify(c)));modules.set(copy.moduleId,copy);keys.add(copy.recordKey);return copy}
 function eligible(c,host=globalThis){if(!c)return false;const m=host.ALFRED_CETA_DATA?.course?.find(x=>x.id===c.moduleId),g=c.sourceGuard;return !!(host[g.statusGlobal]?.ok===true&&m?.moduleAcademicReview?.status===g.reviewStatus&&m?.curriculumSourceContract?.status===g.reviewStatus&&m.questions?.length===g.questionCount&&g.requiredQuestionIds.every(id=>m.questions.some(q=>q.id===id))&&m.pages?.length===c.pageOrder.length&&m.pages.every((p,i)=>p.id===c.pageOrder[i])&&m.objectives?.length===c.objectiveIds.length&&c.objectiveIds.every(id=>m.objectives.some(o=>o.id===id))&&g.requiredReadingIds.every(id=>m.readings?.some(r=>r.id===id)))}
 globalThis.AlfredAdaptive=Object.freeze({register,get:id=>modules.get(id),list:()=>[...modules.keys()],validate,eligible});
})();
