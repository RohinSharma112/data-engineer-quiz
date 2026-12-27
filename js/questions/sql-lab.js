/* ----- SQL lab: real queries in SQLite (sql.js), loaded on first use ----- */
const CDN='https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.10.3/';
const SRI='sha512-f4bgk3aqQ6nrGVs1Aw0R9kH598VsHnz+xXmRa3kv0wu+WhVp/58fExWhUnYyOyT9R1xA+ILShDUeMBg5hC7CmA==';
let sqlP=null;
function loadSQL(){
  if(sqlP)return sqlP;
  sqlP=new Promise((res,rej)=>{
    const tag=document.createElement('script');tag.src=CDN+'sql-wasm.min.js';tag.integrity=SRI;tag.crossOrigin='anonymous';
    tag.onload=()=>window.initSqlJs({locateFile:f=>CDN+f}).then(res,rej);
    tag.onerror=()=>{tag.remove();rej(new Error('The SQL engine could not be downloaded.'))};
    document.head.appendChild(tag);
  }).catch(e=>{sqlP=null;throw e});
  return sqlP;
}
function runSQL(SQL,sql){
  const db=new SQL.Database();
  try{
    db.run(SEED);let out={cols:[],rows:[]};
    for(const stmt of db.iterateStatements(sql)){
      const cols=stmt.getColumnNames(),rows=[];
      while(stmt.step()){rows.push(stmt.get());if(rows.length>=500)break}
      if(cols.length)out={cols,rows};
    }
    return out;
  }finally{db.close()}
}
const sameResult=(a,b,ordered)=>{
  if(a.cols.length!==b.cols.length||a.rows.length!==b.rows.length)return false;
  const f=r=>JSON.stringify(r.map(v=>typeof v==='number'?Math.round(v*1e6)/1e6:v));
  const x=a.rows.map(f),y=b.rows.map(f);if(!ordered){x.sort();y.sort()}
  return x.every((v,k)=>v===y[k]);
};
const grid=r=>r.cols.length?`<div class="tablewrap"><table class="grid"><tr>${r.cols.map(c=>`<th>${esc(c)}</th>`).join('')}</tr>${r.rows.slice(0,50).map(row=>`<tr>${row.map(v=>`<td>${v===null?'<i class="muted">NULL</i>':esc(v)}</td>`).join('')}</tr>`).join('')}</table></div><div class="muted small">${r.rows.length} row${r.rows.length===1?'':'s'}</div>`:'<p class="muted small">The statement ran and returned no result set.</p>';
const tablesFor=q=>Object.keys(SCHEMA).filter(t=>new RegExp('\\b'+t+'\\b').test(q.solution));
BODY.sql=(q,i,locked)=>{
  const d=run.draft[i]||(run.draft[i]={sql:'',out:''});
  return `<div class="schema">${tablesFor(q).map(t=>`<button type="button" class="tbl" data-tbl="${t}" title="Preview rows"><b>${t}</b><span>${SCHEMA[t].join(', ')}</span></button>`).join('')}</div>
    <div id="preview"></div>
    <textarea id="sql" rows="8" spellcheck="false" autocapitalize="off" aria-label="Your SQL query" placeholder="-- Write your query here. Ctrl+Enter runs it." ${locked?'readonly':''}>${esc(d.sql)}</textarea>
    <div class="row" style="margin-top:8px"><button class="btn sec" id="runq">▶ Run</button>
      ${locked?'':`<button class="btn" id="check">${run.instant?'Check answer':run.ans[i]?'Update answer':'Save answer'}</button>`}
      ${q.hint&&run.instant&&!locked?`<details class="hintbox"><summary>💡 Hint</summary><span>${esc(q.hint)}</span></details>`:''}</div>
    <div id="out" aria-live="polite">${d.out}</div>
    ${locked?`<div class="lbl" style="margin-top:12px">Model solution</div><pre><code>${esc(q.solution)}</code></pre>`:''}`};
BIND.sql=(q,i,locked)=>{
  const me=run,d=run.draft[i],ta=$('#sql');
  const here=()=>run===me&&run.i===i&&$('#sql');
  const show=html=>{d.out=html;if(here())$('#out').innerHTML=html};
  const offline=err=>{
    if(!here())return;
    $('#out').innerHTML=`<div class="note">${esc(err.message)} Running SQL needs an internet connection the first time. You can compare your query with the model answer instead.
      <div class="row" style="margin-top:8px"><button class="btn sec sm" id="peek">Show model answer</button></div><div id="self"></div></div>`;
    $('#peek').onclick=()=>{$('#self').innerHTML=`<pre><code>${esc(q.solution)}</code></pre>${locked?'':'<div class="row"><button class="btn sm" id="got">I got it right</button><button class="btn sec sm" id="miss">I missed it</button></div>'}`;
      if(!locked){$('#got').onclick=()=>submit(i,true,ta.value);$('#miss').onclick=()=>submit(i,false,ta.value)}};
  };
  const exec=async grade=>{
    const sql=ta.value.trim();if(!sql){toast('Write a query first');return}
    show('<p class="muted small">Running…</p>');
    let SQL;try{SQL=await loadSQL()}catch(e){offline(e);return}
    let res,error=null;try{res=runSQL(SQL,sql)}catch(e){error=e.message}
    if(error){show(`<div class="sqlerr">⚠️ ${esc(error)}</div>`);anim(here(),[{translate:'-8px'},{translate:'8px'},{translate:'0'}],{duration:250});return}
    show(grid(res));
    if(grade&&here())submit(i,sameResult(res,runSQL(SQL,q.solution),q.ordered),ta.value);
  };
  ta.oninput=()=>d.sql=ta.value;
  ta.onkeydown=e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();e.stopPropagation();exec(false)}};
  $('#runq').onclick=()=>exec(false);
  if(!locked)$('#check').onclick=()=>exec(true);
  $('.schema').onclick=async e=>{const b=e.target.closest('.tbl');if(!b)return;const name=b.dataset.tbl,p=$('#preview');
    if(p.dataset.t===name){p.innerHTML='';delete p.dataset.t;return}
    p.dataset.t=name;p.innerHTML='<p class="muted small">Loading…</p>';
    try{const SQL=await loadSQL();if(here())p.innerHTML=grid(runSQL(SQL,'SELECT * FROM '+name))}
    catch(err){if(here())p.innerHTML=`<p class="muted small">${esc(err.message)} Columns: ${SCHEMA[name].join(', ')}.</p>`}};
};
