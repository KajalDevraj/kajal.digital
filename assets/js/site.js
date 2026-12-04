const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');
const mobile = window.matchMedia('(max-width: 700px)');
function syncMenu(){menu.hidden=!mobile.matches;nav.hidden=mobile.matches;menu.setAttribute('aria-expanded',String(!mobile.matches));}
menu.addEventListener('click',()=>{nav.hidden=!nav.hidden;menu.setAttribute('aria-expanded',String(!nav.hidden));});
nav.addEventListener('click',e=>{if(mobile.matches&&e.target.closest('a')){nav.hidden=true;menu.setAttribute('aria-expanded','false');}});
mobile.addEventListener('change',syncMenu);syncMenu();
