# BOM USTASI test araçları

`rekabetci/index.html` dosyasını sanal tarayıcıda açıp oynatan betikler. Oyunun kendisi bunlara ihtiyaç duymaz.

**Canlı listelere dokunmazlar:** `oyun/lib.js` oyunun geçici bir kopyasını açar ve o kopyada Firebase ayarını boşaltır. Yalnızca `siralama/canli-kontrol.js` canlı veritabanına bağlanır, o da sadece okur.

## Kurulum

Node.js 22 gerekir. Komutlar `testler` klasöründe çalışır.

```
npm install
npx playwright install chromium
```

## Oyun testleri (`oyun/`)

| Komut | Ne yapar |
|---|---|
| `node oyun/kariyer.js d 1 2` | 1. ve 2. işi gerçek fareyle baştan sona oynar. `d` masaüstü, `l` yatay telefon, `p` dikey telefon |
| `node oyun/joystick.js 1` | Ekran joysticki: iki parmak, hız, çarpma kilidi, ayar anahtarı, telefonu çevirme. `2` sekiz ekran boyutuna, `3` sağdaki kolun kalıbı örtüp örtmediğine bakar. Sona `fuar` yazarsan Fuar Modu'nu dener |
| `node oyun/fuar-joystick.js p 2 1,2,3` | Fuar Modu bölümlerini joystickle oynar. `p` dikey, `l` yatay; `1` kol solda, `2` sağda; sonda bölüm numaraları |
| `JOY=1 node oyun/kariyer.js p 1 2` | İşleri joystickle oynar (`lig.js` için de geçerli). `JOY=2` kolu sağa alır, `KOLSUZ=1` joysticki kapatıp eski sürüklemeyi dener. Windows PowerShell: önce `$env:JOY=1` |
| `node oyun/lig.js p 1 3` | Usta Ligi'nin 1–3. sahalarını oynar. `BAS=3` ile 4. sahadan başlar |
| `HAVA=ruzgar:1 KASIRGA=1 node oyun/lig.js p 1 2` | Lig sahalarını seçilen havada oynar (`ruzgar:1`, `ruzgar:-1`, `saganak`, `sis`, `acik`). `KASIRGA=1` her sahaya kasırga koyar |
| `node oyun/hava.js` | Usta Ligi'nde hava ve kasırga kuralları |
| `node oyun/lig-yol.js 0 3` | Bu haftanın lig sahalarını çözer. Haftada bir `0 3`, `1 3` ve `2 3` ile üç kez çalıştırılır |
| `node oyun/ust-engel.js` | Hangi makine üst engele değmeden açılıyor, hangisi çarpıyor |
| `node oyun/ust-carpma.js` | Oyun sırasında üst engele çarpma, diğer modlarda engelin olmaması |
| `node oyun/yanlis-makine.js p` | Yanlış makine seçimi, sonuç kartı, yeniden seçim |
| `node oyun/kayit.js` | Kayıt, ödeme, mağaza, sıfırlama |
| `node oyun/magaza-tek-kademe.js p` | Tek kademeli mağaza: eski kayıt iadesi, takıp çıkarma, geliştirmesiz puan, sonuç kartının sığması |
| `node oyun/magaza.js` ve `gelistirmeler.js` | Mağaza geliştirmeleri, rehbersiz ek puan |
| `node oyun/olaylar.js` | Sürpriz olayların iyi ve kötü sonuçları, prim satırları |
| `node oyun/olay-cekilis.js` | Olayların rastgele dağılımı |
| `node oyun/olay-gelis.js k "[2,7]" 6` | 3. ve 8. işi olaylarla altışar kez benzetir (`k` kariyer, `l` lig; işler 0'dan sayılır) |
| `node oyun/dokum-hatalari.js` | Patlama, yığılma, eksik ve fazla döküm, klavye |
| `node oyun/ekranlar.js p` | Ekranlarda taşma (`p`, `s`, `l`, `d`) |
| `node oyun/paylasim.js` | Bölüm sonu istatistikleri ve paylaşım ekranı. Hiçbir yere mesaj göndermez |
| `node oyun/puan-dokumu.js p` | Sonuç ekranlarında puan dökümü ve açıklama balonları (`s`, `p`, `l`, `d`) |
| `node oyun/yenilikler.js` | Sürüm yazısı ve Yenilikler ekranı |
| `node oyun/fps.js` | En ağır sahnelerin hızı |

Betikler yaklaşık bir dakikada bitecek biçimdedir. 10 işi tek seferde oynatmak için süreyi uzat (her ekran boyutu birkaç dakika sürer):

```
SURE=460000 node oyun/kariyer.js d 1 10
```

Windows PowerShell'de aynı komut:

```
$env:SURE=460000; node oyun/kariyer.js d 1 10
```

## Sıralama testleri (`siralama/`)

Google'ın yerel Firebase sunucusunda çalışır, Java ve `firebase-tools` gerekir.

```
npm install --no-save firebase-tools@14
node siralama/hazirla.js
cd siralama
npx firebase emulators:start --project demo-bom
```

Sunucu açıkken ikinci bir pencerede, `testler` klasöründe **sırayla** çalıştır (aynı veritabanını paylaşırlar):

- Kurallar: `kural-usta.js`, `kural-lig.js`, `kural-gunluk.js`, `kural-kariyer.js`
- Tüm zamanlar listesi: `node siralama/tum.js`, sahte sunucuyla çalışır, canlı veriye dokunmaz
- Ekranlar: `lig-1.js`, `lig-2.js`, `lig-son-ekran.js`, `gunluk.js`, `gunluk-ekran.js`, `kariyer.js`

`gunluk.js` ve `kariyer.js` sonunda görünen 403 beklenir: 10 saniye dolmadan ikinci kayıt reddedilir.

`node siralama/canli-kontrol.js` yayındaki üç listenin okunabildiğine bakar, üçü de 200 vermeli.

`rekabetci/index.html` ya da `firebase/firestore.rules` değişince `hazirla.js` yeniden çalıştırılır.

`hazirla.js` oyunu bu dalın kendi kopyasından alır. Oyunun başka bir klasördeki halini denemek için `KOK` ver: `KOK=/yol/bom-ustasi node siralama/hazirla.js`. Sıralama testlerinde `SRC` verilmez.

## Usta Ligi saha havuzu (`havuz/`)

`ligGen` değişince sahalar yeniden seçilir. `havuz` klasöründe:

1. `node havuz.js 3 1 2` 4. saha için tek sayılı tohumları çözer ve özensiz oyuncunun başarısını ölçer (saha sırası 0'dan sayılır)
2. `node havuzhava.js 0 4` bulunan sahaları joystick hızıyla her havada sürer (dört parça: `0 4`, `1 4`, `2 4`, `3 4`)
3. `node son.js` uygun sahaları sayar
4. `node gom.js` seçilen tohumları ve süreleri oyundaki `LIGP` listesine yazar
