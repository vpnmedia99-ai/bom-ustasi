// Yayındaki üç liste okunabiliyor mu? Yalnız okur, hiçbir şey yazmaz. Üçü de 200 olmalı.
const F='https://firestore.googleapis.com/v1/projects/bom-ustasi/databases/(default)/documents',G=Math.floor(Date.now()/864e5),H=Math.floor((G+3)/7);
const s=(y,a,d)=>fetch(F+'/'+y+':runQuery',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({structuredQuery:{from:[{collectionId:'skor'}],orderBy:[{field:{fieldPath:a},direction:d}],limit:50}})}).then(async r=>r.status+' ('+(await r.json()).filter(x=>x.document).length+' satır)').catch(e=>'ulaşılamadı: '+e.message);
(async()=>console.log('lig',await s('usta/'+H,'sira','DESCENDING'),'| günlük',await s('gun/'+G,'sure','ASCENDING'),'| kariyer',await s('kariyer/1','puan','DESCENDING')))();
