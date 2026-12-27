/* Saved progress (localStorage) */
/* ---------------- storage (same keys as the single-subject pages) ---------------- */
function load(s){
  let v={};try{v=JSON.parse(localStorage.getItem(s.cfg.key))||{}}catch(e){}
  const ids=s.topics.map(t=>t.id);
  const known=v.known||(s.legacyTopics||ids);
  return {self:v.self||{},sel:v.sel?[...v.sel,...ids.filter(i=>!known.includes(i))].filter(i=>ids.includes(i)):ids,
    hist:v.hist||[],tp:v.tp||{},cap:v.cap||'20',order:v.order||'group',instant:v.instant!==false,diffs:v.diffs||[1,2,3],kind:v.kind||'all'};
}
function save(s,st){try{localStorage.setItem(s.cfg.key,JSON.stringify({...st,known:s.topics.map(t=>t.id)}))}catch(e){}}
function stats(s){
  const st=load(s);
  return {st,attempts:st.hist.length,best:st.hist.length?Math.max(...st.hist.map(h=>h.p)):null,
    last:st.hist.length?st.hist[st.hist.length-1].p:null,
    mastery:Math.round(s.topics.reduce((a,t)=>a+(st.tp[t.id]||0),0)/s.topics.length),
    perfect:st.hist.some(h=>h.p===100)};
}
const allHist=()=>SUBJECTS.flatMap(s=>load(s).hist.map((h,k)=>({...h,s,ts:h.t||Date.parse(h.d)||k}))).sort((a,b)=>a.ts-b.ts);
