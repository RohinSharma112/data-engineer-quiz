/* ---------------- HISTORY ---------------- */
function historyView(all){
  const hist=allHist(),used=all.filter(x=>x.attempts);
  if(!hist.length){$('#view').innerHTML=`<div class="card empty"><div>🗂️</div><h2>No history yet</h2><p class="muted">Finish a test and it will show up here.</p><button class="btn" id="go">Choose a subject</button></div>`;$('#go').onclick=()=>home('subjects');return}
  if(histFilter!=='all'&&!used.some(x=>x.s.id===histFilter))histFilter='all';
  const list=hist.filter(h=>histFilter==='all'||h.s.id===histFilter);
  $('#view').innerHTML=`
  <div class="filters">${[['all','All subjects']].concat(used.map(x=>[x.s.id,`${x.s.cfg.icon} ${x.s.name}`])).map(([v,l])=>`<button class="pill ${histFilter===v?'on':''}" data-f="${v}">${l}</button>`).join('')}</div>
  <div class="card"><h2>Score trend</h2><p class="muted small">Your last ${Math.min(20,list.length)} attempts, oldest first.</p>${chart(list.slice(-20),h=>h.s.cfg.hue)}</div>
  <div class="card"><h2>By subject</h2><div class="tablewrap"><table><tr><th>Subject</th><th>Tests</th><th>Best</th><th>Last</th><th>Mastery</th><th></th></tr>
    ${used.map(x=>`<tr><td>${x.s.cfg.icon} ${x.s.name}</td><td>${x.attempts}</td><td>${x.best}%</td><td>${x.last}%</td>
      <td style="min-width:120px"><div class="mini themed" style="--h:${x.s.cfg.hue};margin:0"><i style="width:${x.mastery}%"></i></div><span class="small muted">${x.mastery}%</span></td>
      <td><button class="btn sec sm" data-open="${x.s.id}">Open</button></td></tr>`).join('')}</table></div></div>
  <div class="card"><h2>All attempts</h2>
    ${list.slice().reverse().map((h,k)=>`<div class="att themed" style="--h:${h.s.cfg.hue};--i:${Math.min(k,14)}"><span class="ai">${h.s.cfg.icon}</span>
      <span><b>${h.s.name}</b><br><span class="muted small">${esc(h.d)} · ${h.n} questions</span></span>
      <span class="badge">${esc(h.l)}</span><b class="ap">${h.p}%${h.p===100?' 👑':''}</b></div>`).join('')}
    <button class="btn sec sm" id="clr" style="margin-top:14px">Clear all history</button></div>`;
  $$('[data-f]').forEach(b=>b.onclick=()=>{histFilter=b.dataset.f;historyView(all)});
  $$('[data-open]').forEach(b=>b.onclick=()=>openSheet(b.dataset.open,'history',b.closest('tr')));
  $('#clr').onclick=()=>ask('Clear all history?','This removes past attempts and topic scores for every subject.','Clear',()=>{
    SUBJECTS.forEach(s=>{const st=load(s);st.hist=[];st.tp={};save(s,st)});home()});
}
