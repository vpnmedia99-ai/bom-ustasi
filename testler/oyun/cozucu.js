// Oyunun kendi fiziğiyle yol arayan çözücü. node solve.js <iş> ...
const L=require('./lib');
const fn=()=>{window.LOADS=s=>{const {boom,hose,G}=T;for(let i=0;i<s.r.length;i++)boom.rel[i]=s.r[i];T.fk(boom.rel);s.h.forEach((q,i)=>{hose[i].x=q[0];hose[i].y=q[1];});G.t=s.t;T.env();};window.SOLVE=(l,model,{margin=3,max=6000,seed=1,ms=9000}={})=>{const {G,boom,hose,goal,ctrl}=T;let rs=seed*99991;const rnd=()=>{rs=(rs*16807)%2147483647;return rs/2147483647;};
 G.play='serbest';T.useLevel(l,model,'wipe');G.t=0;T.env();boom.rel=T.startRel(l);T.fk(boom.rel);T.hoseReset();T.syncCtrl();
 const snap=()=>({r:boom.rel.slice(),h:hose.map(q=>[q.x,q.y,q.px,q.py]),c:[ctrl.x,ctrl.y,ctrl.vx,ctrl.vy],t:G.t});
 const load=s=>{for(let i=0;i<s.r.length;i++)boom.rel[i]=s.r[i];T.fk(boom.rel);s.h.forEach((q,i)=>{hose[i].x=q[0];hose[i].y=q[1];hose[i].px=q[2];hose[i].py=q[3];});ctrl.x=goal.x=s.c[0];ctrl.y=goal.y=s.c[1];ctrl.vx=s.c[2];ctrl.vy=s.c[3];G.t=s.t;T.env();};
 for(let i=0;i<60;i++)T.moveHose(1/120);const mov=l.obs.some(o=>o.mv),t0=performance.now();let h0=T.checkHits();if(h0&&h0.d<=margin)return {ok:false,why:'baş '+(h0.r?h0.r.type:h0.kind)+' '+h0.d.toFixed(0)};
 let cur=snap(),tot=0,exp=0;const path=[];
 for(let fi=0;fi<l.forms.length;fi++){G.fi=fi;const f=l.forms[fi],gx=f.x+f.w/2,gy=-(f.base+f.h)-88;const seen=new Set(),open=[];let bb=1e9;const push=(s,p,a)=>{const pr=Math.hypot(s.c[0]-gx,s.c[1]-gy)+rnd()*160;open.push([pr,s,p,a]);};push(cur,null,null);let sol=null;
  const lim=performance.now()+ms;
  while(open.length&&!sol&&performance.now()<lim){let bi=0;for(let q=0;q<Math.min(open.length,60);q++){const j=open.length<60?q:Math.floor(rnd()*open.length);if(open[j][0]<open[bi][0])bi=j;}const nd=open[bi];open[bi]=open[open.length-1];open.pop();exp++;
   for(let a=0;a<9;a++){load(nd[1]);const an=a*Math.PI/4,sp=a===8?0:230*boom.m.v;if(a===8&&!mov)continue;let dead=false;const n=mov?26:18;
    for(let k=0;k<n;k++){G.t+=1/120;T.env();goal.x=ctrl.x+Math.cos(an)*sp/8;goal.y=ctrl.y+Math.sin(an)*sp/8;if(!sp){goal.x=ctrl.x;goal.y=ctrl.y;}T.clampGoal();T.moveBoom(1/120);T.moveHose(1/120);const c=T.checkHits();if(c&&c.d<=margin){dead=true;break;}}
    if(dead)continue;const e=hose[6],z=T.zone(),tp=boom.tip;const mid=boom.P[boom.n>>1],key=[tp.x/22|0,tp.y/22|0,mid.x/70|0,mid.y/70|0,mov?(G.t*1.6|0)%12:0].join();if(seen.has(key))continue;seen.add(key);const s=snap();{const q=Math.hypot(tp.x-gx,tp.y-gy);if(q<bb){bb=q;window.BEST=s;}}
    if(e.x>z.x+3&&e.x<z.x+z.w-3&&e.y>z.y+3&&e.y<z.y+z.h-3){ // 4 sn yerinde bekle: hâlâ çarpmıyorsa döküm mümkün
      let bad=false;goal.x=ctrl.x;goal.y=ctrl.y;for(let k=0;k<600;k++){G.t+=1/120;T.env();T.moveBoom(1/120);T.moveHose(1/120);const c=T.checkHits();if(c&&c.d<=margin){bad=true;window.BADS=(window.BADS||[]);BADS.push((c.r?c.r.type:c.kind)+' kol'+c.part+' t'+k);break;}}
      if(!bad&&f.tur==='doseme'){const y=ctrl.y;for(const X of [f.x+14,f.x+f.w-14,f.x+f.w/2]){let ok=0;for(let k=0;k<700&&!bad;k++){goal.x=X;goal.y=y;T.clampGoal();G.t+=1/120;T.env();T.moveBoom(1/120);T.moveHose(1/120);const c=T.checkHits();if(c&&c.d<=margin)bad=true;if(Math.abs(hose[6].x-X)<9&&k>60){ok=1;break;}}if(!ok)bad=true;if(bad)break;}}
      if(!bad){sol={s:snap(),nd,tip:[tp.x,tp.y]};break;}}
    open.push([Math.hypot(s.c[0]-gx,s.c[1]-gy)+rnd()*160,s,nd,a]);}
  }
  if(!sol)return {ok:false,near:bb|0,why:'kalıp '+(fi+1),exp,open:open.length,ms:performance.now()-t0|0};
  const w=[];let q=sol.nd;while(q){w.push([q[1].c[0]|0,-q[1].c[1]|0]);q=q[2];}path.push(w.reverse());cur=sol.s;}
 return {ok:true,exp,ms:performance.now()-t0|0,path};};};
module.exports=async()=>{const o=await L();await o.p.evaluate(()=>{window.requestAnimationFrame=()=>0;});await o.p.waitForTimeout(50);await o.p.evaluate(fn);await o.p.evaluate(()=>{window.gen0=T.gen;});return o;};
module.exports.fn=fn;
if(require.main===module)(async()=>{const {b,p,errs}=await module.exports();const [,,from,to,step,mg]=process.argv;
 for(let i=+from;i<+to;i+=+step){const r=await p.evaluate(([i,mg])=>{const l=T.LEVELS[i];const r=SOLVE(l,l.boom,{margin:mg});delete r.path;return l.name+' '+l.boom+' '+JSON.stringify(r);},[i,+mg]);console.log(i+1,r);}console.log(errs.join());await b.close();})();
