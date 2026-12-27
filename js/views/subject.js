/* ---------------- SUBJECT SHEET (flies to the centre) ---------------- */
let sheetOrigin=null,closing=false;
const sheetFrom=(sheet,el)=>{
  const d=sheet.getBoundingClientRect(),o=el&&el.isConnected?el.getBoundingClientRect():null;
  return o?`translate(${o.left+o.width/2-d.left-d.width/2}px,${o.top+o.height/2-d.top-d.height/2}px) scale(${o.width/d.width},${o.height/d.height})`:'scale(.7)';
};
function openSheet(id,tab,origin){
  const s=byId(id),sheet=$('#sheet');sheetOrigin=origin;closing=false;
  sheet.style.setProperty('--h',s.cfg.hue);sheet.dataset.s=id;
  const x=stats(s);
  sheet.innerHTML=`
    <div class="shead"><span class="sicon big">${s.cfg.icon}</span>
      <div><h2>${s.name}</h2><div class="small">${s.all.length} questions · ${x.attempts} test${x.attempts===1?'':'s'} · ${x.best===null?'no score yet':'best '+x.best+'%'}${x.perfect?' 👑':''}</div></div>
      <button class="x" id="close" aria-label="Close">✕</button></div>
    <div class="tabs inner" role="tablist">${[['setup','🎯 Practise'],['history','📊 History'],['res','📚 Resources']].map(([v,l])=>`<button role="tab" data-tab="${v}">${l}</button>`).join('')}</div>
    <div id="sbody"></div>`;
  sheet.showModal();
  $('#close').onclick=closeSheet;
  $$('.tabs.inner button').forEach(b=>b.onclick=()=>sheetTab(s,b.dataset.tab));
  sheetTab(s,tab);
  anim(sheet,[{transform:sheetFrom(sheet,origin),opacity:.2},{transform:'none',opacity:1}],{duration:480,easing:'cubic-bezier(.2,.9,.25,1.15)'});
  anim($('.sicon.big',sheet),[{transform:'scale(.2) rotate(-180deg)'},{transform:'scale(1.35) rotate(10deg)'},{transform:'none'}],{duration:700,delay:150,easing:'ease-out',fill:'backwards'});
  $('#close').focus({preventScroll:true});
}
function closeSheet(){
  const sheet=$('#sheet');if(!sheet.open||closing)return;closing=true;
  const done=()=>{closing=false;sheet.close();const o=sheetOrigin;if(o&&o.isConnected&&o.focus)o.focus({preventScroll:true})};
  const a=anim(sheet,[{transform:'none',opacity:1},{transform:sheetFrom(sheet,sheetOrigin),opacity:0}],{duration:260,easing:'ease-in'});
  if(a)a.onfinish=done;else done();
}
$('#sheet').addEventListener('cancel',e=>{e.preventDefault();closeSheet()});
$('#sheet').addEventListener('click',e=>{if(e.target===$('#sheet'))closeSheet()});

function sheetTab(s,tab){
  $$('.tabs.inner button').forEach(b=>{b.classList.toggle('on',b.dataset.tab===tab);b.setAttribute('aria-selected',b.dataset.tab===tab)});
  const body=$('#sbody');
  if(tab==='setup')setupTab(s,body);
  else if(tab==='history')subjectHistory(s,body);
  else body.innerHTML=`<h3>Free places to practise</h3>${links(s.practice)}
    <h3 style="margin-top:18px">By topic</h3>${s.topics.map(t=>`<details><summary>${esc(t.name)}</summary><div style="margin:8px 0 12px">${links(t.res)}</div></details>`).join('')}
    <p class="muted small">${s.cfg.foot}</p><div class="note">${s.cfg.note}</div>`;
  anim(body,[{opacity:0,transform:'translateX(18px)'},{opacity:1,transform:'none'}],{duration:220,easing:'ease-out'});
}
function subjectHistory(s,body){
  const x=stats(s),st=x.st;
  if(!x.attempts){body.innerHTML='<div class="empty"><div>🗂️</div><p class="muted">No attempts for this subject yet.</p></div>';return}
  const recent=st.hist.slice(-12);
  body.innerHTML=`${chart(recent,()=>s.cfg.hue)}
    <div class="tablewrap"><table><tr><th>Date</th><th>Questions</th><th>Score</th><th>Rating</th></tr>
    ${recent.slice().reverse().map(h=>`<tr><td>${esc(h.d)}</td><td>${h.n}</td><td>${h.p}%</td><td>${esc(h.l)}</td></tr>`).join('')}</table></div>
    <h3 style="margin-top:18px">Topic mastery</h3>
    ${s.topics.map(t=>{const p=st.tp[t.id];return `<div class="trow2"><span>${esc(t.name)}${p===100?' ⭐':''}</span><div class="trk" style="--c:${p===undefined?'var(--line)':topicLevel(p)[1]}"><i style="width:${p||0}%"></i></div><span class="small muted">${p===undefined?'–':p+'%'}</span></div>`}).join('')}
    <button class="btn sec sm" id="sclr" style="margin-top:14px">Clear this subject's history</button>`;
  $('#sclr').onclick=()=>ask('Clear history?',`This removes past attempts and topic scores for ${s.name.replace(/&amp;/g,'&')}.`,'Clear',()=>{const v=load(s);v.hist=[];v.tp={};save(s,v);sheetTab(s,'history')});
}

