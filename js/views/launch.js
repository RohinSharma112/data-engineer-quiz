/* ---------------- LAUNCH: subject zooms to the centre ---------------- */
function launch(s,qs,instant){
  if(!qs.length)return;
  const go=()=>splash(s,qs,instant);
  if(player)go();else askName('Who is taking this quiz?','Start →',go);
}
function splash(s,qs,instant){
  if($('#sheet').open)$('#sheet').close();
  const go=()=>begin(s,qs,instant);
  if(RM)return go();
  const names=[...new Set(qs.map(q=>s.topics.find(t=>t.id===q.t).name))];
  const d=document.createElement('div');d.className='splash themed';d.style.setProperty('--h',s.cfg.hue);
  d.innerHTML=`<div class="sp-icon">${s.cfg.icon}</div><h2>${s.name}</h2><p>${qs.length} question${qs.length===1?'':'s'} · get ready!</p>
    <div class="sp-chips">${names.slice(0,8).map(n=>`<span>${esc(n)}</span>`).join('')}${names.length>8?`<span>+${names.length-8} more</span>`:''}</div>`;
  document.body.appendChild(d);
  d.animate([{opacity:0},{opacity:1}],{duration:200});
  $('.sp-icon',d).animate([{transform:'scale(0) rotate(-200deg)'},{transform:'scale(1.3) rotate(12deg)',offset:.7},{transform:'none'}],{duration:750,easing:'ease-out'});
  $$('.sp-chips span',d).forEach((c,k)=>{const a=Math.PI*2*k/Math.max(1,Math.min(names.length,9));
    c.animate([{transform:`translate(${Math.cos(a)*60}vw,${Math.sin(a)*60}vh) scale(2)`,opacity:0},{transform:'none',opacity:1}],{duration:650,delay:250+k*70,easing:'cubic-bezier(.2,.9,.3,1.1)',fill:'backwards'})});
  setTimeout(()=>{const[x,y]=centre($('.sp-icon',d));burst(x,y,28,null,190)},620);
  let done=false;
  const finishSplash=()=>{if(done)return;done=true;go();d.animate([{opacity:1},{opacity:0,transform:'scale(1.12)'}],{duration:260,fill:'forwards'});setTimeout(()=>d.remove(),260)};
  d.onclick=finishSplash;setTimeout(finishSplash,1700);
}
