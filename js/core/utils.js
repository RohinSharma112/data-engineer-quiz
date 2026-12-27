/* Small helpers and constants */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=s=>esc(s).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*(?![^<]*<\/code>)/g,(m,a)=>'<b>'+a+'</b>');
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const W={1:1,2:2,3:3}, DL={1:'Easy',2:'Medium',3:'Hard'};
const SELF=['Never used it','Heard of it','Comfortable','Strong','Could teach it'];
const TYPE={mc:'Multiple choice',sql:'🧪 SQL lab',order:'🧩 Arrange',blank:'✏️ Fill the blanks',bug:'🐞 Find the bug'};
const mq=q=>window.matchMedia?matchMedia(q).matches:false;
const RM=mq('(prefers-reduced-motion: reduce)');