const poolOf=(s,st,kind=st.kind)=>s.all.filter(q=>st.sel.includes(q.t)&&st.diffs.includes(q.d)&&(kind==='all'||(kind==='hands')===isHands(q)));
function setupTab(s,body){
  const st=load(s);
  const count=id=>s.all.filter(q=>q.t===id).length;
  body.innerHTML=`
    <div class="row spread"><h3>Topics <span class="muted small" id="selN"></span></h3>
      <div class="row"><button class="btn sec sm" id="all">All</button><button class="btn sec sm" id="none">None</button><button class="btn sec sm" id="weak">Weak / new</button></div></div>
    <div class="topics">${s.topics.map((t,k)=>{const p=st.tp[t.id],on=st.sel.includes(t.id),lab=s.hands.some(q=>q.t===t.id);
      return `<button type="button" class="tchip ${on?'on':''}" data-t="${t.id}" aria-pressed="${on}" style="--i:${Math.min(k,20)}">
        <span class="tick">✓</span><span class="tname">${esc(t.name)}<small>${count(t.id)} q${lab?' · 🧪':''}${p===undefined?'':' · '+p+'%'+(p===100?' ⭐':'')}</small></span></button>`}).join('')}</div>
    <details class="selfbox"><summary class="muted small">Rate yourself first (optional)</summary>
      ${s.topics.map(t=>`<div class="self" data-self="${t.id}"><span>${esc(t.name)}</span>${[1,2,3,4,5].map(n=>`<button type="button" data-n="${n}" class="${st.self[t.id]===n?'on':''}" title="${SELF[n-1]}" aria-label="${esc(t.name)}: ${SELF[n-1]}">${n}</button>`).join('')}</div>`).join('')}</details>
    <div class="opts-grid">
      <div><div class="lbl">Question type</div>${seg('kind',[['all','Mixed'],['mc','Choice'],['hands','Hands-on']],v=>st.kind===v)}</div>
      <div><div class="lbl">Number of questions</div>${seg('cap',[['10','10'],['20','20'],['40','40'],['all','All']],v=>st.cap===v)}</div>
      <div><div class="lbl">Difficulty (pick any)</div>${seg('diffs',[1,2,3].map(d=>[d,DL[d]]),v=>st.diffs.includes(+v))}</div>
      <div><div class="lbl">Order</div>${seg('order',[['group','By topic'],['rand','Shuffled'],['easy','Easy → Hard']],v=>st.order===v)}</div>
    </div>
    <div class="modes">
      <button type="button" class="mode ${st.instant?'on':''}" data-mode="1" aria-pressed="${st.instant}"><b>🎓 Practice mode</b><span class="muted small">Instant feedback and explanations.</span></button>
      <button type="button" class="mode ${st.instant?'':'on'}" data-mode="0" aria-pressed="${!st.instant}"><b>⏱️ Exam mode</b><span class="muted small">Review everything at the end.</span></button>
    </div>
    <div class="sfootbar"><div><b id="count"></b><div class="muted small" id="countSub"></div></div>
      <div class="row"><button class="btn sec" id="lab">🧪 Hands-on lab</button><button class="btn" id="start">Start test →</button></div></div>`;
  const upd=()=>{
    const n=poolOf(s,st).length,c=st.cap==='all'?n:Math.min(n,+st.cap),h=poolOf(s,st,'hands').length;
    $('#count').textContent=`${c} question${c===1?'':'s'}`;
    $('#countSub').textContent=c?`${st.sel.length} topic${st.sel.length===1?'':'s'} · ${st.instant?'practice':'exam'} mode`:'Pick a topic, difficulty and type';
    $('#selN').textContent=`${st.sel.length}/${s.topics.length}`;
    $('#start').disabled=!c;$('#lab').disabled=!h;$('#lab').textContent=`🧪 Hands-on lab (${h})`;
  };
  const paint=()=>$$('.tchip',body).forEach(el=>{const on=st.sel.includes(el.dataset.t);el.classList.toggle('on',on);el.setAttribute('aria-pressed',on)});
  const setSel=ids=>{const added=ids.filter(i=>!st.sel.includes(i));st.sel=ids;save(s,st);paint();upd();
    added.forEach((id,k)=>anim($(`.tchip[data-t="${id}"]`,body),[{scale:1},{scale:1.1,rotate:'-2deg'},{scale:1,rotate:'0deg'}],{duration:320,delay:k*30}))};
  upd();
  $('.topics',body).onclick=e=>{
    const b=e.target.closest('.tchip');if(!b)return;const id=b.dataset.t,on=!st.sel.includes(id);
    st.sel=on?[...st.sel,id]:st.sel.filter(x=>x!==id);save(s,st);paint();upd();
    anim(b,on?[{scale:1},{scale:.92},{scale:1.1},{scale:1}]:[{scale:1},{scale:.94},{scale:1}],{duration:340});
    if(on){const[x,y]=centre($('.tick',b));burst(x,y,14,s.cfg.hue,55)}
  };
  $('#all').onclick=()=>setSel(s.topics.map(t=>t.id));
  $('#none').onclick=()=>setSel([]);
  $('#weak').onclick=()=>{const ids=s.topics.map(t=>t.id).filter(id=>st.tp[id]===undefined||st.tp[id]<80);setSel(ids);toast(ids.length?`${ids.length} topics selected`:'Every topic is at 80% or above')};
  $('.selfbox',body).onclick=e=>{const b=e.target.closest('button');if(!b)return;const id=b.parentElement.dataset.self,n=+b.dataset.n;
    if(st.self[id]===n)delete st.self[id];else st.self[id]=n;save(s,st);$$('button',b.parentElement).forEach(x=>x.classList.toggle('on',st.self[id]===+x.dataset.n))};
  $$('[data-seg]',body).forEach(g=>g.onclick=e=>{
    const b=e.target.closest('button');if(!b)return;const k=g.dataset.seg,v=b.dataset.v;
    if(k==='diffs')st.diffs=st.diffs.includes(+v)?st.diffs.filter(x=>x!==+v):[...st.diffs,+v];else st[k]=v;
    $$('button',g).forEach(x=>{const on=k==='diffs'?st.diffs.includes(+x.dataset.v):st[k]===x.dataset.v;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on)});
    anim(b,[{scale:.9},{scale:1.06},{scale:1}],{duration:260});save(s,st);upd();
  });
  $$('.mode',body).forEach(m=>m.onclick=()=>{st.instant=m.dataset.mode==='1';save(s,st);
    $$('.mode',body).forEach(x=>{x.classList.toggle('on',x===m);x.setAttribute('aria-pressed',x===m)});anim(m,[{scale:.96},{scale:1}],{duration:200});upd()});
  $('#start').onclick=()=>launch(s,build(s,st,st.kind),st.instant);
  $('#lab').onclick=()=>launch(s,build(s,st,'hands'),st.instant);
}
function build(s,st,kind){
  let p=poolOf(s,st,kind);
  const cap=st.cap==='all'?p.length:Math.min(p.length,+st.cap);
  if(kind==='all'){
    const h=shuffle(p.filter(isHands)),m=shuffle(p.filter(q=>!isHands(q)));
    const nh=st.cap==='all'?h.length:Math.max(Math.min(h.length,Math.round(cap*.3)),cap-m.length);
    p=shuffle([...h.slice(0,nh),...m.slice(0,cap-nh)]);
  }else p=shuffle(p).slice(0,cap);
  if(st.order==='easy')p.sort((a,b)=>a.d-b.d);
  else if(st.order==='group')p=s.topics.flatMap(t=>p.filter(q=>q.t===t.id));
  return p;
}
