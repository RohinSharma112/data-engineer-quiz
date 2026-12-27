/* Arrange the lines */
BODY.order=(q,i,locked)=>{
  const perm=run.draft[i]||(run.draft[i]=q.perm.slice());
  return `<p class="muted small">Drag the lines, or use the arrows, until the order is right.</p>
    <ol class="order">${perm.map((v,pos)=>{const cls=locked?(q.lines[v]===q.lines[pos]?'right':'wrong'):'';
      return `<li class="${cls}" data-v="${v}" ${locked?'':'draggable="true"'}><span class="grip" aria-hidden="true">⠿</span><code>${esc(q.lines[v])}</code>
        ${locked?'':`<span class="mv"><button data-m="-1" aria-label="Move line up" ${pos===0?'disabled':''}>▲</button><button data-m="1" aria-label="Move line down" ${pos===perm.length-1?'disabled':''}>▼</button></span>`}</li>`}).join('')}</ol>
    ${locked?(run.ans[i].ok?'':`<div class="lbl">Correct order</div><pre><code>${esc(q.lines.join('\n'))}</code></pre>`)
      :`<button class="btn" id="check">${run.instant?'Check order':run.ans[i]?'Update answer':'Save answer'}</button>`}`};
BIND.order=(q,i,locked)=>{
  if(locked)return;
  const box=$('#body');
  const redraw=(next,focusV,dir)=>{
    const tops={};$$('.order li',box).forEach(li=>tops[li.dataset.v]=li.getBoundingClientRect().top);
    run.draft[i]=next;box.innerHTML=BODY.order(q,i,false);BIND.order(q,i,false);
    $$('.order li',box).forEach(li=>{const d=tops[li.dataset.v]-li.getBoundingClientRect().top;if(d)anim(li,[{transform:`translateY(${d}px)`},{transform:'none'}],{duration:260,easing:'ease-out'})});
    if(focusV!==undefined){const b=$(`li[data-v="${focusV}"] button[data-m="${dir}"]:not(:disabled)`,box)||$(`li[data-v="${focusV}"] button:not(:disabled)`,box);if(b)b.focus({preventScroll:true})}
  };
  const list=$('.order',box);
  const move=(from,to,v,dir)=>{const next=run.draft[i].slice();const[x]=next.splice(from,1);next.splice(to,0,x);redraw(next,v,dir)};
  list.onclick=e=>{const b=e.target.closest('button[data-m]');if(!b)return;const li=b.closest('li'),v=+li.dataset.v,from=run.draft[i].indexOf(v);move(from,from+ +b.dataset.m,v,b.dataset.m)};
  let drag=null;
  list.ondragstart=e=>{const li=e.target.closest('li');drag=+li.dataset.v;li.classList.add('dragging');e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',String(drag))};
  list.ondragover=e=>{e.preventDefault();$$('li',list).forEach(x=>x.classList.toggle('over',x===e.target.closest('li')))};
  list.ondragend=()=>$$('li',list).forEach(x=>x.classList.remove('over','dragging'));
  list.ondrop=e=>{e.preventDefault();const li=e.target.closest('li');if(!li||drag===null)return;const from=run.draft[i].indexOf(drag),to=run.draft[i].indexOf(+li.dataset.v);drag=null;if(from!==to)move(from,to)};
  $('#check').onclick=()=>{const p=run.draft[i];submit(i,p.every((v,pos)=>q.lines[v]===q.lines[pos]),p.slice())};
};
