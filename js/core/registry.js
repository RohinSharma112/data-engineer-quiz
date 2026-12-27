/* Subjects register themselves here (see data/subjects/). */
const SUBJECTS=[];
const BODY={},BIND={};   /* question type -> HTML and event wiring (see js/questions/) */
function registerSubject(s){
  s.name=s.cfg.title.replace(/ Knowledge Test.*$/,'');
  s.hands=s.hands||[];
  s.all=[...s.bank,...s.hands];
  SUBJECTS.push(s);
}
const byId=id=>SUBJECTS.find(s=>s.id===id);
const isHands=q=>!!q.type;

/* Builders for hands-on questions: topic id, difficulty 1-3, question, ... */
const SQLQ=(t,d,q,solution,e,hint,ordered)=>({type:'sql',t,d,q,solution,e,hint,ordered:!!ordered});
const BLANK=(t,d,q,code,a,e,ci)=>({type:'blank',t,d,q,code,a,e,ci:!!ci});
const ORDER=(t,d,q,lines,e)=>({type:'order',t,d,q,lines,e});
const BUG=(t,d,q,lines,bug,fix,e)=>({type:'bug',t,d,q,lines,bug,fix,e});
