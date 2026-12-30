(() => {
  'use strict';
  const page=document.documentElement;
  // Same local event manifest as the Mini App. The printed QR never changes.
  const box=document.querySelector('#expo-event'), ledger=window.HELLO_CALENDAR;
  function showEvent(){
    if(!box||!Array.isArray(ledger?.events))return;
    const day=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Moscow',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
    const all=ledger.events.filter(e=>e&&['confirmed','listed'].includes(e.status)&&/^\d{4}-\d{2}-\d{2}$/.test(e.date)&&e.date>=day).sort((a,b)=>a.date.localeCompare(b.date));
    const e=all[0], links=box.querySelectorAll('a');
    box.querySelector('.stamp strong').textContent=e?e.date.slice(8)+'.'+e.date.slice(5,7):'ДОД';
    box.querySelector('.stamp small').textContent=e?e.date.slice(0,4):'АФИША';
    box.querySelector('h2').textContent=e?e.title:'Дни открытых дверей';
    const prettyDate=item=>new Date(item.date+'T12:00:00Z').toLocaleDateString('ru-RU',{day:'numeric',month:'long',timeZone:'UTC'});
    box.querySelector('p').textContent=e?(e.status==='listed'?'По афише колледжа. Время, место и регистрация уточняются.':e.start+' мск · '+e.location+'.')+
      (all.length>1?' Ещё в афише: '+all.slice(1).map(prettyDate).join(' и ')+'. Подробности смотри в календаре.':''):'Новых дат в HELLO пока нет. Актуальное расписание смотри в афише колледжа.';
    links[0].href=e?.source||'https://ct.mtuci.ru/dod/';
    links[0].textContent=e?.status==='confirmed'?'Страница мероприятия':'Афиша колледжа';
    links[1].href=e?'../#calendar/'+e.id:'../#calendar';
  }
  showEvent();
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)showEvent()});
  const cards=[...document.querySelectorAll('.course')];
  const selection={base:'',interest:''};
  const filters=document.querySelector('.filters');
  const results=document.querySelector('#results');
  const empty=document.querySelector('#empty');
  const get=category=>selection[category];
  function update(){
    let n=0;
    for(const c of cards){
      const on=(!get('base')||c.dataset.base.split(' ').includes(get('base')))&&(!get('interest')||c.dataset.interest===get('interest'));
      c.hidden=!on;
      if(on)n++;
    }
    for(const button of filters.querySelectorAll('[data-filter]')){
      button.setAttribute('aria-pressed',String(button.dataset.value===get(button.dataset.filter)));
    }
    results.textContent=n===8?'Показаны все 8 направлений':'Найдено: '+n+' из 8';
    empty.hidden=n>0;
  }
  filters.addEventListener('click',ev=>{
    const button=ev.target.closest('button[data-filter]');
    if(!button||!Object.prototype.hasOwnProperty.call(selection,button.dataset.filter))return;
    if(button.dataset.filter==='base')selection.base=button.dataset.value;
    else selection.interest=button.dataset.value;
    update();
  });
  document.querySelectorAll('[data-reset]').forEach(b=>b.addEventListener('click',()=>{selection.interest=selection.base='';update();filters.querySelector('[data-filter="base"]').focus()}));
  page.classList.add('js');
  update();
})();
