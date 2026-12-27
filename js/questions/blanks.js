/* Fill the blanks */
const normal=(v,ci)=>{let t=String(v).trim().replace(/\s+/g,' ').replace(/\s*([^\w\s])\s*/g,'$1').replace(/'/g,'"').replace(/;$/,'');return ci?t.toLowerCase():t};
const blankOk=(q,k,v)=>q.a[k].some(x=>normal(x,q.ci)===normal(v,q.ci));
BODY.blank=(q,i,locked)=>{
  const vals=run.draft[i]||(run.draft[i]=q.a.map(()=>''));
  const parts=q.code.split('___');
  return `<pre class="blanks"><code>${parts.map((p,k)=>esc(p)+(k<parts.length-1?`<input data-b="${k}" value="${esc(vals[k])}" size="${Math.max(8,vals[k].length+1,q.a[k][0].length+2)}" aria-label="Blank ${k+1}" autocomplete="off" autocapitalize="off" spellcheck="false" class="${locked?(blankOk(q,k,vals[k])?'blank-ok':'blank-no'):''}" ${locked?'disabled':''}>`:'')).join('')}</code></pre>
    ${locked?`<p class="small">Answer: ${q.a.map(x=>`<code>${esc(x[0])}</code>`).join(' · ')}</p>`
      :`<button class="btn" id="check">${run.instant?'Check answer':run.ans[i]?'Update answer':'Save answer'}</button>`}`};
BIND.blank=(q,i,locked)=>{
  if(locked)return;
  const check=()=>{const vals=run.draft[i];if(vals.some(v=>!v.trim())){toast('Fill every blank first');return}
    submit(i,vals.every((v,k)=>blankOk(q,k,v)),vals.slice())};
  $$('#body input').forEach(inp=>{
    inp.oninput=()=>{run.draft[i][+inp.dataset.b]=inp.value;inp.size=Math.max(inp.size,inp.value.length+1)};
    inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();e.stopPropagation();check()}};
  });
  $('#check').onclick=check;
};
