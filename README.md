# AP–YKS Üniversite Rehberi

Lise ders seçimi, **AP + YKS** müfredat dengesi ve yurtiçi/yurtdışı üniversite başvuruları için gönüllü veli/öğrenci katkısına açık, **tamamen ücretsiz ve tarayıcı içinde çalışan** karar destek aracıdır.

**Canlı Uygulama:** https://zekaisuni.github.io/ap-yks-uni-rehberi/

> **Önemli Sorumluluk Reddi:** Bu uygulama **resmî bir okul veya kurum uygulaması değildir** ve karar verici değildir. Seçmeli ders kural motoru, örnek olarak *2027–2028 örnek AP/YKS uyumlu özel lise seçmeli ders çizelgesi* referans alınarak hazırlanmıştır. Kurallar, harçlar ve sınav tarihleri her yıl değişebilir; nihai karar **öğrenci ve aileye** aittir; karar öncesinde güncel okul kuralları ve ilgili üniversitelerin resmî web siteleri mutlaka kontrol edilmelidir.

## Gizlilik (KVKK — Sıfır Veri)
- Uygulama **%100 tarayıcı içinde (client-side)** çalışır.
- Girdiğiniz not ortalaması, sınıf, vatandaşlık, bütçe veya ders seçimleri **hiçbir sunucuya gönderilmez**; yalnızca kendi cihazınızdaki `localStorage` alanında saklanır.
- İsterseniz **JSON Kaydet / JSON Yükle** düğmeleriyle planınızı kendi bilgisayarınızda saklayabilirsiniz.

## Kapsam (v1.0 Açık Kaynak)
- **Tüm Sınıflar:** Hazırlık ve L9 erken yol haritası + L10/L11/L12 tam ders kural motoru (`4×5s` L11, `5×5s` L12, zorunlu İngilizce, `Matematik Uygulamaları`, Sanat şartı, Proje kotası).
- **10 Dengeli Akademik Alan:**
  - *Sayısal (SAY):* CS/Yazılım/AI, Çekirdek Mühendislik, Mimarlık & 3B Tasarım, Biyomedikal/Biyomühendislik, Moleküler Biyoloji/Temel Bilimler, **Tıp & Diş Hekimliği**
  - *Eşit Ağırlık (EA):* **Ekonomi/İşletme/Finans**, **Hukuk/Siyaset/Uİ**, **Psikoloji & Bilişsel Bilimler**
  - *Sözel / Sanat (SÖZ/DİL):* **Beşeri Bilimler, Edebiyat, Medya & Güzel Sanatlar**
- **Tam YKS Açık Analizi:** Seçili alanlara göre `SAY`, `EA` ve `SÖZ` AYT kapsam ve köprü önerileri.
- **Canlı "Bu Ders Olmazsa Ne Olur?" Duyarlılık Analizi:** Bir dersi çıkarınca veya yedeğiyle takas edince hangi üniversitelerin açılıp kapandığını anında gösterir.
- **Hızlı Başlangıç (Ters Sorgu):** Hedefini bilen öğrenciler için doğrudan alan veya üniversite+bölüm seçerek gereken AP, sınav, harç ve kabul özetini anında görme
- **72 Derslik Katalog:** 26 AP + 46 AP dışı/seçmeli ders; L11/L12 kural ve YKS açık kontrolü
- **Veritabanı:**
  - **95 resmî doğrulanmış üniversite dosyası** (Türkiye 10, İngiltere 18, Kıta Avrupası 39, ABD 28)
  - **61 bildirimsel topluluk kartı** (`data/community_pathways.json`) ile toplam **107 canlı üniversite/program yolu**

## Yerel Çalıştırma
```bash
cd app
npm ci
npm run dev
```

Tek dosya çevrimdışı HTML üretmek için:
```bash
cd app
npm run build:standalone
```
Çıktı: `ap-yks-uni-rehberi.html`

## Topluluk Katkısı ve Yıllık Bakım
Harç, sınav veya tarih güncellemeleri tek satır kod yazmadan yapılabilir. Adım adım kılavuz için **[KATKI_REHBERI.md](KATKI_REHBERI.md)** dosyasına bakınız.

## Lisans
[MIT](LICENSE)
