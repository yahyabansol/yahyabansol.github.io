'use strict';
const $=s=>document.querySelector(s), body=document.body, panel=$('dialog'), content=$('.body');
let room='station', hideToast,stopGame, activeProject=0;
const routes=['desk','lab','terminal'];
const names={station:'The Underground',desk:'Midnight desk',lab:'Project lab',terminal:'Terminal',roof:'The rooftop'};
const seen=new Set();
try {for(const key of routes)if(sessionStorage.getItem('bansol-'+key))seen.add(key)}catch{}
const pages=[
  ['Curiosity','I have to try it.','When I see something new, I wonder how it works. Then I want to see if I can do it myself. That’s my favourite part of discovering something.'],
  ['The experiment','What happens if…','I like the moment just before I try an idea. I’m taking a risk. I have a guess about what will happen, and in a second I’ll find out where I was right and where I was wrong.'],
  ['Bansol','Who can use this?','I love seeing the result of an experiment. But the part I want to take further is making something that helps somebody else. For Hazara Bites, that meant building a way to order from a phone.','Problems in. Systems out.']
];
const projects=[
  [
    "royal",
    "Royal Palace Marquee",
    "Demo",
    "Guests explore the venue, choose an event type and send their preferred date to the team.",
    "https://royal-palace-marquee-lovat.vercel.app/",
    "Live preview"
  ],
  [
    "hub",
    "Gen Z Student Hub",
    "Client",
    "One dashboard brings together focus timers, study aids and quick games. Try the Pomodoro timer.",
    "https://gen-z-student-hub.vercel.app/",
    "Live preview"
  ],
  [
    "three",
    "Interactive 3D",
    "Demo",
    "Drag to rotate a field of particles or tap to send a ripple through it. Try the lightweight Canvas version.",
    "/portfolio/demo.html#three",
    "Try 3D demo"
  ],
  [
    "hazara",
    "Hazara Bites",
    "Paid client",
    "I built a mobile ordering site for Hazara Bites in Abbottabad. Try a sample basket without sending an order.",
    "/portfolio/demo.html#menu",
    "Try sample menu"
  ],
  [
    "video",
    "AI Video Pipeline",
    "Demo",
    "My Python tool prepares vertical clips for Reels and Shorts. Try the request builder without generating a video.",
    "/portfolio/demo.html#video",
    "Try a dry run"
  ],
  [
    "school",
    "Frontier Grammar School",
    "Demo",
    "Parents can compare programmes, check admission requirements and find the steps to enrol.",
    "https://yahyabansol.github.io/frontiergrammarschool.github.io/",
    "Live preview"
  ],
  [
    "lcs",
    "LCS Coffee &amp; Art",
    "Client",
    "Customers can browse drinks, choose pickup or delivery and track an order.",
    "https://lcs-coffee-and-art.vercel.app/",
    "Live preview"
  ],
  [
    "oop",
    "OOPVerse",
    "Demo",
    "Java lessons, quizzes and a progress dashboard. Try a sample question without signing in.",
    "/portfolio/demo.html#lesson",
    "Try a quiz"
  ],
  [
    "qissa",
    "Qissa Khwani",
    "Client",
    "Diners can jump straight to deals, browse popular dishes and build a basket.",
    "https://qissakhwaniabtd.netlify.app/",
    "Live preview"
  ]
];
function notice(text){
  clearTimeout(hideToast);$('#toast').textContent=text;
  hideToast=setTimeout(()=>$('#toast').textContent='',3200);
}
function stamp(id){
  if(id){
    seen.add(id);
    try{sessionStorage.setItem('bansol-'+id,'1')}catch{}
  }
  $('#passes b').innerHTML=routes.map(k=>'<i class="'+(seen.has(k)?'lit':'')+'"></i>').join('');
  $('#passes span').textContent=seen.size===3?'Rooftop ↗':'Route map';
  $('#passes').setAttribute('aria-label',seen.size===3?'Open rooftop':'Route map, '+seen.size+' of 3 stops');
}
function addButton(parent,label,action,cls=''){
  const b=document.createElement('button');b.textContent=label;b.className=cls;
  b.onclick=action;parent.append(b);return b;
}
function actions(list){
  const box=document.createElement('div');box.className='actions';content.append(box);
  for(const [label,fn] of list){
    if(typeof fn==='string'){
      const a=document.createElement('a');a.textContent=label;a.href=fn;
      if(!fn.startsWith('/#')){a.target='_blank';a.rel='noopener noreferrer'}
      box.append(a);
    }else addButton(box,label,fn);
  }
}
function cleanup(){if(stopGame){stopGame();stopGame=null}}
function openWindow(title,html,cls=''){
  cleanup();panel.className=cls;panel.style.transform='';$('.titlebar strong').textContent=title;
  content.innerHTML=html;
  if(!panel.open)panel.showModal();
  panel.scrollTop=0;$('#close').focus({preventScroll:true});
}
$('#close').onclick=()=>panel.close();
panel.addEventListener('close',()=>{if(!panel.open){cleanup();if(seen.size===3&&room!=='roof')notice('Rooftop unlocked  ·  Open it below')}});
panel.addEventListener('click',e=>{
  const r=panel.getBoundingClientRect();
  if(e.target===panel&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))panel.close();
});
const titlebar=$('.titlebar');
let drag;
titlebar.onpointerdown=e=>{
  if(e.target.closest('button')||innerWidth<800)return;
  const r=panel.getBoundingClientRect();
  drag=[e.clientX-r.left,e.clientY-r.top];titlebar.setPointerCapture(e.pointerId)
};
titlebar.onpointermove=e=>{
  if(!drag)return;
  const a=(innerWidth-panel.offsetWidth)/2,b=(innerHeight-panel.offsetHeight)/2;
  panel.style.transform='translate('+Math.max(-a,Math.min(a,e.clientX-drag[0]-a))+'px,'+Math.max(-b,Math.min(b,e.clientY-drag[1]-b))+'px)';
};
titlebar.onlostpointercapture=()=>drag=null;
window.addEventListener('resize',()=>panel.style.transform='');
function map(){
  openWindow('Night line / 03 stops','<h2>Route map</h2><p>Visit the desk, lab and terminal to unlock the rooftop.</p>');
  for(const id of [...routes,'roof']){
    const b=addButton(content,names[id],()=>go(id),'route');
    b.innerHTML+='<small>'+(id==='roof'?(seen.size===3?'Unlocked ↗':'Locked'):seen.has(id)?'Visited ✓':'Explore →')+'</small>';
    b.disabled=id==='roof'&&seen.size!==3;
  }
}
function notebook(i=0){
  const [label,title,copy,quote]=pages[i];
  openWindow('Field notes / 0'+(i+1)+' of 03','<div class="number">'+label+'</div><h2>'+title+'</h2><p>'+copy+'</p>'+(quote?'<p><em>'+quote+'</em></p>':''));
  const links=i===2?[['Project lab',()=>go('lab')]]:[['Turn page →',()=>notebook(i+1)]];
  if(i)links.push(['← Back',()=>notebook(i-1)]);
  actions(links);
}
function lab(i=activeProject){
  stamp('lab');
  activeProject=(i+projects.length)%projects.length;
  const [key,title,status,desc,href,label]=projects[activeProject];
  openWindow('Project lab / 0'+(activeProject+1)+' of 09','<div class="number">'+status+'</div><h2>'+title+'</h2><img class="shot" alt="'+title+' preview" src="/portfolio/shots/'+key+'.webp"><p>'+desc+'</p>');
  actions([[label+' ↗',href],['← Previous',()=>lab(activeProject-1)],['Next →',()=>lab(activeProject+1)],['All projects',shelf]]);
}
function shelf(){
  openWindow('Project directory','<h2>Choose a project.</h2>');
  projects.forEach(([id,title,status],i)=>{addButton(content,title,()=>lab(i),'route').innerHTML+='<small>'+status+' ↗</small>'});
}
function terminal(){
  stamp('terminal');
  openWindow('Bansol OS / local session','<div id="log" role="log"></div><form><span>yahya ~ $</span><input aria-label="Terminal command" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" maxlength="65"><button>Run</button></form><div class="chips"></div>','terminal');
  const log=$('#log'), input=$('input'), history=[];
  let cursor=0;
  function print(text){log.textContent+=text+'\n';log.scrollTop=log.scrollHeight}
  print('BANSOL OS   //   NIGHT SHIFT\nConnected to the station.\nType help or tap a command.\n');
  function run(cmd){
    cmd=cmd.trim().toLowerCase();if(!cmd)return;
    print('> '+cmd);history.push(cmd);cursor=history.length;input.value='';clickSound();
    switch(cmd){
      case 'help':print('whoami   story   projects   play   contact\nmap      clear   exit       roof\nHidden command hint: what falls outside the window?');break;
      case 'whoami':print('Muhammad Yahya / Founder, Bansol\nSoftware engineering student at COMSATS\nAbbottabad, Pakistan');break;
      case 'projects':return lab();
      case 'story':return notebook();
      case 'map':return map();
      case 'contact':return phone();
      case 'clear':log.textContent='';break;
      case 'exit':panel.close();break;
      case 'play':return seen.size===3?game():print('Visit all three stops to unlock the rooftop arcade.');
      case 'rain':print('Hidden file found  /  02-00.txt\n\nGhulam e Rasool (SAW)\n');break;
      case 'roof':if(seen.size===3)return go('roof');print('Still to visit: '+routes.filter(k=>!seen.has(k)).map(k=>names[k]).join(', '));break;
      default:print('Unknown command. Type help for the directory.');
    }
  }
  for(const cmd of ['help','whoami','story','projects','play','contact','roof'])addButton($('.chips'),cmd,()=>run(cmd));
  $('form').onsubmit=e=>{e.preventDefault();run(input.value)};
  input.onkeydown=e=>{if(!['ArrowUp','ArrowDown'].includes(e.key))return;e.preventDefault();cursor=Math.max(0,Math.min(history.length,cursor+(e.key==='ArrowUp'?-1:1)));input.value=history[cursor]||''};
  if(innerWidth>720)input.focus();
}
function phone(){
  openWindow('Phone / Bansol','<h2>What are you building?</h2><p>Send me a screenshot, an idea or a voice note.</p>');
  actions([['WhatsApp Yahya ↗','https://wa.me/923316265176?text=Hi%20Yahya%2C%20I%20found%20the%20Underground.%20Can%20we%20discuss%20a%20project%3F'],['Email','mailto:useorenta@gmail.com']]);
}
function father(){
  openWindow('A note beside the photograph','<h2>My father.</h2><p>When I look at this picture, I think about the struggles my father has been through.</p><p>I spend so much time thinking about what I’ll try next. Looking at him makes me stop for a moment and think about what it took for me to be here, with this laptop open and the freedom to experiment.</p><p>I want something good to come from that chance. Something that helps someone else.</p><p><em>Yahya</em></p>','letter');
  actions([['Open my notebook',()=>notebook()],['Back to the desk',()=>panel.close()]]);
}
function water(){
  openWindow('02:00 AM / A moment of quiet','<h2>A glass of water.</h2><p>Take a sip. Listen to the rain against the window. There’s a message tucked away in the terminal. Type <b>rain</b> to find it.</p>');
  actions([['Open terminal',terminal],['Back to desk',()=>panel.close()]]);
}
function letter(){
  openWindow('First light / A letter for you','<h2>Before you go.</h2><p>You followed a little arrow under a line of text just to see where it went. That curiosity is something we have in common.</p><p>Think of one small thing you’ve been wanting to try. Give it a go. If it works, show it to someone it might help.</p><p>And if you want to tell me what happened, I’d love to hear it.</p><p><em>Yahya</em></p>','letter');
  actions([['Tell me about it',phone],['Return to the view',()=>panel.close()]]);
}
function game(){
  openWindow('Arcade / Signal run','<div class="number" id="score">Signals 0 / 8</div><canvas id="game" width="600" height="300" aria-label="Move the receiver to catch eight signals"></canvas><p>Catch eight falling signals. Drag, tap a lane or use ← and →. Three misses end the run.</p>');
  const canvas=$('#game'), c=canvas.getContext('2d');
  let x=300,lane=2,y=0,points=0,miss=0,last=0,raf,done=false;
  c.fillStyle='#9df6ce';c.textAlign='center';c.font='32px Mono';c.fillText('SIGNAL RUN',300,140);c.fillRect(252,266,96,14);c.fillStyle='#ffbd61';c.fillRect(288,40,24,24);
  function move(e){const r=canvas.getBoundingClientRect();x=60+120*Math.max(0,Math.min(4,Math.floor((e.clientX-r.left)*5/r.width)))}
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);move(e)};
  canvas.onpointermove=e=>{if(e.buttons)move(e)};
  function key(e){if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();x=Math.max(60,Math.min(540,x+(e.key==='ArrowLeft'?-120:120)))}}
  function frame(now){
    if(done)return;
    y+=Math.min(50,now-last)*(0.16+points*.015);last=now;
    c.fillStyle='#04120e';c.fillRect(0,0,600,300);
    c.fillStyle='#153e32';for(let i=1;i<5;i++)c.fillRect(i*120,0,2,300);
    c.fillStyle='#9df6ce';c.fillRect(x-48,266,96,14);
    c.fillStyle='#ffbd61';c.fillRect(48+lane*120,y,24,24);
    if(y>245){
      if(x===60+lane*120){points++;clickSound()}else miss++;
      y=0;lane=(lane+1+Math.floor(Math.random()*4))%5;
      done=points>=8||miss>=3;
      $('#score').textContent='Signals '+points+' / 8   ·   Misses '+miss+' / 3';
      if(done){c.font='bold 32px DM';c.fillStyle='#fff';c.textAlign='center';c.fillText(points===8?'Signal restored':'Signal lost',300,140);return}
    }
    raf=requestAnimationFrame(frame);
  }
  window.addEventListener('keydown',key);
  stopGame=()=>{done=true;cancelAnimationFrame(raf);window.removeEventListener('keydown',key)};
  actions([['Start run',()=>{if(raf)cancelAnimationFrame(raf);points=miss=y=last=0;lane=2;x=300;done=false;$('.actions button').textContent='Restart';$('#score').textContent='Signals 0 / 8';raf=requestAnimationFrame(frame)}],['Terminal',terminal]]);
}
const destinations={
  station:[['Midnight desk',18,51,()=>go('desk')],['Project lab',50,54,()=>go('lab')],['Terminal',88,50,terminal]],
  desk:[['Notebook',23,82,()=>notebook()],['Laptop',49,65,()=>go('lab')],['Water',67,68,water],['Phone',75,87,phone],['My father',84,59,father],['Window',58,32,()=>go('roof')]],
  roof:[['Arcade',25,48,game],['Letter',50,42,letter],['Say hello',75,50,phone]]
};
const info={
  station:['Bansol / Platform 01','The Underground','Choose a stop. Visit all three to unlock the rooftop.'],
  desk:['02:00 AM / Abbottabad','Midnight desk','Open my notebook, explore the desk or look outside.'],
  roof:['All stops visited / 05:30 AM','First light','A letter, an arcade game and a city waking up below.']
};
function position(){
  const camera=$('.camera');camera.scrollLeft=(camera.scrollWidth-camera.clientWidth)/2;
  refreshFX();
}
function render(id){
  room=id;body.dataset.room=id;
  $('.coord').textContent='ABBOTTABAD  /  '+(room==='roof'?'05:30 AM':'02:00 AM');
  $('#passes span').textContent=id==='roof'||seen.size<3?'Route map':'Rooftop ↗';
  if(id==='roof')$('#passes').setAttribute('aria-label','Route map');
  if(id==='desk')stamp('desk');
  const [level,title,hint]=info[id];
  $('#level').textContent=level;$('h1').textContent=title;$('#hint').textContent=id==='desk'&&innerWidth<=600?'Swipe across the desk or tap an object.':hint;
  $('#home').textContent=id==='station'?'How to play':'← Station';
  $('#choices').replaceChildren();$('#targets').replaceChildren();
  for(const [label,x,y,action] of destinations[id]){
    const b=addButton($('#targets'),'',action,'spot');
    b.setAttribute('aria-label',label);
    b.style.left=x+'%';b.style.top=y+'%';
    b.innerHTML='<em aria-hidden="true"></em><span>'+label+'</span>';
    addButton($('#choices'),label,action);
  }
  position();
}
function go(id){
  if(id==='roof'&&seen.size!==3){map();return}
  if(panel.open && id!=='terminal')panel.close();
  if(id==='terminal'){terminal();return}
  if(id==='lab'){train();travel(()=>lab());return}
  travel(()=>render(id));
}
$('#home').onclick=()=>room==='station'?map():go('station');
$('#passes').onclick=()=>seen.size===3&&room!=='roof'?go('roof'):map();
let playing=false;
$('#audio').onclick=()=>{
  try{
    if(!sound)initSound();
    sound.resume();playing=!playing;if(playing)train();
    volume.gain.setTargetAtTime(playing?.7:0,sound.currentTime,.12);
    $('#audio').lastChild.textContent=playing?'Sound on':'Sound off';
    $('#audio').setAttribute('aria-pressed',String(playing));
  }catch{notice('Audio unavailable on this device')}
};
document.addEventListener('click',e=>{if(e.target.closest('button'))clickSound()});
document.addEventListener('visibilitychange',()=>{if(sound)document.hidden?sound.suspend():sound.resume()});
function changeMotion(still){
  body.classList.toggle('still',still);$('#motion').textContent=still?'Motion off':'Motion on';
  refreshFX();
}
$('#motion').onclick=()=>changeMotion(!body.classList.contains('still'));
motion.addEventListener('change',e=>changeMotion(e.matches));
window.addEventListener('resize',position);
stamp();render('station');changeMotion(motion.matches);
travel(()=>{},true);
new MutationObserver(refreshFX).observe(panel,{attributes:true,attributeFilter:['open']});
document.addEventListener('visibilitychange',refreshFX);
