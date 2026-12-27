// Mağaza: satın alma, fiyat kademeleri, etkiler, menü
const S=require('./cozucu');(async()=>{const {b,p,errs}=await S();const J=f=>p.evaluate(f);
console.log(await J(()=>{const o=[];const el=x=>document.getElementById(x);localStorage.clear();
Object.assign(T.K,{para:0,up:{}});T.goMenu&&T.goMenu();
o.push('menü: '+[...document.querySelectorAll('#menu .mbtn button')].map(e=>e.innerText.replace(/\n/g,' / ')).join(' | '));
o.push('yarışma izi: '+!!el('attract')+' '+!!el('bFair')+' '+/Yarışma|Fuar/.test(document.body.innerHTML.replace(/<script[\s\S]*?<\/script>/g,'')));
el('bAt').click();o.push('başlık '+document.querySelector('#final h2').innerText+' kalem '+document.querySelectorAll('[data-u]').length+' parasız açık düğme '+document.querySelectorAll('[data-u]:not([disabled])').length);
let top=0;for(const a of Object.values(T.ATOLYE))for(const f of a[2])top+=f*1000;o.push('hepsinin toplamı '+top.toLocaleString('tr-TR'));
T.K.para=500000;T.shop();const q=()=>document.querySelector('[data-u=isik]');const pr=[];for(let i=0;i<4;i++){pr.push(q().innerText+(q().disabled?' (kapalı)':''));if(!q().disabled)q().click();}o.push('projektör: '+pr.join(' > ')+' kalan '+T.K.para+' kademe '+T.K.up.isik+' kayıt '+JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>/kariyer3/.test(k)))).up.isik);
return o.join('\n');}));
// etkiler
console.log(await J(()=>{const o=[];const git=(i,m,up,play='kariyer')=>{T.K.up=up;T.G.play=play;T.G.lvl=i;T.useLevel(T.LEVELS[i],m,'wipe');for(let k=0;k<900&&T.G.mode!=='play';k++)T.step(1/120);T.G.ol=[];T.G.isr=null;T.G.yag=null;};
git(0,'37',{});const s0=T.G.kalan;git(0,'37',{mesai:3});o.push('süre '+s0.toFixed(1)+' > '+T.G.kalan.toFixed(1));git(0,'37',{mesai:3},'serbest');o.push('serbestte süre (etkisiz olmalı) '+T.G.kalan.toFixed(1));
const h=u=>{T.K.up=u;T.G.play='kariyer';return T.hesap(T.LEVELS[5],'51',300,300,3,1,0,0).hasar;};o.push('hasar kesintisi '+h({})+' > '+h({sigorta:1})+' > '+h({sigorta:3}));
const hiz=u=>{git(0,'37',u);const x0=T.boom.tip.x;T.goal.x=x0+260;T.goal.y=T.boom.tip.y-60;let t=0;while(T.boom.tip.x<x0+150&&t<6&&T.G.mode==='play'){T.step(1/120);t+=1/120;}return t.toFixed(2)+' '+T.G.mode;};o.push('150 birim yol: '+hiz({})+' > '+hiz({hiz:3}));
return o.join('\n');}));
console.log(errs.join()||'hata yok');await b.close();})().catch(e=>{console.log(String(e).slice(0,400));process.exit(1);});
