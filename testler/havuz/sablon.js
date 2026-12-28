// Akrobatik saha şablonları (deneme). Sayfa içinde çalışır; box/hang/move/wire oyunun kendi yardımcıları.
module.exports=()=>{const {box,hang,move,wire}=T;const mb=a=>()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return ((t^t>>>14)>>>0)/4294967296;};
const BX=312.4,BH=113.8,U=22,ARA={37:[25.5,28],40:[26,30.5],47:[36,37.5],51:[42.6,43.4],58:[46.6,48.5],68:[53.6,56]};
window.AKRO=(tip,sd,m,z=.5)=>{ // z: 0 kolay .. 1 zor
  const q=mb(sd*4517+tip.length*31+tip.charCodeAt(0)),F=(a,b)=>a+(b-a)*q(),R=(a,b)=>Math.round(F(a,b)),Z=(a,b)=>Math.round(a+(b-a)*z);
  const obs=[],l={id:'a'+tip+sd,seed:3000+sd,boom:m,obs,theme:'day',mods:[],name:tip,site:'avm',free:1,view:{},wind:0,rate:.38,band:[.78,.85],sure:30,par:10,tag:tip,badge:''};
  const D=F(...ARA[m])*U*.99,yer=(base,fh,w)=>{const dy=base+fh+88-BH,cx=BX+Math.sqrt(D*D-dy*dy);return Math.round(cx-w/2);};
  let h=600;const fw=R(92,104),fh=R(60,74);
  if(tip==='pencere'){ // pencereden girip içerideki kalıba in
    const fx=yer(0,fh,fw),w=30,x=fx-R(150,210),s=R(120,165),gap=Z(176,142),ust=s+gap;obs.push(box('wall',x,0,w,s),box('slab',x-8,ust,Math.round(fx+fw+120-x),ust+36),box('building',x-8,ust+36,Math.round(fx+fw+120-x),ust+230),box('back',fx+fw+82,0,30,ust));l.forms=[{x:fx,w:fw,base:0,h:fh}];h=ust+260;}
  if(tip==='kuyu'){ // iki kule arasına yukarıdan in
    const fx=yer(0,fh,fw),pay=Z(52,34),y1=Z(230,330),x1=fx-pay-R(90,130),w1=fx-pay-x1;obs.push(box('building',x1,0,w1,y1),box('building',fx+fw+pay,0,R(90,130),y1+R(40,90)));const b=y1+Z(190,150);if(z>.6)obs.push(...hang(x1+w1/2-34,68,b,b+46,b+190,{}),box('jib',x1-160,b+190,560,b+222));l.forms=[{x:fx,w:fw,base:0,h:fh}];h=z>.6?b+250:y1+330;}
  if(tip==='kanca'){ // binanın altından geç, arkasında yukarı çık
    const base=Z(110,170),fx=yer(base,fh,fw),w=R(110,150),x=fx-R(150,190)-w,alt=Z(236,206);obs.push(box('deck',x-24,alt,w+48,alt+34),box('building',x,alt+34,w,alt+300),box('pier',x+w+0,alt+300,0,alt+300),box('terrace',fx-34,0,fw+150,base));l.forms=[{x:fx,w:fw,base,h:fh}];h=alt+330;}
  if(tip==='makas'){ // zıt yönde inip çıkan iki yük
    const fx=yer(0,fh,fw),t=R(110,150),x=fx-R(330,360),b=t+Z(176,150),top=Math.max(560,b+170),per=Z(66,50)/10,ph=F(0,6),a=Z(34,48);obs.push(box('container',x,0,74,t),box('jib',x-60,top,fx+fw+140-x,top+32),...hang(x+3,68,b,b+46,top,move(0,a,per,ph)),...hang(x+172,68,t+Z(120,104),t+Z(120,104)+46,top,move(0,a,per,ph+Math.PI)));l.forms=[{x:fx,w:fw,base:0,h:fh}];h=top+60;}
  if(tip==='tel'){ // iki yüksek gerilim hattının arasından
    const fx=yer(0,fh,fw),w=R(150,200),x=fx-R(120,150)-w,y1=R(118,140),g=Z(208,176);l.wires=[wire(x,x+w,y1,8),wire(x,x+w,y1+26,8),wire(x,x+w,y1+26+g,8),wire(x,x+w,y1+52+g,8),wire(x,x+w,y1+110+g,8)];l.poles=[x,x+w];l.forms=[{x:fx,w:fw,base:0,h:fh}];h=y1+g+230;}
  if(tip==='slalom'){ // üstünden, altından, üstünden
    const fx=yer(0,fh,fw),t=Z(150,185),x=fx-R(400,430),alt=Z(236,212),x2=x+175,t2=Z(96,130),top=600;obs.push(box('wall',x,0,34,t),...hang(x2-34,68,alt,alt+46,top,{}),box('jib',x2-190,top,520,top+32),box('wall',fx-64,0,30,t2));l.forms=[{x:fx,w:fw,base:0,h:fh}];h=660;}
  if(tip==='raf'){ // kat arasına gir, dip duvarın önüne dök
    const base=R(150,190),fx=yer(base,fh,fw),x=fx-R(170,220),g=Z(236,204);obs.push(box('terrace',x,0,fx+fw+110-x,base),box('slab',x-Z(0,40),base+g,fx+fw+110-x+Z(0,40),base+g+36),box('parapet',x,base,20,base+Z(26,48)),box('back',fx+fw+80,base,30,base+g));l.forms=[{x:fx,w:fw,base,h:fh}];h=base+g+160;}
  if(tip==='kepenk'){ // inip kalkan kepenk: hortumu açıkken geçir, kol altında kalabilir
    const fx=yer(0,fh,fw),x=fx-R(200,250),s=R(100,130),per=Z(70,54)/10,b=s+Z(150,132),a=Z(52,64);obs.push(box('wall',x,0,34,s),...hang(x-17,68,b,b+46,600,move(0,a,per,F(0,6))),box('jib',x-120,600,fx+fw+190-x,632));l.forms=[{x:fx,w:fw,base:0,h:fh}];h=660;}
  if(tip==='kuyu40'){const fx=R(690,760),pay=Z(54,38),y1=Z(210,290),x1=fx-pay-R(70,100);obs.push(box('building',x1,0,fx-pay-x1,y1),box('building',fx+fw+pay,0,R(90,130),y1+R(40,110)));l.forms=[{x:fx,w:fw,base:0,h:fh}];h=y1+330;}
  if(tip==='dolan'){ // önü kapalı sundurma: üstünden aş, arkadan içeri kıvrıl
    const x=R(585,620),c=Z(236,216),der=Z(150,186);obs.push(box('building',x,0,54,c),box('slab',x,c,der+54,c+Z(30,42)));l.forms=[{x:x+54+Z(66,58),w:78,base:0,h:R(50,58)}];h=c+330;}
  if(tip==='tepe'){ // yüksek teras, önünde sarkan yük
    const base=Z(250,340),fx=R(720,800),x=fx-60;obs.push(box('building',x,0,fw+130,base),box('parapet',x,base,18,base+R(30,46)));const b=base+Z(178,160);obs.push(...hang(fx+fw/2-34-Z(150,120),68,b+20,b+66,b+190,move(0,Z(30,44),Z(66,52)/10,F(0,6))),box('jib',x-210,b+190,430,b+222));l.forms=[{x:fx,w:fw,base,h:fh}];h=b+250;}
  if(tip.includes('+')){ // iki aşama: önce yakındaki dar yer, sonra uzaktaki geçit
    const [A,B]=tip.split('+'),w1=R(86,96),h1=R(60,72);let sag;
    if(A==='kuyu'){const x=R(566,580),y1=Z(150,200),pay=Z(50,38);obs.push(box('building',x,0,56,y1));const fx=x+56+pay;l.forms=[{x:fx,w:w1,base:0,h:h1}];sag=fx+w1+pay;const y2=Z(190,236);obs.push(box('building',sag,0,56,y2));sag+=56;}
    if(A==='dolan'){const x=R(566,580),c=Z(232,214),der=Z(150,176);obs.push(box('wall',x,0,34,c),box('slab',x,c,der+34,c+30));l.forms=[{x:x+34+58,w:78,base:0,h:54}];sag=x+34+der;}
    if(A==='teras'){const x=R(590,620),b1=Z(200,250);obs.push(box('building',x,0,w1+90,b1));l.forms=[{x:x+45,w:w1,base:b1,h:h1}];sag=x+w1+90;}
    if(B==='pencere'){const fx=yer(0,fh,fw),x=Math.max(sag+90,fx-R(130,170)),s=R(110,140),ust=s+Z(180,150);obs.push(box('wall',x,0,28,s),box('slab',x-8,ust,Math.round(fx+fw+120-x),ust+36),box('building',x-8,ust+36,Math.round(fx+fw+120-x),ust+190),box('back',fx+fw+82,0,30,ust));l.forms.push({x:fx,w:fw,base:0,h:fh});h=ust+260;}
    if(B==='tel'){const fx=yer(0,fh,fw),w=R(130,160),x=Math.max(sag+50,fx-60-w),y1=R(112,128),g=Z(212,184);l.wires=[wire(x,x+w,y1,8),wire(x,x+w,y1+26,8),wire(x,x+w,y1+26+g,8),wire(x,x+w,y1+52+g,8)];l.poles=[x,x+w];l.forms.push({x:fx,w:fw,base:0,h:fh});h=y1+g+260;}
    if(B==='yuk'){const fx=yer(0,fh,fw),x=(sag+fx)/2-34|0,b=Z(200,180);obs.push(...hang(x,68,b,b+46,600,move(0,Z(44,58),Z(66,52)/10,F(0,6))),box('jib',x-120,600,fx+fw+190-x,632));l.forms.push({x:fx,w:fw,base:0,h:fh});h=660;}
    if(B==='raf'){const base=R(130,170),fx=yer(base,fh,fw),x=fx-R(120,150),g=Z(230,206);obs.push(box('terrace',x,0,fx+fw+110-x,base),box('slab',x-20,base+g,fx+fw+130-x,base+g+36),box('back',fx+fw+80,base,30,base+g));l.forms.push({x:fx,w:fw,base,h:fh});h=base+g+180;}
  }
  l.obs=l.obs.filter(o=>o.w>0&&o.h>0);if(l.wires)l.obs=l.obs;for(const f of l.forms){f.band=l.band;f.rate=l.rate;}const L=l.forms[l.forms.length-1];l.view={x0:-14,x1:Math.max(1080,L.x+L.w+150),h:Math.max(560,h)};return l;};
