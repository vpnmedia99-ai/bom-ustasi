// Çekilen olayların kaçı gerçekten geliyor, bom yolunu ne kadar bozuyor (oyunun kendi fiziği, hızlı benzetim)
const S=require('./cozucu');const src=require('fs').readFileSync(__dirname+'/kariyer.js','utf8');const M=eval(src.match(/const M=(\[[^\]]*\])/)[1]),P=require('./yol.json');const LY={};for(const f of [0,1,2])Object.assign(LY,require('./ligyol_'+f+'.json'));
(async()=>{const {b,p,errs}=await S();const [,,tip,l,N]=process.argv;for(const i of JSON.parse(l)){const m=tip==='k'?M[i]:LY[i].m,yol=tip==='k'?P[i]:LY[i].path;
console.log(await p.evaluate(([tip,i,m,yol,N])=>{const say={},gel={},son={};let temiz=0,carp=0,carpH=0;for(let t=0;t<N;t++){T.G.play=tip==='k'?'kariyer':'lig';T.K.up={};T.G.lvl=i;T.G.lk=i;const l=tip==='k'?T.LEVELS[i]:T.ligL(i);T.useLevel(l,m,'wipe');for(let k=0;k<900&&T.G.mode!=='play';k++)T.step(1/120);if(t===0)T.olayKur();
const hep=[...T.G.ol,...(T.G.yag?[T.G.yag]:[])];for(const e of hep)say[e.k]=(say[e.k]||0)+1;let ok=true;const hiz=1.6+Math.random()*.6;
for(let fi=0;fi<yol.length&&ok;fi++){T.G.fi=fi;T.G.ft=0;T.G.aligned=false;let W=yol[fi].slice();const f=T.cf();if(fi&&T.boom.tip.x<600)W=[...yol.slice(0,fi).flat(),...W];
 for(const w of [...W,W[W.length-1]])for(let q=0;q<700&&ok;q++){const dx=w[0]-T.goal.x,dy=-w[1]-T.goal.y,d=Math.hypot(dx,dy);if(d<3&&Math.hypot(T.goal.x-T.boom.tip.x,T.goal.y-T.boom.tip.y)<14&&!T.G.gust)break;const k=Math.min(d,T.G.gust?3.4:hiz);if(d>.01){T.goal.x+=dx/d*k;T.goal.y+=dy/d*k;}T.G.kalan=60;T.step(1/120);if(T.G.mode==='crash'){ok=false;if(T.G.gust||T.G.sag>.05)carpH++;}else if(T.G.mode!=='play')ok='bitti';}
 // hizada 2.5 sn bekle, sonra dökümü doldurmadan geç
 for(let q=0;q<300&&ok===true;q++){T.G.kalan=60;T.step(1/120);if(T.G.mode==='crash'){ok=false;if(T.G.gust||T.G.sag>.05)carpH++;}}
 for(const e of hep)if((e.k==='ruzgar'||e.k==='saganak')&&e.ok&&!e.g){e.g=1;gel[e.k]=(gel[e.k]||0)+1;}T.G.ev=null;T.G.gust=0;}
 if(ok)temiz++;else{carp++;const c=T.G.crash;son[c?(c.r?c.r.type:c.kind):'?']=(son[c?(c.r?c.r.type:c.kind):'?']||0)+1;}T.setMode('menu');}
return (tip==='k'?'iş ':'lig ')+(i+1)+' H'+m+': temiz '+temiz+'/'+N+' çarpma '+carp+' (olay sırasında '+carpH+') '+JSON.stringify(son)+' çekilen '+JSON.stringify(say)+' gelen '+JSON.stringify(gel);},[tip,i,m,yol,+N]));}
console.log(errs.join()||'');await b.close();})().catch(e=>{console.log(String(e).slice(0,500));process.exit(1);});
