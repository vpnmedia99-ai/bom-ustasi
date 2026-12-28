// havuzu süreleriyle oyuna göm. LIGP: [tohum, süre]
const fs=require('fs'),{sec}=require('./son');const F=require('path').join(__dirname,'../..')+'/rekabetci/index.html';let s=fs.readFileSync(F,'utf8');const YUK=/cati|makas|kepenk|slalom/,out=[];
for(let k=0;k<10;k++){const n={},l=[];for(const q of sec().filter(q=>q.k===k).sort((a,b)=>a.ok-b.ok)){if((n[q.tip]=(n[q.tip]||0)+1)>7)continue;const t=Math.max(...Object.values(q.h).map(v=>v[1])),iki=q.tip.includes('+'),dk=/Döşeme|döşeme/.test(q.tag)?10:/erde duvar/.test(q.tag)?9:/oyu beton/.test(q.tag)?3.2:2.6,dok=dk+(iki?2.6:0);
  l.push([q.sd,Math.round(t*1.9+dok*1.3+5.5-k*.25+(YUK.test(q.tip)?3:0)+(k<1?0:k<4?1:k<7?2:3))]);}
 out.push(l.sort((a,b)=>a[0]-b[0]));console.log('k'+k,l.length,'süre',Math.min(...l.map(q=>q[1])),'-',Math.max(...l.map(q=>q[1])));}
const a=/const LIGP=\[.*\];\n/;if(!a.test(s))throw 'yok';s=s.replace(a,'const LIGP='+JSON.stringify(out)+';\n');fs.writeFileSync(F,s);
