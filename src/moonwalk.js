export function initMoonwalk(c, msg) {
 var x=c.getContext('2d'),raf=0,clip=null,edgeX=0,ro=null;
 var Wc=0,Hc=160,G=134,KEY='moonwalk-best',best=0;
 try{best=+localStorage.getItem(KEY)||0}catch(e){}
 var TOUCH=typeof matchMedia==='function'&&matchMedia('(pointer: coarse)').matches;
 var DEF=TOUCH?'a tiny moonwalk game\nhit play, then tap to jump':'a tiny moonwalk game\nhit play · space or ↑ to jump · esc to quit';
 var HINT=TOUCH?'tap to jump':'space or ↑ jump · esc quit';
 var BUGS=[{t:'beetle',w:30,h:17},{t:'spider',w:30,h:21},{t:'worm',w:50,h:13}];
 var state,y,vy,dist,speed,obs,nextAt,sc,cyc=0,last=0,now=0,dip=0;
 var INK='rgba(42,34,56,.88)',JAC='rgba(63,47,128,.92)',BUG='rgba(63,47,128,.72)';
 function size(){var d=Math.min(2,devicePixelRatio||1);Wc=c.clientWidth;c.width=Wc*d;c.height=Hc*d;x.setTransform(d,0,0,d,0,0);measure()}
 // The track and bugs only exist on the beige side of the lavender/beige curve in the
 // hero. Read that curve from the page's own SVG so it stays right at every screen size.
 function measure(){
  clip=null;edgeX=0;
  var hero=c.closest('header'),cut=hero&&hero.querySelector('.cut'),path=cut&&cut.querySelector('.line');
  if(!path||!path.getTotalLength)return;
  var kr=cut.getBoundingClientRect(),cr=c.getBoundingClientRect(),vb=cut.viewBox.baseVal;
  if(!kr.width||!kr.height||!vb||!vb.width)return;
  var ox=kr.left-cr.left,oy=kr.top-cr.top,L=path.getTotalLength(),pts=[],i,p;
  for(i=0;i<=80;i++){p=path.getPointAtLength(L*i/80);pts.push([ox+p.x/vb.width*kr.width,oy+p.y/vb.height*kr.height])}
  // beige = everything right of / below the curve
  clip=pts.concat([[ox+kr.width,oy+kr.height],[ox+kr.width,oy]]);
  edgeX=pts[pts.length-1][0];
  for(i=1;i<pts.length;i++){
   var a=pts[i-1],b=pts[i];
   if((a[1]-G)*(b[1]-G)<=0&&a[1]!==b[1]){edgeX=a[0]+(b[0]-a[0])*(G-a[1])/(b[1]-a[1]);break}
  }
 }
 function say(){c.parentNode.dataset.state=state;msg.textContent=state==='run'?'score '+sc+' · best '+best+'\n'+HINT:state==='over'?'a bug got you · score '+sc+'\nhit play to go again':DEF}
 function reset(){y=0;vy=0;dist=0;sc=0;speed=180;obs=[];nextAt=320;state='idle';say()}
 function start(){reset();state='run';say()}
 function over(){state='over';if(sc>best){best=sc;try{localStorage.setItem(KEY,best)}catch(e){}}say()}
 function jump(){if(state==='run'&&y===0)vy=500}
 function spawn(){var b=BUGS[Math.floor(Math.random()*BUGS.length)];obs.push({x:edgeX-b.w-10,w:b.w,h:b.h,t:b.t,s:Math.random()*6});nextAt=300+speed*.45+Math.random()*180}
  function vis(){var r=c.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight}
 function loop(ts){
  var dt=Math.min(.033,(ts-last)/1000||0);last=ts;now=ts;
  if(state!=='idle'&&!vis())reset();
  if(Wc){
   var gx=Math.round(Wc*.68),v=state==='run'?speed:state==='idle'?52:0;
   if(state==='run'){
    sc=Math.floor(dist/12);speed=Math.min(430,180+sc*2.2);
    dist+=speed*dt;vy-=1900*dt;y+=vy*dt;if(y<=0){y=0;vy=0}
    nextAt-=speed*dt;if(nextAt<=0)spawn();
    obs.forEach(function(o){o.x+=speed*dt});obs=obs.filter(function(o){return o.x<Wc+60});
    obs.forEach(function(o){if(o.x<gx+7&&o.x+o.w>gx-8&&y<o.h*.8)over()});
    if(state==='run'&&sc%5===0)say();
   }else if(state==='idle'){dist+=v*dt}
   cyc+=dt*v/28;
   draw(gx);
  }
  raf=requestAnimationFrame(loop);
 }
 function ease(t){return t*t*(3-2*t)}
 // Moonwalk gait. One foot rides the ground on the ball of the foot (heel up, moves with the
 // track so it never slips); the other glides back FLAT along the floor, nothing swings through
 // the air. Twice a cycle the heels trade: the glide heel pops up, the raised heel drops.
 function foot(k){
  var u=(cyc+k*.5)%1,A=7,H=5,f,h,t;
  if(u<.5){t=u/.5;f=-A+2*A*t;h=H*ease(Math.min(1,u/.07))}
  else{t=(u-.5)/.5;f=A-2*A*(.6*t+.4*ease(t));h=H*(1-ease(Math.min(1,(u-.5)/.07)))}
  return {f:f,l:0,h:h,glide:u>=.5}
 }
 function leg(k,air){
  var p=air?{f:k?-7:6,l:k?5:2,h:k?4:1}:foot(k),A={x:p.f,y:-(p.l+4+p.h*.8)},H={x:0,y:-22+dip};
  var dx=A.x-H.x,dy=A.y-H.y,d=Math.hypot(dx,dy),L=11.2,hh=Math.sqrt(Math.max(0,L*L-d*d/4)),nx=-dy/d,ny=dx/d;
  if(nx<0){nx=-nx;ny=-ny}
  var K={x:(H.x+A.x)/2+nx*hh,y:(H.y+A.y)/2+ny*hh},sx=(A.x-K.x),sy=(A.y-K.y),sl=Math.hypot(sx,sy)||1,C={x:A.x-sx/sl*4,y:A.y-sy/sl*4};
  x.lineCap='round';x.lineJoin='round';
  x.strokeStyle=INK;x.lineWidth=5;x.beginPath();x.moveTo(H.x,H.y);x.lineTo(K.x,K.y);x.lineTo(C.x,C.y);x.stroke();
  x.strokeStyle='rgba(250,245,234,.95)';x.lineWidth=4;x.beginPath();x.moveTo(C.x,C.y);x.lineTo(A.x,A.y);x.stroke();
  var gy=-p.l;x.fillStyle='#17111f';x.beginPath();x.moveTo(A.x-4.5,gy-p.h);x.lineTo(A.x+8,gy);x.quadraticCurveTo(A.x+9,gy-3.4,A.x+5,gy-3.8);x.lineTo(A.x+1,gy-5-p.h*.5);x.lineTo(A.x-3,gy-5-p.h);x.closePath();x.fill();
  x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=.8;x.beginPath();x.moveTo(A.x+1,gy-3.6);x.lineTo(A.x+6,gy-2.6);x.stroke();
 }
 function arm(ex,ey,hx,hy,glove){
  x.strokeStyle=JAC;x.lineWidth=4;x.beginPath();x.moveTo(0,-36);x.lineTo(ex,ey);x.lineTo(hx,hy);x.stroke();
  x.fillStyle=glove?'#fffaf0':'#b98f72';x.beginPath();x.arc(hx,hy,2.6,0,7);x.fill();
  if(glove){var tw=.5+.5*Math.sin(now/170);x.strokeStyle='rgba(255,236,170,'+tw+')';x.lineWidth=1;x.beginPath();x.moveTo(hx+4,hy-4);x.lineTo(hx+4,hy+1);x.moveTo(hx+1.5,hy-1.5);x.lineTo(hx+6.5,hy-1.5);x.stroke()}
 }
 function bug(o,i){
  var t=now/70+o.s,bx=o.x,w=o.w,h=o.h;x.fillStyle=BUG;x.strokeStyle=BUG;x.lineWidth=1.6;x.lineCap='round';
  if(o.t==='beetle'){
   for(i=0;i<3;i++){var lx=bx+7+i*6,sw=Math.sin(t+i*2)*3;x.beginPath();x.moveTo(lx,G-5);x.lineTo(lx+sw,G);x.stroke()}
   x.beginPath();x.ellipse(bx+w*.42,G-h*.55,w*.4,h*.5,0,Math.PI,0);x.lineTo(bx+w*.82,G-3);x.lineTo(bx+w*.02,G-3);x.fill();
   x.strokeStyle='rgba(250,245,234,.55)';x.beginPath();x.moveTo(bx+w*.42,G-h*1.04);x.lineTo(bx+w*.42,G-4);x.stroke();
   x.fillStyle=BUG;x.beginPath();x.arc(bx+w*.86,G-h*.42,4.2,0,7);x.fill();
   x.strokeStyle=BUG;x.beginPath();x.moveTo(bx+w*.9,G-h*.6);x.lineTo(bx+w+3,G-h*.95);x.moveTo(bx+w*.84,G-h*.62);x.lineTo(bx+w*.9,G-h);x.stroke();
   x.fillStyle='#faf5ea';x.beginPath();x.arc(bx+w*.9,G-h*.46,1.1,0,7);x.fill();
  }else if(o.t==='spider'){
   var cx=bx+w*.5,cy=G-h*.55;
   for(i=0;i<4;i++){var s=Math.sin(t+i*1.6)*2.5,a=bx+3+i*7;x.beginPath();x.moveTo(cx,cy);x.quadraticCurveTo(a,G-h*1.0,a+s-2,G);x.stroke()}
   x.beginPath();x.arc(cx,cy,h*.34,0,7);x.fill();x.beginPath();x.arc(cx+h*.42,cy-1,h*.22,0,7);x.fill();
   x.fillStyle='#faf5ea';x.beginPath();x.arc(cx+h*.5,cy-2,1.1,0,7);x.arc(cx+h*.4,cy-3,.9,0,7);x.fill();
  }else{
   for(i=0;i<5;i++){var hy=Math.sin(t+i*.9)*2.2,r=i===4?4.4:3.7;x.fillStyle=i%2?BUG:'rgba(106,82,192,.72)';x.beginPath();x.arc(bx+5+i*8.6,G-r-1.5+hy,r,0,7);x.fill();x.strokeStyle=BUG;x.beginPath();x.moveTo(bx+5+i*8.6,G-2+hy);x.lineTo(bx+5+i*8.6+Math.sin(t+i)*1.8,G);x.stroke()}
   x.beginPath();x.moveTo(bx+w-4,G-11+Math.sin(t+3.6)*2.2);x.lineTo(bx+w+2,G-17);x.moveTo(bx+w-6,G-11+Math.sin(t+3.6)*2.2);x.lineTo(bx+w-4,G-17);x.stroke();
   x.fillStyle='#faf5ea';x.beginPath();x.arc(bx+w-2,G-8+Math.sin(t+3.6)*2.2,1,0,7);x.fill();
  }
 }
 function draw(gx){
  x.clearRect(0,0,Wc,Hc);
  x.save();
  if(clip){x.beginPath();clip.forEach(function(q,k){k?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])});x.closePath();x.clip()}
  x.strokeStyle='rgba(42,34,56,.22)';x.lineWidth=2;x.beginPath();x.moveTo(0,G+.5);x.lineTo(Wc,G+.5);x.stroke();
  x.strokeStyle='rgba(63,47,128,.28)';var off=dist%44;
  for(var i=-1;i<Wc/44+1;i++){x.beginPath();x.moveTo(i*44+off,G+14);x.lineTo(i*44+off+16,G+14);x.stroke()}
  obs.forEach(bug);
  x.restore();
  x.fillStyle='rgba(42,34,56,'+(.16*(1-Math.min(y,70)/100))+')';x.beginPath();x.ellipse(gx,G+3,13*(1-y/200),2.6,0,0,7);x.fill();
  var air=y>0;
  dip=air?0:1.4*Math.pow(Math.abs(Math.cos(6.283*cyc)),10);
  var pose=state==='idle'&&(Math.floor(now/2600)%2===1);
  x.save();x.translate(gx,G-y);x.rotate(-.09+.02*Math.sin(12.566*cyc));
  x.save();x.translate(0,dip);arm(-5+Math.sin(cyc*6.283)*-1.5,-29,-8+Math.sin(cyc*6.283)*-3,-23,false);x.restore();
  leg(1,air);leg(0,air);
  x.save();x.translate(0,dip);
  x.fillStyle=JAC;x.beginPath();x.roundRect(-6.5,-39,13,18,4);x.fill();
  x.fillStyle='rgba(250,245,234,.9)';x.beginPath();x.moveTo(-1,-39);x.lineTo(3.6,-39);x.lineTo(1.4,-31);x.closePath();x.fill();
  x.fillStyle='rgba(217,204,246,.55)';x.beginPath();x.moveTo(-3,-39);x.lineTo(-1,-39);x.lineTo(1.4,-30);x.lineTo(-1.5,-32);x.closePath();x.fill();
  x.fillStyle='#17111f';x.fillRect(-6.5,-23.4,13,2.2);x.fillStyle='#c39a5a';x.fillRect(.2,-23.6,3,2.6);
  if(air)arm(7,-42,9,-50,true);else if(pose)arm(8,-38,7.5,-47,true);else arm(5+Math.sin(cyc*6.283)*1.5,-30,8+Math.sin(cyc*6.283)*3,-23,true);
  x.fillStyle='#17111f';x.beginPath();x.arc(-3.4,-43,5,0,7);x.fill();
  x.fillStyle='#b98f72';x.beginPath();x.ellipse(1.6,-43.6,4.6,5.3,0,0,7);x.fill();
  x.beginPath();x.moveTo(5.6,-44.6);x.lineTo(8,-42.8);x.lineTo(5.6,-42);x.fill();
  x.fillStyle='#17111f';x.beginPath();x.arc(4,-45,.9,0,7);x.fill();
  x.beginPath();x.roundRect(-4.5,-55.5,11,8,[3,3,0,0]);x.fill();
  x.fillStyle='rgba(183,163,238,.95)';x.fillRect(-4.5,-50.6,11,1.9);
  x.fillStyle='#17111f';x.beginPath();x.roundRect(-9.5,-49,21,2.6,1.3);x.fill();
  x.restore();
  x.restore();
 }
 function onKey(e){
  if(state!=='run'||e.metaKey||e.ctrlKey||e.altKey)return;
  var k=e.key;
  if(k===' '||k==='ArrowUp'){e.preventDefault();jump()}
  else if(k==='Escape'||k==='q'||k==='Q')reset()
 }
 function onPointer(e){if(state==='run'){e.preventDefault();jump()}}
 function onClick(){if(state!=='run')start()}
 document.addEventListener('keydown',onKey);
 c.addEventListener('pointerdown',onPointer);
 c.addEventListener('click',onClick);
 addEventListener('resize',size);
 if(typeof ResizeObserver!=='undefined'&&c.closest('header')){ro=new ResizeObserver(size);ro.observe(c.closest('header'))}
 size();reset();raf=requestAnimationFrame(loop);
 return {
  start:start,
  destroy:function(){
   cancelAnimationFrame(raf);
   document.removeEventListener('keydown',onKey);
   c.removeEventListener('pointerdown',onPointer);
   c.removeEventListener('click',onClick);
   removeEventListener('resize',size);
   if(ro)ro.disconnect();
  }
 };
}