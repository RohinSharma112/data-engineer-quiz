/* ---------------- chrome ---------------- */
const THEME='quiz.theme';
let theme=(()=>{try{return localStorage.getItem(THEME)}catch(e){return null}})()||(mq('(prefers-color-scheme: dark)')?'dark':'light');
document.body.insertAdjacentHTML('afterbegin',`<header class="top"><div>
  <span class="logo" id="logo" aria-hidden="true">🎯</span><b id="bar">Data Engineering Quiz Hub</b>
  <button class="btn ghost sm" id="player" title="Switch player"></button><button class="btn ghost sm" id="homeBtn">🏠 Home</button><button class="btn ghost sm" id="theme"></button></div></header>
  <dialog id="dlg" class="ask"><h2 id="dlgT"></h2><p class="muted" id="dlgM"></p>
  <div class="row" style="justify-content:flex-end;margin-top:18px"><button class="btn sec" id="dlgNo">Cancel</button><button class="btn" id="dlgOk"></button></div></dialog>
  <dialog id="who" class="ask" aria-labelledby="whoT"><form id="whoForm"><h2 id="whoT"></h2><p class="muted small">Your history is saved under this name. Use 👤 at the top to switch person.</p>
  <input id="whoName" class="field" maxlength="30" autocomplete="off" placeholder="Enter your name" aria-label="Your name">
  <div class="row" id="whoList" style="margin-top:10px"></div>
  <div class="row" style="justify-content:flex-end;margin-top:18px"><button type="button" class="btn sec" id="whoNo">Cancel</button><button class="btn" id="whoOk"></button></div></form></dialog>
  <dialog id="sheet" class="themed" aria-label="Subject setup"></dialog><dialog id="party" class="themed" aria-label="Perfect score"></dialog>`);
function applyTheme(){document.documentElement.dataset.theme=theme;$('#theme').textContent=theme==='dark'?'☀️ Light':'🌙 Dark'}
$('#theme').onclick=()=>{theme=theme==='dark'?'light':'dark';try{localStorage.setItem(THEME,theme)}catch(e){}applyTheme()};
applyTheme();
function ask(title,msg,ok,cb){
  const d=$('#dlg');$('#dlgT').textContent=title;$('#dlgM').textContent=msg;$('#dlgOk').textContent=ok;
  $('#dlgNo').onclick=()=>d.close();$('#dlgOk').onclick=()=>{d.close();cb()};d.showModal();
}
/* ---------------- player name ---------------- */
function paintPlayer(){$('#player').textContent='👤 '+(player||'Set name')}
function setPlayer(name){
  player=players().find(p=>p.toLowerCase()===name.toLowerCase())||name;   /* "sam" and "Sam" are one person */
  try{localStorage.setItem(USER,player)}catch(e){}
  histUser=player;paintPlayer();
}
function askName(title,ok,cb){
  const d=$('#who'),input=$('#whoName');
  const done=name=>{name=name.trim().replace(/\s+/g,' ');if(!name){input.value='';input.focus();return}d.close();setPlayer(name);cb()};
  $('#whoT').textContent=title;$('#whoOk').textContent=ok;input.value=player;
  const names=players();
  $('#whoList').innerHTML=names.map(n=>`<button type="button" class="pill">${esc(n)}</button>`).join('');
  $$('#whoList button').forEach((b,k)=>b.onclick=()=>done(names[k]));
  $('#whoForm').onsubmit=e=>{e.preventDefault();done(input.value)};
  $('#whoNo').onclick=()=>d.close();
  d.showModal();input.select();
}
$('#player').onclick=()=>{
  if(run&&!run.done)toast('Finish or quit this quiz to switch player');
  else askName('Switch player','Continue',()=>home());
};
paintPlayer();
function skin(hue,icon,title){document.documentElement.style.setProperty('--h',hue);$('#logo').textContent=icon;$('#bar').innerHTML=title}
$('#homeBtn').onclick=()=>{
  if(run&&!run.done)ask('Leave this test?','Your progress on this attempt will be lost.','Leave',()=>home('subjects'));
  else home('subjects');
};
