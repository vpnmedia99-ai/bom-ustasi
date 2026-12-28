// Olayların kötü sonuçları, klavye, menüye dönüş, rozet kuralları, diğer modlar
const L=require('./lib');(async()=>{const {b,p,errs}=await L();const o=[],t=(a,b)=>o.push((b?'✓ ':'✗ ')+a);
const kur=(i,k,play='kariyer')=>p.evaluate(([i,k,play])=>{document.getElementById('menu').hidden=true;T.G.play=play;T.G.lvl=i;T.useLevel(T.LEVELS[i],T.LEVELS[i].boom,'wipe');T.G.isr=T.G.yag=null;T.G.ol=k?[{k,fi:0,at:.4}]:[];T.G.camK=1;const f=T.cf(),x=f.x+f.w/2,y=f.base+f.h+86;T.setMode('play');T.goal.x=x;T.goal.y=-y;T.boom.rel=T.pose(x,-y).slice();T.fk(T.boom.rel);T.syncCtrl();T.hoseReset(true);T.goal.x=T.ctrl.x;T.goal.y=T.ctrl.y;},[i,k,play]);
const W=(f,ms=9000)=>p.waitForFunction(f,null,{timeout:ms,polling:16}).then(()=>true,()=>false),E=f=>p.evaluate(f);
const bas=async()=>{await W(()=>T.G.aligned);await p.keyboard.down('Space');return W(()=>T.G.mode==='olay');};
if(process.env.OLB!=='2'){// klavye ile tıkanma
await kur(0,'tikanma');t('tıkanma boşlukla başladı',await bas());await p.keyboard.up('Space');for(let i=0;i<14&&await E(()=>T.G.ev&&T.G.ev.son===undefined);i++){await p.keyboard.press('Space');await p.waitForTimeout(100);}
t('boşlukla açıldı',await W(()=>T.G.mode==='play'&&T.G.oiyi===1));const lv=await E(()=>T.con.level);t('beton korundu '+lv.toFixed(2),lv>.2);
await p.keyboard.down('Space');await W(()=>T.con.level>=T.hedef()-.02||T.G.mode!=='pour');await p.keyboard.up('Space');t('devam dökümü 3 yıldız',await W(()=>T.G.mode==='card')&&!!await p.locator('#next').count());
await p.waitForTimeout(1200);t('ilk harç rozeti',await E(()=>!!T.RZ.a.ilk)&&(await p.innerText('#card')).includes('İlk harç'));
for(const [oi,d,bek] of [[1,0,'Sürpriz olay primi'],[1,1,'Keşif ve olay primi'],[0,1,'Doğru makine primi'],[0,0,'']]){await p.evaluate(([oi,d])=>{T.K.r=[];document.getElementById('card').innerHTML='';T.G.play='kariyer';T.G.lvl=2;T.useLevel(T.LEVELS[2],T.LEVELS[2].boom,'wipe');T.G.oiyi=oi;T.G.dogru=d;T.G.prec=T.G.L.forms.map(()=>1);T.success();},[oi,d]);await p.waitForTimeout(1500);const w=((await p.innerText('#card')).match(/[^\n]*(olay|makine) primi/i)||[''])[0];t(`prim satırı: '${w}'`,w===bek);}
// tıkanma süre dolar
await E(()=>document.getElementById('card').hidden=true);await kur(0,'tikanma');await bas();await p.keyboard.up('Space');const s0=await E(()=>T.G.time);t('hat patladı',await W(()=>T.G.ev&&T.G.ev.son!==undefined&&!T.G.ev.iyi,12000));t('patlayınca oyun sürüyor, prim yok',await W(()=>T.G.mode==='play')&&await E(()=>T.G.oiyi===0&&T.G.spillAll>=1));t('olayda süre işlemedi',await E(()=>T.G.time)-s0<.3);
// mikser çarpar, sonra düzelir
await kur(0,'mikser');await bas();await p.keyboard.up('Space');await W(()=>T.G.arka>=1);await p.keyboard.down('Space');t('fazla basınca çarptı',await W(()=>T.G.ev&&T.G.ev.hata===1));await p.keyboard.up('Space');await p.waitForTimeout(400);await p.keyboard.down('Space');await W(()=>T.G.ev.p+T.G.ev.v*.13>.9);await p.keyboard.up('Space');t('ikinci denemede yanaştı, prim yok',await W(()=>T.G.mode==='play')&&await E(()=>T.G.oiyi===0));
// olay ortasında yeniden başlat / iş panosu
await kur(0,'mikser');await bas();await p.keyboard.up('Space');await W(()=>T.G.arka>=1);await p.keyboard.press('r');await p.waitForTimeout(300);t('R ile sıfırlandı',await E(()=>T.G.ev===null&&T.G.arka===0&&T.G.mode!=='olay'));
await kur(0,'tikanma');await bas();await p.keyboard.up('Space');await p.click('#home');await p.waitForTimeout(400);t('iş panosuna dönüş temiz',await E(()=>T.G.ev===null&&T.G.gust===0)&&(await p.innerText('#final h2'))==='İş Panosu');await E(()=>document.getElementById('final').hidden=true);
}else{// ayar açıkken olay durur
await kur(0,'tikanma');await bas();await p.keyboard.up('Space');await p.click('#ayar');const a0=await E(()=>T.G.ev.t);await p.waitForTimeout(500);t('ayarda olay durdu',await E(()=>T.G.ev.t)===a0);await p.keyboard.press('Escape');await p.waitForTimeout(200);t('Esc ile sürdü',await E(()=>T.G.ev.t)>a0);
// rüzgâr
await kur(4,null);await E(()=>{T.boom.rel=T.startRel(T.LEVELS[4]).slice();T.fk(T.boom.rel);T.syncCtrl();T.hoseReset(true);T.goal.x=T.ctrl.x;T.goal.y=T.ctrl.y;T.G.ol=[{k:'ruzgar',fi:0,sn:.2}];T.G.ft=0;});await p.waitForTimeout(300);t('rüzgâr başladı',await E(()=>!!T.G.ev));await W(()=>T.G.ev&&T.G.ev.t>2.2);const sv=await E(()=>Math.abs(T.hose[6].x-T.hose[0].x));t('hortum savruldu '+sv.toFixed(0),sv>12);t('rüzgâr dindi',await W(()=>T.G.ev===null)&&await E(()=>T.G.gust===0&&['play','crash','intro'].includes(T.G.mode)));
// sağanak: çekilen saniyede başlar, döküm sürerken de sürer, biter
await kur(0,null);await E(()=>{T.G.ft=0;T.G.yag={k:'saganak',fi:0,sn:.4};});t('sağanak hemen başlamadı',await E(()=>T.G.sag===0));t('sağanak başladı',await W(()=>T.G.sag>.8));await p.screenshot({path:__dirname+'/sag.png'});t('uyarı yazısı',/Sağanak/.test(await p.innerText('#toast')));t('sağanakta hizalandı',await W(()=>T.G.aligned));t('dindi, ödül 1',await W(()=>!T.G.yag&&T.G.sag===0,12000)&&await E(()=>T.G.oiyi===1));
await kur(0,null);await E(()=>{T.G.ft=0;T.G.yag={k:'saganak',fi:0,sn:.1};});await W(()=>T.G.sag>.5);await p.keyboard.press('r');await p.waitForTimeout(500);t('R sağanağı bitirdi',await E(()=>T.G.sag===0));
// aynı kalıpta rüzgâr + tıkanma birbirini engellemez
await kur(0,'tikanma');await E(()=>{T.G.ol=[{k:'ruzgar',fi:0,sn:60},{k:'tikanma',fi:0,at:.3}];});t('rüzgâr beklerken tıkanma geldi',await bas());await p.keyboard.up('Space');
// olay yalnız kariyerde
t('serbestte olay yok',await E(()=>{let n=0;for(const pl of ['serbest','gunluk','yaris']){T.G.play=pl;for(let i=0;i<10;i++){T.G.lvl=i;T.olayKur();n+=T.G.ol.length+(T.G.isr?1:0)+(T.G.yag?1:0);}}return n===0;}));
// rozet kuralları
const rz=await E(()=>{const R=T.RZ;R.a={};R.n={temiz:[],kucuk:[],hassas:0,olay:0};T.G.play='kariyer';return JSON.stringify(R);});
t('rozet kaydı ayrı',await E(()=>{T.rozet('goz');return JSON.parse(localStorage.getItem('bomustasi.rozet')).a.goz===1;}));
await E(()=>{T.K.r=[{stars:3,points:1500,kar:1,itibar:1,time:9,tries:0,makine:'37'}];T.K.up={isik:2};T.K.para=5000;T.kSave();T.goMenu();});await p.waitForTimeout(200);await p.click('#fresh');await p.waitForTimeout(500);const yz=await p.innerText('#fresh');await p.click('#fresh');await p.waitForTimeout(500);t('kariyer silindi, rozet kaldı ('+yz+')',await E(()=>T.K.r.length===0&&T.K.para===0&&!T.K.up.isik&&!!JSON.parse(localStorage.getItem('bomustasi.rozet')).a.goz));
await p.reload();await p.waitForTimeout(400);t('yenileyince rozet duruyor',await E(()=>!!T.RZ.a.goz));
}console.log(o.join('\n'),'\n'+(errs.join()||'hata yok'));await b.close();})().catch(e=>console.log('HATA',e.message.slice(0,400)));
