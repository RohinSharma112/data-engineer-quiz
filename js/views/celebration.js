/* ---------------- CELEBRATION (100%) ---------------- */
function party(s,n){
  const p=$('#party');p.style.setProperty('--h',s.cfg.hue);
  p.innerHTML=`<div class="rays" aria-hidden="true"></div><div class="pbox"><div class="trophy">🏆</div>
    <div class="pbig">PERFECT SCORE!</div><p>${n}/${n} correct in <b>${s.name}</b></p><div class="stars">⭐⭐⭐</div>
    <button class="btn" id="pclose">Continue</button></div>`;
  p.showModal();$('#pclose').focus({preventScroll:true});
  let timer=null;
  const stop=()=>{clearInterval(timer);p.close()};
  $('#pclose').onclick=stop;p.oncancel=()=>clearInterval(timer);
  if(RM)return;
  anim($('.pbox',p),[{transform:'scale(.2) translateY(200px)',opacity:0},{transform:'scale(1.08)',opacity:1,offset:.7},{transform:'none'}],{duration:700,easing:'ease-out'});
  confetti(160);
  let shots=0;
  const boom=()=>{if(!p.open||shots++>7){clearInterval(timer);return}burst(innerWidth*(.12+Math.random()*.76),innerHeight*(.1+Math.random()*.5),30,null,150)};
  boom();timer=setInterval(boom,380);
}
