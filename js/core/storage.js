/* Saved progress (localStorage). Each attempt carries the player's name (u), so
   scores, topic mastery and self-ratings are kept per person in this browser. */
/* ---------------- storage (same keys as the single-subject pages) ---------------- */
const USER='quiz.user';
let player=(()=>{try{return localStorage.getItem(USER)||''}catch(e){return ''}})();
histUser=player||null;
const userOf=h=>h.u||'';   /* '' = saved before names were asked for */
const tpOf=(list,base)=>Object.assign({},base,...list.map(h=>h.tp||{}));
const masteryOf=(s,tp)=>Math.round(s.topics.reduce((a,t)=>a+(tp[t.id]||0),0)/s.topics.length);

function load(s){
  let v={};try{v=JSON.parse(localStorage.getItem(s.cfg.key))||{}}catch(e){}
  const ids=s.topics.map(t=>t.id);
  const known=v.known||(s.legacyTopics||ids);
  const hist=v.hist||[],mine=hist.filter(h=>userOf(h)===player),selfBy=v.selfBy||{};
  /* ratings and topic scores saved before names existed */
  const oldSelf=v.oldSelf||v.self||{},oldTp=v.oldTp||v.tp||{};
  return {hist,mine,selfBy,oldSelf,oldTp,self:{...(selfBy[player]||(player?{}:oldSelf))},tp:tpOf(mine,player?{}:oldTp),
    sel:v.sel?[...v.sel,...ids.filter(i=>!known.includes(i))].filter(i=>ids.includes(i)):ids,
    cap:v.cap||'20',order:v.order||'group',instant:v.instant!==false,diffs:v.diffs||[1,2,3],kind:v.kind||'all'};
}
/* self, mine and tp are per player, so they are not stored as they are */
function save(s,st){
  const{self,mine,tp,...keep}=st;
  try{localStorage.setItem(s.cfg.key,JSON.stringify({...keep,selfBy:{...st.selfBy,[player]:self},known:s.topics.map(t=>t.id)}))}catch(e){}
}
function stats(s){
  const st=load(s),h=st.mine;
  return {st,attempts:h.length,best:h.length?Math.max(...h.map(x=>x.p)):null,
    last:h.length?h[h.length-1].p:null,mastery:masteryOf(s,st.tp),perfect:h.some(x=>x.p===100)};
}
const allHist=()=>SUBJECTS.flatMap(s=>load(s).hist.map((h,k)=>({...h,s,raw:h,ts:h.t||Date.parse(h.d)||k}))).sort((a,b)=>a.ts-b.ts);
const players=()=>[...new Set([player,...allHist().map(userOf)].filter(Boolean))].sort((a,b)=>a.localeCompare(b));

function addAttempt(s,entry){
  const st=load(s);st.hist.push(entry);
  const old=st.hist.filter(h=>userOf(h)===userOf(entry)).slice(0,-100);   /* keep 100 per person */
  st.hist=st.hist.filter(h=>!old.includes(h));save(s,st);
}
/* delete one attempt from allHist() */
function removeAttempt(h){
  const st=load(h.s),key=JSON.stringify(h.raw),k=st.hist.findIndex(x=>JSON.stringify(x)===key);
  if(k>=0){st.hist.splice(k,1);save(h.s,st)}
}
/* delete every attempt of the current player in these subjects */
function removeMine(subjects){
  subjects.forEach(s=>{const st=load(s);st.hist=st.hist.filter(h=>userOf(h)!==player);if(!player)st.oldTp={};save(s,st)});
}
/* give the current player the progress saved before names existed */
function claimUnnamed(){
  SUBJECTS.forEach(s=>{
    const st=load(s),old=st.hist.filter(h=>!h.u);
    if(old.length){old.forEach(h=>h.u=player);const last=old[old.length-1];last.tp={...st.oldTp,...last.tp};st.oldTp={}}
    st.self={...st.oldSelf,...st.selfBy[''],...st.self};st.oldSelf={};delete st.selfBy[''];
    save(s,st);
  });
}
