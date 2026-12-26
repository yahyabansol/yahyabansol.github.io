const find = s => document.querySelector(s);
const names = new Map([['three','Interactive 3D'],['video','AI Video Pipeline'],['lesson','OOPVerse'],['menu','Hazara Bites']]);
const route = location.hash.slice(1);
const demo = names.has(route) ? route : 'video';
find('#'+demo).hidden = false;
document.title = names.get(demo)+' · Interactive preview';
find('#ask').href += '?text='+encodeURIComponent('Hi Yahya, I tried the '+names.get(demo)+' demo. Can we discuss a similar project?');
window.addEventListener('hashchange',()=>location.reload());

if (demo === 'video') {
  const brief=find('#brief'), copy=find('#copy'), request=find('#request');
  function render() {
    copy.disabled=!brief.value.trim();
    copy.textContent='Copy JSON';
    request.textContent=copy.disabled?'Describe a scene to preview the request.':JSON.stringify({
      model:find('#model').value, promptText:brief.value.trim(), duration:Number(find('#duration').value), ratio:'720:1280'
    }, null, 2);
  }
  find('#video').addEventListener('input',render);
  copy.onclick=async()=>{
    try{await navigator.clipboard.writeText(request.textContent);copy.textContent='Copied'}
    catch{const r=document.createRange();r.selectNodeContents(request);getSelection().removeAllRanges();getSelection().addRange(r);copy.textContent='Select & copy'}
  };
  render();
}
if (demo === 'lesson') {
  const feedback=['This declares a reference. It doesn’t create a car yet. Try again.','Correct! new Car() creates an object and assigns its reference to car.','This stores the text “Car” in a string. Try again.'];
  const choices=[...document.querySelectorAll('#choices button')];
  choices.forEach((el,i)=>el.onclick=()=>{
    choices.forEach(btn=>btn.setAttribute('aria-pressed',String(btn===el)));
    find('#result').textContent=feedback[i];
  });
}
if (demo === 'menu') {
  const dishes=['Chicken Biryani','Chicken Karahi','Seekh Kebab'], qty=dishes.map(()=>0);
  const review=find('#review');
  let reviewing=false;
  const rows=dishes.map((dish,i)=>{
    const row=document.createElement('div');
    row.className='item';
    row.innerHTML='<span>'+dish+'</span><button aria-label="Remove '+dish+'">−</button><output></output><button aria-label="Add '+dish+'">+</button>';
    row.querySelectorAll('button').forEach((el,j)=>el.onclick=()=>{qty[i]+=j?1:-1;render()});
    find('#items').append(row);
    return row;
  });
  function render() {
    const total=qty.reduce((a,b)=>a+b,0);
    rows.forEach((row,i)=>{
      row.hidden=reviewing&&!qty[i];
      row.querySelector('output').textContent=qty[i];
      row.querySelectorAll('button').forEach((btn,j)=>{btn.hidden=reviewing;btn.disabled=j?qty[i]>=99:!qty[i]});
    });
    find('#count').textContent=total+(total===1?' item':' items')+(reviewing?' · Demo only':'');
    review.disabled=!total;
    review.textContent=reviewing?'Edit order':'Review order';
  }
  review.onclick=()=>{reviewing=!reviewing;render()};
  render();
}
if (demo === 'three') {
  // Canvas projection of the original scene's spherical particle shell and palette.
  const canvas=find('canvas'), ctx=canvas.getContext('2d'), play=find('#play');
  const palette=['#5b3df5','#b985ff','#ff7eb6','#ff9f6e','#ffd66e','#6ee7d6'];
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let yaw=.2,pitch=.1,time=0,previous=0,drag=null,ripple=null,paused=reduced,frame=0;
  const points=Array.from({length:1500},(_,i)=>{
    const y=1-2*(i+.5)/1500, r=140+Math.random()**2*155, d=r*Math.sqrt(1-y*y);
    return [Math.sin(i*2.4)*d,y*r,Math.cos(i*2.4)*d,palette[i%6],.48+Math.random()**4*1.8];
  });
  function draw(now){
    const dt=Math.min(.05,(now-previous)/1000);previous=now;
    if(!paused&&!drag){time+=dt;yaw+=dt*.17}
    const cy=Math.cos(yaw),sy=Math.sin(yaw),cx=Math.cos(pitch),sx=Math.sin(pitch);
    const wave=ripple?(now-ripple.t)*.52:0;
    if(wave>900)ripple=null;
    ctx.fillStyle='#090817';ctx.fillRect(-320,-286,640,572);
    const glow=ctx.createRadialGradient(0,0,80,0,0,290);
    glow.addColorStop(0,'#532384a8');glow.addColorStop(1,'#17153900');ctx.fillStyle=glow;ctx.fillRect(-320,-286,640,572);
    const orb=ctx.createRadialGradient(35*Math.sin(time*.7+yaw),-55,5,0,0,102);
    ['#fff2bd','#ff916e','#fb74bf','#6026dd','#201267','#a59aff'].forEach((c,i)=>orb.addColorStop([0,.2,.44,.74,.94,1][i],c));
    ctx.fillStyle=orb;ctx.beginPath();ctx.arc(0,0,102,0,Math.PI*2);ctx.fill();
    for(const [a,b,c,tint,size] of points){
      const tx=a*cy+c*sy,tz=c*cy-a*sy,ty=b*cx-tz*sx,z=b*sx+tz*cx,k=670/(700-z);
      let x=tx*k,y=ty*k;
      if(z<0 && x*x+y*y<10404)continue;
      let light=0;
      if(ripple){
        const dx=x-ripple.x,dy=y-ripple.y,dist=Math.hypot(dx,dy)||1;
        light=Math.max(0,1-Math.abs(dist-wave)/42);
        x+=dx/dist*light*22;y+=dy/dist*light*22;
      }
      ctx.globalAlpha=Math.min(1,.64+z/720+light);
      ctx.fillStyle=tint;ctx.beginPath();ctx.arc(x,y,k*(size+light*3),0,Math.PI*2);ctx.fill();
    }
    if(ripple){
      ctx.globalAlpha=Math.max(0,1-wave/900);
      ctx.strokeStyle='#ffd6f5';ctx.beginPath();ctx.arc(ripple.x,ripple.y,wave,0,Math.PI*2);ctx.stroke();
    }
    ctx.globalAlpha=1;frame=0;
    if(!paused||ripple)animate();
  }
  function animate(){if(!frame)frame=requestAnimationFrame(draw)}
  function pulse(x=0,y=0){ripple={x,y,t:performance.now()};animate()}
  const resize=new ResizeObserver(()=>{
    const w=Math.min(1500,Math.round(canvas.clientWidth*devicePixelRatio));
    canvas.width=w;canvas.height=Math.round(w/1.12);
    ctx.setTransform(w/640,0,0,w/640,w/2,canvas.height/2);animate();
  });
  resize.observe(canvas);
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,yaw,pitch}};
  canvas.onpointermove=e=>{if(drag){yaw=drag.yaw+(e.clientX-drag.x)*.009;pitch=drag.pitch+(e.clientY-drag.y)*.009;animate()}};
  canvas.onpointerup=e=>{
    if(drag&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6){
      const b=canvas.getBoundingClientRect();pulse((e.clientX-b.left-b.width/2)*640/b.width,(e.clientY-b.top-b.height/2)*640/b.width);
    }
    drag=null;
  };
  canvas.onlostpointercapture=()=>drag=null;
  canvas.onkeydown=e=>{
    if(e.key===' ')pulse();
    else if(e.key==='ArrowLeft'||e.key==='ArrowRight')yaw+=e.key==='ArrowLeft'?-.15:.15;
    else if(e.key==='ArrowDown'||e.key==='ArrowUp')pitch+=e.key==='ArrowUp'?-.15:.15;
    else return;
    e.preventDefault();animate();
  };
  find('#wave').onclick=()=>pulse();
  function toggle(){play.textContent=paused?'Play':'Pause';animate()}
  play.onclick=()=>{paused=!paused;toggle()};toggle();
}
