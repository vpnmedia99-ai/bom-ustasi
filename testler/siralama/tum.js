// Tüm zamanlar sıralaması: sahte sunucuyla (gerçek veritabanına bağlanmaz). node siralama/tum.js
const fs=require('fs'),path=require('path'),os=require('os');const K=process.env.SRC||path.join(__dirname,'../../rekabetci/index.html');const s=fs.readFileSync(K,'utf8').replace(/const CANLI=\{apiKey:'[^']*',projectId:'[^']*'\}/,"const CANLI={apiKey:'x',projectId:'sahte'}").replace(/const LIG0=\d+/,'const LIG0=haftaNo()-11');const F=path.join(os.tmpdir(),'bom-tum.html');fs.writeFileSync(F,s);process.env.SRC=F;
const L=require('../oyun/lib');const H=Math.floor((Math.floor(Date.now()/864e5)+3)/7);let ok=0,kotu=0;const t=(a,b)=>{b?ok++:kotu++;console.log((b?'✓ ':'✗ ')+a);};
(async()=>{ // sunucu: hafta -> {oyuncu: {ad,saha,puan}}
 const V={};const koy=(h,u,ad,n,p)=>{(V[h]=V[h]||{})[u]={ad,n,p};};let eskiSil=0,is=[],kop=false,bozuk=0;
 const x=await L({viewport:{width:360,height:640},hasTouch:true,isMobile:true}),{b,c,p,errs}=x;const C={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};
 await c.route(/googleapis\.com/,async r=>{const q=r.request(),u=q.url();if(q.method()==='OPTIONS')return r.fulfill({status:200,headers:C});if(kop)return r.abort();const cev=(j,k=200)=>r.fulfill({status:k,headers:{...C,'content-type':'application/json'},body:JSON.stringify(j)});const B=q.postData()?JSON.parse(q.postData()):null;
  if(u.includes('accounts:signUp'))return cev({localId:'ben',idToken:'j',refreshToken:'r',expiresIn:'3600'});if(u.includes('/token'))return cev({user_id:'ben',id_token:'j',refresh_token:'r',expires_in:'3600'});
  let m=u.match(/usta\/(\d+):runQuery/);if(m){const h=+m[1],w=B.structuredQuery.where,al=w?+w.fieldFilter.value.integerValue:0;if(bozuk===h)return cev({},500);const l=Object.entries(V[h]||{}).map(([k,v])=>({k,...v,s:v.n*1e5+v.p})).filter(v=>v.s>al).sort((a,b)=>b.s-a.s).slice(0,B.structuredQuery.limit);is.push([h-H,l.length]);return cev(l.length?l.map(v=>({document:{name:`x/usta/${h}/skor/${v.k}`,fields:{ad:{stringValue:v.ad},saha:{integerValue:''+v.n},puan:{integerValue:''+v.p}}}})):[{readTime:'z'}]);}
  if(u.endsWith(':commit')){for(const w of B.writes){const y=(w.delete||w.update.name).match(/usta\/(\d+)\/skor\/(\w+)$/);if(!y){if(/\/lig\/297[34]\//.test(w.delete||''))eskiSil++;continue;}if(w.delete){if(V[y[1]])delete V[y[1]][y[2]];}else koy(+y[1],y[2],w.update.fields.ad.stringValue,+w.update.fields.saha.integerValue,+w.update.fields.puan.integerValue);}is.push(['yaz',B.writes.length]);return cev({writeResults:[]});}
  m=u.match(/usta\/(\d+)\/skor\/(\w+)$/);if(m&&q.method()==='DELETE'){if(V[m[1]])delete V[m[1]][m[2]];is.push(['sil',1]);return cev({});}return cev({},404);});
 const lis=()=>p.evaluate(()=>({n:document.querySelectorAll('#lic li').length,ilk:[...document.querySelectorAll('#lic li')].slice(0,4).map(l=>l.innerText.replace(/\n+/g,' ')),me:(document.querySelector('#lic .me')||{innerText:''}).innerText.replace(/\n+/g,' '),alt:document.querySelector('#lal').innerText,m:document.querySelector('#lic p')?document.querySelector('#lic').innerText:'',sec:[...document.querySelectorAll('.sek [aria-pressed=true]')].map(q=>q.innerText).join()}));
 const ac=async()=>{await p.evaluate(()=>T.goMenu());await p.tap('#bLig');await p.waitForTimeout(450);return lis();};
 koy(H-1,'a','AYŞE',8,15930);koy(H-1,'b','BORA',4,7450);let r=await ac();
 t('açılınca Tüm zamanlar seçili, geçen haftanın skorları görünüyor',r.sec==='Tüm zamanlar'&&r.n===2&&r.ilk[0].includes('AYŞE')&&r.ilk[1].includes('BORA'));await p.screenshot({path:'tum_360.png'});
 t('üç düğme de taşmıyor',await p.evaluate(()=>[...document.querySelectorAll('.sek button')].every(q=>q.scrollWidth<=q.clientWidth+1&&q.getBoundingClientRect().height<=48)));
 await p.tap('#scan');await p.waitForTimeout(350);r=await lis();t('Bu hafta: boş liste yazısı',/Bu hafta canlı listede henüz kimse yok/.test(r.m)&&r.sec==='Bu hafta');
 await p.tap('#syer');await p.waitForTimeout(150);r=await lis();t('Bu cihaz: boş',/Bu cihazda henüz skor yok/.test(r.m));
 // tur oyna: skor gönderilir, tüm zamanlarda yeri görünür
 const tur=async(n,pu,ad)=>{await p.evaluate(([n,pu])=>{T.startLig();T.G.kes=0;T.G.saha=n;T.G.score=pu;T.ligBitti('Süre doldu','Deneme');},[n,pu]);await p.waitForTimeout(200);if(ad)for(const h of ad)await p.tap(`[data-c="${h}"]`);await p.tap('#nok');await p.waitForTimeout(600);return lis();};
 r=await tur(5,9000,'CAN');t('tur bitince Tüm zamanlar açık, 2. sıradayım: '+r.alt,r.sec==='Tüm zamanlar'&&r.n===3&&r.me.includes('CAN')&&/Tüm zamanlarda 2\. sıradasın/.test(r.alt));
 await p.tap('#scan');await p.waitForTimeout(400);r=await lis();t('Bu hafta: 1. sıradayım',r.n===1&&/Bu hafta 1\. sıradasın/.test(r.alt));
 // aynı oyuncunun iki haftası: tek satır, en iyisi
 koy(H-3,'ben','CAN',9,17000);koy(H-3,'a','AYŞE',2,3000);await p.evaluate(()=>localStorage.removeItem('bomustasi.ustatum'));await p.reload();await p.waitForTimeout(300);r=await ac();t('aynı oyuncu iki haftada: tek satır, en iyi turu',r.n===3&&r.ilk[0].includes('CAN')&&r.ilk[0].includes('17.000')&&r.ilk[1].includes('AYŞE')&&r.ilk[1].includes('15.930'));
 // önbellek: biten haftalar yeniden okunmaz
 is=[];await p.reload();await p.waitForTimeout(300);await ac();t('yeniden açınca yalnızca son iki hafta okunuyor: '+JSON.stringify(is),is.length===2&&is.every(q=>q[0]>=-1));
 is=[];await p.tap('#fno');await ac();t('bir dakika içinde yeniden okumuyor',is.length===0);
 // kalabalık: 12 haftada haftalık 80 kişi; birleşim doğru mu, kaç satır okunuyor?
 let z=7;const rs=()=>(z=(z*16807)%2147483647)/2147483647;for(let h=H-11;h<=H;h++)for(let i=0;i<80;i++)koy(h,'k'+(rs()*300|0),'OYUNCU',1+(rs()*10|0),(100+(rs()*900|0))*10);
 const en={};for(let h=H-11;h<=H;h++)for(const[k,v]of Object.entries(V[h]||{}))en[k]=Math.max(en[k]||0,v.n*1e5+v.p);const dog=Object.values(en).sort((a,b)=>b-a).slice(0,50);
 await p.evaluate(()=>localStorage.removeItem('bomustasi.ustatum'));is=[];await p.reload();await p.waitForTimeout(300);r=await ac();await p.waitForTimeout(500);const g=await p.evaluate(()=>[...document.querySelectorAll('#lic li')].map(l=>+l.querySelector('em').innerText.match(/\d+/)[0]*1e5+ +l.querySelector('b').innerText.replace(/\D/g,'')));
 t(`12 hafta, 960 kayıt: ilk 50 birebir doğru; ${is.length} istek, ${is.reduce((a,q)=>a+q[1],0)} satır okundu`,JSON.stringify(g)===JSON.stringify(dog));
 is=[];await p.reload();await p.waitForTimeout(300);await ac();t('ikinci açılış: '+is.length+' istek, '+is.reduce((a,q)=>a+q[1],0)+' satır',is.length===2);
 // bağlantı yok / bir hafta okunamıyor
 kop=true;await p.reload();await p.waitForTimeout(300);r=await ac();t('bağlantı yokken uyarı ve Yeniden Dene',/ulaşılamadı/.test(r.m));kop=false;bozuk=H-1;await p.tap('#lyen');await p.waitForTimeout(400);r=await lis();t('bir hafta okunamazsa eksik liste gösterilmiyor',/ulaşılamadı/.test(r.m));bozuk=0;await p.tap('#lyen');await p.waitForTimeout(400);r=await lis();t('Yeniden Dene çalışıyor',r.n===50);
 // silme
 for(const h in V)for(const k in V[h])if(/^k/.test(k))delete V[h][k];await p.evaluate(()=>localStorage.removeItem('bomustasi.ustatum'));await p.reload();await p.waitForTimeout(300);await ac();await p.tap('#lsil');t('silmeden önce soruyor',/Bütün haftalardan/.test(await p.innerText('#lsil')));await p.tap('#lsil');await p.waitForTimeout(500);r=await lis();t('Kaydımı sil bütün haftalardan siliyor, başkalarına dokunmuyor',!Object.values(V).some(q=>q.ben)&&r.n===2&&!r.me);
 // bu cihaz: geçen haftaların turları da
 t('eski sahalardaki satırlar da silindi: '+eskiSil,eskiSil===2);
 await p.evaluate(h=>localStorage.setItem('bomustasi.usta.'+h,JSON.stringify([{ad:'ESKİ',n:7,p:12000}])),H-2);await p.tap('#syer');await p.waitForTimeout(150);r=await lis();t('Bu cihaz: eski haftanın turu da var',r.n===2&&r.ilk[0].includes('ESKİ')&&r.ilk[1].includes('CAN'));r=await tur(8,14000);await p.tap('#syer');await p.waitForTimeout(150);r=await lis();t('yeni turum bu cihazda 1. ve işaretli',r.me.startsWith('1')&&r.n===3);
 await p.evaluate(()=>T.goMenu());t('menüde rekor yazıyor: '+await p.innerText('#bLig small'),/rekorun 8 saha/.test(await p.innerText('#bLig small')));
 // günlük ve kariyer listeleri iki düğmeli kalmalı
 await p.tap('#bDaily');await p.waitForTimeout(350);t('Günlük Görev listesi aynı',await p.evaluate(()=>[...document.querySelectorAll('.sek button')].map(q=>q.innerText).join()==='Canlı ilk 50,Bu cihaz'));
 console.log(`${ok} geçti, ${kotu} kaldı`,errs.filter(e=>!/ERR_FAILED|50\d|404/.test(e)).join()||'hata yok');await b.close();})().catch(e=>{console.log('HATA',String(e).slice(0,500));process.exit(1);});
