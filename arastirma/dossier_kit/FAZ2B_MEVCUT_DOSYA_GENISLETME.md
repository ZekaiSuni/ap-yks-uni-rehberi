# AP–YKS Üniversite Rehberi — Faz 2B: Mevcut 12 Çok-Disiplinli Dosyaya Eksik 5 Alanı Ekleme Yönergesi

> **Amaç:** Mevcut 37 resmî dosyanın tamamı zaten doğrulanmıştır (`done`). Ancak aşağıdaki **12 kapsamlı üniversite** şu an yalnızca ilk 5 alanı (`cs_software`, `core_engineering`, `design_3d_modeling`, `biomedical_bioeng`, `molecular_compbio`) içermektedir. Bu yönerge, mevcut verileri **silmeden ve bozmadan** kalan 5 alanı (`medicine_health`, `econ_business_finance`, `law_ir_politics`, `psychology_cogsci`, `humanities_arts_media`) eklemek için kullanılır.

## Öncelikli 12 Üniversite
1. **İngiltere (5):** `uk_oxford` (PPE, Hukuk LNAT, Tıp UCAT, Psikoloji), `uk_cambridge` (Law LNAT, Econ TMUA, Medicine, HSPS), `uk_ucl` (Law LNAT, Econ, Medicine UCAT, Psychology, Bartlett/Slade), `uk_edinburgh` (Medicine UCAT, Law, Econ, Psychology), `uk_warwick` (Econ TMUA, Law, Politics, Psychology).
2. **ABD (5):** `us_harvard` (Econ, Gov, Psychology, Humanities), `us_yale` (Econ, Global Affairs, Psychology, Arts), `us_princeton` (Econ, SPIA, Humanities), `us_upenn` (Wharton, Econ, PPE, Psychology), `us_columbia` (Econ, Political Science, Film/Arts, Psychology).
3. **İtalya IMAT Tıp (2):** `eu_sapienza` (IMAT İngilizce Medicine & Surgery, Ekonomi/Sosyal), `eu_bologna` (IMAT İngilizce Medicine & Surgery, Economics/Politics).

## Katı Kurallar
1. **Tek seferde en fazla 2–3 dosya** genişletilir.
2. Mevcut `programs[]` kayıtlarına, `verified_date` dışındaki doğrulanmış STEM verilerine ve mevcut `fit_by_field` anahtarlarına **DOKUNULMAZ**.
3. Yalnızca yeni 5 alan (`medicine_health`, `econ_business_finance`, `law_ir_politics`, `psychology_cogsci`, `humanities_arts_media`) için:
   - Gerçek lisans programları `programs[]` sonuna eklenir (yoksa sahte kayıt eklenmez).
   - `fit_by_field` ve `ap_requirements.mandatory_ap_subjects_by_field` içine yeni 5 anahtar eklenir.
   - `standardized_and_entrance_tests.subject_entrance_tests` içine yeni sınavlar (`LNAT`, `UCAT`, `TSA`, `IMAT`, `TMUA Econ`) eklenir.
   - Açılan yeni resmî bağlantılar `source_urls[]` sonuna eklenir.
4. İşlem sonrası `node app/scripts/sync-dossiers.mjs` çalıştırılarak şema doğrulanır.

## Başka LLM'e Verilecek Kısa Komut
> `C:\Users\hukuk\.gemini\antigravity\scratch\ap-yks-uni-rehberi\arastirma\dossier_kit\FAZ2B_MEVCUT_DOSYA_GENISLETME.md` dosyasını oku. Mevcut doğrulanmış alanlara dokunmadan yalnızca `uk_oxford.json` ve `uk_cambridge.json` dosyalarına eksik 5 alanı (Tıp/UCAT, Ekonomi/TMUA-PPE, Hukuk/LNAT, Psikoloji, Beşeri/Sanat) resmî sitelerden ekleyip rapor ver.
