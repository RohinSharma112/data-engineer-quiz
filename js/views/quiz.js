/* ---------------- QUIZ ---------------- */
function begin(s,qs,instant){
  run={s,instant,u:player,i:0,ans:[],draft:[],flag:new Set(),start:Date.now(),streak:0,best:0,
    qs:qs.map(q=>{
      const c={...q};
      if(!c.type)c.idx=shuffle(c.o.map((_,i)=>i));
      if(c.type==='order'){const id=c.lines.map((_,i)=>i);let p=shuffle(id);for(let k=0;k<20&&p.every((v,i)=>c.lines[v]===c.lines[i]);k++)p=shuffle(id);c.perm=p}
      return c})};
  skin(s.cfg.hue,s.cfg.icon,s.name);
  render(true);window.scrollTo(0,0);
}
const tName=id=>run.s.topics.find(t=>t.id===id).name;
const qt=q=>q.type||'mc';

function render(anim_){
  const {qs,i,ans,instant,flag}=run,q=qs[i],a=ans[i],locked=instant&&a!==undefined;
  const done=qs.filter((_,k)=>ans[k]!==undefined).length,right=qs.filter((_,k)=>ans[k]&&ans[k].ok).length;
  const old=$('.dots'),scroll=old?old.scrollTop:0;
  $('#app').innerHTML=`
  <div class="qhead"><div><b>Question ${i+1}</b> <span class="muted">of ${qs.length}</span></div>
    <div class="chips">${instant?`<span class="chip" style="color:var(--ok)">✔ ${right}</span><span class="chip" style="color:var(--bad)">✘ ${done-right}</span><span class="chip" id="streak" title="Correct answers in a row">🔥 ${run.streak}</span>`:`<span class="chip">${done} answered</span>`}
      <span class="chip">⏱ <span id="clock"></span></span></div></div>
  <div class="prog" role="progressbar" aria-valuemin="0" aria-valuemax="${qs.length}" aria-valuenow="${done}" aria-label="Questions answered"><i style="width:${done/qs.length*100}%"></i></div>
  <nav class="dots" aria-label="Jump to question">${qs.map((_,k)=>{const c=ans[k]===undefined?'':instant?(ans[k].ok?'right':'wrong'):'done';
    return `<button class="dot ${c} ${k===i?'cur':''} ${flag.has(k)?'flag':''}" data-k="${k}" aria-label="Question ${k+1}${flag.has(k)?', flagged':''}">${k+1}</button>`}).join('')}</nav>
  <div class="card qcard ${anim_?'slide':''}">
    <div class="row spread"><div><span class="tag">${esc(tName(q.t))}</span><span class="tag d${q.d}">${DL[q.d]}</span>${q.type?`<span class="tag lab">${TYPE[q.type]}</span>`:''}</div>
      <button class="btn sec sm ${flag.has(i)?'on':''}" id="flag" aria-pressed="${flag.has(i)}">🚩 ${flag.has(i)?'Flagged':'Flag'}</button></div>
    <div class="qtext">${fmt(q.q)}</div>
    ${!q.type&&q.c?`<pre><code>${esc(q.c)}</code></pre>`:''}
    <div id="body">${BODY[qt(q)](q,i,locked)}</div>
    ${locked?`<div class="expl" role="status"><b class="${a.ok?'ok':'bad'}">${a.ok?'✔ Correct!':'✘ Not quite.'}</b> ${fmt(q.e)}</div>`:''}
  </div>
  <div class="row spread">
    <button class="btn sec" id="prev" ${i===0?'disabled':''}>← Back</button>
    <div class="row"><button class="btn ghost" id="quit">Quit</button>${i<qs.length-1?'<button class="btn ghost" id="end">Finish now</button>':''}</div>
    <button class="btn ${a===undefined&&i<qs.length-1?'sec':''}" id="next">${i===qs.length-1?'Finish ✔':a===undefined?'Skip →':'Next →'}</button>
  </div>
  <div class="hint muted small"><kbd>1</kbd>–<kbd>4</kbd> answer · <kbd>←</kbd> <kbd>→</kbd> move · <kbd>F</kbd> flag · <kbd>Enter</kbd> next</div>`;
  const dots=$('.dots'),cur=$('.dot.cur');dots.scrollTop=scroll;
  if(cur.offsetTop<dots.scrollTop||cur.offsetTop+cur.offsetHeight>dots.scrollTop+dots.clientHeight)dots.scrollTop=cur.offsetTop-6;
  dots.onclick=e=>{const b=e.target.closest('.dot');if(b)go(+b.dataset.k)};
  BIND[qt(q)](q,i,locked);
  $('#flag').onclick=toggleFlag;$('#next').onclick=next;$('#prev').onclick=()=>go(run.i-1);
  $('#quit').onclick=()=>ask('Quit this test?','Your progress on this attempt will be lost.','Quit',()=>home('subjects'));
  const end=$('#end');if(end)end.onclick=finish;
  tick();
}
function go(k){
  if(k<0||k>=run.qs.length||k===run.i)return;
  const changed=run.qs[k].t!==run.qs[run.i].t,back=k<run.i;
  run.i=k;render(false);window.scrollTo(0,0);
  anim($('.qcard'),[{opacity:0,transform:`translateX(${back?-60:60}px) rotate(${back?-1:1}deg)`},{opacity:1,transform:'none'}],{duration:300,easing:'ease-out'});
  if(changed&&load(run.s).order==='group')centreStage(`<span>${run.s.cfg.icon}</span><small>Next topic</small>${esc(tName(run.qs[k].t))}`,1100);
}
/* record an answer, with effects in practice mode */
function submit(i,ok,given){
  const first=run.ans[i]===undefined;
  run.ans[i]={ok,given};
  if(run.instant){run.streak=ok?run.streak+1:0;run.best=Math.max(run.best,run.streak)}
  render(false);
  $('#next').focus({preventScroll:true});
  if(!run.instant){if(first)anim($('.dot.cur'),[{scale:1},{scale:1.5},{scale:1}],{duration:300});return}
  const q=run.qs[i];
  if(ok){
    const target=$('.opt.right .k')||$('.blank-ok')||$('.line.right')||$('.expl b');
    if(target){const[x,y]=centre(target);burst(x,y,22,null,95);floatText(target,'+'+W[q.d])}
    anim($('#streak'),[{scale:1},{scale:1.45},{scale:1}],{duration:400});
    if([3,5,10,20].includes(run.streak))centreStage(`<span>🔥</span>${run.streak} in a row!<small>Keep going</small>`,1200,'fire');
  }else anim($('.qcard'),[{translate:'0'},{translate:'-9px'},{translate:'9px'},{translate:'-5px'},{translate:'0'}],{duration:360});
  $('.expl').scrollIntoView({block:'nearest'});
}

