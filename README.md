# Blokvarn

Kare kare karakterlerle oynanan, çok oyunculu tarayıcı FPS oyunu. Bilgisayarda, tablette ve telefonda çalışır, kurulum gerekmez.

Eski adı: Arena Strike 3D.

**Oyna:** https://tanto81pro.github.io/blokvarn/

## Nasıl oynanır

- **Botlarla oyna:** tek başına, oda kurmadan.
- **Hemen oyna:** açık bir oda varsa ona girer, yoksa yeni oda açar.
- **Oda kur:** 4 harfli bir kod çıkar. Duraklat ekranındaki davet linkini gönder ya da arkadaşların **Odaya katıl** deyip kodu yazsın.

| Tuş | Ne yapar |
| --- | --- |
| WASD | Yürü |
| Boşluk | Zıpla |
| Shift | Kay |
| Q | Atıl |
| Sağ tık | Nişan al |
| 1 / 2 / 3 | Silah değiştir |
| 4 | Ekipman kullan |
| E | Sandık aç |
| R | Şarjör doldur |
| F | Silahı incele |

Telefonda ve tablette tuşlar ekranda çıkar.

## İçinde neler var

- 6 mod: Serbest Savaş, Takım Savaşı, Silah Yarışı, Son Kalan, Düello, Zombi Salgını
- Seviye sistemi, danslar, öldürme efektleri, isim renkleri
- 5 harita: Liman, Çarşı, Kale, Neon Üs, Vadi
- 13 silah, 5 ekipman, 8 karakter, 12 bıçak görünümü
- 3 bot seviyesi: Kolay, Orta, Zor
- Maçta kazanılan puanlarla alışveriş yapılan mağaza
- Ek puan kazandıran görevler
- Türkçe ve İngilizce dil desteği (Ayarlar > Dil / Language)
- Dünya sıralaması ve 3 ayda bir yenilenen dönem sıralaması: dönem birincisine adının yazılı olduğu, her dönem farklı tasarımlı, efektli ve özel animasyonlu şampiyon kılıcı + 150.000 SC + 5 seviye; ikinciye ve üçüncüye SC ve seviye
- Şampiyon kılıçları ve pençelerde uyanış: sağ tıkla (dokunmatikte NİŞAN) her silahın kendi sahnesi oynar, ardından 12 saniye boyunca sağ tık o silahın yeteneğini kullanır (ejder, buz patlaması, bumerang, hilal dalgası, kara delik, zincir şimşek, gölge atılışı, güneş ışını ve dahası)
- Ying-Yang Pençe'nin ultisi: her uyanışta bir kez, 6 saniye boyunca 12 metrelik alan siyah-beyaz olur, yer dönen dev bir ying-yang'a dönüşür ve içindeki rakipler saniyede 8 hasar alır
- Her özel kılıcın kendi karakteri var (12 karakter), kılıç kazanılınca birlikte gelir. Sıralamadaki "Ödüllere bak" ekranı kılıcı, karakteri, uyanışı ve yeteneği canlı gösterir
- Telefonda sade düzen: ekranda yalnız gereken tuşlar durur, kalanlar ☰ içinde. Tuş adları eldeki silaha göre değişir (ATEŞ/VUR, NİŞAN/UYANIŞ/ULTİ). Ayarlar > Tuş düzeni ile hepsi geri gelir
- Üst üste 4 dönem birincisi olana üç pençeden biri (Ying-Yang, Ateş-Buz, Sakura), sekiz şampiyon kılıcının tamamına sahip olana Sekiz Ruh
- Günlük giriş ödülü (7 günlük seri, 7. gün 25.000 SC)
- Arkadaş davet linki: gelen arkadaş ilk maçını bitirince ikisi de 5.000 SC alır
- Her bıçağın kendi savurma, çekme ve inceleme hareketi, sesi ve izi; silahlarda ayrı çekme ve inceleme
- Nasıl oynanır kılavuzu ve 12 adımlık eğitim (ilk açılışta önerilir)
- Hile koruması: hız, uçma, duvar, şarjörsüz ateş, otomatik nişan ve oyun hızlandırma denetimi
- Tek tuşla klip: K tuşu (telefonda KLİP) son 10 saniyeyi video olarak kaydeder, paylaşılabilir
- Google hesabıyla bulut kayıt: ilerleme cihazlar arasında taşınır
- Kayıt koruması: kayıt dosyası imzalı saklanır, dışarıdan değiştirilirse kabul edilmez; SC kazanma hızı sınırlıdır, günlük ödül ve dönemler sunucu saatine göre işler

## Geliştirme

Oyunun düzenlenebilir kaynak kodu `kaynak/` klasöründe durur. `kaynak/game.js` değiştirilir, sonra `kaynak/build.sh` çalıştırılınca `index.html` yeniden oluşur (Node.js gerekir).

## Google'da çıkmak

Adres Google Search Console'da `https://tanto81pro.github.io/blokvarn/` olarak kayıtlı, site haritası `sitemap.xml`. `googlea503c34565dca249.html` doğrulama dosyasıdır, silinmemeli. Eski adres (`/Arena-Strike-3D/`) buraya yönlendirir.

## İsteğe bağlı reklam (reklam izle, SC kazan)

Menüdeki "Reklam izle" düğmesi kendi CurseForge modlarımızın 18-20 saniyelik tanıtımını oynatır. Sonuna kadar izleyen 2.500 SC alır; 3 dakikada bir, günde en çok 10 kez. Ödül izlemeye verilir, indirmeye değil. Videolar `reklam/` klasöründe, listesi `kaynak/game.js` içindeki `HADS` dizisinde. `ADC` satırına AdSense kimliği yazılırsa yerine Google reklamı gösterilir.

## Google ile kaydetme ve sıralama güvenliği (Firebase ayarları)

Oyundaki "Google ile kaydet" butonu, Firebase'de Google girişi açılınca kendiliğinden görünür. Açmak için Firebase konsolunda (`arena-strike` projesi):

1. Authentication > Sign-in method > Google'ı etkinleştir.
2. Authentication > Settings > Authorized domains bölümüne `tanto81pro.github.io` ekle.
3. Firestore Database > Rules sekmesine bu klasördeki `firestore.rules` dosyasının içeriğini yapıştırıp yayınla. Bu kurallar sıralamada sahte puanı sunucu tarafında engeller, bulut kayıtları sadece sahibinin okumasına izin verir ve çok oyunculu odaları eskisi gibi açık tutar. Firestore "test modu"nda açıldıysa bu kurallar, test modunun süresi dolunca oyunun bozulmasını da önler.
