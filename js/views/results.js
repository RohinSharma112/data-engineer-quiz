/* ---------------- RESULTS ---------------- */
function results(){
  clearInterval(clockT);
  const {s,qs,ans,flag}=run,secs=Math.round((Date.now()-run.start)/1000),st=load(s);
  let got=0,max=0,right=0,skipped=0,streak=0,bestStreak=0,hr=0,hn=0;const by={};
  qs.forEach((q,k)=>{const ok=!!(ans[k]&&ans[k].ok);max+=W[q.d];if(ans[k]===undefined)skipped++;
    if(isHands(q)){hn++;if(ok)hr++}
    if(ok){got+=W[q.d];right++;bestStreak=Math.max(bestStreak,++streak)}else streak=0;
    const b=by[q.t]=by[q.t]||{g:0,m:0,r:0,n:0};b.m+=W[q.d];b.n++;if(ok){b.g+=W[q.d];b.r++}});
  const pct=Math.round(got/max*100),lv=level(pct,s),wrong=qs.length-right;
  const date=new Date().toLocaleDateString(undefined,{year:'numeric',month:'short',day:'numeric'});
  const rows=Object.keys(by).map(id=>({id,p:Math.round(by[id].g/by[id].m*100),...by[id]})).sort((a,b)=>a.p-b.p);
  const mode=run.instant?'practice':'test';
  addAttempt(s,{d:date,n:qs.length,p:pct,l:lv.n,t:Date.now(),u:run.u,mode,
    types:[...new Set(qs.map(qt))],diffs:[...new Set(qs.map(q=>q.d))].sort(),
    tp:Object.fromEntries(rows.map(r=>[r.id,r.p]))});
  run.done=true;
  const topic=id=>s.topics.find(t=>t.id===id);
  const calib=r=>{const me=st.self[r.id];if(!me)return '';const gap=r.p-me*20;
    const[c,t]=gap<-20?['var(--bad)','Overestimated']:gap>20?['var(--brand)','Underestimated']:['var(--ok)','Well calibrated'];
    return `<span class="badge" style="color:${c}">${t} (self ${me}/5)</span>`};
  const weak=rows.filter(r=>r.p<80);
  const given=(q,a)=>{
    if(!a)return '<i>skipped</i>';
    if(!q.type)return fmt(q.o[a.given]);
    if(q.type==='bug')return `line ${a.given+1}: <code>${esc(q.lines[a.given])}</code>`;
    if(q.type==='blank')return a.given.map(v=>`<code>${esc(v)}</code>`).join(' · ');
    return `<pre><code>${esc(q.type==='sql'?a.given:a.given.map(v=>q.lines[v]).join('\n'))}</code></pre>`;
  };
  const answer=q=>!q.type?fmt(q.o[0]):q.type==='bug'?`line ${q.bug+1}. Fix: <pre><code>${esc(q.fix)}</code></pre>`:q.type==='blank'?q.a.map(x=>`<code>${esc(x[0])}</code>`).join(' · '):`<pre><code>${esc(q.type==='sql'?q.solution:q.lines.join('\n'))}</code></pre>`;
  const context=q=>q.type==='blank'?q.code:q.type==='bug'?q.lines.join('\n'):!q.type?q.c:null;

  $('#app').innerHTML=`
  <div class="card slide">
    <div class="score"><div class="ring" style="--p:${pct};--c:${lv.c}"><div><div><b>${pct}%</b><span class="muted small">weighted</span></div></div></div>
      <div style="flex:1;min-width:240px"><div class="muted small">${s.cfg.icon} ${s.name} · 👤 ${esc(run.u)} · ${MODE[mode]}</div><div class="lvl" style="color:${lv.c}">${lv.e} ${lv.n}</div><p>${lv.d}</p></div></div>
    <div class="tiles">
      <div class="tile"><b>${right}/${qs.length}</b><span>correct</span></div>
      <div class="tile"><b>${wrong-skipped}</b><span>incorrect</span></div>
      <div class="tile"><b>${skipped}</b><span>skipped</span></div>
      <div class="tile"><b>${hn?hr+'/'+hn:'–'}</b><span>hands-on solved</span></div>
      <div class="tile"><b>${bestStreak}</b><span>best streak</span></div>
      <div class="tile"><b>${Math.floor(secs/60)}m ${secs%60}s</b><span>time taken</span></div>
    </div>
    <p class="muted small" style="margin-top:14px">Hard questions count ×3, medium ×2, easy ×1.</p>
  </div>
  <div class="row" style="margin-bottom:18px">
    <button class="btn" id="retry" ${wrong?'':'disabled'}>↻ Retake incorrect (${wrong})</button>
    <button class="btn sec" id="reflag" ${flag.size?'':'disabled'}>🚩 Retake flagged (${flag.size})</button>
    <button class="btn sec" id="copy">📋 Copy summary</button>
    <button class="btn sec" id="again">🎯 New test</button>
    <button class="btn sec" id="hist">📊 History</button>
  </div>
  <div class="card"><h2>Rating by topic</h2><p class="muted small">Weakest first. The dark marker is your self-rating.</p>
    ${rows.map(r=>{const[tl,tc]=topicLevel(r.p),me=st.self[r.id];return `<div class="tres">
      <div class="row spread"><b>${esc(topic(r.id).name)}${r.p===100?' <span class="star">⭐</span>':''}</b><span><span class="badge" style="color:${tc}">${tl}</span> &nbsp;<b>${r.p}%</b> <span class="muted small">(${r.r}/${r.n})</span></span></div>
      <div class="trk" style="--c:${tc}"><i style="width:${r.p}%"></i>${me?`<u style="left:calc(${me*20}% - 4px)" title="Self-rating ${me}/5"></u>`:''}</div><div>${calib(r)}</div></div>`}).join('')}
  </div>
  <div class="card"><h2>Study plan</h2>
    ${weak.length?weak.map((r,n)=>`<details ${n===0?'open':''} style="margin-top:10px"><summary><b>${esc(topic(r.id).name)}</b> <span class="muted small">· ${r.p}%</span></summary><div style="margin-top:8px">${links(topic(r.id).res)}</div></details>`).join(''):'<p>Every topic is at 80% or above. Excellent!</p>'}
    <h3 style="margin-top:18px">Free practice sites</h3>${links(s.practice)}</div>
  <div class="card"><h2>Review answers</h2>
    <div style="max-width:460px;margin-top:8px"><div class="seg" id="filter"><button data-f="all">All (${qs.length})</button><button data-f="wrong">Incorrect (${wrong})</button><button data-f="flag">Flagged (${flag.size})</button></div></div>
    <div id="review"></div></div>`;
  const draw=f=>{
    $$('#filter button').forEach(b=>{b.classList.toggle('on',b.dataset.f===f);b.setAttribute('aria-pressed',b.dataset.f===f)});
    $('#review').innerHTML=qs.map((q,k)=>{const ok=!!(ans[k]&&ans[k].ok);if((f==='wrong'&&ok)||(f==='flag'&&!flag.has(k)))return '';
      const c=context(q);
      return `<details class="rev ${ok?'':'no'}" ${ok?'':'open'}><summary>${ok?'✔':'✘'} ${k+1}. ${fmt(q.q)} ${flag.has(k)?'🚩':''}</summary><div class="in">
        <span class="tag">${esc(topic(q.t).name)}</span><span class="tag d${q.d}">${DL[q.d]}</span>${q.type?`<span class="tag lab">${TYPE[q.type]}</span>`:''}
        ${c?`<pre><code>${esc(c)}</code></pre>`:''}
        <div class="a ${ok?'ok':'bad'}">Your answer: ${given(q,ans[k])}</div>
        ${ok?'':`<div class="a ok">Correct answer: ${answer(q)}</div>`}
        <div class="expl">${fmt(q.e)}</div></div></details>`}).join('')||'<p class="muted">Nothing to show here.</p>'};
  draw(wrong?'wrong':'all');
  $('#filter').onclick=e=>{const b=e.target.closest('button');if(b)draw(b.dataset.f)};
  const again=keep=>launch(s,qs.filter(keep),load(s).instant);
  $('#retry').onclick=()=>again((q,k)=>!(ans[k]&&ans[k].ok));
  $('#reflag').onclick=()=>again((q,k)=>flag.has(k));
  $('#again').onclick=()=>{home('subjects');openSheet(s.id,'setup',$(`.subj[data-s="${s.id}"]`))};
  $('#hist').onclick=()=>{histFilter=s.id;home('history')};
  $('#copy').onclick=async()=>{
    const t=`${s.cfg.copy} – ${run.u} – ${mode} – ${date}\nOverall: ${pct}% weighted (${right}/${qs.length}) – ${lv.n}\n`+rows.map(r=>`- ${topic(r.id).name}: ${r.p}% (${topicLevel(r.p)[0]})`).join('\n');
    try{await navigator.clipboard.writeText(t);toast('Summary copied ✔')}catch(e){prompt('Copy your summary:',t)}};
  window.scrollTo(0,0);
  if(pct===100)party(s,qs.length);
  else{
    if(pct>=75){confetti();centreStage(`<span>${lv.e}</span>${pct}%<small>${lv.n}</small>`,1600)}
    $$('.star').forEach((el,k)=>setTimeout(()=>{if(el.isConnected){const[x,y]=centre(el);if(y<innerHeight)burst(x,y,14,45,45)}},700+k*200));
  }
}
