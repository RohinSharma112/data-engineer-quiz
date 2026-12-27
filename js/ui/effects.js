/* ---------------- animation helpers ---------------- */
const host=()=>$('#party[open]')||$('#sheet[open]')||$('#dlg[open]')||document.body;
function anim(el,frames,opts){if(RM||!el||!el.animate)return null;return el.animate(frames,opts)}
const centre=el=>{const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
function burst(x,y,n=16,hue=null,spread=80){
  if(RM)return;const h=host();
  for(let i=0;i<n;i++){
    const p=document.createElement('i');p.className='pt';
    p.style.cssText=`left:${x}px;top:${y}px;background:hsl(${hue===null?Math.random()*360:hue+Math.random()*60-30} 85% 60%)`;
    h.appendChild(p);
    const a=Math.PI*2*i/n+Math.random()*.5,d=spread*(.45+Math.random()*.8);
    p.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d+30}px) scale(0)`,opacity:0}],
      {duration:600+Math.random()*350,easing:'cubic-bezier(.1,.8,.3,1)'}).onfinish=()=>p.remove();
  }
}
function floatText(el,text){
  if(RM)return;const[x,y]=centre(el),p=document.createElement('b');p.className='float';p.textContent=text;p.style.cssText=`left:${x}px;top:${y}px`;
  host().appendChild(p);p.animate([{transform:'translate(-50%,-50%) scale(.6)',opacity:0},{transform:'translate(-50%,-140%) scale(1.3)',opacity:1,offset:.35},{transform:'translate(-50%,-300%) scale(1)',opacity:0}],{duration:1100,easing:'ease-out'}).onfinish=()=>p.remove();
}
function centreStage(html,ms=1000,cls=''){
  if(RM)return;$$('.stage').forEach(e=>e.remove());
  const d=document.createElement('div');d.className='stage '+cls;d.setAttribute('aria-hidden','true');d.innerHTML=`<div>${html}</div>`;host().appendChild(d);
  d.firstElementChild.animate([{transform:'translateY(60px) scale(.3)',opacity:0},{transform:'scale(1.08)',opacity:1,offset:.25},{transform:'scale(1)',opacity:1,offset:.75},{transform:'translateY(-40px) scale(.85)',opacity:0}],
    {duration:ms,easing:'ease-out',fill:'forwards'});
  setTimeout(()=>d.remove(),ms);
}
function confetti(n=90){
  if(RM)return;const h=host();
  for(let i=0;i<n;i++){const c=document.createElement('i');c.className='confetti';
    c.style.cssText=`left:${Math.random()*100}vw;background:hsl(${Math.random()*360} 85% 60%);animation-duration:${2+Math.random()*2}s;animation-delay:${Math.random()*.8}s`;
    h.appendChild(c);setTimeout(()=>c.remove(),5200)}
}
function toast(msg){const t=document.createElement('div');t.className='toast';t.setAttribute('role','status');t.textContent=msg;host().appendChild(t);setTimeout(()=>t.remove(),1800)}
