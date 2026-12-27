/* ---------------- chrome ---------------- */
const THEME='quiz.theme';
let theme=(()=>{try{return localStorage.getItem(THEME)}catch(e){return null}})()||(mq('(prefers-color-scheme: dark)')?'dark':'light');
document.body.insertAdjacentHTML('afterbegin',`<header class="top"><div>
  <span class="logo" id="logo" aria-hidden="true">🎯</span><b id="bar">Data Engineering Quiz Hub</b>
  <button class="btn ghost sm" id="homeBtn">🏠 Home</button><button class="btn ghost sm" id="theme"></button></div></header>
  <dialog id="dlg" class="ask"><h2 id="dlgT"></h2><p class="muted" id="dlgM"></p>
  <div class="row" style="justify-content:flex-end;margin-top:18px"><button class="btn sec" id="dlgNo">Cancel</button><button class="btn" id="dlgOk"></button></div></dialog>
  <dialog id="sheet" class="themed" aria-label="Subject setup"></dialog><dialog id="party" class="themed" aria-label="Perfect score"></dialog>`);
function applyTheme(){document.documentElement.dataset.theme=theme;$('#theme').textContent=theme==='dark'?'☀️ Light':'🌙 Dark'}
$('#theme').onclick=()=>{theme=theme==='dark'?'light':'dark';try{localStorage.setItem(THEME,theme)}catch(e){}applyTheme()};
applyTheme();
function ask(title,msg,ok,cb){
  const d=$('#dlg');$('#dlgT').textContent=title;$('#dlgM').textContent=msg;$('#dlgOk').textContent=ok;
  $('#dlgNo').onclick=()=>d.close();$('#dlgOk').onclick=()=>{d.close();cb()};d.showModal();
}
function skin(hue,icon,title){document.documentElement.style.setProperty('--h',hue);$('#logo').textContent=icon;$('#bar').innerHTML=title}
$('#homeBtn').onclick=()=>{
  if(run&&!run.done)ask('Leave this test?','Your progress on this attempt will be lost.','Leave',()=>home('subjects'));
  else home('subjects');
};
