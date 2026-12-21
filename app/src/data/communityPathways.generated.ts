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
    "dossierId": "eu_bocconi",
    "region": "EU",
    "country": "İtalya",
    "university": "Bocconi Üniversitesi (Milano)",
    "program": "BIEF / BIEM / BEMACS / BESS / Global Law (%100 İngilizce)",
    "qsRankLabel": "QS Subj #10 Bus/Mgmt",
    "qsRankNumeric": 90,
    "title": "Bocconi — Ekonomi, Finans, Yönetim, Veri Bilimi & Global Law",
    "degreeDuration": "3 Yıl • İngilizce",
    "tuitionBand": "moderate",
    "tuitionLabel": "€17.700/yıl (2027/28, AB/AB-dışı sabit) + Bocconi4Access %20–100 muafiyet",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "econ_business_finance",
      "cs_software_modeling",
      "law_ir_politics"
    ],
    "examplePrograms": [
      "International Economics and Finance (BIEF) & Management (BIEM)",
      "Economics, Management and Computer Science (BEMACS)",
      "Bachelor in Global Law (ayrı Test-Law)"
    ],
    "requiredExams": [
      "Değerlendirme tamamen sayısal: %55 Bocconi Online Test (veya SAT/ACT) + %45 L10–L11 GPA",
      "Türk lise diploması için YKS (TYT ve AYT) geçme şartı resmî sayfada yazılı",
      "IELTS 6.5 (en düşük alt skor 6.0) — İngilizce eğitim veren özel Türk liseleri muaf değil"
    ],
    "deadlineNote": "Early Session: Sonbahar • Winter: Kış • Spring: İlkbahar",
    "sourceNote": "Resmî unibocconi.it / unibocconi.eu (2027/28) doğrulandı — ayrıntılar için 'Resmî Dosyayı İncele' penceresine bakınız.",
    "rules": {
      "requiresEconOrStats": true,
      "requiresYks": true,
      "minGpa": 84,
      "budgetGate": "moderate"
    },
    "advantages": [
      "Essay, CV, referans ve mülakat yok; %55 test + %45 not ortalamasıyla şeffaf seçim.",
      "AB/AB-dışı ücret ayrımı yok (€17.700/yıl) ve Bocconi4Access ile %20–100 ihtiyaç indirimi mümkün."
    ],
    "risks": [
      "Türk lise diploması için YKS (TYT+AYT) geçme şartı ve IELTS 6.5/6.0 zorunludur.",
      "Özel üniversite harcı İtalya devlet okullarından yüksektir; genel QS sıralamasında uzman kurum olduğu için yer almaz."
    ],
    "bridgeActions": [
      "L11'de SAT veya Bocconi Test (yılda 4 deneme) hazırlığına başlayın; AP Ekonomi + AP Calc AB/BC/İstatistik profili destekler.",
      "L12 Haziran'da YKS'ye (TYT+AYT) girip IELTS 6.5/6.0 belgenizi hazırlayın."
    ]
  },
  {
    "id": "comm_eu_sciencespo_ir",
    "dossierId": "eu_sciencespo",
    "region": "EU",
    "country": "Fransa",
    "university": "Sciences Po Paris",
    "program": "BA Undergraduate College (7 Kampüs) + 11 Uluslararası Çift Diploma",
    "qsRankLabel": "Politics #3 • QS #=367",
    "qsRankNumeric": 90,
    "title": "Sciences Po — Siyaset & Uİ (#3 Dünya) • İngilizce Kampüsler & Çift Diploma",
    "degreeDuration": "3 Yıl (Çift Dip. 4 Yıl) • İngilizce / Çift Dil",
    "tuitionBand": "moderate",
    "tuitionLabel": "AB-dışı €15.090/yıl sabit (2027/28) • Émile Boutmy (Tam / €9.500 indirim)",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "law_ir_politics",
      "econ_business_finance",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "İngilizce track: Le Havre (Asya-Pasifik), Menton (Ortadoğu-Akdeniz), Reims (Kuzey Amerika)",
      "11 uluslararası çift diploma: Columbia, UC Berkeley, UCL, UBC, NUS, HKU, Keio, Sydney, LUISS, FU Berlin, FGV",
      "7 Fransız çift diploma / BASc (ESCP Business School, Sorbonne, Paris Cité vb.)"
    ],
    "requiredExams": [
      "Doğrudan Sciences Po uluslararası portalı (Parcoursup dışı; YKS şartı yok)",
      "4 değerlendirme sütunu: akademik dosya + notlar + yazılı denemeler + çevrimiçi mülakat",
      "Güçlü İngilizce yeterliliği (girişte İngilizce track'lerde Fransızca şart değil)"
    ],
    "deadlineNote": "Émile Boutmy bursu: 13 Ocak 2027 • Nihai kapanış: 1 Mart 2027",
    "sourceNote": "Resmî sciencespo.fr (2027/28 harç güncellemesi 17 Ara 2026) + QS 2026 (Politics #3, genel #=367) doğrulandı.",
    "rules": {
      "requiresHumanitiesOrWriting": true,
      "minGpa": 84,
      "budgetGate": "moderate"
    },
    "advantages": [
      "QS Subject 2026 Politics & International Studies #3; YKS şartı olmadan 11 küresel çift diploma seçeneği.",
      "Émile Boutmy bursu T.C. vatandaşlarına açık (tam harç muafiyeti veya €9.500/yıl indirim)."
    ],
    "risks": [
      "Émile Boutmy son tarihi (13 Ocak) nihai kapanıştan (1 Mart) öncedir ve çift diplomalarda geçerli değildir.",
      "Sabit TOEFL/IELTS eşikleri ve AP muafiyeti erişilebilen sayfalarda UNVERIFIED; güçlü mülakat performansı şarttır."
    ],
    "bridgeActions": [
      "Analitik yazma ve güncel dünya olaylarına odaklanın; AP Tarih / Karşılaştırmalı Devlet / AP Eng. Lang destekler.",
      "Burs düşünülüyorsa başvuruyu 13 Ocak 2027 öncesi tamamlayıp 'Financial information' bölümünü işaretleyin."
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
  },
  {
    "id": "comm_uk_kcl_multi",
    "dossierId": "uk_kcl",
    "region": "UK",
    "country": "İngiltere",
    "university": "King's College London",
    "program": "Tıp (MBBS) / Diş (BDS) / Hukuk (LLB) / CS-AI / Mühendislik / Psikoloji / Beşeri",
    "qsRankLabel": "QS 2026 #31",
    "qsRankNumeric": 31,
    "title": "KCL — Tıp, Hukuk (LNAT), CS/AI, Psikoloji & 9 Alan Kapsamı",
    "degreeDuration": "3–5 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "Yüksek uluslararası harç (MBBS £60.200/yıl, BDS £66.800/yıl — 2027/28)",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "medicine_health",
      "law_ir_politics",
      "psychology_cogsci",
      "econ_business_finance",
      "cs_software_modeling",
      "core_engineering_cad",
      "biomed_medtech",
      "molbio_compbio",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "MBBS Medicine & BDS Dentistry (UCAT zorunlu, 15 Ekim UCAS)",
      "LLB Law (LNAT zorunlu — 31 Aralık 2026 son tarih)",
      "BSc/MSci Computer Science & AI (A*A*A, IELTS Band D 6.5/6.0)",
      "BSc Psychology, Economics, Biomedical Eng. & War Studies / Humanities"
    ],
    "requiredExams": [
      "LNAT (LLB Law için 31 Aralık 2026'ya kadar zorunlu — geciken başvuru düşer)",
      "UCAT (Tıp/Diş için 15 Ekim UCAS öncesi zorunlu)",
      "4–5 Çekirdek AP (CS/AI A*A*A; AP rotası / ülke eşdeğerlikleri resmi sayfadan teyit edilmelidir)",
      "IELTS Academic: Hukuk/Tıp Band B (7.0/6.5), CS Band D (6.5/6.0)"
    ],
    "deadlineNote": "Tıp/Diş: 15 Ekim • LNAT (LLB): 31 Aralık • UCAS: 13 Ocak",
    "sourceNote": "Resmî kcl.ac.uk Contensis API verileri (2027 girişi) doğrulandı — ayrıntılar için 'Resmî Dosyayı İncele' penceresine bakınız.",
    "rules": {
      "minCoreAp": 4,
      "minGpa": 86,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "QS 2026 #31; Londra merkezinde 9 farklı alanda güçlü lisans yelpazesi (Tıp, Hukuk, CS, Siyaset/War Studies).",
      "CS/AI gibi teknik bölümlerde IELTS Band D (6.5/6.0) görece erişilebilir."
    ],
    "risks": [
      "İngilizce eğitim veren özel Türk liseleri için dil muafiyeti yoktur; Türk diploması eşdeğerliği JS tablosunda UNVERIFIED bırakıldı.",
      "UK-dışı foundation programları ve Kaplan programları kabul edilmiyor; Tıp/Diş harçları £60k–£66k bandındadır."
    ],
    "bridgeActions": [
      "Hukuk hedefinde LNAT'ı 31 Aralık öncesi tamamlayın; Tıp/Diş hedefinde UCAT'ı L11 yazında planlayın.",
      "IELTS Academic hazırlığını (hedef programa göre 6.5–7.0) L11 yazına bırakmadan tamamlayın."
    ]
  },
  {
    "id": "comm_uk_ual_arts_cci",
    "dossierId": "uk_ual",
    "region": "UK",
    "country": "İngiltere",
    "university": "University of the Arts London (UAL)",
    "program": "Tasarım / 3B / Güzel Sanatlar / Film-Medya & CCI BSc (CS/AI/Robotik)",
    "qsRankLabel": "QS Art & Design #2",
    "qsRankNumeric": 65,
    "title": "UAL — Sanat, Tasarım, Film Portfolyo & Portfolyosuz CCI BSc",
    "degreeDuration": "3 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "£31.510/yıl (2027/28 uluslararası lisans)",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "design_3d_industrial",
      "humanities_arts_media",
      "cs_software_modeling"
    ],
    "examplePrograms": [
      "CCI BSc Computer Science / Data Science & AI / Creative Computing / Creative Robotics (portfolyosuz)",
      "BA Graphic Design / Product & Industrial Design / Fashion / Architecture",
      "BA Film & Television (3 dk film portfolyosu + mülakat)"
    ],
    "requiredExams": [
      "Pratik sanat/tasarım kursları: PebblePad dijital portfolyo (10–30 sayfa) + mülakat",
      "CCI'nin 4 BSc programı: portfolyosuz, kişisel ifade + kodlama deneyimi odaklı değerlendirme",
      "IELTS Academic 6.0 genel (en düşük alt skor 5.5 — incelenen tüm lisanslarda tek standart)"
    ],
    "deadlineNote": "UCAS: 13 Ocak (portfolyo daveti UCAS sonrası PebblePad üzerinden)",
    "sourceNote": "Resmî arts.ac.uk (2027/28) doğrulandı — ayrıntılar için 'Resmî Dosyayı İncele' penceresine bakınız.",
    "rules": {
      "minGpa": 75,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "Tüm incelenen lisanslarda düşük IELTS eşiği (6.0/5.5) ve erişilebilir akademik eşik (104–120 UCAS puanı).",
      "CCI'deki 4 BSc programı (CS, AI, Creative Computing, Robotics) portfolyo gerektirmeden teknoloji + yaratıcılık sunar."
    ],
    "risks": [
      "Türk lise diploması / AP eşdeğerliği resmi sayfada yayımlanmamış (UNVERIFIED).",
      "Film & TV'de zorunlu 3 dakikalık kısa film, pratik kurslarda 10–30 sayfalık güçlü PebblePad portfolyo şarttır."
    ],
    "bridgeActions": [
      "Sanat/tasarım/medya hedefinde L10–L12 boyunca süreç odaklı PebblePad portfolyosu (eskiz, 3B model, kısa film) biriktirin.",
      "CCI hedefinde GitHub/proje ve kodlama deneyimini kişisel ifadede somutlaştırın."
    ]
  },
  {
    "id": "comm_us_stanford_all",
    "dossierId": "us_stanford",
    "region": "US",
    "country": "ABD",
    "university": "Stanford University",
    "program": "66 Major — CS (10 Track) / Mühendislik / Product Design / Ekonomi / Biyomüh.",
    "qsRankLabel": "QS 2026 #3",
    "qsRankNumeric": 3,
    "title": "Stanford — 66 Major, CS (10 Track) & Esnek Çift Alan Yapısı",
    "degreeDuration": "4 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "Harç $67.731/yıl (2026/27; tahmini COA ~$97,5k+) • <$150k harçsız / <$100k tam burs",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "cs_software_modeling",
      "core_engineering_cad",
      "design_3d_industrial",
      "biomed_medtech",
      "molbio_compbio",
      "econ_business_finance",
      "law_ir_politics",
      "psychology_cogsci",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "Computer Science B.S. (10 track: AI, Systems, Visual Computing, Computational Bio, HCI vb.)",
      "Mechanical / Electrical / AeroAstro / Bioengineering / Product Design",
      "Economics, Symbolic Systems, Political Science, International Relations"
    ],
    "requiredExams": [
      "SAT veya ACT ZORUNLU (test-required)",
      "REA: 1 Kasım (sanat portfolyosu 15 Ekim) • RD: 5 Ocak (sanat portfolyosu 5 Aralık)",
      "AP kredi tablosu: Calc BC 5 → 10 ünite, Chem 5 → 10 ünite, CS A 4+ → 5 ünite (AP Bio ve Seminar/Research kredi vermez)"
    ],
    "deadlineNote": "REA: 1 Kasım (sanat 15 Ekim) • RD: 5 Ocak (sanat 5 Aralık)",
    "sourceNote": "Resmî stanford.edu / Student Services (2026/27) doğrulandı — admission alt sayfası zaman aşımında kalan başlıklar UNVERIFIED notlu.",
    "rules": {
      "minGpa": 90,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "QS 2026 #3; sophomore sonuna kadar 66 lisans alanı arasında özgür major seçimi ve CS'de sıfırdan (CS106) giriş.",
      "Kabulde gösterilen ihtiyacın %100'ü borçsuz karşılanır (<$150k harçsız, <$100k harç+yurt+yemek ücretsiz)."
    ],
    "risks": [
      "Uluslararası adaylar için NEED-AWARE (bazı uluslararası adaylarda yardım talebi kabul kararını etkiler).",
      "Sanat portfolyosu son tarihi ana başvurudan 15–30 gün önce kapanır; doğrudan lisans tıp ve hukuk yoktur."
    ],
    "bridgeActions": [
      "L11'de SAT/ACT hazırlığını tamamlayın; AP Calculus BC, AP Fizik C ve AP Kimya güçlü teknik temel kurar.",
      "Mali yardım başvurusu yapılacaksa ilk başvuru anında talep edilmelidir."
    ]
  },
  {
    "id": "comm_us_uchicago_all",
    "dossierId": "us_uchicago",
    "region": "US",
    "country": "ABD",
    "university": "University of Chicago",
    "program": "Economics / Law Letters & Society / CS / Molecular Eng. / CogSci / Beşeri",
    "qsRankLabel": "QS 2026 #13",
    "qsRankNumeric": 13,
    "title": "UChicago — Test-Optional 'No Harm', Ekonomi & %100 Loan-Free Aid",
    "degreeDuration": "4 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "Harç $75.960/yıl (2026/27 flat-rate) • Uluslararası %100 loan-free need",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "econ_business_finance",
      "law_ir_politics",
      "psychology_cogsci",
      "humanities_arts_media",
      "cs_software_modeling",
      "molbio_compbio",
      "core_engineering_cad",
      "design_3d_industrial"
    ],
    "examplePrograms": [
      "Economics (A.B.) & Public Policy Studies / Law, Letters, and Society",
      "Computer Science & Data Science • Pritzker Molecular Engineering (B.S.)",
      "Biological Sciences, Psychology, Cognitive Science, Cinema & Media Studies"
    ],
    "requiredExams": [
      "Test-Optional + 'No Harm' politikası: gönderilen SAT/ACT yalnızca olumlu katkı yaparsa kullanılır",
      "ED I / EA: 2 Kasım 2026 • ED II / RD: 4 Ocak 2027",
      "İngilizce testi zorunlu değil (başvurunun başka yerlerinde yeterlilik gösterilebiliyorsa)"
    ],
    "deadlineNote": "ED I/EA: 2 Kas (aid 15 Kas) • ED II: 4 Oca (aid 15 Oca) • RD: 4 Oca (aid 15 Şub)",
    "sourceNote": "Resmî collegeadmissions.uchicago.edu & Bursar (2026/27) doğrulandı — ayrıntılar için 'Resmî Dosyayı İncele' penceresine bakınız.",
    "rules": {
      "minGpa": 88,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "'No Harm' test-optional politika ve CSS Profile gerektirmeyen ücretsiz Student Financial Aid Worksheet.",
      "Uluslararasılara başvuru anında talep edilmek şartıyla %100 loan-free demonstrated need ve otomatik ücret muafiyeti."
    ],
    "risks": [
      "İlk başvuruda yardım istenmezse 4 yıl boyunca hiç kurumsal ihtiyaç yardımı alınamaz.",
      "Geleneksel makine/elektrik/biyomedikal mühendisliği ve ürün tasarımı lisansı yoktur (Molecular Engineering mevcuttur)."
    ],
    "bridgeActions": [
      "UChicago Extended Essay + Why UChicago yazılarına yaz aylarında başlayın.",
      "Uluslararası yardım için CSS değil UChicago Student Financial Aid Worksheet ve 2025 vergi belgelerini hazırlayın."
    ]
  },
  {
    "id": "comm_us_nyu_all",
    "dossierId": "us_nyu",
    "region": "US",
    "country": "ABD",
    "university": "New York University (NYU)",
    "program": "Stern / Tisch / Tandon Eng. / CAS / Rory Meyers Nursing (10 Alan)",
    "qsRankLabel": "QS 2026 #55",
    "qsRankNumeric": 55,
    "title": "NYU — Stern, Tisch, Tandon, CAS & NYU Promise (%100 Need)",
    "degreeDuration": "4 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "Harç ~$67.976–$75.326/yıl (2026/27, okula göre; COA ~$95k–$99k+) • NYU Promise",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "econ_business_finance",
      "humanities_arts_media",
      "cs_software_modeling",
      "core_engineering_cad",
      "design_3d_industrial",
      "biomed_medtech",
      "molbio_compbio",
      "medicine_health",
      "law_ir_politics",
      "psychology_cogsci"
    ],
    "examplePrograms": [
      "Stern School of Business (B.S.) & CAS Economics",
      "Tisch Film & TV / Photography / Games • Tandon Integrated Design & Media",
      "Tandon Engineering (ME, ECE, BME, CS) & CAS CS / Biology / Neural Science"
    ],
    "requiredExams": [
      "Test-Optional (2027/28'e kadar): test gönderilecekse tek form (SAT / ACT / AP / IB / A-Level)",
      "3+ tam ardışık yıl tamamen İngilizce eğitim gören adaylarda dil testi muafiyeti",
      "Tisch/sanat programlarında audition veya portfolyo (1 ay erken başvuru önerilir)"
    ],
    "deadlineNote": "ED I: 1 Kas (CSS 10 Kas) • ED II: 1 Oca (CSS 10 Oca) • RD: 5 Oca (CSS 1 Şub)",
    "sourceNote": "Resmî nyu.edu & Bursar (2026/27) doğrulandı — ayrıntılar için 'Resmî Dosyayı İncele' penceresine bakınız.",
    "rules": {
      "minGpa": 85,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "AP-only tek test formu seçimi resmi olarak mümkün; 10 akademik alanın tamamına New York kampüsünde okul kapısı var.",
      "NYU Promise ile kabul edilen ilk yıl öğrencilerde %100 demonstrated need (<$100k aile gelirinde harçsız)."
    ],
    "risks": [
      "Okul bazlı başvuru (Stern/Tisch/Tandon/CAS ayrı) — başvuru anında doğru fakülte seçilmelidir.",
      "CSS Profile son tarihleri (kod 2785) kabul tarihlerinden ayrıdır; transferlere kurumsal burs yoktur."
    ],
    "bridgeActions": [
      "L11'de hangi NYU okuluna (Stern/Tandon/CAS/Tisch) başvuracağınızı netleştirin; Tisch için portfolyoyu erken hazırlayın.",
      "Mali yardım için CSS Profile 2785 takvimini kaçırmayın."
    ]
  },
  {
    "id": "comm_us_duke_all",
    "dossierId": "us_duke",
    "region": "US",
    "country": "ABD",
    "university": "Duke University",
    "program": "Pratt Eng. & BME / Trinity CS / Economics / Sanford Public Policy / Biyoloji",
    "qsRankLabel": "QS 2026 #62",
    "qsRankNumeric": 62,
    "title": "Duke — Pratt (Calculus Şartlı), Biyomüh., Ekonomi & Kamu Politikası",
    "degreeDuration": "4 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "Harç ~$70.265/yıl • tahmini COA ~$98.549/yıl (2026/27) • 4 yıllık aid",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "econ_business_finance",
      "biomed_medtech",
      "core_engineering_cad",
      "cs_software_modeling",
      "law_ir_politics",
      "psychology_cogsci",
      "molbio_compbio",
      "humanities_arts_media",
      "design_3d_industrial"
    ],
    "examplePrograms": [
      "Pratt School of Engineering: BME, Mechanical, ECE, Civil (lise calculus zorunlu)",
      "Trinity College: CS (B.A./B.S.), Economics, Biology, Psychology, Neuroscience",
      "Sanford School of Public Policy • Art History (Architecture conc.) / Theater"
    ],
    "requiredExams": [
      "Test-Optional (2026/27); AP/IB skorları dosyada varsa opt-out ile gizlenmez",
      "Pratt mühendislik başvurusu için lise Calculus ZORUNLU + fizik kuvvetle önerili",
      "Registrar AP tablosu: Physics C 4–5 kredi (Physics 1/2 yok), Calc AB yalnız 5, Seminar/Research yok"
    ],
    "deadlineNote": "ED: 2 Kas (CSS 3 Kas) • RD: 4 Oca (CSS 1 Şub)",
    "sourceNote": "Resmî admissions.duke.edu & Registrar (2026/27) doğrulandı — ayrıntılar için 'Resmî Dosyayı İncele' penceresine bakınız.",
    "rules": {
      "minGpa": 88,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "Pratt + Trinity + Sanford ile güçlü mühendislik/biyomedikal, ekonomi ve kamu politikası ekosistemi.",
      "Uluslararasılara kabulde 4 yıllık yenilenen ihtiyaç bursu + tüm adaylara otomatik merit değerlendirmesi."
    ],
    "risks": [
      "Uluslararası ihtiyaç bursu isteyenler ayrı ve çok daha seçici havuzdadır (kabul oranı genelin yarısından az).",
      "İlk başvuruda 'aid interest' kutusu işaretlenmezse 4 yıl boyunca hiç kurumsal ihtiyaç yardımı alınamaz."
    ],
    "bridgeActions": [
      "Pratt hedefinde L11–L12'de AP Calculus BC + AP Physics C + mat/fen öğretmeni referansı planlayın.",
      "Yardım gerekiyorsa ilk başvuruda aid-interest kutusunu ve CSS Profile tarihini kaçırmayın."
    ]
  },
  {
    "id": "comm_us_northwestern_all",
    "dossierId": "us_northwestern",
    "region": "US",
    "country": "ABD",
    "university": "Northwestern University",
    "program": "McCormick Eng. & MaDE / Weinberg / Medill Gazetecilik / Bienen Müzik",
    "qsRankLabel": "QS 2026 #=42",
    "qsRankNumeric": 42,
    "title": "Northwestern — McCormick, Medill, Weinberg & 4 Yıllık %100 Need",
    "degreeDuration": "4 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "Harç $71.802/yıl • on-campus COA ~$99.375/yıl (2026/27)",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "humanities_arts_media",
      "econ_business_finance",
      "core_engineering_cad",
      "design_3d_industrial",
      "biomed_medtech",
      "psychology_cogsci",
      "cs_software_modeling",
      "law_ir_politics",
      "molbio_compbio"
    ],
    "examplePrograms": [
      "McCormick: CS, Mechanical, ECE, Materials, BME, Manufacturing & Design Eng. (MaDE)",
      "Medill School of Journalism • Communication (Radio/TV/Film, Theatre) • Bienen Music",
      "Weinberg: Economics, MMSS, Legal Studies, Political Science, Psychology, CogSci"
    ],
    "requiredExams": [
      "Test-Optional (SAT/ACT isteğe bağlı, self-report kabul)",
      "Writing 2026/27: 1 zorunlu kısa cevap + 0–2 isteğe bağlı (kişisel essay isteğe bağlı hale geldi)",
      "Registrar AP tablosu: Calc AB/BC, Physics 1/2/C (yalnız 5), Bio/Chem (yalnız 5), CS A/CSP (4–5)"
    ],
    "deadlineNote": "ED: 1 Kas (CSS 1 Ara) • RD: 4 Oca (CSS 1–2 Şub, vergi belgeleri 5 Şub)",
    "sourceNote": "Resmî admissions.northwestern.edu & UndergradAid (2026/27) doğrulandı — ayrıntılar için 'Resmî Dosyayı İncele' penceresine bakınız.",
    "rules": {
      "minGpa": 88,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "6 farklı okul (McCormick, Medill, Weinberg, Communication, SESP, Bienen) ve MaDE ürün tasarımı mühendisliği.",
      "Uluslararasılara kabulde 4 yıllık %100 demonstrated need; <$70k aile gelirinde çoğunlukla ücretsiz."
    ],
    "risks": [
      "Uluslararası adaylar için NEED-AWARE; yardım niyeti başvuru anında belirtilmezse 4 yıl burs kapalıdır.",
      "İngilizce testi resmi gönderim ister (self-report kabul edilmez); muafiyet yorumu üniversiteye aittir."
    ],
    "bridgeActions": [
      "Başvuru anında seçilecek okulu (McCormick/Medill/Weinberg/Bienen) ve varsa audition şartını L11'de belirleyin.",
      "Mali yardım için CSS Profile 1565 takvimini ve çevrilmiş vergi belgelerini önceden hazırlayın."
    ]
  },
  {
    "id": "comm_us_ucberkeley_all",
    "dossierId": "us_ucberkeley",
    "region": "US",
    "country": "ABD",
    "university": "University of California, Berkeley",
    "program": "CDSS CS-Data / EECS & Engineering / Haas Spieker / CED Architecture / L&S",
    "qsRankLabel": "QS 2026 #=17",
    "qsRankNumeric": 17,
    "title": "UC Berkeley — Test-Free, CDSS CS, Haas Spieker & Nonresident Kamu",
    "degreeDuration": "4 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "Nonresident harç+ücret ~$63k/yıl (2026/27 NRST $39.270) • bütçe ~$82k–$95k+",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "cs_software_modeling",
      "core_engineering_cad",
      "econ_business_finance",
      "design_3d_industrial",
      "biomed_medtech",
      "molbio_compbio",
      "law_ir_politics",
      "psychology_cogsci",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "CDSS Computer Science / Data Science & Engineering EECS / Bioengineering / M.E.T.",
      "Haas Spieker 4-Year Direct Admit Business Program (+ GMP)",
      "CED Architecture (B.A.) • L&S Economics, Legal Studies, MCB, Psychology, Film & Media"
    ],
    "requiredExams": [
      "TEST-FREE / TEST-BLIND: SAT/ACT kabulün hiçbir aşamasında kullanılmaz (AP/IB skorları aktif kanıttır)",
      "Tek başvuru dönemi: 1 Ekim–30 Kasım (UC Application + Personal Insight Questions; erken tur yok)",
      "İngilizce: TOEFL 90 / IELTS 6.5 / DET 115 VEYA AP English 3+ VEYA 3+ yıl İngilizce eğitim dili (LOI)"
    ],
    "deadlineNote": "UC App: 1 Ekim–30 Kasım (tek dönem) • İngilizce kanıtı: 31 Ocak",
    "sourceNote": "Resmî admissions.berkeley.edu & Registrar (2026/27) doğrulandı — ayrıntılar için 'Resmî Dosyayı İncele' penceresine bakınız.",
    "rules": {
      "minGpa": 88,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "QS 2026 #=17; SAT/ACT gerektirmeyen test-free değerlendirme — güçlü AP/not profiline yapısal avantaj.",
      "Haas Spieker 4 yıllık doğrudan giriş, yeni CDSS (CS/Data) ve CED Mimarlık dahil 9 alanda zirve kamu üniversitesi."
    ],
    "risks": [
      "ULUSLARARASI ÖĞRENCİLERE İHTİYAÇ YARDIMI YOK ($0) — yıllık ~$82k–$95k+ nonresident bütçe peşinen karşılanmalıdır.",
      "High-demand major (CS/Haas vb.) seçiminde sonradan geçiş çok sınırlıdır; başvuru anında primary major seçimi kritiktir."
    ],
    "bridgeActions": [
      "SAT/ACT yerine L10–L11 ders rigor ve AP skorlarına (3+ kredi) ve yazın UC PIQ yanıtlarına odaklanın.",
      "Haas Spieker hedefleniyorsa 30 Kasım UC App sonrası Haas Supplemental tarihini takip edin."
    ]
  },
  {
    "id": "comm_tr_galatasaray",
    "dossierId": "tr_galatasaray",
    "region": "TR",
    "country": "Türkiye",
    "university": "Galatasaray Üniversitesi",
    "program": "Hukuk (305) / İletişim (441) / İktisat (1.189) / İşletme (1.247) / Uİ (1.635) / CS (15.032)",
    "qsRankLabel": "QS Europe #561–570",
    "qsRankNumeric": 450,
    "title": "Galatasaray Üniversitesi — Fransızca Devlet (Hukuk / İktisat / İletişim / CS-Endüstri)",
    "degreeDuration": "4 Yıl • Fransızca (Devlet)",
    "tuitionBand": "free",
    "tuitionLabel": "€0 (Devlet Üniversitesi — T.C. vatandaşları ücretsiz)",
    "instructionLanguage": "DE_FR_NL",
    "relevantTrackIds": [
      "law_ir_politics",
      "econ_business_finance",
      "humanities_arts_media",
      "cs_software_modeling",
      "core_engineering_cad"
    ],
    "examplePrograms": [
      "Hukuk (EA 305) • İktisat (1.189) • İşletme (1.247) • Uİ (1.635) • Siyaset Bilimi (2.301)",
      "İletişim (SÖZ 441) • Sosyoloji (5.916) • Karşılaştırmalı Dilbilim (DİL 3.164)",
      "Endüstri Müh. (SAY 11.570) • Bilgisayar Müh. (15.032) • Matematik (31.317)"
    ],
    "requiredExams": [
      "YKS (%50 kontenjan; SAY / EA / SÖZ / DİL) + OBP",
      "GSÜÖSYS (%25 Galatasaray Lisesi, %25 belirli Frankofon liseler — diğer liseler kapsam dışı)",
      "Fransızca muafiyet: DELF B2 (≥80) / DALF C1 (≥50) veya FSTS + 1 yıl hazırlık"
    ],
    "deadlineNote": "L12 Haziran YKS (Frankofon liseler GSÜÖSYS: Mayıs)",
    "sourceNote": "Resmî gsu.edu.tr (2026 YKS, GSÜÖSYS, DELF/DALF & çift diploma) doğrulandı — ayrıntılar için 'Resmî Dosyayı İncele' penceresine bakınız.",
    "rules": {
      "requiresYks": true,
      "minGpa": 84
    },
    "advantages": [
      "€0 devlet üniversitesi; Paris I Panthéon-Sorbonne, PolyTech Angers ve Bordeaux Montaigne çift diploma anlaşmaları.",
      "Türkiye'nin en seçici Hukuk (305), İletişim (441) ve İktisat/İşletme/Uİ Fransızca devlet programları."
    ],
    "risks": [
      "Tüm lisanslar Fransızcadır; Fransızca bilmeden gelen öğrenciler 1 yıl (azami 2 yıl) yoğun hazırlık okur.",
      "Resmî öğrenci yurdu yoktur; GSÜÖSYS yalnız Galatasaray Lisesi ve belirli Frankofon liselere açıktır."
    ],
    "bridgeActions": [
      "YKS EA/SÖZ/SAY hazırlığının yanında Fransızca hedefi varsa DELF B2 (≥80) veya DALF C1 planlayın.",
      "Merkezi AP muafiyet tablosu yoktur; kabul sonrası fakülte bazlı teyit alın."
    ]
  },
  {
    "id": "comm_tr_hacettepe",
    "dossierId": "tr_hacettepe",
    "region": "TR",
    "country": "Türkiye",
    "university": "Hacettepe Üniversitesi",
    "program": "Tıp İng. (965) / Tıp TR (1.586) / Hukuk (2.941) / Psikoloji (5.478) / CS (15.957)",
    "qsRankLabel": "QS 2026 #571 • Med #308",
    "qsRankNumeric": 308,
    "title": "Hacettepe Üniversitesi — Tıp İng./TR, Diş, Eczacılık, Hukuk, CS/AI & Psikoloji",
    "degreeDuration": "4–6 Yıl • Devlet (İng. / %30 İng. / TR)",
    "tuitionBand": "free",
    "tuitionLabel": "€0 (Devlet Üniversitesi — T.C. vatandaşları ücretsiz)",
    "instructionLanguage": "TR",
    "relevantTrackIds": [
      "medicine_health",
      "cs_software_modeling",
      "core_engineering_cad",
      "design_3d_industrial",
      "molbio_compbio",
      "econ_business_finance",
      "law_ir_politics",
      "psychology_cogsci",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "Tıp İngilizce (SAY 965) • Tıp Türkçe / %30 İng. (1.586) • Diş Hekimliği • Eczacılık",
      "Bilgisayar Müh. İng. (15.957) • Yapay Zekâ ve Veri Müh. İng. (23.269)",
      "Hukuk %30 İng. (EA 2.941) • Psikoloji (5.478) • İktisat / İşletme / İç Mimarlık"
    ],
    "requiredExams": [
      "YKS SAY / EA / SÖZ / DİL (TYT + AYT) + OBP",
      "HÜ YDYO İngilizce Muafiyet Sınavı (65+) / TOEFL iBT / PTE / CAE (YDS ve IELTS kabul edilmez)"
    ],
    "deadlineNote": "L12 Haziran YKS",
    "sourceNote": "Resmî hacettepe.edu.tr + YÖK Atlas (2026) + QS 2026 (#571 genel, #308 Life Sci & Medicine) doğrulandı.",
    "rules": {
      "requiresYks": true,
      "minGpa": 84
    },
    "advantages": [
      "QS 2026 Life Sciences & Medicine #308 (Tıp, Eczacılık, Hemşirelik ve Biyolojik Bilimlerde Türkiye 1.'si).",
      "9 alanda güçlü devlet üniversitesi (€0 harç); Hukuk (%30 İng.) ve Tıp (İng./TR) amiral gemisi programları."
    ],
    "risks": [
      "IELTS Academic ve YDS hazırlık muafiyetinde kabul edilmez; TOEFL iBT / PTE / HÜ YDYO gerekir.",
      "Merkezi AP muafiyet tablosu yoktur (kayıt sonrası ilk 5 iş gününde bölüm komisyonuna başvuru)."
    ],
    "bridgeActions": [
      "Tıp/Diş/CS için AYT Fen ve Geometri eksiğini kapatın; Hukuk/Psikoloji için EA dengesini kurun.",
      "İngilizce veya %30 İngilizce programlar için TOEFL iBT (ETS: 8812) veya HÜ YDYO muafiyetine hazırlanın."
    ]
  },
  {
    "id": "comm_tr_cerrahpasa",
    "dossierId": "tr_cerrahpasa",
    "region": "TR",
    "country": "Türkiye",
    "university": "İstanbul Üniversitesi-Cerrahpaşa",
    "program": "Cerrahpaşa Tıp İng. (728) / Tıp TR (2.067) / Diş (24.508) / Mühendislik",
    "qsRankLabel": "QS Med #351–400",
    "qsRankNumeric": 375,
    "title": "İÜ-Cerrahpaşa — Cerrahpaşa Tıp İng./TR, Diş, Eczacılık, Veteriner & Mühendislik",
    "degreeDuration": "4–6 Yıl • Devlet (İng. / %30 İng. / TR)",
    "tuitionBand": "free",
    "tuitionLabel": "€0 (Devlet Üniversitesi — T.C. vatandaşları ücretsiz)",
    "instructionLanguage": "TR",
    "relevantTrackIds": [
      "medicine_health",
      "core_engineering_cad",
      "cs_software_modeling",
      "molbio_compbio"
    ],
    "examplePrograms": [
      "Cerrahpaşa Tıp İngilizce (SAY 728) • Cerrahpaşa Tıp Türkçe (2.067)",
      "Diş Hekimliği İng. (24.508) • Eczacılık İng. (39.662) • Veteriner (60.301)",
      "Elektrik-Elektronik %30 İng. (42.633) • Endüstri (45.099) • Makine (50.131) • CS (52.074)"
    ],
    "requiredExams": [
      "YKS SAY / EA / SÖZ / DİL (TYT + AYT) + OBP",
      "İÜC YDYO Yeterlilik (70+) / YDS 70 / TOEFL iBT 84 / PTE 71 (devlet üni. merkezi şartı)"
    ],
    "deadlineNote": "L12 Haziran YKS",
    "sourceNote": "Resmî iuc.edu.tr + YÖK Atlas (2026) + QS Subject (Medicine #351–400, Nursing #151–225) doğrulandı.",
    "rules": {
      "requiresYks": true,
      "minGpa": 84
    },
    "advantages": [
      "Türkiye'nin en köklü tıp ekollerinden Cerrahpaşa Tıp (İng. 728, TR 2.067) — €0 devlet üniversitesi.",
      "Sağlık bilimlerinde (Tıp, Diş, Eczacılık, Veteriner, Hemşirelik) ve İstanbul içi mühendislikte geniş seçenek."
    ],
    "risks": [
      "Hukuk, Ekonomi/İşletme, Mimarlık, Psikoloji, MBG ve lisans Biyomedikal Müh. programları bulunmaz.",
      "Merkezi AP kredi/muafiyet tablosu yoktur; İngilizce lise mezuniyeti muafiyet sağlamaz."
    ],
    "bridgeActions": [
      "Tıp hedefinde AYT Fen/Matematik + OBP'yi zirvede tutun; mühendislik ve diş/eczacılık için SAY odaklanın.",
      "İngilizce/%30 İngilizce programlar için İÜC YDYO (70+), YDS/e-YDS (70) veya TOEFL iBT (84) hazırlığı yapın."
    ]
  },
  {
    "id": "comm_tr_msgsu",
    "dossierId": "tr_msgsu",
    "region": "TR",
    "country": "Türkiye",
    "university": "Mimar Sinan Güzel Sanatlar Üniversitesi (MSGSÜ)",
    "program": "Mimarlık (72.789) / End. Tasarım (84.409) / Sinema-TV (2.794) / Psikoloji / GSF",
    "qsRankLabel": "TR Sanat & Mimarlık Zirve",
    "qsRankNumeric": 500,
    "title": "MSGSÜ — Mimarlık, Tasarım, Sinema-TV, Psikoloji (İng.) & Özel Yetenek (GSF)",
    "degreeDuration": "4 Yıl • Devlet (€0)",
    "tuitionBand": "free",
    "tuitionLabel": "€0 (Devlet Üniversitesi — T.C. vatandaşları ücretsiz)",
    "instructionLanguage": "TR",
    "relevantTrackIds": [
      "design_3d_industrial",
      "humanities_arts_media",
      "psychology_cogsci"
    ],
    "examplePrograms": [
      "Mimarlık (SAY 72.789) • Endüstriyel Tasarım (84.409) • İç Mimarlık (111.176) • Dijital Oyun Tasarımı (123.580)",
      "Sinema ve Televizyon (SÖZ 2.794) • Tarih (9.815) • Sanat Tarihi (11.878) • Psikoloji %100 İng. (EA 57.464)",
      "GSF Özel Yetenek: Resim, Heykel, Seramik ve Cam, Tekstil ve Moda, Fotoğraf, Sahne Dekoru, Grafik (2027'de YKS!)"
    ],
    "requiredExams": [
      "YKS (SAY / EA / SÖZ) + OBP — Mimarlık, Tasarım, Sinema-TV, Psikoloji, Fen-Edebiyat",
      "GSF Özel Yetenek Sınavı: TYT barajı (150–300) + 2 aşamalı çizim/uygulama sınavı",
      "Psikoloji (%100 İng.): MSGSÜ Yeterlik 70+ / TOEFL iBT 96+ / PTE 78+"
    ],
    "deadlineNote": "GSF Ön Kayıt: 27–31 Temmuz • Sınavlar: Ağustos–Eylül • YKS: Haziran",
    "sourceNote": "Resmî msgsu.edu.tr (43 canlı URL, 2026 YKS & 2026-27 Özel Yetenek takvimi) doğrulandı.",
    "rules": {
      "requiresYks": true
    },
    "advantages": [
      "Türkiye'nin köklü mimarlık, tasarım ve güzel sanatlar ekolü (€0 devlet); 2026'da %100 İngilizce Psikoloji açıldı.",
      "Dijital Oyun Tasarımı (SAY 123.580) ve Sinema-TV (SÖZ 2.794) gibi güncel yaratıcı lisans seçenekleri."
    ],
    "risks": [
      "Grafik Tasarımı ve Çizgi Film ve Animasyon 2027 YKS yerleştirmelerinden itibaren Özel Yetenek yerine merkezi yerleştirmeye geçecek!",
      "CS, mühendislik, tıp, hukuk ve ekonomi/işletme programları bulunmaz; merkezi AP muafiyet tablosu yoktur."
    ],
    "bridgeActions": [
      "GSF hedefinde TYT barajını (150–300) geçip 50×70 cm gözleme dayalı çizim ve portfolyo hazırlığını L11'de başlatın.",
      "Mimarlık/Endüstriyel Tasarım/Dijital Oyun için YKS SAY, Sinema-TV için SÖZ odağını koruyun."
    ]
  },
  {
    "id": "comm_eu_eur_rotterdam",
    "dossierId": "eu_eur",
    "region": "EU",
    "country": "Hollanda",
    "university": "Erasmus University Rotterdam (EUR)",
    "program": "IBEB / Econometrics / IBA (NF) / Psychology (NF) / IBCoM / EUC / MISOC",
    "qsRankLabel": "QS 2026 #140 • Fin #45",
    "qsRankNumeric": 140,
    "title": "EUR Rotterdam — Ekonomi (#54), İşletme, Psikoloji & EUC (TR + AP / OMPT)",
    "degreeDuration": "3 Yıl • %100 İngilizce",
    "tuitionBand": "moderate",
    "tuitionLabel": "AB-dışı €14.700–€17.800/yıl (2027/28) • AB €2.771 (€6.000 EUC)",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "econ_business_finance",
      "psychology_cogsci",
      "humanities_arts_media",
      "law_ir_politics",
      "cs_software_modeling"
    ],
    "examplePrograms": [
      "IBEB (Ekonomi — NF 15 Oca, 500 yer) • Econometrics & OR / BSc² Çift Derece",
      "RSM IBA (İşletme — NF 15 Oca, 650 yer) • International Bachelor Psychology (NF 15 Oca, 120 EN yer)",
      "IBCoM (İletişim ve Medya) • MISOC • EUC (Liberal Arts & Sciences)"
    ],
    "requiredExams": [
      "Türk Diploması: YKS gerekmez; OMPT-A (%70) / B (%60) / D (>%75) VEYA ABD/AP rotası (4 bağımsız AP, Calc AB/BC ≥4)",
      "AP Seminar ve AP Research kotaya SAYILMAZ; SAT/ACT ve Foundation kabul edilmez",
      "IELTS/TOEFL şart (İngilizce eğitim veren özel Türk liseleri muafiyet sağlamaz)"
    ],
    "deadlineNote": "Numerus Fixus (IBEB, IBA, IBP): 15 Ocak • EUC erken: 15 Ocak • IBCoM: 15 Mart • Diğer: 1 Nisan",
    "sourceNote": "Resmî eur.nl / rsm.nl / nuffic.nl (48 canlı URL, 2027/28 harçlar) + QS 2026 (#140) doğrulandı.",
    "rules": {
      "minCoreAp": 4,
      "requiresEconOrStats": true,
      "budgetGate": "moderate"
    },
    "advantages": [
      "QS Subject 2026 Accounting & Finance #45 (NL #1), Economics & Econometrics #54 (NL #1); YKS şartı yok.",
      "Philip Hans Franses bursu (ESE €10.000 ilk yıl harç indirimi) ve AB vatandaşlığında €2.771 statutory harç."
    ],
    "risks": [
      "Hollanda'da yılda en fazla 2 Numerus Fixus programa başvurulabilir; IBEB, IBA ve IBP hepsi 15 Ocak'ta kapanır.",
      "Ciddi konut sıkıntısı: EUR uluslararasıların yalnız ~%25'ine yer sağlayabiliyor; AP Seminar/Research sayılmaz."
    ],
    "bridgeActions": [
      "L11–L12'de en az 4 bağımsız çekirdek AP (AP Calculus AB veya BC ≥4 zorunlu) + IELTS/TOEFL tamamlayın.",
      "Econometrics & OR için OMPT-D (>%75) hazırlığını L12 sonbaharında planlayın; konut başvurularını erken başlatın."
    ]
  },
  {
    "id": "comm_eu_uva_amsterdam",
    "dossierId": "eu_uva",
    "region": "EU",
    "country": "Hollanda",
    "university": "University of Amsterdam (UvA)",
    "program": "EBE / BA / Psychology (NF) / PPLE / CommSci / CompSocSci / AUC",
    "qsRankLabel": "QS 2026 #53 • Media #1",
    "qsRankNumeric": 53,
    "title": "UvA Amsterdam — İletişim (#1), Psikoloji (#9), Ekonomi, PPLE & AUC",
    "degreeDuration": "3 Yıl • İngilizce (Fen/Tıp/Hukuk Hollandaca)",
    "tuitionBand": "moderate",
    "tuitionLabel": "AB-dışı €15.730–€21.240/yıl (2027/28 EN; FNWI NL €21.900, Tıp €34.500) • AB €2.771",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "econ_business_finance",
      "psychology_cogsci",
      "humanities_arts_media",
      "law_ir_politics",
      "cs_software_modeling"
    ],
    "examplePrograms": [
      "NF (15 Oca): EBE EN (550 yer), BA EN (500 yer), Psychology EN (270 — tek deneme!), PolSci EN (325)",
      "Seçmeli: PPLE (1 Şub) • AUC Liberal Arts & Sciences (1 Ara / 1 Şub / 1 May)",
      "EN veri/sosyal alternatifler: Business Analytics (€15.730), Computational Social Science (€21.240), Global CommSci"
    ],
    "requiredExams": [
      "Türk Diploması: YKS gerekmez; VWO denkliği için en az 4 farklı AP (min 3/5) + AP Calc AB/BC ≥4 + GPA ≥B/77",
      "AP Art & Design/Music Theory hariç; AP Calc AB+BC birlikte yalnız 1 ders sayılır",
      "IELTS 6.5/6.0 (PPLE & AUC 7.0) — İngilizce eğitim veren özel Türk liseleri muaf değil"
    ],
    "deadlineNote": "NF: 15 Ocak 2027 • PPLE: 1 Şubat • FEB AMS bursu: 1 Mart • Standart AB-dışı: 1 Nisan",
    "sourceNote": "Resmî uva.nl / pple.uva.nl / auc.nl (53 canlı URL, 2027/28 harçlar) + QS 2026 (#53) doğrulandı.",
    "rules": {
      "minCoreAp": 4,
      "minGpa": 77,
      "budgetGate": "moderate"
    },
    "advantages": [
      "QS Subject 2026 Communication & Media Studies #1, Psychology #9; YKS şartı olmadan 4 AP rotası.",
      "AUC kampüsünde 3 yıl DUWO yurdu garantili; AB vatandaşlığında €2.771 statutory harç."
    ],
    "risks": [
      "Tüm FNWI fen/bilişim lisansları (CS, AI, Bio, Biomed), Medicine ve klasik Law yalnız Hollandaca!",
      "Psychology EN ömür boyu tek deneme hakkına sahiptir ve Amsterdam'da ciddi konut krizi vardır."
    ],
    "bridgeActions": [
      "L11–L12'de en az 4 bağımsız AP (AP Calculus AB veya BC ≥4) ve IELTS 6.5–7.0 hazırlığını tamamlayın.",
      "Yılda en fazla 2 Hollanda NF hakkınızı dikkatli seçin; PPLE/AUC gibi NF-dışı seçmelileri yedekleyin."
    ]
  },
  {
    "id": "comm_eu_leiden_nl",
    "dossierId": "eu_leiden",
    "region": "EU",
    "country": "Hollanda",
    "university": "Leiden University",
    "program": "IRO (NF) / Psychology (NF) / DSAI / LUC The Hague / Security & Int. Studies",
    "qsRankLabel": "NL Klasik • Lahey & Leiden",
    "qsRankNumeric": 119,
    "title": "Leiden — IRO Lahey, DSAI, Psikoloji, Güvenlik & LUC (Genel Lise %80 / AP)",
    "degreeDuration": "3 Yıl • İngilizce (Tıp/Hukuk/CS Hollandaca)",
    "tuitionBand": "moderate",
    "tuitionLabel": "AB-dışı €14.700–€19.200/yıl (2027/28; LUC €21.120, Tıp NL €31.400) • AB €2.771",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "law_ir_politics",
      "psychology_cogsci",
      "humanities_arts_media",
      "cs_software_modeling"
    ],
    "examplePrograms": [
      "NF (15 Oca): IRO Lahey (400 yer EN) • Psychology (600 yer EN+NL birleşik)",
      "EN NF-dışı: Data Science & AI (BSc), International Studies, Security Studies, Urban Studies, Arts Media & Society",
      "LUC The Hague (Liberal Arts & Sciences — Early Bird 1 Ara / Regular 15 Mar, ilk 2 yıl garantili yurt)"
    ],
    "requiredExams": [
      "Türk 4 yıllık Genel Lise Diploması min %80 (sosyal bilimlerde her yıl mat >%80; YKS gerekmez)",
      "ABD/AP rotası: 3.5 GPA + 3 AP (4–5) veya 4 AP (3–5); AP Seminar/Research/Capstone hariç",
      "IELTS: DSAI/IRO/Psych 6.0/6.0 • Int./Security/Urban/Humanities 6.5/6.0 • LUC 7.0/6.0"
    ],
    "deadlineNote": "LUC Early: 1 Ara • NF (IRO, Psych): 15 Oca • LUC Regular: 15 Mar • AB-dışı: 1 Nis",
    "sourceNote": "Resmî universiteitleiden.nl / ind.nl (24 kaynak, 2027/28 harçlar) doğrulandı. QS 2026 UNVERIFIED.",
    "rules": {
      "minGpa": 80,
      "budgetGate": "moderate"
    },
    "advantages": [
      "Türk genel lise diplomasıyla %80+ ortalama üzerinden (YKS ve AP şartı olmadan!) doğrudan değerlendirme imkânı.",
      "Lahey'de uluslararası kurumlara komşu IRO, Security Studies ve ilk 2 yıl garantili stüdyo yurtlu LUC."
    ],
    "risks": [
      "Tıp, Hukuk (LLB), Biyomedikal, CS, LST/MST lisansları yalnız Hollandaca; mühendislik/mimarlık yok.",
      "LExS yalnız Master içindir ve NL Scholarship (Bachelor) 2026–2028 yıllarında Leiden'da kapalıdır."
    ],
    "bridgeActions": [
      "L11–L12 genel ortalamanızı ≥%80 (LUC için ≥%85) ve matematik notunuzu >%80 bandında koruyun.",
      "DSAI için AP Calculus AB/BC veya OMPT-D ≥%60 planlayın; IELTS belgenizi L12 kışında tamamlayın."
    ]
  },
  {
    "id": "comm_eu_hsg_stgallen",
    "dossierId": "eu_hsg",
    "region": "EU",
    "country": "İsviçre",
    "university": "University of St. Gallen (HSG)",
    "program": "BBWL (İşletme) / BVWL (Ekonomi) / BIA (Uİ) / BLaw / BLE / BCS",
    "qsRankLabel": "FT EBS #7 • MiM #1",
    "qsRankNumeric": 85,
    "title": "St. Gallen (HSG) — Ekonomi, İşletme, Uİ (EN/DE) & CS/Hukuk (DE)",
    "degreeDuration": "3 Yıl • İsviçre (%25 Yabancı Kotası)",
    "tuitionBand": "moderate",
    "tuitionLabel": "Yabancı CHF 6.687/yıl (3.343,50/dönem) • Yaşam ~CHF 25k–30k/yıl (vize CHF 24k)",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "econ_business_finance",
      "law_ir_politics",
      "cs_software_modeling"
    ],
    "examplePrograms": [
      "Economic Sciences Assessment Year (EN veya DE) → BBWL (İşletme), BVWL (Ekonomi), BIA (Uİ)",
      "BLaw (Hukuk) & BLE (Hukuk ve Ekonomi) — Almanca major",
      "BCS (Computer Science, ayrı Assessment Year) — Almanca ağırlıklı"
    ],
    "requiredExams": [
      "swissuniversities 2026/27: Türk lise diploması + YKS 4 yıllık yerleştirme belgesi",
      "70 dk çevrimiçi HSG Selection Procedure (SAT/ACT/TestAS kabul edilmez; lise notu ve mülakat yok)",
      "Girişte dil sertifikası zorunlu değil (C1 önerili; ECUS gerekirse B2 Almanca şart)"
    ],
    "deadlineNote": "CW7 (16 Şub 2027): 10 Oca başvuru / 31 Oca kayıt • CW23 (8 Haz 2027): 30 Nis",
    "sourceNote": "Resmî unisg.ch / swissuniversities.ch (42 canlı URL) doğrulandı. Genel QS 2026 UNVERIFIED.",
    "rules": {
      "requiresYks": true,
      "minGpa": 80,
      "budgetGate": "moderate"
    },
    "advantages": [
      "Avrupa'nın en prestijli işletme/ekonomi okullarından (FT 2026 European Business Schools #7, MiM #1; Triple Crown).",
      "CHF 6.687/yıl makul İsviçre devlet harcı; girişte resmî IELTS/TOEFL veya mülakat şartı yok."
    ],
    "risks": [
      "Yasal %25 yabancı kotası rekabeti artırır; AP rotası yalnız ABD lise diplomasıyla (6 AP min 3/5) geçerlidir.",
      "YKS yerleştirme belgesiyle 30 Nisan / Haziran takvimi uyumu Kabul Ofisi'nden teyit edilmeli; girişte tam burs yok."
    ],
    "bridgeActions": [
      "Nicel problem çözme ve tablo/grafik yorumlama odaklı 70 dk HSG testine hazırlanın.",
      "L12 Haziran'da hedeflenen alanda YKS 4 yıllık yerleşimini garantiye alın; BLaw/BLE/BCS için Almanca C1 planlayın."
    ]
  },
  {
    "id": "comm_eu_ie_spain",
    "dossierId": "eu_ie",
    "region": "EU",
    "country": "İspanya",
    "university": "IE University (Madrid & Segovia)",
    "program": "BBA / Economics / CS & AI / Architecture / Design / LLB / BIR / PPLE",
    "qsRankLabel": "İspanya • %100 EN Özel",
    "qsRankNumeric": 438,
    "title": "IE University — İşletme, CS & AI, Hukuk, Uİ, Mimarlık & Tasarım (%100 EN)",
    "degreeDuration": "4–5 Yıl • İngilizce (Madrid / Segovia)",
    "tuitionBand": "moderate",
    "tuitionLabel": "Tek €27.300–€29.880/yıl (2027/28; Çift €31.800–€34.020) • IE Foundation €50M+ burs",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "econ_business_finance",
      "law_ir_politics",
      "design_3d_industrial",
      "cs_software_modeling",
      "humanities_arts_media",
      "psychology_cogsci"
    ],
    "examplePrograms": [
      "BBA, Global BBA (€45.120), Economics, Data & Business Analytics, CS & AI, Applied Math",
      "LLB (Jean Monnet), BIR (APSIA), PPLE, Political Science, Behavior & Social Sciences",
      "Architectural Studies (5 yıl NAAB ICert), Design (4 yıl), Fashion Design, Comm & Digital Media, Humanities + 11 Çift Diploma"
    ],
    "requiredExams": [
      "YKS ve UNEDasiss PCE zorunlu değil — Türk 12 yıllık MEB diploması için İspanya homologación zorunlu",
      "IE Admissions Test (ieGAT, ömür boyu tek deneme) VEYA SAT ≥1300 / ACT ≥28 / LNAT ≥22 / OMPT-B/D",
      "Kira Talent çevrimiçi değerlendirme + seçici mülakat • IELTS ≥7.0 / TOEFL ≥100 (yeni ≥5.0)"
    ],
    "deadlineNote": "Rolling / Turlar: Early 18 Eyl • R1 6 Kas • R2 15 Oca • R3 5 Mar • Mayıs+ kontenjanlı",
    "sourceNote": "Resmî ie.edu / static.ie.edu / unedasiss.uned.es (56 canlı URL, 2027/28 harçlar) doğrulandı. Genel QS 2026 UNVERIFIED.",
    "rules": {
      "minGpa": 80,
      "budgetGate": "moderate"
    },
    "advantages": [
      "Tamamı %100 İngilizce 28 program (17 tek + 11 beş yıllık çift diploma) ve Common App / IE portal üzerinden esnek kabul.",
      "IE Foundation yılda €50M+ burs dağıtıyor (%35 öğrenci); AB/AB-dışı ücret ayrımı yok."
    ],
    "risks": [
      "Türk MEB diploması için Apostilli/çevirili İspanya homologación süreci zorunludur (son teslim 15/31 Ekim çelişkisi teyit edilmeli).",
      "Çekirdek mühendislik, biyomedikal, moleküler biyoloji ve tıp lisansı bulunmaz; AP doğrudan ECTS muafiyeti sağlamaz."
    ],
    "bridgeActions": [
      "SAT ≥1300 (STEM Math ≥700) veya tek denemelik ieGAT hazırlığını L11 sonbahar–ilkbaharında planlayın.",
      "Burs için erken turlara (R1/R2) başvurun; homologación evraklarını L12 yazında başlatın."
    ]
  },
  {
    "id": "comm_eu_unimi_milan",
    "dossierId": "eu_unimi",
    "region": "EU",
    "country": "İtalya",
    "university": "University of Milan (Statale — UniMi)",
    "program": "IMAT IMS Tıp (EN) / Ortak AI (EN) / IPLE / Economics BDP / ACCW",
    "qsRankLabel": "QS 2026 #276 • Med #65",
    "qsRankNumeric": 276,
    "title": "UniMi Milano — IMAT Tıp (#65), Ortak AI, IPLE & Düşük ISEE / DSU Lombardia",
    "degreeDuration": "3–6 Yıl • EN & IT",
    "tuitionBand": "low_scholarship",
    "tuitionLabel": "Türkiye Grup B ~€1.086–€1.340/yıl (ISEE ≤€30k muaf) • DSU Lombardia €8.248'e kadar",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "medicine_health",
      "cs_software_modeling",
      "law_ir_politics",
      "econ_business_finance",
      "molbio_compbio",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "IMAT International Medical School (IMS, 6 yıl EN — 60 AB + 15 AB-dışı, tek seçim kuralı!)",
      "BSc Artificial Intelligence (ortak UniPv+UniMi+UniMiB, EN — AB-dışı yalnız SAT ≥979)",
      "IPLE (EN, CEnT-S, 25 AB-dışı) • Economics: Behavior, Data & Policy (EN, CEnT-S) • ACCW (EN, 25 AB-dışı)"
    ],
    "requiredExams": [
      "Türk MEB diploması + YKS (TYT+AYT) + CIMEA veya DoV zorunlu (AP YKS yerine geçmez)",
      "IMS Tıp: IMAT (29 Eyl 2026) • AI: SAT ≥979 (DI 62940) • IPLE/Econ BDP: CEnT-S • ACCW: English Test HUM",
      "SLAM B2 İngilizce (IELTS 5.5–6.5 / TOEFL 72–94; İngilizce eğitim veren özel Türk liseleri muaf değil)"
    ],
    "deadlineNote": "AI (SAT): 28 Nis–18 May • IPLE/Econ: 12 Mar–6 Tem • IMAT: 29 Eyl • DSU: 30 Eyl",
    "sourceNote": "Resmî unimi.it / bai.unipv.it / cisiaonline.it (27 kaynak, QS 2026 #276, Medicine #65 İtalya #1) doğrulandı.",
    "rules": {
      "requiresYks": true
    },
    "advantages": [
      "QS Subject 2026 Life Sciences & Medicine #76 ve Medicine #65 (İtalya #1); Türkiye Grup B sabit ~€1.086–€1.340/yıl.",
      "DSU Lombardia ile ISEE ≤€26.887,93 diliminde €8.248/yıl'a kadar nakit + ücretsiz yemekhane."
    ],
    "risks": [
      "IMS Tıp AB-dışı kotası çok dar (15 koltuk, Universitaly tek seçim); çekirdek mühendislik/mimarlık/biyomedikal lisansı yok.",
      "İtalyanca Tıp semestre aperto/filtro reformuna tabi; Psikoloji yalnız 2 AB-dışı koltukla İtalyanca."
    ],
    "bridgeActions": [
      "L12 Haziran'da YKS'ye (TYT+AYT) mutlaka girin; AI için SAT ≥979+, IMS için biyoloji/kimya/mantık odaklı IMAT çalışın.",
      "CIMEA/DoV ve ISEE-Parificato aile gelir belgelerini ilkbahardan itibaren hazırlayın."
    ]
  },
  {
    "id": "comm_eu_pavia_it",
    "dossierId": "eu_pavia",
    "region": "EU",
    "country": "İtalya",
    "university": "University of Pavia (UniPv)",
    "program": "IMAT Harvey Tıp (EN) / Ortak AI (EN) / Social Sciences (EN) / Phys. Sci. (EN)",
    "qsRankLabel": "IMAT Harvey • Collegi",
    "qsRankNumeric": 395,
    "title": "Pavia — IMAT Harvey Tıp, Ortak AI, EDiSU Pavia & Collegi di Merito",
    "degreeDuration": "3–6 Yıl • EN & IT",
    "tuitionBand": "low_scholarship",
    "tuitionLabel": "Türkiye Bracket 2 €1.020–€1.520/yıl (ISEE ≤€32k No-Tax) • EDiSU €8.248'e kadar",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "medicine_health",
      "cs_software_modeling",
      "biomed_medtech",
      "core_engineering_cad",
      "molbio_compbio",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "IMAT Harvey Medicine and Surgery (6 yıl EN — 103 AB + 35 AB-dışı + 5 Marco Polo)",
      "BSc Artificial Intelligence (ortak UniPv+UniMi+UniMiB, EN — AB-dışı SAT ≥979)",
      "BA Social Sciences for Global Challenges (EN) • BSc Physical Sciences for Innovative Tech. (EN) • IT: Biyomüh., İnş.-Mim."
    ],
    "requiredExams": [
      "Türk MEB diploması + YKS (TYT+AYT) + CIMEA/DoV zorunlu (AP yalnız ABD diploması rotasında)",
      "Harvey Tıp: IMAT (29 Eyl 2026, tek seçim) • AI: SAT ≥979 • IT programlar: TOLC/CEnT-S/ARCHED",
      "İngilizce B2 (IELTS 5.5 / TOEFL 72); IT lisanslarda CLIQ B2 / CISIA İtalyanca"
    ],
    "deadlineNote": "2027/28 açık erişim AB-dışı: 12–18 Kas / 12–20 Oca • Universitaly: 24 May (açık) / 31 Ağu",
    "sourceNote": "Resmî unipv.it / apply.unipv.eu / edisu.pv.it (40 resmî URL) doğrulandı. QS 2026 UNVERIFIED (QS 2027 #395).",
    "rules": {
      "requiresYks": true
    },
    "advantages": [
      "IMAT Harvey Tıp'ta İtalya'nın görece geniş AB-dışı kontenjanlarından biri (35 koltuk + kullanılmayan Marco Polo).",
      "Tarihî Collegi di Merito yurt/burs ağı (Borromeo, Ghislieri, Nuovo, Santa Caterina) ve EDiSU Pavia (€8.248'e kadar)."
    ],
    "risks": [
      "Biyomühendislik, diğer mühendislikler, mimarlık, ekonomi, hukuk ve psikoloji lisansları İtalyanca öğretimlidir.",
      "Açık erişim vizeye tabi AB-dışı başvuruları erken kapanır (Kasım / Ocak pencereleri)."
    ],
    "bridgeActions": [
      "L12 Haziran'da YKS'ye girin; Collegi di Merito (Borromeo/Ghislieri) sınavlarını ve EDiSU Pavia (Ağu/Eyl) takvimini izleyin.",
      "Tıp için IMAT, ortak AI için SAT ≥979 hazırlığını L11–L12'de tamamlayın."
    ]
  },
  {
    "id": "comm_eu_lmu_munich",
    "dossierId": "eu_lmu",
    "region": "EU",
    "country": "Almanya",
    "university": "LMU Munich (Ludwig-Maximilians-Universität)",
    "program": "Medizin / Hukuk / BWL-VWL / Informatik / Ortak Bioinformatik / Psychologie",
    "qsRankLabel": "QS 2026 #61 • €0 Harç",
    "qsRankNumeric": 61,
    "title": "LMU Münih — €0 Devlet Harcı (TUM'dan Farklı!), Tıp (%5 Kota) & C1 Almanca",
    "degreeDuration": "3–6 Yıl • Almanca (VWL EN/DE Karma)",
    "tuitionBand": "free",
    "tuitionLabel": "€0/dönem öğrenim harcı + €97/dönem katkı payı (Sperrkonto €992/ay, Münih ~€1.500/ay)",
    "instructionLanguage": "DE_FR_NL",
    "relevantTrackIds": [
      "medicine_health",
      "econ_business_finance",
      "law_ir_politics",
      "psychology_cogsci",
      "molbio_compbio",
      "cs_software_modeling",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "Humanmedizin, Zahnmedizin, Pharmazie, Tiermedizin (Staatsexamen, %5 AB-dışı Vorabquote)",
      "Rechtswissenschaft (Staatsexamen) • BWL & VWL (EN/DE karma) • Psychologie (NC)",
      "Informatik, Medieninformatik & ortak LMU–TUM Bioinformatik • Temel Bilimler & Beşeri"
    ],
    "requiredExams": [
      "Türk MEB diploması + ilgili alanda 4 yıllık YKS yerleşimi + uni-assist VPD (SoSe 2027+) → campusLMU",
      "Kayıt için süresiz Almanca C1/C2 (DSH-2 / TestDaF 4×4 / telc C1 Hochschule / DSD II / Goethe C2)",
      "AP sınavları Türk MEB diplomasında YKS yerine geçmez (yalnız ABD lise diplomasında geçerli)"
    ],
    "deadlineNote": "SoSe 2027: 15 Ocak 2027 • WiSe: 15 Temmuz (VPD için 6–8 hafta önceden başvurun)",
    "sourceNote": "Resmî lmu.de / studierendenwerk-muenchen-oberbayern.de / uni-assist.de (54 URL, QS 2026 #61) doğrulandı.",
    "rules": {
      "requiresYks": true
    },
    "advantages": [
      "Bavyera'da TUM'dan farklı olarak €0/dönem öğrenim harcı ve QS 2026 #61 (#2 Almanya) akademik gücü.",
      "Tıp, Diş, Eczacılık, Hukuk, Ekonomi, Psikoloji, Bilişim ve LMU–TUM ortak Biyoinformatik tek çatıda."
    ],
    "risks": [
      "Tamamen İngilizce öğretilen standart lisans yoktur; NC'li bölümlerde C1 Almanca başvuru anında istenir (Goethe C1 kabul edilmez).",
      "Münih'te konut kiraları yüksektir (~€1.500/ay bütçe); çekirdek mühendislik, mimarlık ve biyomedikal mühendisliği yoktur."
    ],
    "bridgeActions": [
      "Almanca C1 belgesini (TestDaF 4×4 / telc C1 Hochschule / DSH-2) L12 ilkbaharına kadar tamamlayın.",
      "YKS 4 yıllık yerleşiminizi hedef alana hizalayın ve uni-assist VPD başvurusunu en az 6–8 hafta erken yapın."
    ]
  },
  {
    "id": "comm_us_cmu_all",
    "dossierId": "us_cmu",
    "region": "US",
    "country": "ABD",
    "university": "Carnegie Mellon University (CMU)",
    "program": "SCS (CS/AI/Robotics) / CIT Eng. / CFA (B.Arch/B.Des/Drama) / BXA / Tepper",
    "qsRankLabel": "QS 2026 #52 • CS #3",
    "qsRankNumeric": 52,
    "title": "CMU — SCS (Test-Required), CIT, CFA Tasarım/Mimarlık & BXA ($0 Ulus. Burs)",
    "degreeDuration": "4–5 Yıl • İngilizce (Pittsburgh)",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "2026/27 COA $93.614 (+ sigorta $3.093) • Uluslararası lisans bursu: $0",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "cs_software_modeling",
      "core_engineering_cad",
      "design_3d_industrial",
      "biomed_medtech",
      "molbio_compbio",
      "econ_business_finance",
      "law_ir_politics",
      "psychology_cogsci",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "SCS: CS, Artificial Intelligence, Computational Biology, HCI, Robotics B.S. (test-required!)",
      "CIT: MechE, ECE, Civil, ChemE, MSE (+ Biomedical Engineering additional major)",
      "CFA: 5 yıl NAAB B.Arch, B.Des, BFA Art/Drama/Music • BXA (BCSA/BESA/BHA/BSA) • Tepper / Dietrich / MCS"
    ],
    "requiredExams": [
      "Fakülte bazlı test: SCS → SAT/ACT zorunlu • CIT/Tepper/Dietrich/MCS → test-flexible • CFA → test-optional",
      "IELTS 7.5 (alt 7.5+) / TOEFL 102 (yeni 5.0) / DET 135 — İngilizce özel Türk liseleri muaf DEĞİL",
      "AP 4/5 kredi (AP Seminar + AP Research çift olarak kredi verir; Physics 1/2 vermez)"
    ],
    "deadlineNote": "ED (II yok): 2 Kas • Drama/Music: 1 Ara • RD: 4 Oca • CFA SlideRoom: 11 Oca",
    "sourceNote": "Resmî cmu.edu (47 canlı URL, CDS 2026-27 %12,3 kabul, SAT 1500–1560) doğrulandı.",
    "rules": {
      "minGpa": 90,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "CS, AI, Robotik, İnsan-Bilgisayar Etkileşimi, Tasarım ve Drama alanlarında dünyanın zirvesinde; BXA ile CS+Sanat köprüsü.",
      "CMU AP Seminar + AP Research çiftine (4+5 / 5+5) doğrudan üniversite kredisi veriyor."
    ],
    "risks": [
      "Pittsburgh ana kampüsü uluslararası lisans öğrencilerine NE ihtiyaç NE merit bursu veriyor ($0).",
      "İngilizce eğitim veren özel Türk liseleri muafiyet sağlamaz; SCS'ye sonradan iç transfer oldukça zordur."
    ],
    "bridgeActions": [
      "SCS hedefinde yüksek SAT/ACT (Math 770–800 bandı) + AP Calc BC/CS A/Physics C planlayın.",
      "Tam bütçe planlaması yapın; B.Des/B.Arch için 10–19 slaytlık SlideRoom portfolyosu hazırlayın."
    ]
  },
  {
    "id": "comm_us_risd_design",
    "dossierId": "us_risd",
    "region": "US",
    "country": "ABD",
    "university": "Rhode Island School of Design (RISD)",
    "program": "B.Arch (5 Yıl) / Industrial Design / Graphic / FAV / Art & Computation / BRDD",
    "qsRankLabel": "QS Art & Design #4",
    "qsRankNumeric": 60,
    "title": "RISD — Sanat & Tasarım (#4 Dünya), B.Arch, EFS & Brown|RISD Dual Degree",
    "degreeDuration": "4–5 Yıl • İngilizce (Providence)",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "2026/27 COA $93.776 (+ sigorta $2.657) • RISD Aid Form (CSS yok; BRDD: Brown)",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "design_3d_industrial",
      "humanities_arts_media",
      "cs_software_modeling"
    ],
    "examplePrograms": [
      "5 yıl NAAB B.Arch Architecture (BRDD ile birleştirilemez!) • Industrial Design • Interior Architecture • Furniture",
      "Graphic Design • Film/Animation/Video • Illustration • Painting • Photography • Apparel • Ceramics • Glass",
      "Art and Computation (BFA) & Sound (BFA) • Brown|RISD Dual Degree (5 yıl, ayrı kabul)"
    ],
    "requiredExams": [
      "SlideRoom portfolyosu: 12–20 güncel çalışma (etik AI beyanlı; RISD Assignment kaldırıldı!)",
      "SAT/ACT test-optional • 1–3 tavsiye mektubu • Common App ($60) + SlideRoom ($10)",
      "IELTS 7.0 / TOEFL yeni 5 (eski 93) / DET 120 (3+ yıl ESL'siz EN lise muafiyet talebi mümkün)"
    ],
    "deadlineNote": "ED: 1 Kas (aid 15 Kas) • BRDD Brown RD: 5 Oca • RD & BRDD RISD: 20 Oca (aid 25 Oca)",
    "sourceNote": "Resmî risd.edu & risd.brown.edu (55 canlı URL, 2026/27 COA) doğrulandı. Genel QS yok.",
    "rules": {
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "QS Subject 2026 Art & Design #4 (ABD #2); zorunlu EFS ortak yılı ve Brown'da çapraz ders hakkı.",
      "RISD Assignment (Home Test) kaldırıldı; CSS Profile yerine kendi ücretsiz formu kullanılıyor."
    ],
    "risks": [
      "Uluslararası bursta %100 ihtiyaç garantisi yok ve kabul sonrası yeniden başvuru kapalı; B.Arch, BRDD ile birleşmiyor.",
      "AP 4/5 yalnız Liberal Arts seçmelilerinde geçerli (stüdyo ve AP Seminar/Research kredi vermez)."
    ],
    "bridgeActions": [
      "L10–L12 boyunca gözleme dayalı çizim, 3B çalışma ve süreç eskizlerini içeren 12–20 parçalık portfolyo oluşturun.",
      "BRDD hedefinde hem Brown hem RISD başvurularını (aynı ortak makaleyle) ayrı ayrı takip edin."
    ]
  },
  {
    "id": "comm_uk_birmingham_direct",
    "dossierId": "uk_birmingham",
    "region": "UK",
    "country": "İngiltere",
    "university": "University of Birmingham",
    "program": "CS / Mühendislik / Tıp (UCAT) / Hukuk (LNAT Yok) / Ekonomi / Psikoloji",
    "qsRankLabel": "QS 2026 #76 • Dent #19",
    "qsRankNumeric": 76,
    "title": "Birmingham — TR Diploması (72–88) / 3 AP, LNAT'sız Hukuk & High Fliers Bursu",
    "degreeDuration": "3–5 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "£24.840–£33.300/yıl (2027/28 sabit; Tıp £33.750/£53.880) • High Fliers TR £5.000",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "medicine_health",
      "core_engineering_cad",
      "cs_software_modeling",
      "biomed_medtech",
      "molbio_compbio",
      "econ_business_finance",
      "law_ir_politics",
      "psychology_cogsci",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "MBChB Medicine (max 28 ulus., UCAT) & BDS Dentistry (max 3 ulus., UCAT)",
      "LLB Law (LNAT istenmez!) • BSc Economics / Accounting & Finance / IR / PPE",
      "CS/AI, Mech/EE/Civil/Aero/Materials, Biomedical Science, Psychology & Humanities"
    ],
    "requiredExams": [
      "Türk Lise Diploması (belirli okullar): A*AA=88, AAA=85, AAB=80, ABB=75, BBB=72/100",
      "AP rotası: 3 ayrı konu testi (A-level Math gerekenlerde AP Calculus BC şart, AB red!)",
      "Tıp/Diş: UCAT + 15 Ekim • Hukuk: LNAT yok • IELTS 6.0–7.0 (TR özel lise muaf değil)"
    ],
    "deadlineNote": "Tıp/Diş: 15 Eki • UCAS: 13 Oca • High Fliers TR bursu: 15 Haz 2027",
    "sourceNote": "Resmî birmingham.ac.uk (71 canlı URL, 2027/28 harçlar) + QS 2026 #76 (QS 2027 #68) doğrulandı.",
    "rules": {
      "minGpa": 75,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "LNAT istemeyen Russell Group Hukuk ve Türk lise diplomasıyla (72–88) AP'siz doğrudan giriş imkânı.",
      "High Fliers Türkiye bursu (£5.000) ve kayıt yılı boyunca sabitlenen öğrenim ücretleri."
    ],
    "risks": [
      "A-level Math şartlı bölümlerde AP Calculus AB kesinlikle kabul edilmez (BC zorunlu); BDS Diş kotası yalnız 3 kişi.",
      "UK kampüsünde bağımsız Mimarlık/Ürün Tasarımı ve BEng Biyomedikal Mühendisliği yoktur."
    ],
    "bridgeActions": [
      "Matematik gerektiren bölümlerde AP Calculus BC planlayın; Hukuk/IR/Ekonomi için L12 ortalamasını ≥%85 tutun.",
      "Tıp/Diş için UCAT'ı L11 yazında, High Fliers burs başvurusunu 15 Haziran öncesi tamamlayın."
    ]
  },
  {
    "id": "comm_uk_glasgow_direct",
    "dossierId": "uk_glasgow",
    "region": "UK",
    "country": "İngiltere",
    "university": "University of Glasgow",
    "program": "İskoç 4 Yıl — Tıp/Diş/Vet / Hukuk (LNAT) / CS / Müh. / GSA Ortak PDE",
    "qsRankLabel": "QS 2026 #79 • Dent #1 UK",
    "qsRankNumeric": 79,
    "title": "Glasgow — TR Diploması (%75–85), İskoç 4 Yıl & £10k World Changers Bursu",
    "degreeDuration": "4–5 Yıl • İngilizce (İskoçya)",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "£28.275–£33.708/yıl (2027/28; PDE £26k, Vet £38.7k, Tıp £67.1k) • £7k–£10k/yıl burs",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "medicine_health",
      "law_ir_politics",
      "cs_software_modeling",
      "core_engineering_cad",
      "design_3d_industrial",
      "biomed_medtech",
      "molbio_compbio",
      "econ_business_finance",
      "psychology_cogsci",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "MBChB Medicine, BDS Dentistry (UK #1), BVMS Vet Med (AVMA akredite) — 15 Eki, UCAT",
      "Scots Law & Common Law LLB (LNAT zorunlu; UK #2)",
      "GSA ortak Product Design Engineering (portfolyosuz!), CS/AI/Software, Aero/Mech/EE/Biomed, Econ/Finance"
    ],
    "requiredExams": [
      "Türk 4 yıllık MEB diploması: %75 (çoğu), %80 (Finans/Tıp), %85 (CS/AI/Hukuk) — YKS/GIC gerekmez",
      "AP rotası: 3 AP (5,5,5 / 5,5,4 / 5,4,4) veya SAT 1280 / ACT 27 + 2 AP",
      "IELTS 6.5/6.0 (Tıp/Diş 7.0/7.0) veya TOEFL yeni ölçek ≥92 (alt ≥4.5)"
    ],
    "deadlineNote": "Tıp/Diş/Vet: 15 Eki • UCAS: 13 Oca",
    "sourceNote": "Resmî gla.ac.uk (58 canlı URL, 2027/28 harçlar, QS 2026 #79 / QS 2027 #80) doğrulandı.",
    "rules": {
      "minGpa": 75,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "Türk 4 yıllık MEB diplomasıyla doğrudan 1. sınıf kabulü ve yıllık £7.000–£10.000 otomatik World Changers bursu.",
      "GSA ortak Product Design Engineering (portfolyosuz!) ve 10/10 eşit alanda kapsamlı program yelpazesi."
    ],
    "risks": [
      "Scots Law ve Common Law'a aynı anda başvurulamaz ve ikisinde de LNAT zorunludur; Tıp/Diş'te tekrar (resit) yasağı var.",
      "World Changers bursu Tıp, Diş, Vet ve GSA PDE için geçerli değildir; bağımsız BArch Mimarlık yoktur."
    ],
    "bridgeActions": [
      "CS/Hukuk hedefinde L12 ortalamasını ≥%85, diğer alanlarda ≥%80 bandında koruyun.",
      "Tıp/Diş için UCAT, Hukuk için LNAT takvimini L12 sonbaharında tamamlayın."
    ]
  },
  {
    "id": "comm_uk_leeds_direct",
    "dossierId": "uk_leeds",
    "region": "UK",
    "country": "İngiltere",
    "university": "University of Leeds",
    "program": "CS / Müh. / Mimarlık-Tasarım / Tıp-Diş / Hukuk (LNAT Yok) / İşletme / Medya",
    "qsRankLabel": "QS 2026 #86 • 10/10 Alan",
    "qsRankNumeric": 86,
    "title": "Leeds — 10/10 Alan, TR Diploması (%72–88) / IFY (£5k), LNAT'sız Hukuk & Burs",
    "degreeDuration": "3–5 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "£27.300–£33.800/yıl (2027/28 sabit; Tıp £50.5k, Diş £53.9k) • £3k–£16k burs",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "cs_software_modeling",
      "core_engineering_cad",
      "design_3d_industrial",
      "biomed_medtech",
      "molbio_compbio",
      "medicine_health",
      "econ_business_finance",
      "law_ir_politics",
      "psychology_cogsci",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "CS/AI, Mech/Aero/Auto/Civil/EEE/ChemEng, Biomedical/Medical Eng., Genetics/Biochem",
      "Architecture, Product/Graphic/Fashion Design, Film/Media/Comm., Fine Art",
      "MBChB Medicine & BChD Dentistry (UCAT) • LLB Law (LNAT yok!) • Economics/Finance/Business"
    ],
    "requiredExams": [
      "Türk Lise Diploması (onaylı okullar %72–88) veya IFY Foundation (TR £5.000 otomatik indirim)",
      "AP rotası: 3 AP (4–5; LUBS AAA=5,5,5, AP Seminar/Research hariç, Calc AB/BC ≥3)",
      "IELTS 6.0–6.5 (Tıp 7.5/S7.5, Diş 7.0/LS7.5) veya TOEFL yeni 1–6 ölçeği"
    ],
    "deadlineNote": "Tıp/Diş: 15 Eki • UCAS: 13 Oca • Int. Excellence bursu: 11 Nis 2027 • Yurt: 1 Tem",
    "sourceNote": "Resmî leeds.ac.uk (60 canlı URL, 2027/28 sabit harçlar, QS 2026 #86 / QS 2027 #77) doğrulandı.",
    "rules": {
      "minGpa": 72,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "10/10 alanda güçlü programlar, kayıt yılı boyunca sabit harç ve 1 Temmuz öncesi uluslararası yurt garantisi.",
      "LNAT istemeyen Hukuk LLB, IFY'de £5.000 otomatik Türkiye indirimi ve £16.000'e kadar Excellence bursu."
    ],
    "risks": [
      "Onaylı Türk lisesi listesi kamuya açık değil; İngilizce özel Türk liseleri muafiyet sağlamıyor.",
      "Tıp (IELTS 7.5/S 7.5) ve Diş (L/S 7.5) yüksek dil eşiği ister; Fine Art'ta sanat dersi yoksa portfolyo zorunlu."
    ],
    "bridgeActions": [
      "IFY gerekirse otomatik £5.000 Türkiye indirimini değerlendirin; doğrudan giriş için 3 AP veya %85+ ortalama hedefleyin.",
      "Int. Excellence bursuna 11 Nisan 2027 öncesi, yurda 1 Temmuz öncesi başvurun."
    ]
  },
  {
    "id": "comm_uk_southampton_direct",
    "dossierId": "uk_southampton",
    "region": "UK",
    "country": "İngiltere",
    "university": "University of Southampton",
    "program": "Havacılık / EE / CS / Biyomüh. / Tıp BM5 (UCAT) / Hukuk (LNAT Yok) / WSA",
    "qsRankLabel": "QS 2026 #87 • 10/10 Alan",
    "qsRankNumeric": 87,
    "title": "Southampton — 3 AP / Foundation (%80), LNAT'sız Hukuk & Winchester School of Art",
    "degreeDuration": "3–5 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "£26.800–£34.100/yıl (2027/28; Tıp £35.9k/£64.9k) • TR Physics/Nursing £5k/yıl",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "core_engineering_cad",
      "cs_software_modeling",
      "design_3d_industrial",
      "biomed_medtech",
      "molbio_compbio",
      "medicine_health",
      "econ_business_finance",
      "law_ir_politics",
      "psychology_cogsci",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "Aeronautics & Astronautics, Mech, EEE, Civil (with Arch. Design), Ship Science, CS/AI, Biomedical Eng.",
      "BMBS Medicine BM5 (UCAT, yüz yüze Selection Day, 15 Eki) • LLB Law (LNAT yok!)",
      "Winchester School of Art: Graphic Comm., Fashion, Games Design & Art, Fine Art (portfolyolu)"
    ],
    "requiredExams": [
      "Türk lise diploması tek başına yetersiz: Foundation (%80) veya AP rotası (3 AP: 5,5,5 / 5,5,4 / 5,4,4)",
      "Tıp BM5: UCAT + 15 Eki + yüz yüze Selection Day • Hukuk LLB: LNAT gerekmez",
      "IELTS Band A 6.0/5.5 — Band H 7.0/7.0 (TOEFL 2026 yeni 1–6 ölçeği geçerli)"
    ],
    "deadlineNote": "Tıp BM5: 15 Eki • UCAS: 13 Oca • Physics bursu: 13 Oca • Yurt garantisi: 1 Tem",
    "sourceNote": "Resmî southampton.ac.uk (62 URL, 2027/28 harçlar, QS 2026 #87) doğrulandı.",
    "rules": {
      "minCoreAp": 3,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "Mühendislik, CS/EE ve Winchester School of Art ile 10/10 alanda güçlü seçenekler; LNAT'sız Hukuk LLB.",
      "Physics (£5k/yıl × 4) ve Adult Nursing (£5k/yıl × 3) bursları Türkiye'ye açık; 1 Tem öncesi yurt garantisi."
    ],
    "risks": [
      "Türk lise diploması doğrudan lisans için kabul edilmez (AP veya Foundation şart); 75th Anniversary bursunda Türkiye yok.",
      "Bağımsız BArch Mimarlık ve Tıp BM5'te çevrimiçi mülakat seçeneği yoktur; harçlar her yıl artabilir."
    ],
    "bridgeActions": [
      "Doğrudan giriş için 3 AP (hedef 5,5,5 / 5,5,4) planlayın; SAT/ACT konu şartı yerine geçmez.",
      "BM5 için UCAT'ı L11 yazında, WSA sanat başvuruları için portfolyoyu L12 sonbaharında hazırlayın."
    ]
  },
  {
    "id": "comm_uk_sheffield_direct",
    "dossierId": "uk_sheffield",
    "region": "UK",
    "country": "İngiltere",
    "university": "University of Sheffield",
    "program": "Mimarlık (RIBA) / Mühendislik / CS / Tıp-Diş (UCAT) / Hukuk (LNAT Yok)",
    "qsRankLabel": "QS 2026 #92 • QS27 #82",
    "qsRankNumeric": 92,
    "title": "Sheffield — TR Diploması (%72–88), Sabit Harç, Mimarlık & LNAT'sız Hukuk",
    "degreeDuration": "3–5 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "£27.650–£34.670/yıl (2027/28 sabit; Tıp £51.4k, Diş £55k) • Oto. £2.500/yıl burs",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "core_engineering_cad",
      "design_3d_industrial",
      "cs_software_modeling",
      "biomed_medtech",
      "molbio_compbio",
      "medicine_health",
      "econ_business_finance",
      "law_ir_politics",
      "psychology_cogsci",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "BA Architecture & Landscape (RIBA/ARB, ≤6 MB portfolyo) • Aerospace/Mech/EEE/Civil/Materials/Bioeng.",
      "MBChB Medicine (18 ulus., UCAT min 1800, online MMI) • BDS Dentistry (SJT Band 1–2, yüz yüze)",
      "LLB Law (LNAT yok!) • CS/AI • Economics/Finance • Psychology • Journalism/Media"
    ],
    "requiredExams": [
      "MEB e-Okul Türk Lise Diploması %72–88 doğrudan (veya 3 AP, AP Seminar/Research hariç; USIC Foundation)",
      "Tıp/Diş: UCAT + 15 Eki (Tıp IELTS 7.5/7.0, Diş 7.0/6.5) • Hukuk: LNAT gerekmez",
      "IELTS 6.5/6.0–7.5/7.0 (TOEFL 2026 yeni 1–6 ölçeği kabul)"
    ],
    "deadlineNote": "Tıp/Diş: 15 Eki • UCAS: 13 Oca • Oto. £2.5k burs (Firm/Ins.): 2 Haz 2027",
    "sourceNote": "Resmî sheffield.ac.uk (52 canlı URL, 2027/28 sabit harçlar, QS 2026 #92 / QS 2027 #82) doğrulandı.",
    "rules": {
      "minGpa": 72,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "MEB Türk Lise Diplomasıyla doğrudan kabul, mezuniyete kadar sabit harç garantisi ve garantili yurt.",
      "LNAT'sız Hukuk, RIBA/ARB Mimarlık ve otomatik £2.500/yıl uluslararası burs."
    ],
    "risks": [
      "Genel %50 Merit bursu kaldırılmıştır; İngilizce özel Türk liseleri muafiyet sağlamaz.",
      "BDS Diş seçim günleri yalnız kampüste yüz yüze (SJT Band 3–4 elenir)."
    ],
    "bridgeActions": [
      "Doğrudan giriş için 12. sınıf ortalamasını ≥%85 hedefleyin; Mimarlık için ≤6 MB dijital portfolyo hazırlayın.",
      "Tıp hedefinde UCAT 2240+ bandını hedefleyin (2026 Overseas kesimi)."
    ]
  },
  {
    "id": "comm_uk_nottingham_direct",
    "dossierId": "uk_nottingham",
    "region": "UK",
    "country": "İngiltere",
    "university": "University of Nottingham",
    "program": "Eczacılık (UK #4) / Tıp (UCAT) / Mimarlık / Müh. / CS / Hukuk (LNAT Yok)",
    "qsRankLabel": "QS27 =#97 • Pharm UK #4",
    "qsRankNumeric": 97,
    "title": "Nottingham — Eczacılık (#4 UK), Contextual Offer, Mimarlık & LNAT'sız Hukuk",
    "degreeDuration": "3–5 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "£26.200–£34.800/yıl (2027/28; Vet £43.1k, Tıp £48.9k) • £5.000 UG Excellence",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "medicine_health",
      "core_engineering_cad",
      "design_3d_industrial",
      "molbio_compbio",
      "cs_software_modeling",
      "econ_business_finance",
      "law_ir_politics",
      "psychology_cogsci",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "MPharm Pharmacy (UK #4, zorunlu MMI) • BMBS Medicine (~20 ulus., UCAT VR 2×) • Vet Med (15 Eki)",
      "BArch/MEng Architecture (RIBA, 16 görsel — CAD yasak!) • Mech/Aero/Civil/EEE/ChemEng/Product Design",
      "LLB Law (LNAT yok, IELTS 6.5/6.5) • CS/AI & Economics (Matematik zorunlu değil!) • Psych/Media"
    ],
    "requiredExams": [
      "Devlet Lisesi genelde Kaplan Foundation; belirli okullarda ≥%75 doğrudan veya 3 AP (5,5,5–4,4,4)",
      "Türkiye International Contextual Offer uygun (~1 not esneklik!)",
      "Tıp: UCAT (VR 2×, SJT Band 4 ret) • Hukuk: LNAT yok • IELTS 6.0–7.5 (yeni TOEFL 1–6 ölçeği)"
    ],
    "deadlineNote": "Tıp/Vet: 15 Eki • UCAS: 13 Oca • Int. UG Excellence: resmî takvimden kontrol",
    "sourceNote": "Resmî nottingham.ac.uk (40 canlı URL, 2027/28 harçlar, QS 2027 =#97) doğrulandı. QS 2026 genel UNVERIFIED.",
    "rules": {
      "minGpa": 75,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "Pharmacy & Pharmacology UK #4, International Contextual Offer'da Türkiye uygun ve LNAT'sız Hukuk LLB.",
      "CS/AI ve Economics'te A-level Matematik zorunlu değil; 1. yıl otomatik £5.000 UG Excellence bursu."
    ],
    "risks": [
      "Standart Türk Devlet Lisesi çoğunlukla Kaplan Foundation'a yönlendirilir; Mimarlık portfolyosunda sanal 3B CAD yasak.",
      "Klasik Biyomedikal Mühendisliği, Genetics BSc, Dentistry ve Music BA 2027 kataloğunda yoktur."
    ],
    "bridgeActions": [
      "Doğrudan giriş için 3 AP veya %80+ ortalama hedefleyin; Mimarlık için el çizimi/maket ağırlıklı 16 görsel hazırlayın.",
      "Tıp BMBS için UCAT Verbal Reasoning (2× ağırlık) ve SJT Band 1–3 performansına odaklanın."
    ]
  },
  {
    "id": "comm_eu_psl_paris",
    "dossierId": "eu_psl",
    "region": "EU",
    "country": "Fransa",
    "university": "Université PSL (Paris Sciences & Lettres)",
    "program": "IBSAI (EN) / I-BE³ (EN) / Dauphine London (EN) / CPES / Dauphine Paris / Sanat",
    "qsRankLabel": "QS 2026 #28 • FR #1",
    "qsRankNumeric": 28,
    "title": "PSL Paris (#1 Fransa) — 3 İngilizce Lisans, CPES & Dauphine–PSL (€582–€20k)",
    "degreeDuration": "3 Yıl • EN & FR",
    "tuitionBand": "moderate",
    "tuitionLabel": "Dauphine Paris €582–€2.349/yıl • IBSAI €19.5k • I-BE³ €20k • London £11.8k (+€105 CVEC)",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "cs_software_modeling",
      "core_engineering_cad",
      "econ_business_finance",
      "law_ir_politics",
      "design_3d_industrial",
      "molbio_compbio",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "%100 EN: IBSAI (Paris School of AI, €19.500), I-BE³ (Mines/Chimie, €20.000), Dauphine London (BEM, £11.800)",
      "FR/karma: CPES (%4 kabul, ~€178), SMD (~€178), Dauphine Paris (MIDO €582, AI&OrgSci €846, LSO €2.349)",
      "Sanat/Mim.: ENSA Paris-Malaquais, EnsAD, Beaux-Arts, CNSAD, CNSMDP"
    ],
    "requiredExams": [
      "YKS ve sabit AP şartı yok — parçalı kanal: CPES (Parcoursup), IBSAI/SMD/Dauphine (Études en France), London (UCAS)",
      "EN programlar: C1/B2 İngilizce (London UKVI SELT zorunlu); FR programlar: Fransızca B2–C1",
      "Fransa vize geçim kanıtı (Décret 2026-526): €891,80/ay (~€10.702/yıl)"
    ],
    "deadlineNote": "IBSAI: 15 Ara 2026 • Campus France TR DAP: 15 Oca 2027 (uzatıldı) • Dauphine London: UCAS",
    "sourceNote": "Resmî psl.eu / dauphine.psl.eu / campusfrance.org (54 canlı URL, QS 2026 #28) doğrulandı.",
    "rules": {
      "budgetGate": "moderate"
    },
    "advantages": [
      "QS 2026 #28 (Fransa #1); 3 tam İngilizce lisans ve Dauphine Paris'te AB-dışı düşük sabit harçlar (€582–€2.349/yıl).",
      "YKS şartı olmadan dünya çapında sanat/tasarım (EnsAD, Beaux-Arts, ENSA) ve seçkin CPES/SMD programları."
    ],
    "risks": [
      "Her bileşen okul farklı başvuru kanalına (Parcoursup / Études en France / UCAS / kendi portalı) sahiptir.",
      "Bağımsız Tıp, Diş, Eczacılık, Psikoloji ve Biyomedikal Mühendisliği lisansı PSL'de yoktur; Eiffel yalnız Master/PhD."
    ],
    "bridgeActions": [
      "İngilizce AI/Mühendislik/İşletme hedefinde IBSAI/I-BE³/Dauphine London takvimlerini ayrı ayrı takip edin.",
      "Dauphine Paris ve CPES için Fransızca B2–C1 belgesiyle Campus France TR / Parcoursup hazırlığını sonbaharda tamamlayın."
    ]
  },
  {
    "id": "comm_eu_parissaclay_fr",
    "dossierId": "eu_parissaclay",
    "region": "EU",
    "country": "Fransa",
    "university": "Université Paris-Saclay",
    "program": "Informatique / Math-Physique-SPI / LPS Sağlık / Éco-Gestion / Droit (FR)",
    "qsRankLabel": "QS 2026 #70 • Düşük Harç",
    "qsRankNumeric": 70,
    "title": "Paris-Saclay — Matematik/Fizik/CS, LPS Sağlık & Droit (€2.902 AB-dışı, FR B2+)",
    "degreeDuration": "3 Yıl • Fransızca (B2/C1)",
    "tuitionBand": "low_scholarship",
    "tuitionLabel": "2026/27 AB-dışı Licence €2.902/yıl + €105 CVEC (AB €178; CLE muafiyet başvurusu)",
    "instructionLanguage": "DE_FR_NL",
    "relevantTrackIds": [
      "cs_software_modeling",
      "core_engineering_cad",
      "molbio_compbio",
      "medicine_health",
      "econ_business_finance",
      "law_ir_politics"
    ],
    "examplePrograms": [
      "Licence Informatique, LDD Info–Math, LDD Math–Physique–SPI, BUT GEii/GMP",
      "Licence Portail Santé (LPS, 545 yer — eski PASS/L.AS yerine tekil sağlık kapısı!)",
      "Économie et Gestion, LDD Éco–Math, Droit, LDD Droit–SI, LDD Socio–Science politique"
    ],
    "requiredExams": [
      "Campus France Türkiye DAP Blanche (€220 TEB, ~20 dk Zoom mülakat) — YKS ve AP zorunlu değil",
      "Fransızca min B2 (DELF B2 / DALF C1–C2 / TCF DAP; Hukuk/LDD/LPS için C1 önerili)",
      "Vize geçim kanıtı (Décret 2026-526): €877,50/ay (~€10.530/yıl)"
    ],
    "deadlineNote": "Campus France TR DAP 2027: 15 Oca 2027 (15 Ara'dan uzatıldı) • Karar: 14 May",
    "sourceNote": "Resmî universite-paris-saclay.fr & turquie.campusfrance.org (57 canlı URL, QS 2026 #70) doğrulandı.",
    "rules": {},
    "advantages": [
      "QS 2026 #70 (ARWU #12); YKS şartı olmadan €2.902/yıl gibi düşük harç ve CLE muafiyet olanağı.",
      "Matematik, fizik, bilgisayar bilimleri ve çift lisans (LDD) alanlarında çok güçlü araştırma ekosistemi."
    ],
    "risks": [
      "Tamamen İngilizce öğretilen lisans programı yoktur (tamamı Fransızca B2/C1); İngilizce özel Türk lisesi muafiyet vermez.",
      "Psikoloji, mimarlık/3B tasarım, biyomedikal müh. ve klasik güzel sanatlar/medya lisansı yoktur; IDEX/Eiffel yalnız Master."
    ],
    "bridgeActions": [
      "Fransızca DELF B2 / DALF C1 belgesini L12 güz dönemine kadar alıp Campus France TR dosyasını 15 Oca öncesi gönderin.",
      "Vize bütçesinde yeni €877,50/ay (10.530 €/yıl) eşiğini esas alın."
    ]
  },
  {
    "id": "comm_eu_sorbonne_fr",
    "dossierId": "eu_sorbonne",
    "region": "EU",
    "country": "Fransa",
    "university": "Sorbonne University (Sorbonne Université)",
    "program": "Fen & Mühendislik / LPS Sağlık / Edebiyat-Tarih-Felsefe-Müzik (FR)",
    "qsRankLabel": "QS 2026 #=72 • €178 Muaf.",
    "qsRankNumeric": 72,
    "title": "Sorbonne Université — Fen/Müh./Beşeri/Sağlık (€178 Ulusal Eşitleme, FR B2/C1)",
    "degreeDuration": "3 Yıl • Fransızca (B2/C1)",
    "tuitionBand": "free",
    "tuitionLabel": "2026/27 %30 tavan muafiyetiyle €178/yıl + €105 CVEC (ulusal AB-dışı tarife €2.902)",
    "instructionLanguage": "DE_FR_NL",
    "relevantTrackIds": [
      "humanities_arts_media",
      "molbio_compbio",
      "cs_software_modeling",
      "core_engineering_cad",
      "medicine_health",
      "design_3d_industrial"
    ],
    "examplePrograms": [
      "Sciences et Ingénierie: Informatique, Électronique/Mécanique, Physique, Chimie, Sciences de la Vie, Math",
      "Sağlık: 2027/28 Licence Portail Santé (LPS; C1 Fransızca zorunlu) • ENSCI ortak Sciences & Design",
      "Lettres: Histoire, Philosophie, Lettres, Langues, Musicologie, Histoire de l'art, LEMA (CELSA yalnız L3)"
    ],
    "requiredExams": [
      "Campus France Türkiye DAP (€220 TEB; YKS barajı ve AP kotası tanımlı değil)",
      "Fransızca min B2 (DELF B2 / DALF C1–C2 / TCF) — Sağlık (PASS/LPS) için C1 zorunlu",
      "Vize geçim kanıtı (Décret 2026-526): €877,50/ay (~€10.530/yıl)"
    ],
    "deadlineNote": "Campus France TR DAP 2027: 15 Oca 2027 (uzatıldı) • Karar: 14 May • Onay: 7 Haz",
    "sourceNote": "Resmî sorbonne-universite.fr & turquie.campusfrance.org (68 canlı URL, 2026/27 kararları) doğrulandı.",
    "rules": {},
    "advantages": [
      "2026/27 Yönetim Kurulu kararıyla uygun AB-dışı öğrencilere €178/yıl ulusal harç eşitlemesi (+€105 CVEC).",
      "Beşeri bilimler, matematik, fen/mühendislik ve seçmeli çift lisanslarda köklü Paris ekolü."
    ],
    "risks": [
      "Tamamen İngilizce Licence yoktur; muafiyet tavanı 2027/28'de %25'e düşüyor ve burslu olmayanlara APL konut yardımı kaldırıldı.",
      "Tekil Hukuk, Ekonomi/İşletme, Psikoloji, Güzel Sanatlar ve Sinema lisansı yoktur (Paris 1/2/3'tedir)."
    ],
    "bridgeActions": [
      "DELF B2 / DALF C1 (Sağlık için C1) sınavını L12 sonbaharında tamamlayıp 15 Oca öncesi DAP başvurusu yapın.",
      "Hukuk/Ekonomi hedefliyorsanız Paris 1/2 veya Sciences Po; çift lisans istiyorsanız ortak Sciences & Droit / Design yolunu inceleyin."
    ]
  },
  {
    "id": "comm_eu_lund_sweden",
    "dossierId": "eu_lund",
    "region": "EU",
    "country": "İsveç",
    "university": "Lund University",
    "program": "Int. Business / Economy & Society / Dev. Studies / Math / Physics / Biomedicine (EN)",
    "qsRankLabel": "QS 2026 #72 • SE #1",
    "qsRankNumeric": 72,
    "title": "Lund (#1 İsveç) — 10 İngilizce Lisans, Yurt Garantisi & %25–100 Global Burs",
    "degreeDuration": "3 Yıl • İngilizce (İsveç)",
    "tuitionBand": "moderate",
    "tuitionLabel": "AB-dışı SEK 125k–205k/yıl (2027; AB SEK 0) • LU Global burs (4 seçili program)",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "econ_business_finance",
      "law_ir_politics",
      "molbio_compbio",
      "biomed_medtech",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "International Business (SEK 130k), Economy and Society (SEK 130k), Development Studies (SEK 125k)",
      "Mathematics, Physics, Physical Geography & Ecosystem Sci. (SEK 185k) • Biomedicine (SEK 205k)",
      "Music Folk/World & Individual (SEK 195k) • Fine Arts (Malmö, yalnız yerel tur)"
    ],
    "requiredExams": [
      "KRİTİK: Lise son sınıflara koşullu kabul YOK — final Türk Lise Diploması 1 Şubat'ta hazır olmalı!",
      "YKS gerekmez • AP Calc AB/BC → Math 4 • UniversityAdmissions.se (SEK 900)",
      "IELTS 6.5/5.5 veya TOEFL yeni 4.5/4.0 (eski 90/W20; TR özel lise muaf değil)"
    ],
    "deadlineNote": "Son başvuru: 15 Ocak • Ücret/belge: 1 Şubat • Sonuç: 8 Nisan • Burs: Şubat başı",
    "sourceNote": "Resmî lunduniversity.lu.se & universityadmissions.se (40 canlı URL, QS 2026 #72 / QS 2027 #71) doğrulandı.",
    "rules": {
      "budgetGate": "moderate"
    },
    "advantages": [
      "QS 2026 #72 (İsveç #1; Sustainability 2027 #1) ve AB-dışı harç ödeyenlere program boyunca konut garantisi.",
      "YKS şartı yok; 4 lisansta %25–100 harç kapsamlı Lund Global bursu (AB vatandaşlığında SEK 0)."
    ],
    "risks": [
      "Haziran mezunları aynı yılın 15 Ocak turuna başvuramaz (gap year gerekir — koşullu kabul yok!).",
      "Tıp, Hukuk, Mimarlık ve çoğu mühendislik İsveççe; 11 Haz 2026+ izinlerde haftada max 15 saat çalışma sınırı."
    ],
    "bridgeActions": [
      "L12 Haziran mezunuysanız mezuniyet sonrası takip eden 15 Ocak turu için GAP planı veya alternatif ülke yedekleyin.",
      "IELTS 6.5/5.5 ve matematik denkliğini (AP Calc AB/BC) önceden tamamlayın."
    ]
  },
  {
    "id": "comm_eu_tcd_dublin",
    "dossierId": "eu_tcd",
    "region": "EU",
    "country": "İrlanda",
    "university": "Trinity College Dublin (TCD)",
    "program": "CS / Mühendislik / Eczacılık / Hukuk (LNAT Yok) / BESS-PPES / Psikoloji / Beşeri",
    "qsRankLabel": "QS 2026 #75 • IE #1",
    "qsRankNumeric": 75,
    "title": "Trinity Dublin (#1 İrlanda) — AB İçi %100 EN, LNAT'sız Hukuk & 5 Yıl Eczacılık",
    "degreeDuration": "4–5 Yıl • İngilizce (İrlanda)",
    "tuitionBand": "moderate",
    "tuitionLabel": "2027/28 AB-dışı €21.240–€30.450/yıl (Tıp/Diş Max €62k) • Global Exc./E3 €2k–€5k",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "cs_software_modeling",
      "core_engineering_cad",
      "biomed_medtech",
      "molbio_compbio",
      "medicine_health",
      "econ_business_finance",
      "law_ir_politics",
      "psychology_cogsci",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "CS, CS & Business, MSISS, Ortak Mühendislik (Mech/EE/Civil/Biomed), Bio & Biomed Sciences (€30.450)",
      "BESS, PPES, Global Business (€21.240–€23.250) • Law LLB (LNAT yok!) • Psychology • English/Film/Drama/Music",
      "Pharmacy M.Pharm (5 yıl, €21.860) • Medicine & Dental Science (Special Band: IB 40 / A*A*A)"
    ],
    "requiredExams": [
      "Türk lise diploması yalnız onaylı okullardan (%80–90) veya IFP Foundation; ABD SAT 1250–1400 / ACT 27–32 rotası",
      "HPAT yalnız EU/CAO; LNAT aranmaz • Tıp/Diş Special Band Türk/SAT kabul etmez!",
      "Band B: IELTS 6.5/6.0 / TOEFL yeni 4.5 (alt 4.0) / DET 120 • Band C: IELTS 7.0/6.5"
    ],
    "deadlineNote": "my.tcd.ie (€55): Tıp/Diş/Psych/Drama 1 Şub 2027 • Genel: 31 May • Burs: 15 Haz",
    "sourceNote": "Resmî tcd.ie (41/41 canlı HTTP 200 URL, QS 2026 #75 / Nursing #10 / English #19) doğrulandı.",
    "rules": {
      "minGpa": 80,
      "budgetGate": "moderate"
    },
    "advantages": [
      "QS 2026 #75 (İrlanda #1, AB içi %100 İngilizce); 2 yıl mezuniyet sonrası çalışma izni ve LNAT'sız Hukuk.",
      "İngiltere'ye kıyasla daha makul harç bandı (€21.2k–€30.5k) ve Global Excellence / E3 bursları (€2k–€5k)."
    ],
    "risks": [
      "Tıp ve Diş Special Band'da Türk diploması ve ABD SAT/ACT kabul edilmez (IB 40 / A*A*A şart).",
      "Mimarlık / Endüstriyel Ürün Tasarımı lisansı yoktur; onaylı Türk lise listesi kamuya açık değildir."
    ],
    "bridgeActions": [
      "TCD'ye uygunluk için L11'de SAT 1300+/AP veya okulunuzun onaylı listede olduğunu study@tcd.ie ile teyit edin.",
      "Psikoloji/Drama/Tıp için 1 Şubat, diğer bölümler için 31 Mayıs my.tcd.ie takvimini takip edin."
    ]
  },
  {
    "id": "comm_eu_heidelberg_de",
    "dossierId": "eu_heidelberg",
    "region": "EU",
    "country": "Almanya",
    "university": "Heidelberg University",
    "program": "Tıp / Diş / Ecz. / Mol. Biotech / Hukuk / Psikoloji / Fizik / Beşeri (DE)",
    "qsRankLabel": "QS Med #34 • Bio #28",
    "qsRankNumeric": 80,
    "title": "Heidelberg — BW €3.000/yıl, Doğrudan heiCO, DSH-3 & TestAS (%49)",
    "degreeDuration": "3–6 Yıl • Almanca (DSH-2/3)",
    "tuitionBand": "low_scholarship",
    "tuitionLabel": "AB-dışı €1.500/dönem + €189,80 katkı (€3.379,60/yıl; %5 muafiyet) • Sperrkonto €992/ay",
    "instructionLanguage": "DE_FR_NL",
    "relevantTrackIds": [
      "medicine_health",
      "molbio_compbio",
      "law_ir_politics",
      "psychology_cogsci",
      "econ_business_finance",
      "cs_software_modeling",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "Medizin (HD & MA), Zahnmedizin, Pharmazie, Psychologie, Rechtswissenschaft (başvuruda DSH-3!)",
      "Molecular Biotechnology, Biosciences, Biochemistry, Physics & Astronomy (#43), Informatik",
      "Economics (VWL), Political Science, Classics (#8), Philosophy (#31), Archaeology (#29)"
    ],
    "requiredExams": [
      "Türk MEB diploması + 4 yıllık YKS yerleşimi → doğrudan heiCO portalı (uni-assist/hochschulstart değil!)",
      "Başvuru anında (15 Tem): Tıp/Diş/Ecz./Psikoloji/Hukuk DSH-3 (telc C1 yok!) + %49 TestAS (Türkiye Region 2)",
      "Diğer lisanslar DSH-2 • AP yalnız ABD lise diplomasında geçerli"
    ],
    "deadlineNote": "WiSe (Tıp/Diş/Ecz./Psikoloji/Hukuk): 15 Temmuz • SoSe: 15 Ocak • Studienkolleg: 30 Haz",
    "sourceNote": "Resmî uni-heidelberg.de (38 URL, Senato tüzükleri, QS Subject 2026) doğrulandı. Genel QS 2026 UNVERIFIED.",
    "rules": {
      "requiresYks": true
    },
    "advantages": [
      "QS Subject 2026 Classics #8, Bio #28, Medicine #34, Physics #43, Law #49; uni-assist yerine doğrudan heiCO.",
      "Hans-Peter Wild Talent Bursu (€1.000/ay MINT) ve %5 kurumsal harç muafiyeti kotası."
    ],
    "risks": [
      "Tıp/Diş/Ecz./Psikoloji/Hukuk için başvuru anında (15 Tem) DSH-3 şartı çok yüksektir (telc C1 Hochschule geçmez).",
      "Çekirdek mühendislik, mimarlık, ürün tasarımı, BWL ve lisans Biyomedikal Müh. yoktur; tam EN lisans yoktur."
    ],
    "bridgeActions": [
      "Yüksek rekabetli bölümler için DSH-3 / TestDaF (2×4+2×5) / Goethe C2 ve TestAS MINT/Medicine hazırlığını L12 öncesi planlayın.",
      "YKS 4 yıllık yerleşimini ilgili alana hizalayın ve €1.500/dönem BW harcını bütçeye dahil edin."
    ]
  },
  {
    "id": "comm_eu_fuberlin_de",
    "dossierId": "eu_fuberlin",
    "region": "EU",
    "country": "Almanya",
    "university": "Freie Universität Berlin (FU Berlin)",
    "program": "Charité Tıp / Hukuk / Siyaset (OSI) / Psikoloji / Biyoinformatik / Beşeri (DE)",
    "qsRankLabel": "QS 2026 #88 • €0 Harç",
    "qsRankNumeric": 88,
    "title": "FU Berlin — €0 Harç (Charité Dahil!), Beşeri/Siyaset & North American Studies (EN)",
    "degreeDuration": "3–6 Yıl • Almanca (1 EN Lisans)",
    "tuitionBand": "free",
    "tuitionLabel": "€0 öğrenim harcı + €376,80/dönem (Deutschlandsemesterticket dahil) • Sperrkonto €992/ay",
    "instructionLanguage": "DE_FR_NL",
    "relevantTrackIds": [
      "law_ir_politics",
      "humanities_arts_media",
      "psychology_cogsci",
      "molbio_compbio",
      "medicine_health",
      "econ_business_finance",
      "cs_software_modeling"
    ],
    "examplePrograms": [
      "Charité (FU+HU ortak): Tıp & Diş (%5 AB-dışı kota, uni-assist — TestAS yok!)",
      "Rechtswissenschaft, Politikwissenschaft (OSI), VWL/BWL, Psychologie, Bioinformatik, CS, Beşeri/Film/Medya",
      "Tek %100 EN lisans: North American Studies (Mono-B.A., JFKI — IELTS 7.0)"
    ],
    "requiredExams": [
      "Türk MEB diploması + 4 yıllık YKS yerleşimi + uni-assist VPD (AP yalnız ABD lise diplomasında)",
      "Almanca C1 (DSH-2 / TestDaF 4×4 / telc C1 Hochschule 'gut' / Goethe C2 / DSD II)",
      "North American Studies: C1 İngilizce (IELTS 7.0/W 6.0)"
    ],
    "deadlineNote": "WiSe: 15 Temmuz • SoSe: 15 Ocak (VPD için 4–6+ hafta erken başvurun)",
    "sourceNote": "Resmî fu-berlin.de (50 canlı URL, WS 2026/27 NC tablosu, QS 2026 #88 / 16 alan ilk 100) doğrulandı.",
    "rules": {
      "requiresYks": true
    },
    "advantages": [
      "Charité Tıp dahil €0 öğrenim harcı + €376,80/dönem ulaşım dahil katkı; 16 alanda QS dünya ilk 100.",
      "CS, Matematik ve North American Studies açık kabul; Charité'de TestAS istenmez."
    ],
    "risks": [
      "North American Studies dışındaki tüm lisanslar ve Charité C1 Almanca şartı arar; koşullu kabul yok.",
      "Çekirdek mühendislik, mimarlık/ürün tasarımı ve biyomedikal müh. lisansları yoktur."
    ],
    "bridgeActions": [
      "Almanca C1 belgesini L12 ilkbaharında, uni-assist VPD başvurusunu en az 6 hafta erken tamamlayın.",
      "Yalnız İngilizce hedefliyorsanız North American Studies (JFKI) C1 İngilizce koşulunu hazırlayın."
    ]
  },
  {
    "id": "comm_eu_uppsala_sweden",
    "dossierId": "eu_uppsala",
    "region": "EU",
    "country": "İsveç",
    "university": "Uppsala University",
    "program": "Game Design (4 EN) / Energy Transition / Leadership / Beşeri (EN) + SV",
    "qsRankLabel": "QS 2026 #93 • Pharm #24",
    "qsRankNumeric": 93,
    "title": "Uppsala — Game Design (Gotland EN), Energy Transition & Konut Garantisi",
    "degreeDuration": "3 Yıl • EN (9 Lisans) & SV",
    "tuitionBand": "moderate",
    "tuitionLabel": "AB-dışı SEK 99k–165k/yıl (2027; Game Design 150k; AB 0) • Lisans bursu yok",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "design_3d_industrial",
      "cs_software_modeling",
      "core_engineering_cad",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "Campus Gotland EN: Game Design (Programming, Graphics, Level Design, Project Mgmt — SEK 150k/yıl)",
      "Campus Gotland EN: Energy Transition (SEK 165k) • Leadership–Quality–Improvement (SEK 150k)",
      "Uppsala EN: Egyptology, Holocaust & Genocide Studies, Theoretical Philosophy (SEK 99k)"
    ],
    "requiredExams": [
      "KRİTİK: Lise son sınıflara koşullu kabul YOK — final Türk Lise Diploması 1 Şubat'ta hazır olmalı!",
      "YKS gerekmez • AP Calc AB/BC → Math 5 • UniversityAdmissions.se (SEK 900)",
      "IELTS 6.5/5.5 veya TOEFL yeni 4.5/4.0 (eski 90/W20; TR özel lise muaf değil)"
    ],
    "deadlineNote": "Son başvuru: 15 Ocak • Ücret/belge: 1 Şubat • Sonuç: 8 Nisan",
    "sourceNote": "Resmî uu.se & universityadmissions.se (46 canlı URL, Güz 2027 tam katalog, QS 2026 #93 / QS 2027 #87) doğrulandı.",
    "rules": {
      "budgetGate": "moderate"
    },
    "advantages": [
      "Oyun tasarımı ve sürdürülebilir enerji geçişi alanlarında tam İngilizce niş lisanslar ve AB-dışı konut garantisi.",
      "YKS gerekmez; AB vatandaşlığında SEK 0 ücretsiz eğitim."
    ],
    "risks": [
      "Haziran mezunları aynı yıl 15 Ocak turuna başvuramaz (koşullu kabul yok); Uppsala Global bursu yalnız Master!",
      "Tıp, Eczacılık (#24), Hukuk, Psikoloji, CS, Makine/Biyomedikal Müh. ve Ekonomi yalnız İsveççe."
    ],
    "bridgeActions": [
      "Mezuniyet sonrası takip eden 15 Ocak turunu planlayın ve 4 Game Design'daki +%19 harç artışını bütçeye alın.",
      "Migrationsverket 11 Haz 2026+ kuralına (haftada max 15 saat çalışma, SEK 10.656/ay) dikkat edin."
    ]
  },
  {
    "id": "comm_eu_uzh_zurich",
    "dossierId": "eu_uzh",
    "region": "EU",
    "country": "İsviçre",
    "university": "University of Zurich (UZH)",
    "program": "Informatics / CL&LT (EN!) / Ekonomi / Hukuk / Biyoloji / Psikoloji (DE)",
    "qsRankLabel": "QS 2026 #100 • Dent #7",
    "qsRankNumeric": 100,
    "title": "UZH Zürih — CHF 2.558/yıl, TR+YKS, 28 Şub Vize Tarihi & Yeni EN BSc",
    "degreeDuration": "3 Yıl • Almanca C1 (CL&LT EN)",
    "tuitionBand": "low_scholarship",
    "tuitionLabel": "Yabancı CHF 1.279/dönem (CHF 2.558/yıl) • Yaşam ~CHF 26.4k/yıl (vize CHF 21k)",
    "instructionLanguage": "DE_FR_NL",
    "relevantTrackIds": [
      "econ_business_finance",
      "law_ir_politics",
      "psychology_cogsci",
      "molbio_compbio",
      "biomed_medtech",
      "cs_software_modeling",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "Informatics (Software Systems/IS), yeni BSc Computational Linguistics & Language Tech (Güz 2026+, EN!)",
      "Economics, Business Admin, Finance, BLaw, Political Science, Psychology, Comm. & Media/Film",
      "Biology, Biomedicine, Biochemistry, Physics, Chemistry, Math, Bioinformatics"
    ],
    "requiredExams": [
      "swissuniversities 2026/27: Türk MEB (Anadolu/Fen) + istenen alanda 4 yıllık YKS yerleşim belgesi",
      "AP yalnız ABD lise diplomasında (6 bağımsız AP min 3/5); Türk diplomasında AP kabul edilmez",
      "Almanca C1 (28 Şubat'a kadar yüklenmeli!) — TR özel lise muafiyet sağlamaz"
    ],
    "deadlineNote": "Vizeye tabi AB-dışı Güz: 1 Oca–28 Şub (30 Nis DEĞİL!) • CHF 150 ücret",
    "sourceNote": "Resmî uzh.ch & swissuniversities.ch (71 canlı URL, QS 2026 #100 / QS 2027 #=98) doğrulandı.",
    "rules": {
      "requiresYks": true
    },
    "advantages": [
      "QS ilk 100 İsviçre üniversitesinde yalnız CHF 2.558/yıl harç ve Güz 2026+ İngilizce CL&LT BSc seçeneği.",
      "İngiltere/ABD'ye kıyasla çok düşük öğrenim ücreti (ETH/ZHdK ekosistemiyle aynı şehir)."
    ],
    "risks": [
      "Tıp, Diş, Veterinerlik ve Kayropraktik standart T.C. vatandaşlarına KAPALI (İsviçre Permit C şart!).",
      "Vizeye tabi adaylarda son tarih 28 Şubat ve dil sertifikası o gün hazır olmalı; 1. yıl burs yok."
    ],
    "bridgeActions": [
      "C1 Almanca sertifikanızı L12 Şubat ayından önce alın; vize için kendi adınıza FINMA bankada CHF 21.000 planlayın.",
      "Çekirdek mühendislik/mimarlık için ETH Zurich, tıp için Almanya/İtalya/İngiltere/TR alternatiflerini değerlendirin."
    ]
  },
  {
    "id": "comm_us_caltech_all",
    "dossierId": "us_caltech",
    "region": "US",
    "country": "ABD",
    "university": "California Institute of Technology (Caltech)",
    "program": "CS / ACM / EE / ME / Bioeng. / CNS / Kimya / Biyoloji / Fizik / BEM",
    "qsRankLabel": "QS 2026 #10",
    "qsRankNumeric": 10,
    "title": "Caltech — SAT/ACT Zorunlu, REA, AP Kredisiz & Need-Aware %100 İhtiyaç Karşılama",
    "degreeDuration": "4 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "2026/27 COA $98.622 (sigorta hariç) • Kabulde belgelenmiş ihtiyacın %100'ü karşılanır",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "cs_software_modeling",
      "core_engineering_cad",
      "biomed_medtech",
      "molbio_compbio",
      "econ_business_finance"
    ],
    "examplePrograms": [
      "Computer Science, Applied & Computational Mathematics, Electrical/Mechanical Engineering",
      "Bioengineering, Computation & Neural Systems, Chemistry/Chemical Eng., Biology",
      "Physics, Astrophysics, Planetary Science, Business/Economics & Management"
    ],
    "requiredExams": [
      "SAT veya ACT ZORUNLU (Fall 2025+; superscore; Bucket sistemi) + lise Calculus, Fizik, Kimya",
      "Tüm AP/IB skorları beyan edilir; Caltech AP/IB'ye otomatik kredi VERMEZ",
      "IELTS 7.0 / TOEFL 100 (yeni 5.0) / DET 130 — İngilizce eğitim veren lise teknik muaf, test güçlü önerilir"
    ],
    "deadlineNote": "REA: 1 Kasım • RD: 4 Ocak • CSS Profile: 15 Kas (REA) / 15 Şub (RD)",
    "sourceNote": "Resmî caltech.edu (34 canlı URL, 2026/27 COA, FY2025-26 CDS) doğrulandı.",
    "rules": {
      "minGpa": 92,
      "minCoreAp": 3,
      "requiresCalcAny": true,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "Dünyanın en seçkin STEM okullarından (QS #10); küçük sınıf ve araştırma erişimi.",
      "Uluslararası öğrenciler dahil kabul edilen ve yardım isteyenlerin ihtiyacının %100'ü karşılanır."
    ],
    "risks": [
      "Uluslararası adaylar için need-aware: yardım talebi kabulü etkileyebilir; REA kısıtlayıcıdır.",
      "Mimarlık, tasarım, tıp, hukuk ve klasik beşeri bilim lisansı yoktur; çok küçük sınıf (~240)."
    ],
    "bridgeActions": [
      "SAT Math 790–800 / ERW 760+ bandını hedefleyin; AP Calc BC, Physics C ve AP Kimya ile güçlü temel kurun.",
      "Yardım için başvuru anında CSS Profile'ı (15 Kas / 15 Şub) tamamlayın."
    ]
  },
  {
    "id": "comm_us_umich_all",
    "dossierId": "us_umich",
    "region": "US",
    "country": "ABD",
    "university": "University of Michigan–Ann Arbor",
    "program": "CoE / LSA / Ross BBA / Taubman / Stamps / UMSI / Nursing (10 Alan)",
    "qsRankLabel": "QS 2026 #45",
    "qsRankNumeric": 45,
    "title": "Michigan — Test-Optional, Yeni Bağlayıcı ED, Ross & Taubman (Uluslararası Yardım Yok)",
    "degreeDuration": "4 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "LSA $67.096 → $71.798/yıl (upper-div) • I-20 bütçe $88.394+ • Need-based yardım yok",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "cs_software_modeling",
      "core_engineering_cad",
      "design_3d_industrial",
      "biomed_medtech",
      "molbio_compbio",
      "econ_business_finance",
      "law_ir_politics",
      "psychology_cogsci",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "CoE: CS, ME, EE, Aero, Civil, MSE, BME • LSA: CS, Data Science, Econ, Psych, PolSci, MCDB",
      "Ross BBA (doğrudan giriş + portfolyo) • Taubman B.S. Architecture (portfolyo) • Stamps BFA/BA (12–15 eser)",
      "UMSI BSI (sophomore girişi) • Nursing BSN • Pharmacy BSPS (doğrudan)"
    ],
    "requiredExams": [
      "Test-optional (superscore); CDS 2025-26: SAT orta %50 1370–1530, kabul %16,4",
      "IELTS 7.0 / TOEFL 100 (yeni 5–6) / PTE 68; Duolingo kabul edilmez — TR özel lise muafiyet yok",
      "AP: Calc AB yalnız 5 kredi; AP Seminar/Research otomatik kredi vermez"
    ],
    "deadlineNote": "ED (bağlayıcı): 1 Kas • EA: 1 Kas • RD: 1 Şub • SMTD: 1 Ara",
    "sourceNote": "Resmî umich.edu (41 URL, CDS 2025-26, 2026-27 harçlar) doğrulandı; admissions/finaid siteleri 403 verdiği için dizinlenmiş özetlerden derlendi.",
    "rules": {
      "minGpa": 90,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "10/10 alanda geniş program yelpazesi; CS Advance Selection kaldırıldı (başvuruda CS seçme zorunluluğu yok).",
      "Test-optional ve EA ile erken sonuç (ED bağlayıcıdır)."
    ],
    "risks": [
      "Uluslararası lisans öğrencilerine need-based merkezî yardım yoktur; upper-division harç sıçraması (~+$4.7k–$8k/yıl).",
      "Ross ve Taubman doğrudan başvuru + portfolyo; UMSI yalnız sophomore girişli."
    ],
    "bridgeActions": [
      "Tam bütçe planı yapın (I-20 kanıtı ~$88k–$93k/yıl); ED yerine EA ile esnek kalın.",
      "Ross/Taubman/Stamps için SlideRoom portfolyosunu ve yazma örneklerini erken hazırlayın."
    ]
  },
  {
    "id": "comm_us_ucla_all",
    "dossierId": "us_ucla",
    "region": "US",
    "country": "ABD",
    "university": "University of California, Los Angeles (UCLA)",
    "program": "Samueli Eng. / L&S / TFT / Arts & Arch. / Müzik / Hemşirelik",
    "qsRankLabel": "QS 2026 #46",
    "qsRankNumeric": 46,
    "title": "UCLA — UC Test-Free, Tek Pencere 1 Eki–30 Kas, Samueli Eng. & Film/TV (Yardım Yok)",
    "degreeDuration": "4 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "2026/27 harç+ücret $55.700 (UC $16.430 + NRST $39.270) + sigorta $3.885 • Need-based yardım yok",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "cs_software_modeling",
      "core_engineering_cad",
      "design_3d_industrial",
      "biomed_medtech",
      "molbio_compbio",
      "econ_business_finance",
      "law_ir_politics",
      "psychology_cogsci",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "Samueli: CS, CS&Eng., Comp. Eng., ME, EE, Aero, Civil, ChemE, Materials, Bioengineering",
      "L&S: Business Economics, Econ, Math/Data, MCDB, Psychobiology, Psych, PolSci, History",
      "TFT Film & TV / Theater • Arts & Architecture (DMA, Fine Art) • Alpert School of Music • Nursing"
    ],
    "requiredExams": [
      "TEST-FREE: SAT/ACT dikkate alınmaz • UC Application + 4 PIQ ($95/kampüs) • EA/ED yok",
      "Yalnız İLK TERCİH bölüm değerlendirilir • TFT/Müzik/Sanat ek başvuru, portfolyo veya audition",
      "IELTS 7.5+ / TOEFL yeni 5+ (eski 100+; kabul ort. 114) / DET 135+; 3+ yıl İngilizce eğitim yolu"
    ],
    "deadlineNote": "UC başvuru: 1 Ekim – 30 Kasım 2026 (tek pencere; Güz yalnız)",
    "sourceNote": "Resmî ucla.edu & universityofcalifornia.edu (47 canlı URL, 2026-27 COA) doğrulandı; QS 2026 alt sıraları UNVERIFIED.",
    "rules": {
      "minGpa": 94,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "Test-free (SAT/ACT yükü yok); UC Tuition Stability Plan ile harç ve NRST giriş kohortu için 6 yıla kadar sabit.",
      "Samueli, L&S, TFT, Arts & Arch. ile 10 alanda güçlü seçenekler."
    ],
    "risks": [
      "Uluslararasılara need-based/kurumsal yardım yok; kabul ortalamaları aşırı yüksek (ağırlıksız 3.97).",
      "Yalnız ilk tercih bölüm değerlendirilir; Samueli'de sonradan bölüm değiştirmek zordur."
    ],
    "bridgeActions": [
      "Hedef bölümü 30 Kasım öncesi net seçin; PIQ'ları ve TFT/Sanat ek materyallerini erken hazırlayın.",
      "Yıllık ~$90k bütçe ve IELTS 7.5 / TOEFL yeni 5+ hedefini planlayın."
    ]
  },
  {
    "id": "comm_us_ucsd_all",
    "dossierId": "us_ucsd",
    "region": "US",
    "country": "ABD",
    "university": "University of California, San Diego (UCSD)",
    "program": "Jacobs Eng. (CS/Bioeng/ME/ECE) / Data Sci / Bio / CogSci / Econ (8 Kolej)",
    "qsRankLabel": "QS 2026 #66",
    "qsRankNumeric": 66,
    "title": "UCSD — UC Test-Free, Alternatif Bölüm, Biyomüh./CS/CogSci (Yardım Yok)",
    "degreeDuration": "4 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "2026/27 Nonresident harç+ücret $57.261 (NRST $39.270 dahil) • COA ~$82.588 • Need-based yardım yok",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "cs_software_modeling",
      "core_engineering_cad",
      "biomed_medtech",
      "molbio_compbio",
      "psychology_cogsci",
      "econ_business_finance",
      "law_ir_politics",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "Seçici (selective): CSE/CS/AI/CE, Data Science, Bioengineering, MechE/AeroE, EE, ChemE, Public Health",
      "Seçici olmayan (non-selective): Biological Sciences, Cognitive Science, Economics/Math/Physics",
      "8 Kolej sistemi (Revelle, Muir, Marshall, Warren, ERC, Sixth, Seventh, Eighth — GE farklı)"
    ],
    "requiredExams": [
      "TEST-FREE: SAT/ACT dikkate alınmaz • UC Application + 4 PIQ ($95) • EA/ED yok",
      "UCLA'dan farklı olarak ALTERNATİF BÖLÜM değerlendirilir (seçici bölümde yedek önerilir)",
      "TOEFL yeni 4.5 (eski 83) / IELTS 7 / DET 115 / AP English Lang-Lit 3–5"
    ],
    "deadlineNote": "UC başvuru: 1 Ekim – 30 Kasım 2026 (tek pencere; Güz yalnız)",
    "sourceNote": "Resmî ucsd.edu & universityofcalifornia.edu (33 canlı URL, CDS 2025-26) doğrulandı; QS 2026 #66 dizin.",
    "rules": {
      "minGpa": 90,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "Test-free; CDS 2025-26 uluslararası kabul %30,9; UC Tuition Stability Plan ile 6 yıl sabit harç.",
      "Biyomühendislik, Bilişsel Bilim, Veri Bilimi ve CS alanlarında çok güçlü araştırma."
    ],
    "risks": [
      "Uluslararası lisanslara need-based yardım yok; yıllık COA ~$82.6k+.",
      "Akredite Mimarlık (B.Arch), Endüstriyel Tasarım, lisans Hukuk ve Tıp yoktur."
    ],
    "bridgeActions": [
      "Seçici CS/Mühendislik/Bioeng için seçici olmayan bir alternatif bölüm belirleyin.",
      "AP Calculus BC, Physics C ve Chemistry ile ilk yıl ders muafiyeti (quarter units) kazanın."
    ]
  },
  {
    "id": "comm_us_utaustin_all",
    "dossierId": "us_utaustin",
    "region": "US",
    "country": "ABD",
    "university": "The University of Texas at Austin",
    "program": "Cockrell Eng. / McCombs BBA / CNS (CS-Turing) / B.Arch / Moody / COLA",
    "qsRankLabel": "QS 2026 #68",
    "qsRankNumeric": 68,
    "title": "UT Austin — SAT/ACT Zorunlu, Cockrell/McCombs/Turing CS & B.Arch (Yardım Yok)",
    "degreeDuration": "4–5 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "2026/27 NR harç ~$42.554–$51.106 • COA ~$64.204–$72.916 (+sigorta) • Need-based yardım yok",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "cs_software_modeling",
      "core_engineering_cad",
      "design_3d_industrial",
      "biomed_medtech",
      "molbio_compbio",
      "econ_business_finance",
      "law_ir_politics",
      "psychology_cogsci",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "Cockrell Engineering (12 dal + ECB) • CNS CS / Turing Scholars / Data Science / Neuroscience",
      "McCombs BBA (Canfield BHP + CSB) • Architecture (5 yıl NAAB B.Arch + Interior Design)",
      "Fine Arts Design (Creative Prompt) / Studio Art (12–15 eser) • Moody Comm./RTF • COLA Econ/Gov/Psych"
    ],
    "requiredExams": [
      "SAT veya ACT ZORUNLU (superscoring yok!) • Calculus Readiness (Cockrell/CS)",
      "EA: 15 Ekim • RD: 1 Aralık • Honors: 10 Aralık ($90, fee waiver yok)",
      "TOEFL ≥79 (yeni 4) / IELTS 6.5 / DET 115 — TR özel lise muafiyet YOK"
    ],
    "deadlineNote": "EA: 15 Eki (karar 15 Oca) • RD: 1 Ara (karar 15 Şub) • Honors: 10 Ara",
    "sourceNote": "Resmî utexas.edu (34 canlı URL, CDS 2025-26) doğrulandı; QS 2026 #68 dizin.",
    "rules": {
      "minGpa": 90,
      "requiresCalcAny": true,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "Önde gelen kamu okullarına kıyasla biraz daha düşük NR COA (~$64k–$73k) ve güçlü CS/Müh./İşletme/B.Arch.",
      "Çoğu AP dersinde 3+ puanla geniş kredi muafiyeti imkânı."
    ],
    "risks": [
      "Uluslararasılara need-based yardım yok; eyalet-dışı/uluslararası kabul çok seçici (~%7,5–8 tahmini).",
      "SAT/ACT superscoring yok ve başvuru tarihleri erken (EA 15 Eki / RD 1 Ara); AP Seminar/Research 0 kredi."
    ],
    "bridgeActions": [
      "Tek oturumda güçlü SAT/ACT skoru alın; Cockrell/CS için Calculus Readiness şartını belgeleyin.",
      "Design için geleneksel portfolyo yerine Creative Design Prompt + video hazırlayın."
    ]
  },
  {
    "id": "comm_us_uiuc_all",
    "dossierId": "us_uiuc",
    "region": "US",
    "country": "ABD",
    "university": "University of Illinois Urbana-Champaign (UIUC)",
    "program": "Grainger Eng. (CS / CS+X) / Gies Business / LAS / FAA Arch & Design",
    "qsRankLabel": "QS 2026 #70",
    "qsRankNumeric": 70,
    "title": "UIUC — Direct-Admit CS (İç Transfer Kapalı!), 4 Yıl Sabit Harç (Yardım Yok)",
    "degreeDuration": "4 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "2026/27 Grainger/CS+X/Gies $47.800/yıl (4 yıl sabit) • COA ~$62k–$73k+ • Need-based yardım yok",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "cs_software_modeling",
      "core_engineering_cad",
      "design_3d_industrial",
      "biomed_medtech",
      "molbio_compbio",
      "econ_business_finance",
      "psychology_cogsci",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "Grainger: CS, CS+Physics, CS+Bioeng. (İÇ TRANSFER KAPALI!), CompEng, ECE, ME, Aero, Bioeng, Civil",
      "Gies College of Business • LAS: Statistics, Economics, Psychology, Biology/MCB, CS+X",
      "FAA: Architecture BSAS (portfolyosuz!) • Graphic/Industrial Design BFA (~10 eser portfolyo)"
    ],
    "requiredExams": [
      "Test-optional (superscoring yok) • Tavsiye mektubu kabul edilmez • 2×150 kelime bölüm yanıtı",
      "TOEFL 100 (yeni 5.0/alt 4.5+) / IELTS ~7.5–8.0 / DET ~135–145 — TR muafiyet yok",
      "AP: Calc BC 4/5 → 8 cr, Physics C yalnız 5, Seminar/Research 3'er cr genel seçmeli"
    ],
    "deadlineNote": "EA: 1 Kasım (karar 29 Oca) • RD: 5 Ocak (karar 26 Şub) • Decision: 1 May",
    "sourceNote": "Resmî illinois.edu (35 canlı URL, 2026-27 garantili harç) doğrulandı; QS 2026 #70 dizin.",
    "rules": {
      "minGpa": 88,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "Illinois Tuition Guarantee uluslararasılara da 4 yıl (8 dönem) sabit öğrenim ücreti güvencesi sunar.",
      "CS+X çeşitliliği, portfolyosuz BSAS Mimarlık ve dünyada üst düzey Grainger Mühendislik."
    ],
    "risks": [
      "Grainger B.S. CS / CS+Physics / CS+Bioeng iç transfere (ICT) tamamen kapalı; saf CS kabul <%7.",
      "Uluslararası lisanslara need-based yardım yok; TR özel lise İngilizce muafiyeti yok."
    ],
    "bridgeActions": [
      "CS hedefliyorsanız ilk tercihe doğrudan CS/CS+X yazın ve 2×150 kelimelik bölüm motivasyonunu özenle hazırlayın.",
      "Industrial/Graphic Design için ~10 eserlik çevrim içi portfolyoyu EA (1 Kas) / RD (5 Oca) öncesi tamamlayın."
    ]
  },
  {
    "id": "comm_us_uw_seattle",
    "dossierId": "us_uw",
    "region": "US",
    "country": "ABD",
    "university": "University of Washington, Seattle (UW)",
    "program": "Allen CS (DTM) / CoE ENGRUD / Foster / iSchool / Bioeng. / Design",
    "qsRankLabel": "QS 2026 #81",
    "qsRankNumeric": 81,
    "title": "UW Seattle — Test-Blind, Tek Tarih 15 Kas, Allen CS DTM (~%2–4) & ENGRUD",
    "degreeDuration": "4 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "2026/27 NR harç ~$45.6k–$45.8k • COA ~$70.7k–$71.2k (ISHIP dahil) • Need-based yardım yok",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "cs_software_modeling",
      "core_engineering_cad",
      "biomed_medtech",
      "molbio_compbio",
      "econ_business_finance",
      "design_3d_industrial",
      "psychology_cogsci",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "Allen School CS & CE (Direct-to-Major; uluslararası ~%2–%4!) • iSchool Informatics DTM (~%28–30)",
      "CoE ENGRUD Direct-to-College (MechE, ECE, Aero, BioE, Civil, ChemE, IE, MSE, HCDE — ~%37 OOS)",
      "Foster Business DTC • Architectural Design & BDes (kampüs içi portfolyo)"
    ],
    "requiredExams": [
      "TEST-BLIND: SAT/ACT değerlendirmeye alınmaz • Tavsiye mektubu kabul edilmez • Common App ($95)",
      "Tek son tarih: 15 Kasım (son döngülerde 1 Aralık'a uzatıldı; EA/ED/RD yok)",
      "TOEFL 76 (yeni 4.0) / IELTS 6.0–6.5 / DET 110 — PTE ve MyBest yok; TR muafiyet yok"
    ],
    "deadlineNote": "Tek son tarih: 15 Kasım (rutin uzatma 1 Ara; yalnız Güz)",
    "sourceNote": "Resmî washington.edu (21 canlı URL, CDS 2025-26, 2026-27 COA) doğrulandı; QS 2026 #81 dizin.",
    "rules": {
      "minGpa": 88,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "Test-blind; görece dengeli kamu COA (~$71k) ve geniş AP quarter kredisi (AP Seminar/Research 5'er cr!).",
      "Teknoloji merkezi Seattle'da güçlü ENGRUD, Bioengineering ve iSchool seçenekleri."
    ],
    "risks": [
      "Allen School CS uluslararası Direct-to-Major kabulü son derece dar (~%2–%4).",
      "Uluslararasılara need-based yardım yok; Purple & Gold yalnız ABD yerli eyalet-dışı adaylara."
    ],
    "bridgeActions": [
      "CS hedefliyorsanız Allen DTM'i ilk tercih yazıp ENGRUD veya Informatics alternatiflerini değerlendirin.",
      "İngilizce test skorunuzu 31 Aralık öncesi tamamlayın."
    ]
  },
  {
    "id": "comm_us_pennstate_up",
    "dossierId": "us_pennstate",
    "region": "US",
    "country": "ABD",
    "university": "Penn State University (University Park)",
    "program": "Engineering (ETM) / Smeal Business / B.Arch (NAAB) / IST / Eberly / Bellisario",
    "qsRankLabel": "QS 2026 #82",
    "qsRankNumeric": 82,
    "title": "Penn State — ETM Sistemi, Portfolyosuz B.Arch (5 Yıl) & Schreyer Honors",
    "degreeDuration": "4–5 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "2026/27 NR lower-div $44.574 → upper-div $52.656 (+SHIP $4.365 + yurt) • Need-based yardım yok",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "core_engineering_cad",
      "cs_software_modeling",
      "econ_business_finance",
      "design_3d_industrial",
      "biomed_medtech",
      "molbio_compbio",
      "psychology_cogsci",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "Engineering (ETM: CS/ME/Aero 3.20 GPA; EE/BME/IE 2.60) • IST (Data/Cyber/HCDD)",
      "Smeal Business (Finance 3.50 GPA, Acct/Mktg/MIS 3.10) • Stuckeman B.Arch (5 yıl NAAB, portfolyosuz!)",
      "Eberly Science (Bio/Biochem/Physics/Math) • Bellisario Comm. • Liberal Arts • Nursing BSN"
    ],
    "requiredExams": [
      "Test-optional • Common App / MyPennState + STARS ($75); genel kabulde tavsiye/deneme opsiyonel",
      "TOEFL 80 (yeni 4.5, MyBest yok) / IELTS 6.5 / DET 120 / SAT ERW 570+",
      "AP: Calc AB/BC, Physics C, Chem, Bio, Macro/Micro, AP Seminar/Research (3+ → 3'er cr)"
    ],
    "deadlineNote": "EA: 1 Kas • Schreyer Honors: 15 Kas • B.Arch öncelik: 30 Kas • Priority Rolling: 1 Ara",
    "sourceNote": "Resmî psu.edu (29 canlı URL, CDS 2025-26 %55,3 kabul, QS 2026 #82) doğrulandı.",
    "rules": {
      "minGpa": 84,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "Görece erişilebilir kabul (%55,3 University Park) ve ilk yıl portfolyosuz 5 yıllık NAAB B.Arch.",
      "Schreyer Honors College öğrencilerine $5.300/yıl yenilenebilir AES başarı bursu."
    ],
    "risks": [
      "AP kredileri 59.1 kredi barajını erken aşarak upper-division harcını ($52.656) öne çekebilir!",
      "Uluslararasılara need-based yardım yok; TR özel lise otomatik dil muafiyeti yok."
    ],
    "bridgeActions": [
      "B.Arch için 30 Kasım, Schreyer Honors için 15 Kasım tarihlerini kaçırmayın.",
      "Üniversiteye geçerken AP kredilerinin upper-division harç geçişine etkisini planlayın."
    ]
  },
  {
    "id": "comm_us_bu_all",
    "dossierId": "us_bu",
    "region": "US",
    "country": "ABD",
    "university": "Boston University (BU)",
    "program": "CAS / ENG (BME/ME/ECE) / Questrom / COM / CFA / Pardee / CDS / Kilachand",
    "qsRankLabel": "QS 2026 #88",
    "qsRankNumeric": 88,
    "title": "Boston University — 1 Ara Trustee/Presidential (Yarım Harç!) & 10 Fakülte",
    "degreeDuration": "4 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "2026/27 COA $98.419 (+SHIP $4.054) • Need-based yok; Trustee / Presidential (½ harç)",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "econ_business_finance",
      "humanities_arts_media",
      "biomed_medtech",
      "cs_software_modeling",
      "core_engineering_cad",
      "molbio_compbio",
      "law_ir_politics",
      "psychology_cogsci",
      "design_3d_industrial"
    ],
    "examplePrograms": [
      "CAS: CS, Econ, Math, Bio/Biochem/MolBio, Psych, Neuroscience • CDS Data Science • Pardee IR",
      "ENG: BME, MechE, ECE, Computer Eng. • Questrom Business • Sargent Health Sciences",
      "COM: Film & TV, Journalism, Media • CFA: Visual Arts (15–20 eser), Music/Theatre (Acceptd)"
    ],
    "requiredExams": [
      "Test-optional (Fall 2028 dahil; superscore) • Common App ($80)",
      "MERİT BURS SON TARİHİ: 1 Aralık (Trustee tam harç, Presidential ½ harç — uluslararasılara açık!)",
      "TOEFL yeni 5.0+ (eski 90–100+) / IELTS 7.0+ / DET 125+; TR otomatik muafiyet yok"
    ],
    "deadlineNote": "ED1: 2 Kas • Burs (Trustee/Pres.) & CFA: 1 Ara • ED2 & RD: 5 Oca",
    "sourceNote": "Resmî bu.edu (31 canlı URL, 2026/27 COA, QS 2026 #88) doğrulandı.",
    "rules": {
      "minGpa": 88,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "Uluslararasılara açık büyük merit burslar: Trustee (tam harç) ve Presidential (Fall 2026+: yarı öğrenim ücreti!).",
      "Boston merkezinde COM İletişim, Questrom, Pardee, CDS Veri Bilimi ve ENG BME ile geniş 10 fakülte."
    ],
    "risks": [
      "Uluslararası lisanslara need-based finansal yardım YOK; tam COA sağlık sigortasıyla ~$102.5k/yıl.",
      "Akredite B.Arch mimarlık, lisans hukuk (LLB) ve tıp (MD) yoktur; AP Seminar/Research tabloda yok."
    ],
    "bridgeActions": [
      "Trustee/Presidential bursu düşünüyorsanız başvuruyu 1 Aralık öncesi tamamlayın (Trustee için ek ≤600 kelime deneme).",
      "AP English Lang/Lit WR 120 muafiyeti sağlamaz; CFA için SlideRoom/Acceptd tarihlerini takip edin."
    ]
  },
  {
    "id": "comm_us_purdue_wl",
    "dossierId": "us_purdue",
    "region": "US",
    "country": "ABD",
    "university": "Purdue University (West Lafayette)",
    "program": "FYE (Eng./AAE/ME/BME) / CS-DS-AI / Daniels Business / Polytechnic / BFA Design",
    "qsRankLabel": "QS 2026 #88 • En Uygun ABD",
    "qsRankNumeric": 88,
    "title": "Purdue — SAT/ACT Zorunlu, FYE+T2M, Portfolyosuz Tasarım & ~$53k–$57k COA",
    "degreeDuration": "4 Yıl • İngilizce",
    "tuitionBand": "high_self_funded",
    "tuitionLabel": "2026/27 NR taban $28.794 + ulus. $3.310 + dif. • COA ~$52.8k–$56.8k/yıl • Ulus. burs yok",
    "instructionLanguage": "EN",
    "relevantTrackIds": [
      "core_engineering_cad",
      "cs_software_modeling",
      "biomed_medtech",
      "design_3d_industrial",
      "econ_business_finance",
      "molbio_compbio",
      "psychology_cogsci",
      "humanities_arts_media"
    ],
    "examplePrograms": [
      "Engineering FYE → T2M (AAE, ME, BME 3.20+ GPA; ECE, Civil, ChemE, IE, MSE) • Science: CS, DS, AI",
      "Mitch Daniels School of Business (IBE, Finance, Econ) • Polytechnic (UX, Game Dev, Robotics, Flight)",
      "BFA Industrial/VCD/Interior Design (1. yıl portfolyosuz!) • Psych/Neuro • Nursing BSN • Pre-Pharmacy"
    ],
    "requiredExams": [
      "SAT / ACT / CLT ZORUNLU (test-expected; Fall 2024+ geri getirildi) • Common App ($75)",
      "EA: 1 Kasım (FYE, CS, Flight, Nursing, Honors için kritik öncelik!) • RD: 15 Ocak",
      "TOEFL 88 (yeni 4.5/alt 4.0) / IELTS 6.5/6.0 / DET 115/110 — TR otomatik muafiyet yok"
    ],
    "deadlineNote": "EA: 1 Kasım (öncelikli) • RD: 15 Ocak",
    "sourceNote": "Resmî purdue.edu (25 canlı URL, CDS 2025-26 %43,4 kabul, 2026-27 dondurulmuş taban) doğrulandı; QS 2026 #88 dizin.",
    "rules": {
      "minGpa": 84,
      "budgetGate": "flexible_top"
    },
    "advantages": [
      "İlk 100 ABD araştırma üniversiteleri arasında en düşük toplam maliyetlerden biri (~$52.8k–$56.8k/yıl COA).",
      "Güçlü havacılık/makine/CS/biyomedikal eğitimi ve 1. sınıfta portfolyosuz BFA tasarım girişi."
    ],
    "risks": [
      "Uluslararasılara need-based yardım ve Trustees/Presidential merit bursları kapalıdır; yeni +$1k/dönem diferansiyel artış.",
      "AP CS A → CS 17700 sayılır (CS 18000 değil!); akredite B.Arch, lisans LLB ve MD yoktur."
    ],
    "bridgeActions": [
      "FYE/CS/Nursing hedefliyorsanız SAT/ACT skorunuzla 1 Kasım EA son tarihine başvurun.",
      "BFA tasarım için 2. sınıf baharındaki portfolyo elemesine hazırlanın."
    ]
  }
];

export const COMMUNITY_PATHWAYS: PathwayDefinition[] = COMMUNITY_PATHWAY_ENTRIES.map(compileDeclarativePathway);
