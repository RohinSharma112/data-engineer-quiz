/* Find the bug */
BODY.bug=(q,i,locked)=>{const a=run.ans[i];return `<div class="codebox">${q.lines.map((l,k)=>{
  let cls='';if(locked){if(k===q.bug)cls='right';else if(a.given===k)cls='wrong'}else if(a&&a.given===k)cls='sel';
  return `<button class="line ${cls}" data-l="${k}" ${locked?'disabled':''}><span class="ln">${k+1}</span><span>${esc(l)||'&nbsp;'}</span></button>`}).join('')}</div>
  ${locked?`<div class="lbl" style="margin-top:12px">The fix</div><pre><code>${esc(q.fix)}</code></pre>`:''}`};
BIND.bug=(q,i)=>{$('#body').onclick=e=>{const b=e.target.closest('.line');if(b&&!b.disabled)submit(i,+b.dataset.l===q.bug,+b.dataset.l)}};
