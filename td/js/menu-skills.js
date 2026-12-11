// Сторінка «Навички»: 5 слотів (закріплені зверху; тап — зняти), список навичок (тап — вікно покращення),
// кнопка «Взяти/Зняти» на картці. Вікно: перезарядка й сила (тривалість у Кам'яного погляду) за душі.
import {SKILLS,SKILL,skLv,skCd,skPow,pwMax,CD_MAX,skCost,skBuy} from './skill-list.js';
import {sic} from './skill-icons.js';
import {ic} from './icons.js';

export function skillsPage(root,D,save,say,onChange){
  const eq=D.skills,unit=id=>SKILL[id].kind==='dur'?' с':'%';
  const fmtPow=id=>skPow(D,id)+unit(id);
  function render(){const t=root.querySelector('.scr')?.scrollTop||0;
    root.innerHTML=`<div class="fix"><div class="panel"><h2>Навички в бою</h2><div class="srow">${eq.map((id,i)=>`<div class="sslot${id?' has':''}" data-sl="${i}">${id?sic(id):ic('flame')}</div>`).join('')}</div><p class="shint">Натисни на навичку — покращення</p></div></div>
    <div class="scr"><div class="panel"><h2>Усі навички</h2>${SKILLS.map(s=>{const on=eq.includes(s.id);return `<div class="skc${on?' on':''}" data-sk="${s.id}">${sic(s.id)}<span><b>${s.name}</b><small>${s.desc(skPow(D,s.id))} · ${skCd(D,s.id)} с</small></span><em data-eq="${s.id}">${on?'Зняти':'Взяти'}</em></div>`}).join('')}</div></div>`;root.querySelector('.scr').scrollTop=t;
    root.querySelectorAll('[data-sl]').forEach(b=>b.onclick=()=>{const i=+b.dataset.sl;if(eq[i]){eq[i]=null;save(D);render()}});
    root.querySelectorAll('[data-eq]').forEach(b=>b.onclick=ev=>{ev.stopPropagation();toggle(b.dataset.eq)});
    root.querySelectorAll('[data-sk]').forEach(b=>b.onclick=()=>openUp(b.dataset.sk));
  }
  function toggle(id){const i=eq.indexOf(id);if(i>=0)eq[i]=null;else{const f=eq.indexOf(null);if(f<0){say('Усі слоти зайняті — зніміть навичку');return false}eq[f]=id}save(D);render();return true}
  // вікно покращення
  let box=document.getElementById('skm');
  if(!box){box=document.createElement('div');box.id='skm';box.className='skm';document.body.appendChild(box);box.onclick=e=>{if(e.target===box)box.style.display='none'}}
  function row(id,kind){const L=skLv(D,id),lv=L[kind],mx=kind==='cd'?CD_MAX:pwMax(id),max=lv>=mx,c=skCost(lv),can=!max&&D.souls>=c;
    const nm=kind==='cd'?'Перезарядка':SKILL[id].kind==='dur'?'Тривалість':'Сила',ico=kind==='cd'?'bolt':SKILL[id].kind==='dur'?'stone':'sword';
    const cur=kind==='cd'?skCd(D,id)+' с':fmtPow(id),nx=kind==='cd'?skCd(D,id,lv+1)+' с':skPow(D,id,lv+1)+unit(id);
    return `<button class="upb" data-ku="${kind}" ${can?'':'disabled'}>${ic(ico)}<span>${nm} <i>${lv}/${mx}</i><small>${max?cur+' (максимум)':cur+' → '+nx}</small></span><em>${max?'MAX':ic('soul')+c}</em></button>`}
  function openUp(id){const s=SKILL[id],on=eq.includes(id);
    box.innerHTML=`<div class="skw panel"><button class="skx">✕</button><div class="skh">${sic(id)}<div><b>${s.name}</b><small>${s.desc(skPow(D,id))}</small></div></div>
      <div class="sksouls">${ic('soul')} ${D.souls}</div>${row(id,'cd')}${row(id,'pw')}<button class="skeq${on?' on':''}">${on?'Зняти зі слоту':'Поставити в слот'}</button></div>`;
    box.style.display='flex';
    box.querySelector('.skx').onclick=()=>box.style.display='none';
    box.querySelector('.skeq').onclick=()=>{if(toggle(id))openUp(id)};
    box.querySelectorAll('[data-ku]').forEach(b=>b.onclick=()=>{if(skBuy(D,id,b.dataset.ku)){save(D);onChange();render();openUp(id)}})}
  render();
}
