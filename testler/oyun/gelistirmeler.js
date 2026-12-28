// rehber ek puanı 4 durum + iş ortasında açma, çelik koruma, vana, tekrar ödemesi
const S=require('./cozucu');(async()=>{const {b,p,errs}=await S();
console.log(await p.evaluate(()=>{const o=[],D=document;const bas=(i,m,up={})=>{T.K.up=up;T.G.play='kariyer';T.G.lvl=i;T.useLevel(T.LEVELS[i],m,'wipe');for(let k=0;k<900&&T.G.mode!=='play';k++)T.step(1/120);T.G.ol=[];T.G.isr=null;T.G.yag=null;};
const puan=()=>{T.G.prec=T.LEVELS[T.G.lvl].forms.map(()=>.8);T.G.time=20;T.success();const r=[...D.querySelectorAll('#card .rows>div')].map(e=>[...e.children].map(c=>c.textContent).join(' ')).filter(x=>/ehber|eliştirme|Puan/.test(x)).join(', ');T.setMode('menu');return r;};
for(const i of [0,4])for(const [k,s] of [[1,1],[0,1],[1,0],[0,0]]){T.AYAR.kesik=!!k;T.AYAR.sari=!!s;T.K.r=[];bas(i,i?'47':'37');o.push('İş '+(i+1)+' kesik '+(k?'açık':'kapalı')+' sarı '+(s?'açık':'kapalı')+': '+puan());}
// iş ortasında aç-kapat
T.AYAR.kesik=false;T.AYAR.sari=false;bas(0,'37');T.ayarAc();const kut=[...D.querySelectorAll('#ayarp input,#ayarp button,#ayarp [role=switch]')];o.push('ayar öğeleri '+kut.map(e=>e.id||e.innerText).join(','));const kk=D.getElementById('akesik')||kut.find(e=>/kesik/i.test(e.id));if(kk){kk.click();kk.click();}T.ayarKapa();o.push('iş ortasında açıp kapatınca: kesik '+T.AYAR.kesik+' '+puan());
T.AYAR.kesik=T.AYAR.sari=true;
// tekrar ödemesi
T.K.r=[];T.K.para=0;bas(0,'37');puan();const p1=T.K.para;bas(0,'37');puan();o.push('ilk '+p1+', tekrar +'+(T.K.para-p1));
// serbestte satır yok
T.G.play='serbest';T.useLevel(T.LEVELS[0],'37','wipe');for(let k=0;k<900&&T.G.mode!=='play';k++)T.step(1/120);o.push('serbest: '+puan());
return o.join('\n');}));
console.log(await p.evaluate(()=>{const o=[];const vur=(i,m,up,X,Y)=>{T.K.up=up;T.G.play='kariyer';T.G.lvl=i;T.useLevel(T.LEVELS[i],m,'wipe');for(let k=0;k<900&&T.G.mode!=='play';k++)T.step(1/120);T.G.ol=[];T.G.isr=null;T.G.yag=null;const iz=[];let kor=T.G.kor;for(let q=0;q<1800;q++){T.goal.x+=Math.sign(X-T.goal.x)*Math.min(2,Math.abs(X-T.goal.x));T.goal.y+=Math.sign(Y-T.goal.y)*Math.min(2,Math.abs(Y-T.goal.y));T.step(1/120);if(T.G.kor!==kor){const n=T.checkHits();iz.push('tuttu (kalan '+T.G.kor+', açıklık '+(n?n.d.toFixed(0):'bol')+')');kor=T.G.kor;}if(T.G.mode!=='play')break;}return 'İş '+(i+1)+' koruma '+(up.koruma||0)+': '+(iz.join(', ')||'-')+' > '+T.G.mode+' '+(T.G.crash?T.G.crash.kind:'')+' deneme '+T.G.tries;};
const w=T.LEVELS[0].obs.find(q=>q.k==='wall')||T.LEVELS[0].obs[0];o.push(JSON.stringify(w).slice(0,120));
for(const u of [0,1])o.push(vur(0,'37',{koruma:u},w.x+10,-20));
const l=T.LEVELS[1];o.push('tel '+JSON.stringify(l.wires).slice(0,120));const wy=l.wires&&(l.wires.y||l.wires[0]&&l.wires[0].y);o.push(vur(1,'40',{koruma:1},700,-(wy||330)));
return o.join('\n');}));
console.log(errs.join()||'hata yok');await b.close();})().catch(e=>{console.log(String(e).slice(0,500));process.exit(1);});
