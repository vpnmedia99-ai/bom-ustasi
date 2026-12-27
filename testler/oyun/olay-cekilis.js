// olay çekilişi: aynı iş/saha art arda oynanınca düzen değişiyor mu, sağanak çalışıyor mu
const S=require('./cozucu');(async()=>{const {b,p,errs}=await S();
console.log(await p.evaluate(()=>{const o=[];const f=()=>[...T.G.ol,...(T.G.isr?[T.G.isr]:[]),...(T.G.yag?[T.G.yag]:[])].map(e=>e.k+(T.G.L.forms.length>1?'/k'+(e.fi+1):'')+(e.sn?'@'+e.sn.toFixed(1)+'sn':e.at?'@%'+(e.at*100|0):'')).join(' + ')||'olay yok';
for(const i of [1,2,4,7,9]){const l=T.LEVELS[i];T.G.play='kariyer';T.G.lvl=i;T.useLevel(l,l.boom||'47','wipe');const a=[];for(let k=0;k<4;k++){T.olayKur();a.push(f());}o.push('İş '+(i+1)+': '+a.join('  |  '));}
for(const k of [0,3,6,9]){T.G.play='lig';const l=T.ligL(k);T.useLevel(l,l.boom,'wipe');const a=[];for(let q=0;q<4;q++){T.olayKur();a.push(f());}o.push('Lig '+(k+1)+' (n='+l.olayN+(l.wind?', fırtına':'')+(l.fog?', kör':'')+'): '+a.join('  |  '));}
// aynı düzen art arda gelmez + dağılım
T.G.play='lig';let ayni=0,son='';const say={};let adet={};const l=T.ligL(3);T.useLevel(l,l.boom,'wipe');for(let i=0;i<3000;i++){T.olayKur();const L=[...T.G.ol,...(T.G.isr?[T.G.isr]:[]),...(T.G.yag?[T.G.yag]:[])];const z=L.map(e=>e.k+e.fi).sort().join();if(z===son)ayni++;son=z;adet[L.length]=(adet[L.length]||0)+1;for(const e of L)say[e.k]=(say[e.k]||0)+1;}o.push('3000 çekiliş saha 4: art arda aynı '+ayni+' '+JSON.stringify(say)+' adet '+JSON.stringify(adet));
// günlük ve serbestte olay yok
for(const m of ['gunluk','serbest','yaris']){T.G.play=m;const q=T.gen(43,true);T.useLevel(q,q.boom,'wipe');o.push(m+': '+f());}
return o.join('\n');}));
// sağanak: hortumun savrulması
console.log(await p.evaluate(()=>{T.G.play='kariyer';T.G.lvl=2;const l=T.LEVELS[2];T.useLevel(l,'47','wipe');for(let i=0;i<900&&T.G.mode!=='play';i++)T.step(1/120);T.G.ol=[];T.G.isr=null;const r=[];for(const y of [0,1]){T.G.yag=y?{k:'saganak',fi:0,sn:.5}:null;T.G.ft=0;let mx=0,sag=0,t=0;for(let i=0;i<1200&&T.G.mode==='play';i++){T.step(1/120);mx=Math.max(mx,Math.abs(T.hose[6].x-T.boom.tip.x));sag=Math.max(sag,T.G.sag);}r.push((y?'sağanakta':'sakin')+' savrulma '+mx.toFixed(0)+' şiddet '+sag.toFixed(2)+' oiyi '+T.G.oiyi+' bitti '+!T.G.yag+' '+T.G.mode);}return r.join(' | ');}));
console.log(errs.join()||'hata yok');await b.close();})().catch(e=>{console.log(e);process.exit(1);});
