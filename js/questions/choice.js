/* Multiple choice */
BODY.mc=(q,i,locked)=>{const a=run.ans[i];return q.idx.map((oi,k)=>{
  let cls='',mk='';
  if(locked){if(oi===0){cls='right';mk='✔'}else if(a.given===oi){cls='wrong';mk='✘'}else cls='dim'}else if(a&&a.given===oi)cls='sel';
  return `<button class="opt ${cls}" style="--i:${k}" data-o="${oi}" aria-pressed="${!!a&&a.given===oi}" ${locked?'disabled':''}><span class="k">${'ABCD'[k]}</span><span class="tx">${fmt(q.o[oi])}</span><span class="mk">${mk}</span></button>`}).join('')};
BIND.mc=(q,i)=>{$('#body').onclick=e=>{const b=e.target.closest('.opt');if(b&&!b.disabled)submit(i,+b.dataset.o===0,+b.dataset.o)}};
