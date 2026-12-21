/* eslint-disable */
// BU DOSYA scripts/sync-dossiers.mjs TARAFINDAN OTOMATİK ÜRETİLİR — ELLE DÜZENLEMEYİNİZ.
// Kaynak: data/community_pathways.json
import { DeclarativePathwayEntry, compileDeclarativePathway } from '../engine/genericRuleEvaluator';
import { PathwayDefinition } from '../types/domain';

export const COMMUNITY_PATHWAY_ENTRIES: DeclarativePathwayEntry[] = [
  {
    "id": "comm_eu_italy_imat_med",
    "region": "EU",
    "country": "İtalya",
    "university": "İtalya Devlet Tıp Fakülteleri (Milano, Roma, Bologna, Pavia vb.)",
    "program": "Medicine and Surgery (%100 İngilizce — Single-Cycle 6 Yıl)",
    "qsRankLabel": "IMAT • Devlet Tıp",
    "qsRankNumeric": 150,
    "title": "İtalya Devlet Tıp — IMAT (%100 İngilizce, Düşük ISEE Harç)",
    "degreeDuration": "6 Yıl • İngilizce",
    "tuitionBand": "low_scholarship",
    "tuitionLabel": "Gelire göre düşük devlet harcı + bölgesel burs (resmi okul sayfasından teyit ediniz)",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "medicine_health"
    ],
    "examplePrograms": [
      "Medicine and Surgery (6 yıl, AB-dışı kontenjanlı)",
      "Dentistry / Pharmacy (sınırlı İngilizce kontenjan)"
    ],
    "requiredExams": [
      "IMAT (İtalya İngilizce Tıp Giriş Sınavı — yıllık merkezi tarih)",
      "Türk Lise Diploması + YKS (TYT+AYT geçiş belgesi)",
      "Universitaly ön kayıt & vize süreci"
    ],
    "deadlineNote": "Eylül–Ekim IMAT (yıllık bakanlık takvimi kontrol edilir)",
    "sourceNote": "Topluluk başlangıç kartı — güncel IMAT kontenjan ve harçları her yıl Universitaly / MUR sayfasından teyit edilmelidir.",
    "rules": {
      "requiresYks": true,
      "requiresBioAndChem": true
    },
    "advantages": [
      "Avrupa'da AB-dışı öğrencilere İngilizce devlet tıbbına açılan en bilinen düşük maliyetli kapı.",
      "Yüksek ISEE/DSU burs olanağı (bölgeye göre)."
    ],
    "risks": [
      "AB-dışı kontenjanlar her üniversitede çok sınırlıdır; IMAT rekabeti yüksektir.",
      "Tek üniversite seçimi kuralı yıllara göre değişebilir; güncel çağrıyı kontrol edin."
    ],
    "bridgeActions": [
      "L11–L12'de AP Biyoloji/Biyoloji 2 + AP Kimya/Kimya 2 ve düzenli IMAT mantık/fen hazırlığı yapın.",
      "L12 Haziran'da YKS'ye mutlaka girin."
    ]
  },
  {
    "id": "comm_uk_ucat_med",
    "region": "UK",
    "country": "İngiltere",
    "university": "İngiltere Tıp Fakülteleri (Oxford, Cambridge, Imperial, UCL, Edinburgh, King's vb.)",
    "program": "MBBS / BMBS / Medicine (5–6 Yıl)",
    "qsRankLabel": "UCAT • Birleşik Krallık",
    "qsRankNumeric": 40,
    "title": "İngiltere Tıp — UCAT + AP Kimya & Biyoloji + Erken UCAS (15 Ekim)",
    "degreeDuration": "5–6 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "Yüksek uluslararası tıp harcı (resmi üniversite sayfasından kontrol ediniz)",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "medicine_health"
    ],
    "examplePrograms": [
      "Medicine (MBBS / MBChB — klinik staj içerikli)",
      "Dentistry (BDS — UCAT)"
    ],
    "requiredExams": [
      "UCAT (yaz/sonbahar oturumu; 15 Ekim UCAS öncesi)",
      "4–5 Çekirdek AP (AP Chemistry + AP Biology kritik; 5 hedefi)",
      "IELTS Academic (genellikle 7.0–7.5) + MMI / Panel Mülakat"
    ],
    "deadlineNote": "UCAS Tıp Son Tarihi: 15 Ekim (L12)",
    "sourceNote": "Topluluk başlangıç kartı — her üniversitenin uluslararası tıp kotası (%7,5 sınırı) ve AP eşleştirmesi resmi sayfadan teyit edilmelidir.",
    "rules": {
      "minCoreAp": 4,
      "requiresBioAndChem": true,
      "minGpa": 88,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "Dünya çapında tanınan klinik eğitim ve araştırma altyapısı."
    ],
    "risks": [
      "Birleşik Krallık'ta uluslararası tıp kontenjanları çok dardır; harçlar STEM lisanslarından belirgin yüksektir.",
      "15 Ekim erken son tarih nedeniyle UCAT ve AP skorları L11 sonunda hazır olmalıdır."
    ],
    "bridgeActions": [
      "AP Kimya + AP Biyoloji'yi L10–L11'de tamamlayıp L11 yazında UCAT hazırlığına başlayın.",
      "Bütçe uygunsa Adım 1'de Yüksek / Esnek Harç seçin."
    ]
  },
  {
    "id": "comm_tr_top_med",
    "region": "TR",
    "country": "Türkiye",
    "university": "Türkiye Zirve Tıp Fakülteleri (Hacettepe, Cerrahpaşa, Çapa, Koç, Marmara, Ankara)",
    "program": "Tıp & Diş Hekimliği (6 / 5 Yıl — YKS Sayısal)",
    "qsRankLabel": "YKS SAY • TR Tıp",
    "qsRankNumeric": 250,
    "title": "Türkiye Tıp & Diş Hekimliği (Devlet €0 / Vakıf YKS Tam Burslu)",
    "degreeDuration": "5–6 Yıl • TR / İngilizce",
    "tuitionBand": "free",
    "tuitionLabel": "Devlet €0 • Vakıf (Koç vb.) YKS sıralamasına göre Tam Burs / %50",
    "instructionLanguage": "TR",
    "relevantTrackIds": [
      "medicine_health"
    ],
    "examplePrograms": [
      "Tıp (İngilizce / Türkçe — Hacettepe, İÜ-Cerrahpaşa, İÜ Çapa, Koç)",
      "Diş Hekimliği (5 Yıl)"
    ],
    "requiredExams": [
      "YKS Sayısal (TYT + AYT — çok yüksek sıralama bandı)",
      "OBP (L9–L12 ağırlıksız not ortalaması)"
    ],
    "deadlineNote": "L12 Haziran YKS",
    "sourceNote": "Topluluk başlangıç kartı — güncel taban sıralamalar her yıl YÖK Atlas üzerinden doğrulanmalıdır.",
    "rules": {
      "requiresYks": true,
      "requiresBioAndChem": true,
      "requiresCalcAny": true,
      "minGpa": 88
    },
    "advantages": [
      "€0 devlet veya tam burslu vakıf imkânıyla yüksek klinik deneyim ve uzmanlık (TUS/USMLE) temeli."
    ],
    "risks": [
      "AP Fen dersleri (Organik Kimya, Sistemler/Bitki, Elektrik/Optik) MEB AYT müfredatını tam kapsamaz; OBP kaybı sıralamayı sert etkiler."
    ],
    "bridgeActions": [
      "L11–L12'de Fizik 2, Kimya 2, Biyoloji 2 ve M3/M4 (veya AP + YKS köprü dersleri) ile sıfır AYT açığı hedefleyin."
    ]
  },
  {
    "id": "comm_uk_lse_econ_law",
    "dossierId": "uk_lse",
    "region": "UK",
    "country": "İngiltere",
    "university": "London School of Economics and Political Science (LSE)",
    "program": "Economics / Econometrics / Finance / LLB / Data Science / PPE / PBS",
    "qsRankLabel": "QS 2026 #56 • Econ #6",
    "qsRankNumeric": 56,
    "title": "LSE — Ekonomi, Hukuk, Siyaset, Veri Bilimi & Davranışsal Bilim",
    "degreeDuration": "3 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "£30.400–£41.900/yıl (2027/28, kayıt yılında sabit) + Londra yaşam ~£18.600/yıl",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "econ_business_finance",
      "law_ir_politics",
      "psychology_cogsci",
      "cs_software_modeling",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "BSc Economics (L101) & BSc Econometrics & Math. Econ. (L140) — TMUA zorunlu",
      "LLB Bachelor of Laws (M100) — LNAT zorunlu (31 Aralık'a kadar)",
      "BSc Finance / Accounting & Finance / Management / PPE / PBS",
      "BSc Data Science / Economics & Data Science / BA History / BA Geography"
    ],
    "requiredExams": [
      "Türk Lise Diploması kabul edilmez → en az 5 Çekirdek AP (A*AA/AAA: 5×5; AAB: 3×5+2×4; AP Seminar/Research hariç)",
      "Matematik şartlı programlarda AP Calculus BC (5) zorunlu (AB tek başına yetmez)",
      "TMUA (Ekonomi/Ekonometri zorunlu; Data Science önerili) • LNAT (LLB zorunlu, 31 Aralık)",
      "IELTS Academic 7.0 genel + her bileşende 7.0 (AP English muafiyet sağlamaz)"
    ],
    "deadlineNote": "TMUA 1. oturum: 12–16 Ekim (2. oturum: 4–8 Ocak) • LNAT: 31 Aralık • UCAS: 13 Ocak",
    "sourceNote": "Resmî lse.ac.uk (2027/28 döngüsü) doğrulandı — ayrıntılar için 'Resmî Dosyayı İncele' penceresine bakınız.",
    "rules": {
      "minCoreAp": 5,
      "requiresEconOrStats": true,
      "minGpa": 88,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "QS Subject 2026 Economics & Econometrics #6, Social Sciences & Management #5; mülakat ve portfolyo yok.",
      "Uluslararası öğrenim ücreti kayıt olunan yılda sabitlenir; burslar tek form üzerinden (means-tested) başvurulur."
    ],
    "risks": [
      "Türk Devlet/Anadolu veya İngilizce eğitim veren özel Türk lisesi diploması tek başına kabul edilmez — 5 AP rotası şarttır.",
      "IELTS 7.0/7.0 şartı yüksektir; İngilizce eğitim veren özel Türk liseleri muafiyet listesinde yoktur.",
      "Mühendislik, mimarlık/tasarım, biyoloji ve tıp lisansı bulunmaz."
    ],
    "bridgeActions": [
      "5 ayrı çekirdek AP (Seminar/Research hariç) ve matematik gerektiren bölümler için AP Calculus BC (5) planlayın.",
      "Ekonomi/Ekonometri için TMUA, Hukuk için LNAT sınavlarını L12 sonbaharında tamamlayın."
    ]
  },
  {
    "id": "comm_eu_bocconi_econ",
    "region": "EU",
    "country": "İtalya",
    "university": "Bocconi Üniversitesi (Milano)",
    "program": "BIEF / BIEM / BEMACS / BESS (%100 İngilizce)",
    "qsRankLabel": "Avrupa Ekonomi Zirve",
    "qsRankNumeric": 100,
    "title": "Bocconi — Ekonomi, Finans, Yönetim & Veri Bilimi (İngilizce)",
    "degreeDuration": "3 Yıl • İngilizce",
    "tuitionBand": "moderate",
    "tuitionLabel": "Orta–yüksek özel harç + liyakat/ihtiyaç indirimi (resmi sayfa teyidi gerekir)",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "econ_business_finance"
    ],
    "examplePrograms": [
      "International Economics and Finance (BIEF)",
      "International Economics and Management (BIEM)",
      "Economics, Management and Computer Science (BEMACS)"
    ],
    "requiredExams": [
      "Bocconi Online Test VEYA SAT / ACT",
      "Lise transkripti (L10–L11 not ortalaması ağırlıklı)",
      "B2/C1 İngilizce sertifikası"
    ],
    "deadlineNote": "Early Session: Sonbahar • Winter: Kış • Spring: İlkbahar",
    "sourceNote": "Topluluk başlangıç kartı — güncel yıllık harç ve burs oranları unibocconi.it üzerinden doğrulanmalıdır.",
    "rules": {
      "requiresEconOrStats": true,
      "minGpa": 84,
      "budgetGate": "moderate"
    },
    "advantages": [
      "Kıta Avrupası'nın en güçlü ekonomi/finans yerleştirme ağlarından biri; YKS şartı olmadan SAT/Bocconi testiyle erken kabul şansı."
    ],
    "risks": [
      "Özel üniversite harcı İtalya devlet okullarından yüksektir; yüksek SAT (1400–1500+) rekabette belirleyicidir."
    ],
    "bridgeActions": [
      "L11'de SAT veya Bocconi Test hazırlığına başlayın; AP Ekonomi + AP Calc AB/BC/İstatistik profili güçlendirir."
    ]
  },
  {
    "id": "comm_eu_sciencespo_ir",
    "region": "EU",
    "country": "Fransa",
    "university": "Sciences Po Paris",
    "program": "Undergraduate College — Siyaset Bilimi & Uluslararası İlişkiler",
    "qsRankLabel": "Siyaset / Uİ Zirve",
    "qsRankNumeric": 90,
    "title": "Sciences Po — Siyaset Bilimi & Uluslararası İlişkiler (İngilizce Kampüsler)",
    "degreeDuration": "3 Yıl • İngilizce / Çift Dil",
    "tuitionBand": "moderate",
    "tuitionLabel": "Aile gelirine göre kademeli harç + Emile Boutmy bursu (resmi sayfa teyidi gerekir)",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "law_ir_politics",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "Menton (Ortadoğu-Akdeniz), Le Havre, Reims (İngilizce track'ler)",
      "Columbia / UC Berkeley / LSE ile çift diploma opsiyonları"
    ],
    "requiredExams": [
      "Akademik dosya + yazılı essay'ler + çevrimiçi mülakat",
      "İngilizce yeterlilik (C1/IELTS eşiği kontrol edilmeli)"
    ],
    "deadlineNote": "Aralık–Nisan (uluslararası başvuru turları)",
    "sourceNote": "Topluluk başlangıç kartı — güncel ücret kademeleri ve Emile Boutmy son tarihleri sciencespo.fr'den kontrol edilmelidir.",
    "rules": {
      "requiresHumanitiesOrWriting": true,
      "minGpa": 84,
      "budgetGate": "moderate"
    },
    "advantages": [
      "Uluslararası ilişkiler, diplomasi ve kamu politikasında Avrupa'nın önde gelen okulu; Emile Boutmy bursu T.C. vatandaşlarına açık."
    ],
    "risks": [
      "Güçlü yazma, güncel dünya olayları ve sözlü mülakat performansı ister."
    ],
    "bridgeActions": [
      "AP Karşılaştırmalı Devlet / AP Tarih / AP English Lang + AP Seminer/Araştırma gibi analitik yazma dersleri profili güçlendirir."
    ]
  },
  {
    "id": "comm_eu_nl_econ_psych",
    "region": "EU",
    "country": "Hollanda",
    "university": "Hollanda Ekonomi & Psikoloji (EUR Rotterdam, UvA Amsterdam, Tilburg vb.)",
    "program": "Economics & Business / International Psychology (%100 İngilizce)",
    "qsRankLabel": "NL Sosyal Bilimler",
    "qsRankNumeric": 110,
    "title": "Hollanda Ekonomi, İşletme & Psikoloji (TR Diploması + 4 AP Rotası)",
    "degreeDuration": "3 Yıl • İngilizce",
    "tuitionBand": "moderate",
    "tuitionLabel": "Non-EU institutional fee (AB vatandaşı ise düşük statutory harç — resmi sayfa teyidi)",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "econ_business_finance",
      "psychology_cogsci"
    ],
    "examplePrograms": [
      "Econometrics / Economics and Business Economics (EUR, UvA)",
      "International Bachelor Psychology (UvA, Leiden, EUR — Numerus Fixus olabilir!)"
    ],
    "requiredExams": [
      "Türk Lise Diploması + en az 4 AP (program bazlı Matematik/İstatistik şartı; teyit gerekir)",
      "IELTS 6.5–7.0 (İngilizce eğitim veren özel Türk liseleri genelde muafiyet sağlamaz)"
    ],
    "deadlineNote": "Psikoloji/NF: 15 Ocak • Normal Programlar: 1 Nisan / 1 Mayıs",
    "sourceNote": "Topluluk başlangıç kartı — hangi AP derslerinin ve AB/Non-EU ücretlerinin geçerli olduğu her okulun kendi sayfasından teyit edilmelidir.",
    "rules": {
      "minCoreAp": 4,
      "requiresEconOrStats": true,
      "budgetGate": "moderate"
    },
    "advantages": [
      "YKS şartı olmadan 4 AP rotasıyla İngilizce kaliteli lisans seçeneği (AB vatandaşlığında düşük harç)."
    ],
    "risks": [
      "Psikoloji programlarının birçoğunda 15 Ocak Numerus Fixus seçme sınavı ve Hollanda'da ciddi konut sıkıntısı bulunur."
    ],
    "bridgeActions": [
      "4 çekirdek AP (Ekonomi/İstatistik/Matematik/Psikoloji) planlayın; AP Seminar/Research kotaya genelde sayılmaz."
    ]
  },
  {
    "id": "comm_uk_lnat_law",
    "region": "UK",
    "country": "İngiltere",
    "university": "İngiltere Zirve Hukuk (Oxford, Cambridge, LSE, UCL, King's College)",
    "program": "LLB Law / BA Jurisprudence (3 Yıl)",
    "qsRankLabel": "LNAT • UK Hukuk",
    "qsRankNumeric": 35,
    "title": "İngiltere Hukuk — LNAT + Analitik Yazma + 4–5 Çekirdek AP",
    "degreeDuration": "3 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "Yüksek uluslararası harç (resmi üniversite sayfalarından teyit edilmelidir)",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "law_ir_politics"
    ],
    "examplePrograms": [
      "LLB Bachelor of Laws (LSE, UCL, King's)",
      "Jurisprudence (Oxford) / Law (Cambridge)"
    ],
    "requiredExams": [
      "LNAT (Oxford, LSE, UCL, King's vb. için zorunlu okuma/essay testi)",
      "4–5 Çekirdek AP (yüksek yazma/analiz yoğunluklu dersler; AP Seminar/Research hariç)",
      "IELTS Academic (genellikle 7.5)"
    ],
    "deadlineNote": "Oxbridge: 15 Ekim • Diğerleri: Ocak (LNAT erken oturum)",
    "sourceNote": "Topluluk başlangıç kartı — LNAT kabul eden okul listesi her yıl lnat.ac.uk üzerinden kontrol edilmelidir.",
    "rules": {
      "minCoreAp": 4,
      "requiresHumanitiesOrWriting": true,
      "minGpa": 86,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "Uluslararası ticaret, tahkim ve insan hakları hukukunda küresel geçerliliği yüksek LLB derecesi."
    ],
    "risks": [
      "Türkiye'de baro/avukatlık ruhsatı için ayrıca Türk Hukuk denkliği veya farklı kariyer yolu gerekir.",
      "LNAT yoğun eleştirel okuma ve İngilizce argüman yazma becerisi gerektirir."
    ],
    "bridgeActions": [
      "AP English Lang/Lit, AP Tarih veya AP Karşılaştırmalı Devlet ile güçlü analitik yazma portföyü oluşturun."
    ]
  },
  {
    "id": "comm_eu_nl_law_ir",
    "region": "EU",
    "country": "Hollanda",
    "university": "Hollanda Uluslararası Hukuk & Uİ (Leiden, Groningen, Maastricht)",
    "program": "International & European Law / International Relations (%100 İng.)",
    "qsRankLabel": "NL Hukuk / Uİ",
    "qsRankNumeric": 140,
    "title": "Hollanda Uluslararası Hukuk & Avrupa Çalışmaları (İngilizce)",
    "degreeDuration": "3 Yıl • İngilizce",
    "tuitionBand": "moderate",
    "tuitionLabel": "Non-EU institutional fee (AB vatandaşı düşük statutory harç — resmi teyit gerekir)",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "law_ir_politics"
    ],
    "examplePrograms": [
      "International Relations and Organisations (Leiden — Lahey kampüsü)",
      "International and European Law (Groningen / Maastricht)"
    ],
    "requiredExams": [
      "Türk Lise Diploması + 4 AP (AP politikası okul bazında kontrol edilmelidir)",
      "IELTS 6.5–7.0"
    ],
    "deadlineNote": "NF programlar: 15 Ocak • Normal: 1 Nisan / 1 Mayıs",
    "sourceNote": "Topluluk başlangıç kartı — güncel AP/diploma eşleştirmesi resmi kabul sayfalarından doğrulanmalıdır.",
    "rules": {
      "minCoreAp": 4,
      "requiresHumanitiesOrWriting": true,
      "budgetGate": "moderate"
    },
    "advantages": [
      "Lahey uluslararası hukuk ve AB kurumlarına yakın, tamamen İngilizce uluslararası hukuk/Uİ eğitimi."
    ],
    "risks": [
      "Konut bulma zorluğu ve bazı programlarda 15 Ocak Numerus Fixus kotası."
    ],
    "bridgeActions": [
      "L11'de en az 4 çekirdek AP ve IELTS 6.5–7.0 planlayın."
    ]
  },
  {
    "id": "comm_tr_top_ea",
    "region": "TR",
    "country": "Türkiye",
    "university": "Türkiye Zirve Eşit Ağırlık (Boğaziçi, Koç, Bilkent, Galatasaray, ODTÜ, Sabancı)",
    "program": "Hukuk / Ekonomi / İşletme / Siyaset Bilimi & Uİ / Psikoloji",
    "qsRankLabel": "YKS EA • TR Zirve",
    "qsRankNumeric": 240,
    "title": "Türkiye Zirve Eşit Ağırlık (Devlet €0 / Vakıf YKS Tam Burslu)",
    "degreeDuration": "4 Yıl • TR / İngilizce / Fransızca",
    "tuitionBand": "free",
    "tuitionLabel": "Devlet €0 • Vakıf (Koç/Bilkent/Sabancı) YKS EA sıralamasına göre Tam Burs / %50",
    "instructionLanguage": "TR",
    "relevantTrackIds": [
      "econ_business_finance",
      "law_ir_politics",
      "psychology_cogsci"
    ],
    "examplePrograms": [
      "Hukuk (Galatasaray, Koç, Bilkent, İÜ, Ankara)",
      "Ekonomi & İşletme (Boğaziçi, Koç, Bilkent, ODTÜ, Sabancı)",
      "Psikoloji & Siyaset Bilimi / Uİ"
    ],
    "requiredExams": [
      "YKS Eşit Ağırlık (TYT + AYT Matematik, Geometri, Edebiyat, Tarih-1, Coğrafya-1)",
      "OBP (L9–L12 ağırlıksız not ortalaması)"
    ],
    "deadlineNote": "L12 Haziran YKS",
    "sourceNote": "Topluluk başlangıç kartı — güncel taban sıralamalar her yıl YÖK Atlas'tan doğrulanmalıdır.",
    "rules": {
      "requiresYks": true,
      "requiresCalcAny": true,
      "minGpa": 84
    },
    "advantages": [
      "Türkiye'de hukuk ruhsatı ve güçlü ekonomi/işletme/psikoloji mezun ağı; vakıflarda AP ile 1. sınıf ders muafiyeti."
    ],
    "risks": [
      "L11–L12'de AYT Edebiyat + Tarih-1 + Coğrafya-1 konuları dışarıdan desteklenmezse EA sıralaması düşebilir."
    ],
    "bridgeActions": [
      "L12'de Seçmeli Türk Dili ve Edebiyatı (YKS) + M4 Geometri + Çağdaş Tarih/CBS gibi derslerle EA açığını kapatın."
    ]
  },
  {
    "id": "comm_us_liberal_arts_soc",
    "region": "US",
    "country": "ABD",
    "university": "ABD Sosyal Bilimler & Liberal Arts (Ivy, UChicago, NYU, Williams/Amherst vb.)",
    "program": "Economics / Political Science / Psychology / History / Media",
    "qsRankLabel": "ABD Holistik",
    "qsRankNumeric": 45,
    "title": "ABD Sosyal Bilimler, Ekonomi & Beşeri Bilimler (Major Esnekliği)",
    "degreeDuration": "4 Yıl • İngilizce",
    "tuitionBand": "high_need_blind",
    "tuitionLabel": "Seçili okullarda Need-Blind / Need-Aware burs; diğerlerinde yüksek tam ücret (teyit ediniz)",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "econ_business_finance",
      "law_ir_politics",
      "psychology_cogsci",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "Economics / Public Policy / International Studies",
      "Psychology / Cognitive Science / Film & Media / History"
    ],
    "requiredExams": [
      "SAT veya ACT (birçok seçici okulda yeniden zorunlu)",
      "Güçlü yazma, öğretmen referansları, etkinlik/araştırma derinliği",
      "AP Capstone (Seminer + Araştırma) destekleyici güçlü sinyal"
    ],
    "deadlineNote": "Early: 1 Kasım • Regular: 1–5 Ocak",
    "sourceNote": "Topluluk başlangıç kartı — mevcut 10 doğrulanmış ABD dosyası (MIT/Ivy/JHU) için Adım 4 kartlarına da bakınız.",
    "rules": {
      "requiresHumanitiesOrWriting": true,
      "minGpa": 85,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "Bölüm değiştirmede maksimum esneklik; ekonomi + bilgisayar + psikoloji gibi çift anadal kombinasyonları."
    ],
    "risks": [
      "Uluslararası kabul oranları çok düşüktür; mali yardım politikası (Need-Blind vs Need-Aware) okuldan okula değişir."
    ],
    "bridgeActions": [
      "L11'de Digital SAT + dengeli AP rigor (AP Eng Lang, AP Econ/History/Psych) + özgün yazı/araştırma projesi oluşturun."
    ]
  },
  {
    "id": "comm_tr_eu_arch_arts",
    "region": "EU",
    "country": "Karma (TR / EU / UK / US)",
    "university": "Mimarlık, Güzel Sanatlar & Medya Portfolyo Okulları (İTÜ/ODTÜ/MSGSÜ, Bartlett, RISD, Parsons)",
    "program": "Mimarlık / Endüstriyel Tasarım / Güzel Sanatlar / Sinema & Medya",
    "qsRankLabel": "Portfolyo & Tasarım",
    "qsRankNumeric": 120,
    "title": "Mimarlık, Güzel Sanatlar & Sinema-Medya (Portfolyo Odaklı Yol)",
    "degreeDuration": "3–5 Yıl • TR / İngilizce",
    "tuitionBand": "moderate",
    "tuitionLabel": "Ülkeye ve devlet/özel statüye göre çok değişken (resmi sayfadan teyit ediniz)",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "design_3d_industrial",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "Mimarlık (İTÜ/ODTÜ YKS SAY • İtalya ARCHED/TIL-A • UK/US portfolyo)",
      "Güzel Sanatlar, Grafik, Sinema & Medya (YKS SÖZ/Özel Yetenek + SlideRoom)"
    ],
    "requiredExams": [
      "Kapsamlı görsel/tasarım portfolyosu (AP Çizim / AP 2D / AP 3D güçlü destek)",
      "İtalya Mimarlık: TIL-A / ARCHED + YKS • Türkiye: YKS SAY/SÖZ veya Özel Yetenek"
    ],
    "deadlineNote": "Ekim–Nisan (yurtdışı portfolyo) • Haziran (YKS)",
    "sourceNote": "Topluluk başlangıç kartı — mevcut PoliMi, PoliTo, Cambridge, Brown-RISD, Aalto dosyalarında tasarım detayları doğrulanmıştır.",
    "rules": {
      "budgetGate": "moderate"
    },
    "advantages": [
      "Sadece sınav puanıyla değil özgün çizim, 3B model, film ve yaratıcı portfolyo ile kabul şansı."
    ],
    "risks": [
      "L10/L11'de sanat dersi veya 2 yıllık kulüp yoksa AP Çizim/3D için Sanat Bölümü portfolyo onayı (T4) gerekir."
    ],
    "bridgeActions": [
      "Resim/Seramik/Grafik/Sinema 1 ile erken portfolyo biriktirin; AP Çizim/3D için Sanat Bölümüyle önceden görüşün (T4)."
    ]
  },
  {
    "id": "comm_uk_bristol_direct",
    "dossierId": "uk_bristol",
    "region": "UK",
    "country": "İngiltere",
    "university": "University of Bristol",
    "program": "CS / Mühendislik / Design Eng. / Tıp-Diş / Ekonomi / Hukuk / Psikoloji / Sanat",
    "qsRankLabel": "QS 2026 #51",
    "qsRankNumeric": 51,
    "title": "Bristol — AP'siz Türk Diploması Rotası & Geniş 9 Alan Kapsamı",
    "degreeDuration": "3–5 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "£26.500–£34.700/yıl (2027/28; Tıp £47.600, Diş £51.600) • Think Big bursu",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "cs_software_modeling",
      "core_engineering_cad",
      "design_3d_industrial",
      "molbio_compbio",
      "medicine_health",
      "econ_business_finance",
      "law_ir_politics",
      "psychology_cogsci",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "BSc/MEng Computer Science, AI & Ortak Mühendislik (Mech, Aero, Civil, EEE)",
      "BEng/MEng Design Engineering (portfolyosuz ürün tasarımı mühendisliği)",
      "MB ChB Medicine (UCAT) & BDS Dentistry (UCAT) • LLB Law (LNAT)",
      "BSc Economics / Finance / Psychology / Neuroscience / BA Film & TV"
    ],
    "requiredExams": [
      "Anadolu/Fen Lisesi Diploması 11–12. sınıf ortalaması %74–%90 ile AP'siz doğrudan değerlendirme",
      "ABD/AP rotasında matematik şartlı tüm kurslarda AP Calculus BC (5) zorunlu (AB kabul edilmez)",
      "Tıp/Diş: UCAT (13 Tem–24 Eyl) + 15 Ekim UCAS • Hukuk: LNAT (13 Ocak'a kadar)",
      "İngilizce profiline göre IELTS 6.5–7.5 (Profile G/C/B için AP English / SAT alternatifi mevcut)"
    ],
    "deadlineNote": "Tıp/Diş: 15 Ekim • LNAT & UCAS: 13 Ocak • Think Big: 19 Mart",
    "sourceNote": "Resmî bristol.ac.uk (2027 girişi) doğrulandı — ayrıntılar için 'Resmî Dosyayı İncele' penceresine bakınız.",
    "rules": {
      "minGpa": 80,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "İngiltere'de nadir: Anadolu ve Fen Lisesi diploması %74–%90 ile AP'siz doğrudan kabulde değerlendirilir.",
      "Portfolyosuz BEng Design Engineering ve Think Big bursu (tek tur, 19 Mart) güçlü avantaj sunar.",
      "Tıp/Diş için UCAT mülakat eşikleri şeffaf biçimde yayımlanır."
    ],
    "risks": [
      "%74–%90 aralığının kurs bazlı eşleşmesi resmi tabloda yayımlanmamış; A*AA kurslar üst ucu (%88–90+) bekler.",
      "İngilizce eğitim veren özel Türk liseleri için açık satır yoktur; başvuru öncesi yazılı teyit önerilir.",
      "Ayrı Biyomedikal Mühendisliği ve Mimarlık lisansı yoktur."
    ],
    "bridgeActions": [
      "L11–L12 ortalamasını %88+ bandında tutun; mühendislik/CS için AP Calculus BC (5) profili güçlendirir.",
      "Tıp hedefinde L11 yazında UCAT'ı, Hukuk hedefinde L12 sonbaharında LNAT'ı tamamlayın."
    ]
  },
  {
    "id": "comm_uk_durham_direct",
    "dossierId": "uk_durham",
    "region": "UK",
    "country": "İngiltere",
    "university": "Durham University",
    "program": "LLB Law / Computer Science / General Engineering / Psychology / Beşeri",
    "qsRankLabel": "QS 2026 #94 • Law #49",
    "qsRankNumeric": 94,
    "title": "Durham — Net Türk Lise Tablosu + Hukuk (#49) & Genel Mühendislik",
    "degreeDuration": "3–4 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "Yüksek uluslararası harç (2027 kesin bantları resmî kurs sayfasından teyit edilmelidir)",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "law_ir_politics",
      "cs_software_modeling",
      "core_engineering_cad",
      "psychology_cogsci",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "LLB Law (M101 — QS Subject 2026 #49, LNAT zorunlu)",
      "BSc Computer Science (G400) & General Engineering (H100 — 5 branş)",
      "BSc Psychology (C800) • BA Politics / International Relations",
      "BA English Literature / History / Music (audition yok) / Visual Arts & Film"
    ],
    "requiredExams": [
      "Onaylı Türk Lisesi Year 12 notu: A*A*A ≥%90, A*AA ≥%88, AAA ≥%85, AAB ≥%80 (gerekli ders %85)",
      "Türk Lise Diploması + AP/SAT kombinasyonu resmî olarak tanınır",
      "LLB Law: LNAT zorunlu (kayıt + sınav + UCAS tamamı 13 Ocak'a kadar)",
      "İngilizce testi zorunlu (kesin IELTS bantları teyit edilmeli)"
    ],
    "deadlineNote": "UCAS & LNAT: 13 Ocak (döngüde tek LNAT denemesi)",
    "sourceNote": "Resmî durham.ac.uk (Eylül 2027 girişi) doğrulandı — 2027 kesin harç/IELTS bantları için resmi sayfayı kontrol ediniz.",
    "rules": {
      "minGpa": 80,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "Year 12 notuna dayalı net eşik tablosu (%88/%85/%80) ve AP/SAT kombinasyonunun resmî olarak tanınması.",
      "QS Subject 2026 Law #49; Psikoloji ve Siyaset/Uİ programlarında katı ders şartı yoktur."
    ],
    "risks": [
      "Onaylı Türk lisesi listesi yayımlanmıyor; okulun listede olduğu Ask Us ile yazılı teyit edilmelidir.",
      "2027 overseas harçları ve kesin IELTS bantları JS yüklemesi nedeniyle dosya turunda UNVERIFIED bırakıldı.",
      "Mimarlık, biyomedikal mühendisliği ve tıp lisansı yoktur."
    ],
    "bridgeActions": [
      "Year 12 genel ortalamasını ≥%88 ve CS/Mühendislik için Matematik+Fen notlarını ≥%85 tutun.",
      "Okulunuzun Durham onaylı listesinde olup olmadığını L11'de yazılı teyit edin; Hukuk için LNAT'ı 13 Ocak öncesi tamamlayın."
    ]
  }
];

export const COMMUNITY_PATHWAYS: PathwayDefinition[] = COMMUNITY_PATHWAY_ENTRIES.map(compileDeclarativePathway);
