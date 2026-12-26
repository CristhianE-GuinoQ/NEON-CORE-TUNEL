'use strict';
// Adaptación procedural para Canvas de Neon Core Tunnel. No usa vídeos ni secuencias de imágenes.
(async ()=>{
 const scene=document.querySelector('#scene'), screen=scene.getContext('2d',{alpha:false});
 // La imagen incrustada evita el bloqueo de lectura de Canvas al abrir index.html desde file://.
 const image=new Image(); image.src=location.protocol==='file:' ? 'data:image/png;base64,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' : './glyphs.png'; await image.decode();
 const tmp=document.createElement('canvas'); tmp.width=160;tmp.height=54;
 const ac=tmp.getContext('2d',{willReadFrequently:true});ac.drawImage(image,0,0);
 const atlas=ac.getImageData(0,0,160,54).data;
 const masks=Array.from({length:39},(_,k)=>{
  const pixels=new Uint8Array(180);
  for(let y=0;y<18;y++)for(let x=0;x<10;x++)
   pixels[y*10+x]=Math.max(16,atlas[((Math.floor(k/16)*18+y)*160+(k%16)*10+x)*4]);
  return pixels;
 });
 const painted=document.createElement('canvas'), pg=painted.getContext('2d',{alpha:false});
 const low=document.createElement('canvas'), lg=low.getContext('2d',{alpha:false,willReadFrequently:true});
 // La toma de 14 s no alcanza los hitos del guion a los 15,8 y 19 s.
 const reference=globalThis.neonReference;
 const RUN=23, DROP=reference.drop, END=RUN-1/60, E1=.36*DROP, E2=.72*DROP, OPEN_BEAT=15.8, AFTERSHOCK=19;
 const POINTER_IDLE_MS=700;
 const PI=Math.PI, TAU=2*PI, sat=n=>Math.max(0,Math.min(1,n)), sq=n=>n*n,
  sm=n=>{n=sat(n);return n*n*(3-2*n);}, lerp=(a,b,t)=>a+(b-a)*t, clamp=(n,max)=>Math.max(-max,Math.min(n,max)),
  mix=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)],
  wrap=n=>n-Math.floor(n);
 let rows=64,cy=.6153846154;
 const red=[225,72,52], blue=[62,185,255], ice=[218,242,255], gold=[255,214,108], white=[255,248,225];
 const calmSclera=[210,224,238], collar=[185,155,80], mid=[38,165,248], outer=[18,72,155], lidTone=[225,238,250];
 const spill=[255,232,155], ripple=[84,196,255], spans=[9,10,12,8], offsets=[0,9,19,31];
 const bayer=[0,4,6,2,1,5,7,3];
 const color=(a,k=1)=>`rgb(${Math.round(a[0]*k)},${Math.round(a[1]*k)},${Math.round(a[2]*k)})`;
 const {gates,motes,swarm}=reference;
 // Integrate the original drift speed, including the gradual pull toward the core.
 function motesTravel(t){
  const a=.7*E1*END,b=E2*END, u=sat((t-a)/(b-a));
  return .4*t+.8*(Math.min(t,a)+(b-a)*(u-u**3+.5*u**4));
 }
 const media=matchMedia('(max-width:1100px) and (orientation:portrait),(max-width:1100px) and (max-height:600px),(hover:none) and (pointer:coarse)');
 let cols, domain, backgroundFade, out, bitmap, stars, fieldX, fieldY, subX, subY, radius, pxw, pxh, offx, cellData, regions;
 let aimX=0,aimY=0,gazeX=0,gazeY=0,hitX=0,hitY=0,impact=-100,last=0,began=0,impacts=0;
 let lastPointerMove=-Infinity,previousLap=0;
 // Autoplay when permitted; otherwise the first click/tap unlocks audio.
 const music=document.querySelector('#soundtrack');
 let triedAudio=false,audioActive=false,audioLap=0,previousAudioTime=0,audioAttempt=0;
 function setAudioRate(){
  if(Number.isFinite(music.duration)&&music.duration>0)music.playbackRate=music.duration/RUN;
 }
 music.addEventListener('loadedmetadata',setAudioRate);
 function joinCurrentPhase(){
  if(!began)began=performance.now();
  const elapsed=(performance.now()-began)/1000;
  audioLap=Math.floor(elapsed/RUN);
  if(Number.isFinite(music.duration)&&music.duration>0){
   const target=(elapsed%RUN)*music.duration/RUN;
   if(Math.abs(music.currentTime-target)>.035)music.currentTime=target;
  }
  previousAudioTime=music.currentTime;
 }
 function startAudio(){
  if(audioActive&&!music.paused)return;
  const attempt=++audioAttempt;
  triedAudio=true;scene.dataset.audio='pending';setAudioRate();
  // Set the seek position BEFORE play: never emit the opening note at a
  // later stage. play() is called directly within the trusted user gesture.
  if(!audioActive)joinCurrentPhase();
  music.play().then(()=>{
   if(attempt!==audioAttempt)return;
   setAudioRate();
   if(!audioActive)joinCurrentPhase();
   audioActive=true;scene.dataset.audio='playing';
  }).catch(error=>{
   if(attempt!==audioAttempt)return;
   scene.dataset.audio=error.name==='NotAllowedError'?'blocked':'error';
  });
 }
 function unlockAudio(){
  if(!audioActive||music.paused)startAudio();
 }
 scene.addEventListener('click',unlockAudio);
 function sceneClock(now){
  const elapsed=(now-began)/1000;
  if(!audioActive||!Number.isFinite(music.duration)||music.duration<=0)return elapsed;
  const position=music.currentTime;
  // Count native audio wraps, avoiding drift from independent timers.
  if(previousAudioTime-position>music.duration/2)audioLap++;
  previousAudioTime=position;
  return audioLap*RUN+Math.min(RUN-1e-6,position/music.duration*RUN);
 }

 function fit(){
  const w=scene.clientWidth,h=scene.clientHeight;
  if(!w||!h)return;
  const d=Math.min(devicePixelRatio||1,1.6,1920/w,1300/h);
  scene.width=Math.max(1,Math.round(w*d));scene.height=Math.max(1,Math.round(h*d));
  const responsive=media.matches;
  // Desktop stays unchanged. On smaller portraits keep the original eye width
  // and extend the same procedural grid vertically, rather than stretching it.
  cols=Math.max(responsive?104:70,Math.min(250,Math.round(104*w/h/(1040/1152))));
  rows=responsive?Math.max(1,Math.round(cols*10*h/(18*w))):64;
  cy=responsive?rows/104:.6153846154;
  domain=cols/104; pxw=scene.width;pxh=scene.height;offx=0;
  low.width=cols*2; low.height=rows*2; painted.width=cols*10;painted.height=rows*18;
  // Reuse a soft exclusion mask, preserving the entire original eye region.
  backgroundFade=lg.createRadialGradient(low.width/2,low.height/2,66,low.width/2,low.height/2,91);
  backgroundFade.addColorStop(0,'rgba(0,0,0,1)');
  backgroundFade.addColorStop(1,'rgba(0,0,0,0)');
  bitmap=pg.createImageData(painted.width,painted.height); out=new Uint32Array(bitmap.data.buffer);
  fieldX=new Float32Array(cols);fieldY=new Float32Array(rows);radius=new Float32Array(rows*cols);
  subX=new Float32Array(cols*2);subY=new Float32Array(rows*2);
  regions=new Float32Array(cols*8);cellData=new Float32Array(rows*cols*3);
  for(let x=0;x<2*cols;x++){
   const dx=(x+.5-cols)/104;subX[x]=dx;
   const u=clamp(dx/.46,1),arc=Math.max(0,1-u*u);
   regions[4*x]=Math.pow(arc,.72)*(1-.08*u);
   regions[4*x+1]=Math.pow(arc,.85)*(1+.05*u);
   regions[4*x+2]=.055*Math.pow(arc,.65);
   regions[4*x+3]=Math.max(.25,1-sq(dx/.55));
  }
  for(let x=0;x<cols;x++)fieldX[x]=(x+.5-cols*.5)/52;
  for(let y=0;y<2*rows;y++)subY[y]=(y+.5-rows)/104;
  for(let y=0;y<rows;y++){fieldY[y]=(y+.5-rows*.5)/52;for(let x=0;x<cols;x++)radius[y*cols+x]=Math.hypot(fieldX[x],fieldY[y]);}
  screen.imageSmoothingEnabled=true;
  scene.dataset.layout=media.matches?'mobile':'desktop';
 }
 function point(e){let b=scene.getBoundingClientRect();return [((e.clientX-b.left)/b.width-.5)*2*domain,((e.clientY-b.top)/b.height-.5)*2*cy];}
 function move(e){const p=point(e);aimX=clamp(p[0]*.17,.125);aimY=clamp(p[1]*.16,.067);lastPointerMove=performance.now();}
 function leave(){aimX=aimY=0;}
 function pulse(e){[hitX,hitY]=e?point(e):[0,0];impact=performance.now()/1000;scene.dataset.impacts=String(++impacts);if(e)move(e);}
 scene.addEventListener('pointermove',move);scene.addEventListener('pointerleave',leave);scene.addEventListener('pointercancel',leave);
 scene.addEventListener('pointerdown',pulse);scene.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')leave();});
 scene.addEventListener('keydown',e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();unlockAudio();pulse();}});
 new ResizeObserver(fit).observe(scene);fit();
 function trace(t,c,f,p,palette,merge){
  const w=low.width,h=low.height,mx=w/2,my=h/2;
  lg.globalCompositeOperation='source-over';lg.fillStyle='#000';lg.fillRect(0,0,w,h);
  lg.globalCompositeOperation='lighten';
  // Fill the large spaces with subdued in-between gates, using the same
  // projection, rotation, colors and velocity as the existing hexagons.
  // No new render loop, full-size layer, or additional pixel readback.
  const density=sm((f-.025)/.42);
  if(density>.001){
   const count=domain>1.30?2:1;
   const strength=(count===2?.62:.48)*density;
   for(let i=0;i<gates.length;i++)for(let j=1;j<=count;j++){
    const u=j/(count+1),index=i+u,v=gates[i],next=gates[(i+1)%gates.length];
    const z=.09+wrap(index/14-t*(.48+.22*f))*.91,size=26/z;
    const ox=mx-.5+lerp(v[0],next[0],u)*208*c*Math.sin(t*6+index);
    const oy=my-.5+lerp(v[1],next[1],u)*128*c*Math.cos(t*5+index);
    const rot=t*.35+z*1.2*f+lerp(v[2],next[2],u)*c;
    const power=(.45+.55*f+.35*p)*Math.min(1,(1-z)*3.5)*Math.min(1,z*4)*(1-.21*z)*strength;
    lg.beginPath();
    for(let k=0;k<6;k++){const a=rot+k*TAU/6,x=ox+size*Math.cos(a),y=oy+size*Math.sin(a);if(!k)lg.moveTo(x,y);else lg.lineTo(x,y);}
    lg.closePath();
    // One low-resolution antialiased stroke per intermediate gate.
    lg.strokeStyle=color(palette,power);lg.lineWidth=1.55;lg.stroke();
   }
   // Remove only the new intermediate gates around the eye; then draw the
   // unchanged original tunnel and eye in precisely the previous order.
   lg.globalCompositeOperation='source-over';lg.fillStyle=backgroundFade;lg.fillRect(0,0,w,h);
   lg.globalCompositeOperation='lighten';
  }
  if(c>.01){
   lg.fillStyle=color(palette,.85*c);
   const drift=motesTravel(t),pull=.96+.04*c;
   for(const v of motes){
    const a=wrap(v[0]+v[2]*drift)-.5,b=wrap(v[1]+v[3]*drift)-.5;
    lg.fillRect(Math.round(mx-.5+a*w*pull),Math.round(my-.5+b*h*pull),1,1);
   }
  }
  for(let i=0;i<gates.length;i++){
   const v=gates[i], z=.09+wrap(i/14-t*(.48+.22*f))*.91, size=26/z;
   const ox=mx-.5+v[0]*208*c*Math.sin(t*6+i),oy=my-.5+v[1]*128*c*Math.cos(t*5+i);
   const rot=t*.35+z*1.2*f+v[2]*c;
   const power=(.45+.55*f+.35*p)*Math.min(1,(1-z)*3.5)*Math.min(1,z*4)*(1-.21*z);
   lg.beginPath();for(let k=0;k<6;k++){const a=rot+k*TAU/6;const x=ox+size*Math.cos(a),y=oy+size*Math.sin(a);if(!k)lg.moveTo(x,y);else lg.lineTo(x,y);}lg.closePath();
   lg.strokeStyle=color(palette,power*.32);lg.lineWidth=3;lg.stroke();
   lg.strokeStyle=color(palette,power);lg.lineWidth=1.20;lg.stroke();
  }
  if(merge<.995){
   const sa=Math.sin(t*1.45),ca=Math.cos(t*1.45),sb=Math.sin(t*1.15),cb=Math.cos(t*1.15),
     sc=Math.sin(t*.70),cc=Math.cos(t*.70), scale=Math.pow(1-merge,1.15);
   const colors=Array.from({length:16},(_,i)=>color(palette,(.35+.65*i/15)*1.25*(1-.5*merge)));
   for(const v of swarm){
    const y0=cb*v[1]-sb*v[2],z0=sb*v[1]+cb*v[2],x1=ca*v[0]+sa*z0,z1=-sa*v[0]+ca*z0;
    const k=130*scale/Math.max(.4,1.65-z1*scale),x=Math.round(mx-.5+(cc*x1-sc*y0)*k),y=Math.round(my-.5+(sc*x1+cc*y0)*k);
    lg.fillStyle=colors[Math.round(15*Math.max(0,Math.sin(t*15+v[3])))];lg.fillRect(x,y,1,1);
   }
  }
  stars=lg.getImageData(0,0,w,h).data;
 }
 function render(now){
  requestAnimationFrame(render);
  if(!began)began=now;
  if(!out||now-last<15)return;
  const dt=Math.min((now-last)/1000,.06);last=now;
  // Repetir la secuencia completa sin pausar el render ni el puntero.
  if(!triedAudio)startAudio();
  const elapsed=sceneClock(now), lap=Math.floor(elapsed/RUN), t=elapsed%RUN;
  if(lap!==previousLap){cellData.fill(0);previousLap=lap;}
  const story=Math.min(t,END), q=story/END;
  const f=sm((q-E1)/(DROP-E1)),c=1-sm((q-.7*E1)/(E2-.7*E1));
  scene.dataset.sequence='running';
  scene.dataset.cycle=String(lap+1);
  scene.dataset.stage=q<E1?'entropy':q<E2?'alignment':q<DROP?'clarity':'singularity';
  const beatTail=t-AFTERSHOCK;
  const secondary=beatTail>=-.15?Math.exp(-sq(beatTail/.45)):0;
  const wave2=beatTail>=0&&beatTail<1.15?beatTail/1.15:-1;
  // El desplazamiento del puntero se desvanece sin tocar la mirada propia del ciclo.
  const active=now-lastPointerMove<POINTER_IDLE_MS;
  const follow=1-Math.exp(-dt*9);
  gazeX+=((active?aimX:0)-gazeX)*follow;
  gazeY+=((active?aimY:0)-gazeY)*follow;
  const iBeat=Math.min(1379,story*60),i0=Math.floor(iBeat);
  let p=lerp(reference.pulse[i0],reference.pulse[Math.min(1379,i0+1)],iBeat-i0);
  if(q>=DROP)p=Math.max(p,Math.exp(-(q-DROP)/.22*3));
  p=Math.max(p,secondary);
  const tint=q<E1?mix(red,blue,sm((q-.6*E1)/(.5*E1))):q<E2?mix(blue,ice,sm((q-.7*E2)/(.35*E2))):q<DROP?mix(ice,gold,sm((q-(DROP-.06))/.08)):mix(gold,white,sm((q-(DROP+.06))/.15));
  const appear=sm((q-.14)/.18),merge=sm((q-.08)/.30),singular=sm((q-DROP)/.14);
  trace(t,c,f,p,tint,merge);
  const age=now/1000-impact;
  const naturalBlink=Math.exp(-sq(t-OPEN_BEAT)/.012);
  const clickBlink=age<1?.88*Math.exp(-sq(age-.09)/.0032):0;
  const blink=1-Math.max(.88*naturalBlink,clickBlink);
  const op=Math.min(1,Math.max(.08,(.08+.92*sm((q-.20)/Math.max(.08,DROP-.22)))*(1-.06*p)*blink));
  const scan=1-sm((q-.36)/.10),gx=gazeX+.085*Math.sin(t*2.4)*scan+.015*Math.sin(t*18)*secondary,gy=gazeY+.032*Math.cos(t*1.9)*scan+.010*Math.cos(t*14)*secondary;
  const irad=.175,pr=.048+.028*p+.018*secondary,fibTime=t*.35, eyeGain=appear*(.65+.45*f+.35*p+.45*secondary);
  const natural=.15+.85*f, rimCol=mix(tint,lidTone,.55+.35*f), wave=sat((q-DROP)/.18);
  const lashed=[];
  for(let layer=0;layer<2;layer++){
   const end=layer?18:26,start=layer?-.78:-.88,spread=layer?1.56:1.78;
   const segments=[];
   for(let i=0;i<end;i++){
    const u=start+i/(end-1)*spread,s=1-u*u;
    const ax=u*.46,ay=layer?(.006+.144*op)*s**.85*(1+.05*u):-(.008+.202*op)*s**.72*(1-.08*u);
    const ang=layer?PI*.5-u*.45:-PI*.5+u*.58,ll=layer?.025+.028*Math.max(0,(u+.5)/1.5):.045+.055*Math.max(0,(u+.4)/1.4);
    const vx=Math.cos(ang)*ll,vy=Math.sin(ang)*ll;
    segments.push([ax,ay,vx,vy,1/(vx*vx+vy*vy)]);
   }
   lashed.push(segments);
  }
  const width=cols*10,w=cols*2;
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
   const i=y*cols+x, a=fieldX[x],b=fieldY[y],r=radius[i];
   const k=Math.exp(-r*(4.6-1.4*f))*(.08+.24*f+.25*singular)*Math.max(.25,sat((r-.14)/.26));
   const n=(y*2*w+x*2)*4,m=n+w*4;
   let rr=Math.max(k*tint[0],(stars[n]+stars[n+4]+stars[m]+stars[m+4])*.25),
       gg=Math.max(k*tint[1],(stars[n+1]+stars[n+5]+stars[m+1]+stars[m+5])*.25),
       bb=Math.max(k*tint[2],(stars[n+2]+stars[n+6]+stars[m+2]+stars[m+6])*.25);
   if(appear>.005&&Math.abs(a)<.50&&Math.abs(b)<.38){
    // The Python original computes the lid, iris and lashes at 2× before
    // averaging each character cell. Sample the same way to retain fine detail.
    rr=gg=bb=0;
    for(let sy=0;sy<2;sy++)for(let sx=0;sx<2;sx++){
     const a=subX[x*2+sx],b=subY[y*2+sy],ri=(x*2+sx)*4;
    const top=-(.008+.202*op)*regions[ri],bot=(.006+.144*op)*regions[ri+1],inside=Math.abs(a)<=.46;
    const lid=inside?sat(Math.min(b-top,bot-b)*45):0;
    let detail=inside?Math.exp(-sq(b-top)/.00014)+.75*Math.exp(-sq(b-bot)/.00010)+.55*Math.exp(-sq(b-top+regions[ri+2])/.00018):0;
    let lm=0;
    for(let side=0;side<2;side++){
     if(Math.abs(b-(side?bot:top))>(side?.084:.119))continue;
     const set=lashed[side],li=Math.round((a/.46+(side?.78:.88))*(set.length-1)/(side?1.56:1.78));
     for(let it=Math.max(0,li-2);it<=Math.min(set.length-1,li+2);it++){
      const s=set[it],dx=a-s[0],dy=b-s[1],u=sat((dx*s[2]+dy*s[3])*s[4]);
      const v=Math.exp(-(sq(dx-u*s[2])+sq(dy-u*s[3]))/(side?.00007:.00009))*(1-.45*u)*(side?.72:1);
      lm=Math.max(lm,v);
     }
    }
    detail=sat(detail+lm);
    let rE=rimCol[0]*detail,gE=rimCol[1]*detail,bE=rimCol[2]*detail;
    if(lid>0){
     const ex=a-gx,ey=b-gy,re=Math.hypot(ex,ey),ang=Math.atan2(ey,ex)+fibTime,sh=Math.max(.32,sat((b-top)/.065));
     const sc=regions[ri+3]*sh*(.78+.15*f), iw=sat((irad-re)*55), pw=1-sat((pr-re)*70);
     const rt=sat((re-pr)/(irad-pr)),ir=rt<.25?mix(collar,mid,rt*4):mix(mid,outer,(rt-.25)/.75);
     const fibers=.55+.28*Math.sin(ang*34+Math.sin(re*40-t*2.5)*1.4)+.17*Math.cos(ang*62-re*25)+.25*Math.sin(re*55-t*9)*(.35+.65*p+secondary);
     const im=(.65+.65*fibers)*sh*(1-.68*Math.exp(-sq(re-irad)/.00025));
     const g1=Math.exp(-(sq(ex+.036)+sq(ey+.036))/.00055)+.65*Math.exp(-(sq(ex-.042)+sq(ey-.025))/.00022);
     rE=Math.max(rE,Math.min(255,lerp(calmSclera[0]*sc,ir[0]*im,iw)*pw+245*g1)*lid);
     gE=Math.max(gE,Math.min(255,lerp(calmSclera[1]*sc,ir[1]*im,iw)*pw+252*g1)*lid);
     bE=Math.max(bE,Math.min(255,lerp(calmSclera[2]*sc,ir[2]*im,iw)*pw+255*g1)*lid);
    }
    const alpha=1-Math.max(lid,detail)*appear*.88, l=(.299*rE+.587*gE+.114*bE)/255;
    const o=n+sx*4+sy*w*4;
    rr+=(Math.max(k*tint[0],stars[o])*alpha+lerp(tint[0]*l,rE,natural)*eyeGain)*.25;
    gg+=(Math.max(k*tint[1],stars[o+1])*alpha+lerp(tint[1]*l,gE,natural)*eyeGain)*.25;
    bb+=(Math.max(k*tint[2],stars[o+2])*alpha+lerp(tint[2]*l,bE,natural)*eyeGain)*.25;
    }
   }
   if(q>=DROP){
    const k=Math.exp(-sq(r-.06-wave*1.35)/.0018)*Math.pow(1-wave,1.1)*1.35;
    rr+=spill[0]*k;gg+=spill[1]*k;bb+=spill[2]*k;
   }
   if(wave2>=0){
    const light=Math.exp(-sq(r-.06-wave2*1.25)/.0016)*Math.pow(1-wave2,1.2)*1.25;
    rr+=85*light;gg+=235*light;bb+=255*light;
   }
   if(age<1){
    const k=Math.exp(-sq(Math.hypot(a-hitX,b-hitY)-age*1.28)/.0014)*sq(1-age)*.64;
    rr+=ripple[0]*k;gg+=ripple[1]*k;bb+=ripple[2]*k;
   }
   const cell=i*3;
   cellData[cell]=rr=Math.max(cellData[cell]*.39,rr);cellData[cell+1]=gg=Math.max(cellData[cell+1]*.39,gg);cellData[cell+2]=bb=Math.max(cellData[cell+2]*.39,bb);
   const lum=.299*rr+.587*gg+.114*bb,tier=Math.min(3,Math.floor(lum*4/255));
   const dither=Math.max(0,Math.min(255,lum+(bayer[(y&3)*2+(x&1)]/8-.5)*14));
   const index=dither<=8?0:Math.min(38,1+Math.floor((dither-8)/247*37.999));
   const salt=(y*7919+x*104729+Math.floor(t*30)*3571)%9973;
   const glyph=lum<=16||index===0?index:offsets[tier]+salt%spans[tier], mask=masks[glyph];

   const cr=Math.min(255,rr*1.75)/255,cg=Math.min(255,gg*1.75)/255,cb=Math.min(255,bb*1.75)/255;
   for(let yy=0;yy<18;yy++){
    let o=(y*18+yy)*width+x*10, off=yy*10;
    for(let xx=0;xx<10;xx++){
     const z=mask[off++];
     out[o++]=0xff000000|(cr*z)|((cg*z)<<8)|((cb*z)<<16);
    }
   }
  }
  pg.putImageData(bitmap,0,0);
  screen.fillStyle='#000';screen.fillRect(0,0,scene.width,scene.height);
  screen.drawImage(painted,offx,0,pxw,pxh);
  scene.dataset.state='playing';scene.dataset.time=t.toFixed(2);
  scene.dataset.autonomous=t>=OPEN_BEAT-.15&&t<=OPEN_BEAT+.15?'blink':wave2>=0?'aftershock':'running';
  scene.dataset.gaze=`${gazeX.toFixed(3)},${gazeY.toFixed(3)}`;
 }
 requestAnimationFrame(render);
})().catch(error=>{document.querySelector('#scene').dataset.state='error';console.error(error);});
