(() => {
  'use strict';
  const page=document.documentElement;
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
