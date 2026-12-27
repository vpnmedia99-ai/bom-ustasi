const {ac,bosalt,ekle,H}=require('./ist');(async()=>{await bosalt();const x=await ac(),{p,bas}=x;const y=(a,b)=>console.log(a.padEnd(34),typeof b==='string'?b:JSON.stringify(b).replace(/\\n/g,' '));
await bas('#bLig');await p.waitForTimeout(700);y('boş liste',await x.lis());await p.screenshot({path:'g_bos.png'});
await bas('#lgo');await p.waitForTimeout(600);y('Başla → keşif sayacı',await p.evaluate(()=>!!document.querySelector('#ksay')+' '+T.G.play));
await x.tur(3,7350);y('takma ad ekranı',await p.evaluate(()=>document.querySelector('#nsub').innerText+' | '+[...document.querySelectorAll('.acts button')].map(b=>b.innerText).join(' / ')));await p.screenshot({path:'g_ad.png'});
await x.yaz('AMK');await bas('#nok');await p.waitForTimeout(200);y('uygunsuz ad',await p.textContent('#nsub'));for(let i=0;i<3;i++)await bas('[data-c="<"]');
await x.yaz('ŞÜKRÜ');await bas('#nok');await p.waitForTimeout(900);y('kayıt sonrası',await x.lis());await p.screenshot({path:'g_son.png'});
await bas('#syer');await p.waitForTimeout(200);y('Bu cihaz sekmesi',await x.lis());
// daha kötü tur: soru sorulur mu (yerel ilk 10 boş olduğu için evet), canlı satır değişmemeli
await x.tur(1,2000);y('ikinci turda ad hazır mı',await p.textContent('#nm'));await bas('#nok');await p.waitForTimeout(900);y('kötü tur sonrası',await x.lis());
for(let i=0;i<60;i++)await ekle('bot'+i,'BOT'+'ABCDEFGHIJ'[i%10],10,20000+i*10);await ekle('kotu','OROSPU',10,29000);await ekle('html','<img src=x onerror=alert(1)>',10,28990);
await p.evaluate(()=>T.goMenu());await bas('#bLig');await p.waitForTimeout(500);y('1 dk önbellek (eski liste)',await x.lis());
await p.reload();await p.waitForTimeout(500);await bas('#bLig');await p.waitForTimeout(900);y('60 oyuncu, ilk 50 dışı',await x.lis());y('kötü ad ve html',await p.evaluate(()=>[...document.querySelectorAll('#lic li')].slice(0,3).map(l=>l.innerText.replace(/\n/g,' ')).join(' ; ')+' img:'+document.querySelectorAll('#lic img').length));await p.screenshot({path:'g_dis.png'});
console.log(x.errs.filter(e=>!/ERR_FAILED|403|404/.test(e)).join('|')||'hata yok');await x.b.close();})().catch(e=>{console.log(e);process.exit(1);});
