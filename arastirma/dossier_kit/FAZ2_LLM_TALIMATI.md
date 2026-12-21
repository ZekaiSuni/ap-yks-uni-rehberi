# AP–YKS Üniversite Rehberi — Faz 2 Çok-Alanlı LLM Araştırma Talimatı

> **Amaç:** `ILERLEME_DURUMU.json` kuyruğundaki **#38–95 arası 58 yeni üniversiteyi** (Tam QS 2026 İlk 100 UK/Avrupa/ABD + Türkiye İlk 10; toplam 95 üniversite — 55 tamamlandı, 40 bekliyor) **yalnızca resmî web sitelerinden**, sıfır halüsinasyonla, **10 eşit alana tarafsız yaklaşarak** ve standart JSON formatında araştırmak için bağlayıcı yönergedir.

---

## 1. SINIRLI İŞ, TARAFSIZLIK VE GİZLİLİK KURALLARI (İHLAL EDİLEMEZ)

1. **TEK SEFERDE SADECE 1 ÜNİVERSİTE İŞLE:**
   - Aynı anda birden fazla üniversiteyi karıştırarak araştırmak **YASAKTIR**.
   - Bir okulun dosyası `gelen_json/<id>.json` olarak yazılıp JSON doğrulaması geçtikten ve `ILERLEME_DURUMU.json` içindeki **yalnızca o okulun** satırı `"done"` yapıldıktan sonra sıradaki okula geçilir.
2. **TUR BAŞINA MAKSİMUM 3 ÜNİVERSİTE (CHECKPOINT):**
   - Kullanıcı açıkça belirli bir aralık (ör. `#38–40` veya `#61–63`) vermedikçe `status: "pending"` sırasındaki ilk **3 üniversite** işlenir; 3. üniversite bitince **DURULUR**, kısa özet rapor verilir ve onay beklenir.
3. **10 EŞİT ALANDA TARAFSIZLIK:**
   - Hiçbir alan diğerinin önüne geçirilmez. Her üniversitede şu **10 alan kümesinin tamamı** kontrol edilir:
     1. `cs_software` — Bilgisayar Bilimi, Yazılım, Yapay Zekâ & Veri
     2. `core_engineering` — Makine, EE, Mekatronik, Robotik, Havacılık, Malzeme
     3. `design_3d_modeling` — Mimarlık, 3B Modelleme, Endüstriyel/Ürün Tasarımı
     4. `biomedical_bioeng` — Biyomedikal & Biyomühendislik
     5. `molecular_compbio` — Moleküler Biyoloji, Genetik, Biyoinformatik & Temel Bilimler
     6. `medicine_health` — Tıp, Diş Hekimliği, Eczacılık & Sağlık Bilimleri
     7. `econ_business_finance` — Ekonomi, İşletme, Finans & Ekonometri
     8. `law_ir_politics` — Hukuk, Siyaset Bilimi & Uluslararası İlişkiler
     9. `psychology_cogsci` — Psikoloji, Sinirbilim & Bilişsel Bilimler
     10. `humanities_arts_media` — Beşeri Bilimler, Edebiyat, Tarih, Medya/Sinema & Güzel Sanatlar
   - **Kritik kural:** `programs[]` dizisine **yalnızca gerçekten var olan lisans programları** yazılır. `"Bu alanda lisans yok"` gibi sahte kayıtlar `programs[]` içine KONULMAZ; eksiklikler `fit_by_field` içinde `null` veya kısa açıklamayla belirtilir.
4. **YAZMA YETKİSİ SINIRI:**
   - Ajan yalnızca şu iki konuma yazabilir:
     - `arastirma/dossier_kit/gelen_json/<id>.json`
     - `arastirma/dossier_kit/ILERLEME_DURUMU.json` *(yalnızca kendi işlediği satırların `status`, `verified_date`, `notes` alanları)*
   - `app/`, `data/`, `.github/`, `README.md` ve `"done"` olmuş eski 37 JSON dosyasına **DOKUNULMAZ**.
5. **SADECE RESMİ KAYNAK & SIFIR HALÜSİNASYON:**
   - Yalnızca okulun **`official_domain`** adresi ve resmî otoriteler kullanılır: `ucas.com`, `ucat.ac.uk`, `lnat.ac.uk`, `esat-tmua.ac.uk`, `universitaly.it`, `mur.gov.it`, `daad.de`, `anabin.kmk.org`, `studielink.nl`, `collegeboard.org`, `yokatlas.yok.gov.tr`, `osym.gov.tr`, `gov.uk`.
   - Danışmanlık blogları, Reddit, forum veya tahmin **YASAKTIR**.
   - Bulunamayan / belirsiz alanlara `"UNVERIFIED"` veya `null` yazılır ve `verification_gaps` dizisine eklenir.
   - `source_urls` ve `official_program_url` dizilerine **yalnızca gerçekten açılıp okunan canlı URL'ler** yazılır.
