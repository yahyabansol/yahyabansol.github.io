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

// The Problem Index owns the names, status badges, screenshots and destinations.
function setupShowcase() {
  const reel = $('.featured');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const slides = [
    ['hazara', 'Ordering · UI mockup'],
    ['hub', 'Student dashboard', '#927d50'],
    ['royal', 'Venue bookings', '#38675e'],
    ['three', 'Interactive 3D demo', '#211645'],
    ['lcs', 'Café ordering', '#8c6755'],
    ['video', 'AI video · Dry run', '#59604b'],
    ['school', 'School admissions', '#426993'],
    ['oop', 'Java quiz · Sample', '#604788'],
    ['qissa', 'Digital menu', '#886043']
  ].map(([id, caption, light]) => {
    const row = $('#work-'+id);
    const marker = document.createElement('i');
    $('.sequence').append(marker);
    return {
      id, caption, light, row, marker, title:row.querySelector('.client').textContent,
      kind:row.querySelector('.kind').textContent,
      href:row.querySelector('.visit').href,
      src:row.querySelector('.shot img').src
    };
  });
  const controls = $('.reel-controls'), toggle = $('.rotation');
  const name = $('.project-name'), preview = $('.live-link'), enlarge = $('.launch');
  let current = 0, timer, onScreen = false, hovering = false, paused = reduced.matches;
  slides[0].stage = $('.stage');

  // Create a screen on demand. Warm up only the next project.
  function prepare(slide) {
    if (slide.stage) return;
    const stage = document.createElement('div');
    stage.className = "stage screen"+(slide.id==="three"?" orbit":"");
    stage.style.setProperty("--light",slide.light);
    stage.setAttribute('aria-hidden','true');
    const image = new Image();
    image.alt = '';
    image.src = slide.src;
    stage.append(image);
    reel.insertBefore(stage, $('.feat-content'));
    slide.stage = stage;
  }
  function schedule() {
    clearTimeout(timer);
    if (!paused && onScreen && !hovering && !document.hidden && !modal.open) {
      timer = setTimeout(()=>show(current+1), 7000);
    }
  }
  function setPaused(value) {
    paused = value;
    name.setAttribute('aria-live', paused ? 'polite' : 'off');
    const label = paused ? 'Play slideshow' : 'Pause slideshow';
    toggle.setAttribute('aria-label',label);
    toggle.title = label;
    toggle.querySelector('path').setAttribute('d',paused?'M7 5v14l11-7Z':'M8 5v14M16 5v14');
    schedule();
  }
  function show(index) {
    const previous = slides[current];
    current = (index+slides.length)%slides.length;
    const slide = slides[current];
    prepare(slide);
    previous.stage.classList.remove('visible');
    previous.marker.classList.remove('current');
    slide.stage.classList.add('visible');
    slide.marker.classList.add('current');
    $('.featured .tag').textContent = slide.kind;
    name.className = 'project-name'+(slide.title.length>18?' long':slide.title.length>14?' medium':'');
    $('#feature-name').textContent = slide.title;
    name.querySelector('p').textContent = slide.caption;
    preview.href = slide.href;
    preview.setAttribute('aria-label','Live preview of '+slide.title+' — '+slide.caption);
    enlarge.setAttribute('aria-label','Enlarge '+slide.title+' screenshot');
    if (slide !== previous && !reduced.matches) {
      name.animate([{opacity:0,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],
        {duration:370,easing:'ease-out'});
    }
    prepare(slides[(current+1)%slides.length]);
    schedule();
  }
  function step(direction) {
    setPaused(true);
    show(current+direction);
  }
  controls.hidden = false;
  $('.back').onclick = ()=>step(-1);
  $('.forward').onclick = ()=>step(1);
  toggle.onclick = ()=>{
    hovering = false;
    setPaused(!paused);
  };
  enlarge.onclick = ()=>{
    setPaused(true);
    displayProject(projects.indexOf(slides[current].row));
  };
  preview.addEventListener('click',()=>setPaused(true));
  reel.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight') {
      e.preventDefault();
      step(e.key==='ArrowLeft'?-1:1);
    }
  });
  reel.addEventListener('focusin',e=>{
    if(e.target.matches(':focus-visible')) setPaused(true);
  });
  reel.addEventListener('pointerenter',e=>{
    if(e.pointerType==='mouse'){hovering=true;schedule()}
  });
  reel.addEventListener('pointerleave',()=>{hovering=false;schedule()});

  let start, swiped = false;
  reel.addEventListener('pointerdown',e=>{
    swiped=false;
    if(!e.isPrimary || e.button!==0 || e.target!==enlarge) return;
    start={x:e.clientX,y:e.clientY};
    enlarge.setPointerCapture(e.pointerId);
    clearTimeout(timer);
  });
  reel.addEventListener('pointerup',e=>{
    if(!start || !e.isPrimary) return;
    const dx=e.clientX-start.x, dy=e.clientY-start.y;
    start=null;
    if(Math.abs(dx)>36 && Math.abs(dx)>Math.abs(dy)*1.35) {
      swiped=true;
      step(dx<0?1:-1);
    } else schedule();
  });
  reel.addEventListener('pointercancel',()=>{start=null;schedule()});
  reel.addEventListener('click',e=>{
    if(swiped && e.detail>0){e.preventDefault();e.stopPropagation()}
    swiped=false;
  },true);
  document.addEventListener('visibilitychange',schedule);
  reduced.addEventListener('change',()=>setPaused(true));
  new MutationObserver(schedule).observe(modal,{attributes:true,attributeFilter:['open']});
  new IntersectionObserver(([entry])=>{
    onScreen=entry.intersectionRatio>=.5;
    schedule();
  },{threshold:[0,.5]}).observe(reel);
  setPaused(paused);
  show(0);
}
setupShowcase();
