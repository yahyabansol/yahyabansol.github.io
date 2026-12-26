// Weather particles, skyline and the optional soundscape.
const sky=document.querySelector('#weather'), ctx=sky.getContext('2d');
const rnd=Math.random;
const motes=Array.from({length:200},()=>[rnd(),rnd(),rnd()]);
let last=0,elapsed=0,fx=0;
function fit(){
  const scale=Math.min(1.25,devicePixelRatio,1400/sky.clientWidth);
  sky.width=sky.clientWidth*scale;sky.height=sky.clientHeight*scale;
  paint(performance.now(),true);
}
function rooftop(t,w,h){
  const bg=ctx.createLinearGradient(0,0,0,h);
  ['#030811','#0f3046','#dd8150','#141d29'].forEach((c,i)=>bg.addColorStop([0,.38,.65,1][i],c));
  ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
  const radius=Math.min(w,h)*.054;
  ctx.save();ctx.shadowBlur=radius;ctx.shadowColor='#ffc378';ctx.fillStyle='#ffdc9c';ctx.beginPath();ctx.arc(w*.71,h*.43,radius,0,7);ctx.fill();ctx.restore();
  for(const [x,y,s] of motes){
    ctx.fillStyle='rgba(255,242,210,'+(.55+.35*Math.sin(t*s*2))+')';
    ctx.fillRect(x*w,y*h*.45,1+s,1+s);
  }
  for(let i=0;i<6;i++){
    ctx.fillStyle=['#5f4851','#453f50','#303748','#1a2637','#101e29','#09121c'][i];
    ctx.beginPath();ctx.moveTo(0,h);
    for(let x=0;x<=w+3;x+=2){
      const u=x/w*6+i*3;
      const y=h*(.54+i*.055+.05*Math.sin(u*2)+.021*Math.sin(u*5)+.007*Math.sin(u*20)+.003*Math.sin(u*90));
      ctx.lineTo(x,y);
    }
    ctx.lineTo(w,h);ctx.fill();
    if(i>1)for(const [x,y,s] of motes){
      const u=x*6+i*3;
      ctx.fillStyle=s>.45?'#ffba61':'#a7cce6';
      ctx.fillRect(x*w,h*(.56+i*.055+.05*Math.sin(u*2)+.021*Math.sin(u*5)+y*.09),1+s*i*.4,1+s);
    }
  }
}
function paint(now,force=false){
  if(!force&&now-last<50)return;
  elapsed+=Math.min(65,now-last);last=now;
  const t=elapsed/1000,w=sky.width,h=sky.height;
  ctx.clearRect(0,0,w,h);
  if(room==='roof'){rooftop(t,w,h);return}
  if(room==='desk'){
    ctx.save();ctx.beginPath();ctx.rect(.15*w,0,.638*w,.52*h);ctx.clip();
    ctx.lineWidth=1;ctx.strokeStyle='#9ae8ff50';ctx.beginPath();
    for(const [x,y,s] of motes){
      const v=(y+t*(.5+s*.75))%.63;
      ctx.moveTo(x*w,v*h);ctx.lineTo(x*w-1,v*h+6+s*15);
    }
    ctx.stroke();ctx.restore();
  }else{
    for(const [x,y,s] of motes){
      ctx.fillStyle='rgba(239,220,162,'+(.21+.18*Math.cos(t+x*56))+')';
      ctx.fillRect(((x+t*.006*s)%1)*w,((y+t*.025*s)%1)*h,s*2,s*2);
    }
    const glow=ctx.createRadialGradient(w*.5,h*.60,0,w*.5,h*.6,h*.23);
    glow.addColorStop(0,'rgba(110,255,245,'+(.10+.065*Math.sin(t*1.7))+')');glow.addColorStop(1,'#7bffff00');
    ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
  }
}
function refreshFX(){
  cancelAnimationFrame(fx);fit();
  if(document.body.classList.contains('still')||document.hidden||document.querySelector('dialog').open)return;
  function tick(now){paint(now);fx=requestAnimationFrame(tick)}
  fx=requestAnimationFrame(tick);
}
let sound,volume;
function clickSound(){
  if(!sound)return;
  const o=sound.createOscillator(),g=sound.createGain(),t=sound.currentTime;
  o.type='triangle';o.frequency.setValueAtTime(630,t);o.frequency.exponentialRampToValueAtTime(100,t+.09);
  g.gain.setValueAtTime(.15,t);g.gain.exponentialRampToValueAtTime(.0001,t+.13);
  o.connect(g).connect(volume);o.start();o.stop(t+.14);
}
function initSound(){
  sound=new AudioContext();volume=sound.createGain();volume.gain.value=0;volume.connect(sound.destination);
  const noise=sound.createBuffer(1,sound.sampleRate*4,sound.sampleRate);
  const samples=noise.getChannelData(0);
  for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1;
  for(const [freq,gain] of [[1800,.07],[105,.65]]){
    const n=sound.createBufferSource(),f=sound.createBiquadFilter(),g=sound.createGain();
    n.buffer=noise;n.loop=true;f.type='lowpass';f.frequency.value=freq;g.gain.value=gain;
    n.connect(f).connect(g).connect(volume);n.start();
    const lfo=sound.createOscillator(),mod=sound.createGain();lfo.frequency.value=freq===105?.074:.18;
    mod.gain.value=gain*.43;lfo.connect(mod).connect(g.gain);lfo.start();
  }
}
// Passing wheels and a low, receding horn. No audio is started before opt-in.
function train(){
  if(!sound||!playing)return;
  const start=sound.currentTime;
  for(const freq of [173,233]){
    const o=sound.createOscillator(),g=sound.createGain();
    o.type='triangle';o.frequency.value=freq;
    o.frequency.setValueAtTime(freq,start);
    o.frequency.linearRampToValueAtTime(freq*.93,start+3.3);
    g.gain.setValueAtTime(0,start);g.gain.linearRampToValueAtTime(.036,start+.65);
    g.gain.exponentialRampToValueAtTime(.0001,start+3.9);
    o.connect(g).connect(volume);o.start(start);o.stop(start+4);
  }
  for(let i=0;i<24;i++){
    const t=start+.24*Math.floor(i/2)+(i%2)*.085;
    const o=sound.createOscillator(),g=sound.createGain();
    o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(42,t+.12);
    g.gain.setValueAtTime(.063*Math.sin(.12*(i+1)),t);g.gain.exponentialRampToValueAtTime(.0001,t+.17);
    o.connect(g).connect(volume);o.start(t);o.stop(t+.18);
  }
}