window.ORNEK=q=>{const o=[],k=q.length<24,b=k?1:5,a=k?2:5;for(let i=b;i<q.length-(k?1:3);i+=a)o.push(q[i]);return o;};
window.OZEN=(l,sol,N,ss,hiz=1.7)=>{const path=sol.path.map((q,f)=>{const o=ORNEK(q);const F=l.forms[f];o.push([F.x+F.w/2,F.base+F.h+88]);return o;});let ok=0,tt=0,why={},rs=177;const rnd=()=>{rs=(rs*16807)%2147483647;return rs/2147483647;};
 for(let n=0;n<N;n++){T.G.play='serbest';T.useLevel(l,l.boom,'wipe');T.boom.rel=T.startRel(l);T.fk(T.boom.rel);T.hoseReset();T.syncCtrl();T.G.t=rnd()*30;let hit=null,c1=0;const mov=dt=>{T.G.t+=dt;T.env();T.moveBoom(dt);T.moveHose(dt);c1++;const c=T.checkHits();if(c&&c.d<=0)hit=(c.r?c.r.type:c.kind);};
  for(let f=0;f<path.length&&!hit;f++){T.G.fi=f;path[f].forEach((w,wi)=>{const last=wi>=path[f].length-1,x=w[0]+(last?0:(rnd()-.5)*2*ss),y=w[1]+(last?0:(rnd()-.5)*2*ss);for(let q=0;q<900&&!hit;q++){const dx=x-T.goal.x,dy=-y-T.goal.y,d=Math.hypot(dx,dy);if(d<1&&Math.hypot(T.goal.x-T.boom.tip.x,T.goal.y-T.boom.tip.y)<6)break;const m=Math.min(d,hiz);if(d>.01){T.goal.x+=dx/d*m;T.goal.y+=dy/d*m;}mov(1/120);}});for(let q=0;q<360&&!hit;q++)mov(1/120);}
  if(hit)why[hit]=(why[hit]||0)+1;else{ok++;tt+=c1/120;}}return {ok:Math.round(ok/N*100),sn:+(tt/Math.max(1,ok)).toFixed(1),why};};};
