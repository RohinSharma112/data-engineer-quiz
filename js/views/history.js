/* ---------------- HISTORY ---------------- */
const MODE={practice:'🎓 Practice',test:'⏱️ Test'};
const plain=name=>name.replace(/&amp;/g,'&');
/* a player deletes only their own attempts; unnamed ones belong to nobody */
const canDelete=h=>!h.u||h.u===player;

/* what was taken: mode, question types, difficulty, topics */
function tagsOf(h){
  if(!h.mode)return '';
  const names=Object.keys(h.tp).map(id=>(h.s.topics.find(t=>t.id===id)||{}).name).filter(Boolean);
  return `<span class="tags"><span class="tag mode">${MODE[h.mode]}</span>${h.types.map(t=>`<span class="tag lab">${TYPE[t]}</span>`).join('')}${h.diffs.map(d=>`<span class="tag d${d}">${DL[d]}</span>`).join('')}${names.slice(0,3).map(n=>`<span class="tag">${esc(n)}</span>`).join('')}${names.length>3?`<span class="tag" title="${esc(names.slice(3).join(', '))}">+${names.length-3} topics</span>`:''}</span>`;
}
const attRows=list=>list.map((h,k)=>`<div class="att themed" style="--h:${h.s.cfg.hue};--i:${Math.min(k,14)}"><span class="ai">${h.s.cfg.icon}</span>
  <span><b>👤 ${esc(h.u||'No name')}</b> · ${h.s.name}<br><span class="muted small">${esc(h.d)} · ${h.n} questions</span></span>
  <span class="badge">${esc(h.l)}</span><b class="ap">${h.p}%${h.p===100?' 👑':''}</b>
  ${canDelete(h)?`<button class="btn ghost sm" data-del="${k}" title="Delete this attempt" aria-label="Delete this attempt">🗑️</button>`:'<span></span>'}${tagsOf(h)}</div>`).join('');
function bindDelete(root,list,after){
  $$('[data-del]',root).forEach(b=>b.onclick=()=>{const h=list[+b.dataset.del];
    ask('Delete this attempt?',`${h.u||'No name'} · ${plain(h.s.name)} · ${h.d} · ${h.p}%`,'Delete',()=>{removeAttempt(h);after()})});
}
function askDeleteMine(subjects,where,after){
  ask(player?`Delete ${player}'s history?`:'Delete unnamed history?',
    `This removes ${player?'your':'the unnamed'} attempts and topic scores for ${where}. Other people's history is kept.`,
    'Delete',()=>{removeMine(subjects);after()});
}
const deleteLabel=()=>player?`Delete all of ${esc(player)}'s history`:'Delete unnamed history';

function historyView(){
  const hist=allHist();
  if(!hist.length){$('#view').innerHTML=`<div class="card empty"><div>🗂️</div><h2>No history yet</h2><p class="muted">Finish a test and it will show up here.</p><button class="btn" id="go">Choose a subject</button></div>`;$('#go').onclick=()=>home('subjects');return}
  const names=[...new Set(hist.map(userOf))].sort((a,b)=>a.localeCompare(b));
  if(histUser!==null&&!names.includes(histUser))histUser=null;
  const byUser=hist.filter(h=>histUser===null||userOf(h)===histUser);
  const used=SUBJECTS.filter(s=>byUser.some(h=>h.s===s));
  if(histFilter!=='all'&&!used.some(s=>s.id===histFilter))histFilter='all';
  const list=byUser.filter(h=>histFilter==='all'||h.s.id===histFilter);
  const newest=list.slice().reverse(),users=[null,...names],one=histUser!==null;
  const rows=used.map(s=>{const a=byUser.filter(h=>h.s===s);
    const mastery=one?masteryOf(s,tpOf(a,histUser?{}:load(s).oldTp)):0;
    return `<tr><td>${s.cfg.icon} ${s.name}</td><td>${a.length}</td><td>${Math.max(...a.map(h=>h.p))}%</td><td>${a[a.length-1].p}%</td>
      ${one?`<td style="min-width:120px"><div class="mini themed" style="--h:${s.cfg.hue};margin:0"><i style="width:${mastery}%"></i></div><span class="small muted">${mastery}%</span></td>`:''}
      <td><button class="btn sec sm" data-open="${s.id}">Open</button></td></tr>`}).join('');
  $('#view').innerHTML=`
  <div class="filters">${users.map((u,k)=>`<button class="pill ${histUser===u?'on':''}" data-u="${k}">${u===null?'👥 Everyone':'👤 '+esc(u||'No name')}</button>`).join('')}</div>
  <div class="filters">${[['all','All subjects']].concat(used.map(s=>[s.id,`${s.cfg.icon} ${s.name}`])).map(([v,l])=>`<button class="pill ${histFilter===v?'on':''}" data-f="${v}">${l}</button>`).join('')}</div>
  ${player&&names.includes('')?`<div class="note row spread" style="margin-bottom:18px"><span>Some attempts were saved without a name.</span><button class="btn sec sm" id="claim">They are mine (${esc(player)})</button></div>`:''}
  <div class="card"><h2>Score trend</h2><p class="muted small">Last ${Math.min(20,list.length)} attempts, oldest first.</p>${chart(list.slice(-20),h=>h.s.cfg.hue)}</div>
  <div class="card"><h2>By subject</h2><div class="tablewrap"><table><tr><th>Subject</th><th>Tests</th><th>Best</th><th>Last</th>${one?'<th>Mastery</th>':''}<th></th></tr>${rows}</table></div></div>
  <div class="card"><h2>All attempts</h2>
    <p class="muted small">You can delete only your own attempts. To delete yours, switch to your name with 👤 at the top.</p>
    ${attRows(newest)}
    ${hist.some(h=>userOf(h)===player)?`<button class="btn sec sm" id="clr" style="margin-top:14px">${deleteLabel()}</button>`:''}</div>`;
  $$('[data-u]').forEach(b=>b.onclick=()=>{histUser=users[+b.dataset.u];historyView()});
  $$('[data-f]').forEach(b=>b.onclick=()=>{histFilter=b.dataset.f;historyView()});
  $$('[data-open]').forEach(b=>b.onclick=()=>openSheet(b.dataset.open,'history',b.closest('tr')));
  bindDelete($('#view'),newest,()=>home());
  const claim=$('#claim');if(claim)claim.onclick=()=>ask('Claim unnamed history?',`All attempts saved without a name will be moved to ${player}.`,'Move',()=>{claimUnnamed();histUser=player;home()});
  const clr=$('#clr');if(clr)clr.onclick=()=>askDeleteMine(SUBJECTS,'every subject',()=>home());
}
