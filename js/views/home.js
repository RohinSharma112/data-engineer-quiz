/* ---------------- HOME ---------------- */
function home(v){
  if(v)view=v;
  run=null;clearInterval(clockT);
  if($('#sheet').open)$('#sheet').close();
  skin(230,'🎯','Data Engineering Quiz Hub');
  const all=SUBJECTS.map(s=>({s,...stats(s)}));
  const total=SUBJECTS.reduce((a,s)=>a+s.all.length,0),hands=SUBJECTS.reduce((a,s)=>a+s.hands.length,0);
  const tests=all.reduce((a,x)=>a+x.attempts,0),started=all.filter(x=>x.attempts).length;
  const mastery=Math.round(all.reduce((a,x)=>a+x.mastery,0)/all.length),perfect=all.filter(x=>x.perfect).length;
  $('#app').innerHTML=`
  <div class="hero slide"><h1>Data Engineering Quiz Hub</h1>
    <p>Pick a subject, practise with questions and hands-on labs, and watch your mastery grow.</p>
      ${player?`<p class="small" style="margin-top:8px">👤 Showing progress for <b>${esc(player)}</b></p>`:''}
    <div class="stats">
      <div class="stat"><b>${total}</b><span>questions</span></div>
      <div class="stat"><b>${hands}</b><span>hands-on labs</span></div>
      <div class="stat"><b>${started}/${SUBJECTS.length}</b><span>subjects started</span></div>
      <div class="stat"><b>${tests}</b><span>tests taken</span></div>
      <div class="stat"><b>${perfect} 👑</b><span>perfect subjects</span></div>
    </div>
    <div class="overall"><span>Overall mastery ${mastery}%</span><div><i style="width:${mastery}%"></i></div></div>
  </div>
  <div class="tabs" role="tablist">
    <button role="tab" data-view="subjects" class="${view==='subjects'?'on':''}" aria-selected="${view==='subjects'}">📚 Subjects</button>
    <button role="tab" data-view="history" class="${view==='history'?'on':''}" aria-selected="${view==='history'}">📊 History</button>
  </div>
  <div id="view"></div>`;
  $$('.tabs button').forEach(b=>b.onclick=()=>home(b.dataset.view));
  if(view==='subjects')subjectsView(all);else historyView();
}
function subjectsView(all){
  $('#view').innerHTML=`<div class="sgrid">${all.map(({s,attempts,best,last,mastery,perfect},k)=>`
    <button class="subj themed" data-s="${s.id}" style="--h:${s.cfg.hue};--i:${k}">
      ${perfect?'<span class="crown" title="You scored 100% here">👑</span>':''}
      <span class="sicon">${s.cfg.icon}</span>
      <span class="sname">${s.name}</span>
      <span class="muted small">${s.all.length} questions · ${s.hands.length} labs · ${s.topics.length} topics</span>
      <span class="sfoot"><span class="mring" style="--p:${mastery}"><span>${mastery}%</span></span>
        <span class="small">${attempts?`<b>${attempts}</b> test${attempts===1?'':'s'}<br><span class="muted">best ${best}% · last ${last}%</span>`:'<b>Not started</b><br><span class="muted">tap to begin</span>'}</span></span>
    </button>`).join('')}</div>`;
  $$('.subj').forEach(el=>{
    el.onclick=()=>openSheet(el.dataset.s,'setup',el);
    el.onpointermove=e=>{if(RM||e.pointerType==='touch')return;const r=el.getBoundingClientRect();
      el.style.setProperty('--rx',((e.clientY-r.top)/r.height-.5)*-8+'deg');el.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*8+'deg')};
    el.onpointerleave=()=>{el.style.removeProperty('--rx');el.style.removeProperty('--ry')};
  });
}
