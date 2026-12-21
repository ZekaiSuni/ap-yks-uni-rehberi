# Katkı ve Yıllık Bakım Rehberi

**AP–YKS Üniversite Rehberi**, tek bir kişinin değil tüm veli ve öğrenci topluluğunun kolayca güncelleyebilmesi için tasarlanmıştır. **Kod bilmeniz gerekmez.**

## Yöntem 1 — En Kolayı: Tek Tıkla Hata / Güncelleme Bildir (Issue)
1. Uygulamada ilgili üniversite kartındaki **"Veri Güncelle / Bildir"** düğmesine tıklayın.
2. Açılan GitHub Issue şablonuna değişen harcı, tarihi veya sınav kuralını ve **resmî üniversite URL'sini** yazın.
3. Gönüllü bakım ekibi bilgiyi doğrulayıp JSON dosyasına işler.

## Yöntem 2 — Kodsuz Yeni Üniversite veya Kural Ekleme (`data/community_pathways.json`)
Yeni bir üniversite veya bölüm kartı eklemek için TypeScript yazmanıza gerek yoktur. `data/community_pathways.json` dosyasını açıp diziye yeni bir nesne eklemeniz yeterlidir:

```json
{
  "id": "comm_ornek_uni",
  "region": "EU",
  "country": "Hollanda",
  "university": "Örnek Üniversitesi",
  "program": "B.Sc. Economics (%100 İngilizce)",
  "qsRankLabel": "QS #150",
  "qsRankNumeric": 150,
  "title": "Örnek Üniversitesi — Economics",
  "degreeDuration": "3 Yıl • İngilizce",
  "tuitionBand": "moderate",
  "tuitionLabel": "Yıllık harç (resmi sayfadan doğrulayınız)",
  "instructionLanguage": "EN",
  "relevantTrackIds": ["econ_business_finance"],
  "examplePrograms": ["B.Sc. Economics"],
  "requiredExams": ["IELTS 6.5", "TR + 4 AP"],
  "deadlineNote": "1 Mayıs",
  "sourceNote": "Resmi URL + kontrol tarihi",
  "rules": {
    "minCoreAp": 4,
    "requiresEconOrStats": true,
    "budgetGate": "moderate"
  },
  "advantages": ["Kısa avantaj"],
  "risks": ["Kısa risk"],
  "bridgeActions": ["Önerilen aksiyon"]
}
```

Geçerli `relevantTrackIds` değerleri:
`cs_software_modeling`, `core_engineering_cad`, `design_3d_industrial`, `biomed_medtech`, `molbio_compbio`, `medicine_health`, `econ_business_finance`, `law_ir_politics`, `psychology_cogsci`, `humanities_arts_media`.

## Yöntem 3 — Derin Resmî Üniversite Dosyası Ekleme (`arastirma/dossier_kit/`)
Kapsamlı bir üniversite dosyası (tüm programlar, burslar, son tarihler, doğrulama boşlukları) eklemek için:
1. `arastirma/dossier_kit/dossier_schema.json` dosyasını kullandığınız herhangi bir yapay zekâya verin.
2. Yalnızca üniversitenin **resmî alan adından** veri çekmesini ve doğrulayamadığı alanlara `UNVERIFIED` yazmasını isteyin.
3. Üretilen JSON'ı `arastirma/dossier_kit/gelen_json/` klasörüne kaydedip Pull Request açın.
4. `npm run test` otomatik olarak şema doğrulamasını ve tüm testleri çalıştırır.

## Gizlilik Kuralı
- Pull Request veya Issue açarken **hiçbir öğrencinin kişisel verisini (ad-soyad, kimlik, transkript, tam not dökümü vb.) eklemeyiniz.**
- Okul katalog PDF'lerini repoya yüklemeyiniz (`.gitignore` otomatik engeller).
