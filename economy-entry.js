/* Add the Economy reader as a native Study notes subject without changing existing notes banks. */
(() => {
  const href=new URL('economy/',document.baseURI).href;
  const addEconomy=()=>{
    const hub=[...document.querySelectorAll('.study-hub')].find(el=>el.querySelector('h2')?.textContent.trim()==='Study notes');
    if(!hub)return;
    const grid=hub.querySelector('.study-hub-grid');if(!grid||grid.querySelector('[data-economy-module]'))return;
    const card=document.createElement('button');card.type='button';card.className='study-hub-card';card.dataset.economyModule='true';
    card.innerHTML='<span class="study-hub-num">10</span><span class="study-hub-info"><strong>Economy</strong><small>21 chapters · 500 MCQs</small></span><span class="study-hub-arrow" aria-hidden="true">→</span>';
    card.onclick=()=>location.assign(href);grid.append(card);
    const total=hub.querySelector('.study-total');if(total)total.textContent='10 subjects · 298 chapters';
    const description=hub.querySelector('.study-hub-head p');if(description)description.textContent='Read, revise and practice chapter-wise questions.';
  };
  // Preserve the dashboard, its wrappers and each existing subject's original action.
  const homeRender=renderHome;
  renderHome=function(...args){const result=homeRender.apply(this,args);addEconomy();return result};
  addEconomy();
  // Handle future dynamic home refreshes as well.
  new MutationObserver(addEconomy).observe(document.getElementById('app'),{childList:true});
})();
