const $ = selector => document.querySelector(selector);
const nav = $('#nav');
const menu = $('.menu');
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
let active = 0;
function displayProject(index) {
  active = (index + projects.length) % projects.length;
  const row = projects[active];
  const image = row.querySelector('.shot img');
  const enlarged = modal.querySelector('.large');
  enlarged.alt = image.alt;
  enlarged.src = image.src;
  modal.querySelector('.tag').textContent = row.querySelector('.kind').textContent;
  modal.querySelector('.counter').textContent = String(active+1).padStart(2,'0')+' / '+String(projects.length).padStart(2,'0');
  modal.querySelector('#dlabel').textContent = row.querySelector('.client').textContent;
  modal.querySelector('.project-links').replaceChildren(...Array.from(row.querySelector('.project-links').children, el=>el.cloneNode(true)));
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
}
$('.gallery').onclick = () => displayProject(0);
$('.launch').onclick = () => displayProject(projects.indexOf($('#work-hazara')));
projects.forEach((row,index)=>row.querySelector('.shot').onclick=()=>displayProject(index));
$('.arrows button:first-child').onclick = () => displayProject(active-1);
$('.arrows button:last-child').onclick = () => displayProject(active+1);
modal.addEventListener('keydown',e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
    e.preventDefault();
    displayProject(active+(e.key==='ArrowLeft'?-1:1));
  }
});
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

// A client can open a link straight to the gallery or to an individual case.
function openSharedWork() {
  if (location.hash === '#gallery') {
    $('#index').scrollIntoView({behavior:'instant'});
    displayProject(0);
    return;
  }
  const match = projects.find(row => '#'+row.id === location.hash);
  if (match) match.open = true;
}
modal.addEventListener('close',()=>{
  if (location.hash === '#gallery') history.replaceState(null,'','#index');
});
window.addEventListener('hashchange',openSharedWork);
openSharedWork();