/* ---------------- controls and keyboard ---------------- */
function toggleFlag(){run.flag.has(run.i)?run.flag.delete(run.i):run.flag.add(run.i);render(false);anim($('#flag'),[{rotate:'0deg'},{rotate:'-12deg'},{rotate:'12deg'},{rotate:'0deg'}],{duration:360})}
function next(){run.i===run.qs.length-1?finish():go(run.i+1)}
function finish(){
  const left=run.qs.filter((_,k)=>run.ans[k]===undefined).length;
  if(left)ask('Finish the test?',`${left} question${left===1?' is':'s are'} unanswered and will count as incorrect.`,'Finish',results);
  else results();
}
function tick(){clearInterval(clockT);const f=()=>{const el=$('#clock');if(!el||!run){clearInterval(clockT);return}
  const s=Math.floor((Date.now()-run.start)/1000);el.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`};f();clockT=setInterval(f,1000)}
document.addEventListener('keydown',e=>{
  if(!run||run.done||!$('#body')||$('dialog[open]')||$('.splash')||e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.target.closest&&e.target.closest('input,textarea'))return;
  const q=run.qs[run.i],k=e.key.toLowerCase(),n='1234'.indexOf(k)>=0?'1234'.indexOf(k):'abcd'.indexOf(k);
  if(k.length===1&&n>=0){const b=!q.type&&$$('#body .opt')[n];if(b&&!b.disabled)b.click()}
  else if(k==='f')toggleFlag();
  else if(k==='arrowleft')go(run.i-1);
  else if(k==='arrowright')go(run.i+1);
  else if(k==='enter'&&!e.target.closest('button,a,summary')){e.preventDefault();next()}
});