6. **SIFIR KİŞİSEL VERİ & NÖTR DİL:**
   - Bu açık kaynaklı bir rehberdir. Herhangi bir öğrencinin adı, gerçek not ortalaması, özel hobisi veya tek bir okula özgü gizli bilgi **asla yazılmaz**.
   - Standart referans bağlamı: *"Türkiye'de 12 yıllık Türk MEB Lise Diploması (İngilizce eğitim veren, College Board AP seçmelileri sunan bir liseden) ve yalnızca T.C. vatandaşlığı (AB-dışı) bulunan genel bir aday."*
   - JSON metinlerinde hiçbir belirli lise adı (Robert Kolej, RK, RC vb.) geçirilmez; İngilizce eğitim veren özel Türk liselerinden bahsedilirken yalnızca "İngilizce eğitim veren özel Türk liseleri" ifadesi kullanılır.

---

## 2. BÖLGE VE ALAN BAZLI ÖZEL KONTROL LİSTESİ

- **Tıp (`medicine_health`):**
  - İtalya: **IMAT** (kontenjan, tarih, AB-dışı tek seçim kuralı, Universitaly).
  - İngiltere: **UCAT** (son tarih, uluslararası kota `%7,5` sınırı, MMI/mülakat, AP Kimya+Biyoloji şartı).
  - Almanya: `C1 Almanca` + `YKS` + `TMS` / devlet kontenjanı.
  - Türkiye: YKS Sayısal taban sıralama (İngilizce vs Türkçe Tıp, devlet vs vakıf tam burs).
- **Ekonomi / Hukuk / Siyaset / Psikoloji (`econ_business_finance`, `law_ir_politics`, `psychology_cogsci`):**
  - Özel giriş sınavları: **TMUA** (Ekonomi — LSE/Cambridge/Warwick), **TSA** (Oxford PPE), **LNAT** (Hukuk — Oxford/LSE/UCL/KCL/Bristol/Durham), **Bocconi Test**, **Sciences Po mülakat**, **Hollanda 15 Ocak Numerus Fixus** (Psikoloji!).
  - **`AP Calculus BC` vs `AB`:** Ekonomi/Ekonometri için kritik ayrım.
  - **`AP Seminar` & `AP Research`:** Çekirdek AP sayısına girip girmediği.
- **Mimarlık / 3B Tasarım / Sanat / Medya (`design_3d_modeling`, `humanities_arts_media`):**
  - Portfolyo şartları (SlideRoom, UAL/RISD/CMU/Parsons, İtalya `TIL-A`/`ARCHED`, Türkiye **Özel Yetenek** veya YKS SAY/SÖZ).
