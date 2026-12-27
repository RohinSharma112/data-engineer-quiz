/* Reusable HTML snippets */
function level(p,s){
  if(p>=90)return{n:'Expert',c:'var(--ok)',e:'🏆',d:s?s.cfg.expert:''};
  if(p>=75)return{n:'Advanced',c:'var(--ok)',e:'🚀',d:'Strong, production-ready knowledge with a few gaps to close.'};
  if(p>=60)return{n:'Intermediate',c:'var(--warn)',e:'📈',d:'Solid fundamentals; the harder concepts still need practice.'};
  if(p>=40)return{n:'Developing',c:'var(--warn)',e:'🌱',d:'You know the basics. Focus on the weak topics below.'};
  return{n:'Beginner',c:'var(--bad)',e:'🧭',d:'Start with the linked tutorials and practise each topic hands-on.'};
}
const topicLevel=p=>p>=80?['Strong','var(--ok)']:p>=60?['Proficient','var(--ok)']:p>=40?['Developing','var(--warn)']:['Needs work','var(--bad)'];
const links=a=>`<div class="links">${a.map(l=>`<a href="${l[1]}" target="_blank" rel="noopener">${esc(l[0])} ↗</a>`).join('')}</div>`;
const seg=(name,items,isOn)=>`<div class="seg" data-seg="${name}">${items.map(([v,l])=>`<button type="button" data-v="${v}" class="${isOn(String(v))?'on':''}" aria-pressed="${isOn(String(v))}">${l}</button>`).join('')}</div>`;
const chart=(list,hueOf)=>`<div class="chart">${list.map((h,k)=>`<div title="${h.u?esc(h.u)+' · ':''}${esc(h.d)} ·${h.n} questions · ${h.p}%"><span>${h.p}%</span><i style="height:${h.p*.82}%;--bh:${hueOf(h)};animation-delay:${k*35}ms"></i>${h.s?`<em>${h.s.cfg.icon}</em>`:''}</div>`).join('')}</div>`;
