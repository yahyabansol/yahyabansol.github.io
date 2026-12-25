const $ = selector => document.querySelector(selector);
const nav = $('#nav');
const menu = $('.menu');
const projectTriggers = document.querySelectorAll('.launch, [data-project="hazara"]');
const modal = $('dialog');
const all = $('.all');
const projects = [...document.querySelectorAll('.project')];

function setMenu(open) {
  nav.classList.toggle('visible',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open ? 'Close menu' : 'Open menu');
  menu.querySelector('use').setAttribute('href',open ? '#plus' : '#list');
}
menu.addEventListener('click',()=>setMenu(!nav.classList.contains('visible')));
document.addEventListener('click',e=>{ if (!menu.contains(e.target)) setMenu(false); });
document.addEventListener('focusin',e=>{if (!e.target.closest('header')) setMenu(false);});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape' && nav.classList.contains('visible')) {setMenu(false);menu.focus();}
});
matchMedia('(max-width:57rem)').addEventListener('change',()=>setMenu(false));
projectTriggers.forEach(trigger => trigger.addEventListener('click', () => modal.showModal()));
$('.close').addEventListener('click',()=>modal.close());
modal.addEventListener('click',e=>{
 const b = modal.getBoundingClientRect();
 if(e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) modal.close();
});
function refresh() {
 const open = projects.every(p=>p.open);
 all.querySelector('span').textContent = open ? 'Collapse all' : 'Expand all';
 all.classList.toggle('expanded',open);
}
all.addEventListener('click',()=>{
 const open = !projects.every(p=>p.open);
 projects.forEach(p=>p.open=open);
 refresh();
});
projects.forEach(p=>p.addEventListener('toggle',refresh));
const sticky = new IntersectionObserver(()=>{
 $('.bar').classList.toggle('past',$('.mainchat').getBoundingClientRect().bottom <= $('header').offsetHeight && $('#contact').getBoundingClientRect().top >= innerHeight);
},{rootMargin:'-64px 0px 0px 0px'});
sticky.observe($('.mainchat'));
sticky.observe($('#contact'));