- **Türkiye Üniversiteleri (`region: "TR"`, #61–70):**
  - `turkish_diploma_policy.requires_yks_placement`: `true` (YKS zorunlu).
  - `programs[].subject_specific_prereqs` içinde **YÖK Atlas son yerleşen taban sıralaması** (puan türü `SAY`/`EA`/`SÖZ`, yıl etiketiyle birlikte — devlet / tam burslu / %50 burslu ayrı yazılır).
  - `ap_requirements.ap_credit_exemption_note`: Üniversitenin **resmî AP 1. sınıf ders muafiyet tablosu** (hangi AP puanı hangi dersi sayıyor, yıl ve kaynak URL'siyle).
  - `costs_and_scholarships.annual_tuition_non_eu`: Devlet üniversiteleri için `"0 TRY (Devlet)"`, vakıf üniversiteleri için resmî yıllık öğrenim ücreti ve YKS tam/%50 burs kapsamı (yıl belirterek).

---

## 3. ÇIKTI FORMATI (HER DOSYA TEK BİR JSON OBJESİ `{ ... }`)

Dosya yolu: `arastirma/dossier_kit/gelen_json/<id>.json`
*(Tüm açıklamalar **Türkçe**, JSON anahtarları ile resmî program/sınav adları **İngilizce**.)*

```json
{
  "id": "uk_lse",
  "university_name": "London School of Economics and Political Science (LSE)",
  "country": "İngiltere",
  "region": "UK",
  "official_domain": "lse.ac.uk",
  "academic_year_checked": "2027 girişi (veya güncel yayımlı döngü)",
  "qs_2026_overall": "#56 (veya UNVERIFIED)",
  "qs_2026_engineering_or_subject": "UNVERIFIED",
  "programs": [
    {
      "field_category": "econ_business_finance",
      "name": "BSc Economics",
      "ucas_or_program_code": "L101",
      "degree_type": "B.Sc.",
      "duration_years": 3,
      "language": "İngilizce",
      "numerus_fixus_or_capped": true,
      "subject_specific_prereqs": ["..."],
      "official_program_url": "https://..."
    }
  ],
  "turkish_diploma_policy": {
    "direct_entry_allowed": "conditional_with_AP_or_YKS",
    "requires_yks_placement": false,
    "requires_foundation_or_studienkolleg": "if_no_ap",
    "minimum_gpa_percent": null,
    "details": "..."
  },
  "ap_requirements": {
    "ap_required_or_accepted": "mandatory_for_tr_diploma",
    "min_ap_count": "5 AP",
    "min_ap_scores": "5,5,5,5,4",
    "ap_calc_ab_accepted": false,
    "mandatory_ap_subjects_by_field": {
      "cs_software": [],
      "core_engineering": [],
      "design_3d_modeling": [],
      "biomedical_bioeng": [],
      "molecular_compbio": [],
      "medicine_health": [],
      "econ_business_finance": ["AP Calculus BC (5)"],
      "law_ir_politics": [],
      "psychology_cogsci": [],
      "humanities_arts_media": []
    },
    "excluded_ap_subjects": ["AP Seminar", "AP Research"],
    "ap_seminar_research_counted": false,
    "ap_credit_exemption_note": "..."
  },
  "standardized_and_entrance_tests": {
    "sat_act_policy": "...",
    "subject_entrance_tests": [
      {
        "exam_name": "TMUA / LNAT / UCAT / IMAT / Bocconi Test vb.",
        "modules_or_topics": "...",
        "test_dates": "...",
        "applies_to_programs": "..."
      }
    ],
    "interview_required": "..."
  },
  "language_requirements": {
    "english_tests_and_min_scores": "IELTS genel + alt skorlar; TOEFL iBT genel + alt skorlar",
    "rc_english_medium_waiver_accepted": false,
    "local_language_requirement": null,
    "notes": "..."
  },
  "application_process": {
    "portal": "UCAS / Common App / Studielink / Universitaly / YKS vb.",
    "deadlines": [{ "round": "...", "date": "...", "note": "..." }],
    "reference_letters_count": "...",
    "essays_or_personal_statement": "...",
    "portfolio_or_maker_supplement": "...",
    "required_documents_checklist": ["..."]
  },
  "costs_and_scholarships": {
    "annual_tuition_non_eu": "...",
    "annual_tuition_eu": "...",
    "estimated_annual_living_cost": "...",
    "visa_blocked_account_or_proof": "...",
    "scholarships_for_tr_citizens": [
      { "name": "...", "coverage": "...", "criteria": "...", "deadline": "..." }
    ],
    "need_blind_for_internationals": false
  },
  "masters_bridge_note": null,
  "fit_by_field": {
    "cs_software": null,
    "core_engineering": null,
    "design_3d_modeling": null,
    "biomedical_bioeng": null,
    "molecular_compbio": null,
    "medicine_health": null,
    "econ_business_finance": "...",
    "law_ir_politics": "...",
    "psychology_cogsci": "...",
    "humanities_arts_media": null
  },
  "general_notes": {
    "advantages": ["..."],
    "risks_and_traps": ["..."],
    "rk_l11_l12_course_advice": "10 eşit alana göre genel L11–L12 AP / YKS ders dengesi notu"
  },
  "verification_gaps": [],
  "source_urls": ["https://..."],
  "verified_date": "2026-12-21"
}
```

---

## 4. DOĞRULAMA ADIMI (HER 3'LÜ TUR SONUNDA ZORUNLU)

Ajan dosyaları yazdıktan sonra kendi ortamında şu kontrolü çalıştırır (veya JSON sözdizimini doğrular):
```bash
node app/scripts/sync-dossiers.mjs
```
Hata alınırsa **yalnızca kendi yazdığı JSON dosyasını** düzeltip yeniden kontrol eder.

---

## 5. BAŞKA LLM'LERE VERECEĞİNİZ HAZIR KOMUTLAR

### Tek LLM ile sıradan ilerlemek için:
> `C:\Users\hukuk\.gemini\antigravity\scratch\ap-yks-uni-rehberi\arastirma\dossier_kit\FAZ2_LLM_TALIMATI.md` dosyasını oku. Tüm sınırlı iş, 10 alana eşit tarafsızlık, sıfır kişisel veri ve sıfır halüsinasyon kurallarına uyarak `ILERLEME_DURUMU.json` dosyasındaki sıradaki 3 `pending` üniversiteyi tek tek araştır, her birini `gelen_json/<id>.json` olarak kaydet, JSON doğrulaması yap ve 3. üniversiteden sonra durup bana rapor ver.

### 3 farklı LLM'i çakışmadan paralel çalıştırmak için (önerilen hızlı yöntem):
- **LLM-1 (Avrupa #44–46):** `... yalnızca #44 eu_sciencespo, #45 eu_eur, #46 eu_uva üniversitelerini araştır...`
- **LLM-2 (ABD):** `... yalnızca #59 us_cmu, #60 us_risd, #86 us_caltech üniversitelerini araştır...`
- **LLM-3 (Türkiye #67–69):** `... yalnızca #67 tr_galatasaray, #68 tr_hacettepe, #69 tr_cerrahpasa üniversitelerini araştır...`
- **LLM-4 (İngiltere İlk 100):** `... yalnızca #71 uk_birmingham, #72 uk_glasgow, #73 uk_leeds üniversitelerini araştır...`
- **LLM-5 (Avrupa İlk 100):** `... yalnızca #77 eu_psl, #80 eu_lund, #81 eu_tcd üniversitelerini araştır...`
*(Not: Paralel çalıştırırsanız her LLM'in yalnızca kendi ID'lerinin `gelen_json/<id>.json` dosyasını yazmasını isteyin; `ILERLEME_DURUMU.json` dosyasını en son tek seferde ben birleştirip güncellerim — böylece çakışma olmaz!)*
