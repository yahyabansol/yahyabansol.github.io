// The camera moves through a projected tunnel. All positions below are in metres.
const track=document.querySelector('#track'), pen=track.getContext('2d');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let ride=0;
function travel(done,opening=false){
  if(document.body.classList.contains("still")){done();return}
  cancelAnimationFrame(ride);
  const w=track.width=Math.min(1100,innerWidth*devicePixelRatio,1000*innerWidth/innerHeight);
  const h=track.height=Math.round(w*innerHeight/innerWidth);
  const f=Math.max(w,h)*.64;
  const path=(points,color,weight,fill=false)=>{
    pen.beginPath();for(const xy of points)pen.lineTo(...xy);
    if(fill){pen.fillStyle=color;pen.fill()}
    else{pen.lineWidth=weight;pen.strokeStyle=color;pen.stroke()}
  };
  const start=performance.now();
  let changed=false;
  track.hidden=false;
  function frame(now){
    const t=Math.min(1,(now-start)/(opening?2100:1250)), d=70*t*t*(3-2*t);
    const project=(x,y,z)=>[w*.5+x*f/z,h*.46+y*f/z];
    pen.fillStyle='#050808';pen.fillRect(0,0,w,h);
    for(let i=25;i>=0;i--){
      const z=3+i*3-d%3;
      if(z<.5)continue;
      const c=f/z;
      pen.globalAlpha=Math.max(.025,1-z/62);
      const ring=[];
      for(let j=0;j<=32;j++){
        const a=j*Math.PI/16;
        ring.push(project(4*Math.cos(a),4*Math.sin(a)-.5,z));
      }
      path(ring,'#192324',c*.22);path(ring,'#435050',c*.025);
      path([project(-3,1.7,z),project(3,1.7,z)],'#222924',c*.18);
      for(const s of [-1,1]){
        path([project(s*.85,1.53,z),project(s*.85,1.53,z+3)],'#798283',c*.045);
        for(let j=0;j<3;j++)path([project(s*3.48,.08+j*.22,z),project(s*3.48,.08+j*.22,z+3)],'#515144',c*.065);
        if((i+Math.floor(d/3))%2===0){
          const beam=[project(s*3.32,-2,z),project(s*3.32,-2,z+1.6)];
          path(beam,'#edac5433',c*.44);path(beam,'#ffda93',c*.09);
          path([project(s*2.6,1.65,z),project(s*2.6,1.65,z+1.7)],'#b47c3d',c*.06);
        }
      }
    }
    pen.globalAlpha=1;
    if(t>.4&&!changed){changed=true;done()}
    track.style.opacity=Math.min(1,(1-t)*4,opening?1:t*7);
    if(t<1)ride=requestAnimationFrame(frame);else track.hidden=true;
  }
  ride=requestAnimationFrame(frame);
}
