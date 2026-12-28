// Yerel sunucu için hazırlık: oyunun yerel sunucuya bağlanan kopyası (canli.html) ve kuralların kopyası.
const fs=require('fs'),path=require('path'),K=process.env.KOK||path.join(__dirname,'../..'); // KOK: oyunun başka bir kopyası
const s=fs.readFileSync(path.join(K,'rekabetci/index.html'),'utf8'),a=/const CANLI=\{apiKey:'[^']*',projectId:'bom-ustasi'\}/g;
if((s.match(a)||[]).length!==1)throw 'Firebase ayarı bulunamadı';
fs.writeFileSync(path.join(__dirname,'canli.html'),s.replace(a,"const CANLI={apiKey:'x',projectId:'demo-bom'}"));
fs.copyFileSync(path.join(K,'firebase/firestore.rules'),path.join(__dirname,'firestore.rules'));console.log('hazır');
