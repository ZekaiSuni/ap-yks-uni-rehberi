import React from 'react';
import { Compass, Sparkles, UserCheck } from 'lucide-react';
import {
  BudgetPreference,
  Citizenship,
  SecondLang,
  SecondLangLevel,
  StudentGrade,
  StudentProfile,
} from '../types/domain';
import { COURSE_CATALOG } from '../data/courseCatalog';
import { PROFILE_TEMPLATES } from '../data/presets';

interface Step1ProfileProps {
  profile: StudentProfile;
  onChange: (next: StudentProfile) => void;
  onApplyTemplate?: (profile: StudentProfile, presetId?: string) => void;
  onNext: () => void;
}

export const Step1Profile: React.FC<Step1ProfileProps> = ({
  profile,
  onChange,
  onApplyTemplate,
  onNext,
}) => {
  const l10Options = COURSE_CATALOG.filter((c) => c.grades.includes('L10'));

  const update = <K extends keyof StudentProfile>(key: K, value: StudentProfile[K]) => {
    const next = { ...profile, [key]: value };
    if (key === 'l10MainElectiveId') {
      const course = COURSE_CATALOG.find((c) => c.id === value);
      next.artCompletedInL10 = Boolean(course?.fulfillsArtReq);
    }
    onChange(next);
  };

  const isEarlyGrade = profile.currentGrade === 'Prep' || profile.currentGrade === 'L9';

  return (
    <div>
      {/* Hazır Nötr Profil Şablonları */}
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">Adım 1 — Öğrenci Sınıfı, Profil ve Akademik Başlangıç</h2>
            <p className="card-desc">
              Tüm bilgileriniz yalnızca kendi tarayıcınızda (<code>localStorage</code>) saklanır; hiçbir sunucuya gönderilmez. Aşağıdan örnek bir alan şablonu yükleyebilir veya sıfırdan düzenleyebilirsiniz.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {PROFILE_TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                className={`btn btn-sm ${tpl.id === 'stem' ? 'btn-gold' : ''}`}
                onClick={() =>
                  onApplyTemplate
                    ? onApplyTemplate(tpl.profile, tpl.recommendedPresetId)
                    : onChange(tpl.profile)
                }
              >
                <Sparkles size={13} /> {tpl.label}
              </button>
            ))}
          </div>
        </div>

        <div className="form-grid-3">
          <div className="field">
            <label>Profil Adı / Etiket</label>
            <input
              type="text"
              value={profile.name}
              onChange={(e) => update('name', e.target.value)}
            />
          </div>

          <div className="field">
            <label>Mevcut Sınıf (Hazırlık – L12)</label>
            <select
              value={profile.currentGrade}
              onChange={(e) => update('currentGrade', e.target.value as StudentGrade)}
            >
              <option value="Prep">Hazırlık Sınıfı (Erken Planlama)</option>
              <option value="L9">9. Sınıf (L9 — Kulüp &amp; Dil Stratejisi)</option>
              <option value="L10">10. Sınıf (L10 — L11 Seçmeli Karar Yılı)</option>
              <option value="L11">11. Sınıf (L11 — L12 &amp; Başvuru Öncesi)</option>
              <option value="L12">12. Sınıf (L12 — Başvuru &amp; YKS Yılı)</option>
            </select>
          </div>

          <div className="field">
            <label>Vatandaşlık Statüsü (Avrupa Harçlarını Değiştirir)</label>
            <select
              value={profile.citizenship}
              onChange={(e) => update('citizenship', e.target.value as Citizenship)}
            >
              <option value="TR">Yalnızca T.C. Vatandaşı (AB-Dışı / Non-EU)</option>
              <option value="TR_EU">T.C. + AB Vatandaşı (Avrupa Yerel Harç Avantajı)</option>
              <option value="TR_US_UK">T.C. + ABD / Birleşik Krallık Vatandaşı</option>
            </select>
          </div>

          <div className="field">
            <label>Eğitim Kapsamı &amp; Yurtdışı Harç Önceliği</label>
            <select
              value={profile.budget}
              onChange={(e) => update('budget', e.target.value as BudgetPreference)}
            >
              <option value="tr_only">Yalnızca Türkiye / YKS Odaklı (Aile, Yaşam veya Kariyer Tercihi)</option>
              <option value="free_or_low">Ücretsiz / Düşük Harç (≤ €7.000/yıl — TR, İtalya, Almanya, İsviçre)</option>
              <option value="moderate">Orta Harç (€7.001 – €22.500/yıl — İspanya, Belçika, İskandinavya, Hollanda, Fransa)</option>
              <option value="flexible_top">Yüksek / Esnek Harç (&gt; €22.500/yıl — İngiltere &amp; ABD dahil)</option>
            </select>
          </div>

          <div className="field">
            <label>Mevcut Ağırlıksız Ortalama (Unweighted GPA — 0–100)</label>
            <input
              type="number"
              min={50}
              max={100}
              step={0.1}
              value={profile.gpa}
              onChange={(e) => {
                const v = Math.min(100, Math.max(50, Number(e.target.value) || 50));
                update('gpa', v);
              }}
            />
            <span className="field-hint">
              Tahmini YKS OBP: <strong>{(profile.gpa * 0.6).toFixed(2)} / 60</strong> (Örnek katalogda AP ağırlığı yoktur — Katalog s. 6)
            </span>
          </div>

          <div className="field">
            <label>İkinci Yabancı Dil &amp; Düzeyi</label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 6 }}>
              <select
                aria-label="İkinci yabancı dil seçimi"
                value={profile.secondLang}
                onChange={(e) => update('secondLang', e.target.value as SecondLang)}
              >
                <option value="Almanca">Almanca</option>
                <option value="Fransizca">Fransızca</option>
              </select>
              <select
                aria-label="İkinci yabancı dil seviyesi"
                value={profile.secondLangLevel}
                onChange={(e) => update('secondLangLevel', e.target.value as SecondLangLevel)}
              >
                <option value="beginner">Başlangıç (&lt;A1 / A1)</option>
                <option value="A2">Standart A2</option>
                <option value="B1">İleri Düzey B1</option>
                <option value="B2">İleri B2</option>
              </select>
            </div>
            <span className="field-hint">
              ETH (C1 Alm.), EPFL (B2 Fr.) ve TUM (A2 Alm.) dil eşiklerini denetler.
            </span>
          </div>
        </div>

        {isEarlyGrade && (
          <div className="issue-box issue-info" style={{ marginTop: 14 }}>
            <div className="issue-title">
              <Compass size={15} /> {profile.currentGrade === 'Prep' ? 'Hazırlık' : 'L9'} Öğrencileri İçin Erken Yol Haritası
            </div>
            <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: 12.5 }}>
              <li><strong>2. Yabancı Dil:</strong> Almanca veya Fransızca’da B1/B2 kulvarında kalmak, L11/L12’de Avrupa kapılarını (ETH, EPFL, RWTH, KIT, TUM) açık tutar.</li>
              <li><strong>L10 Tek 5s Seçmeli Stratejisi:</strong> Sanat şartını L10’da kapatmak L11–L12’de ekstra AP/YKS slotu kazandırır; alternatif olarak ilk AP (ör. AP Kimya, AP Ekonomi, AP CS Principles) L10’da alınabilir.</li>
              <li><strong>AP Seminer (2s):</strong> L10’da alınırsa L11 veya L12’de AP Araştırma (AP Capstone) kapısını açar.</li>
              <li><strong>2 Yıllık Sanat Kulübü:</strong> Mimarlık, tasarım veya sanat portfolyosu düşünülüyorsa kulüp geçmişi AP Çizim / AP 3D (T4) ön onayını kolaylaştırır.</li>
              <li><strong>Tekrar Yasağı (s. 42, 47, 49, 51):</strong> L9/L10’da Programlama, Girişimcilik, Klasik Ahlak veya Kur’an-ı Kerim grup dersi aldıysanız L11’de tekrar seçilemez.</li>
            </ul>
          </div>
        )}
      </div>

      {/* L9-L10 Geçmişi */}
      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">L9 &amp; L10 Akademik Envanter (Bağlayıcı Ön Koşullar)</h3>
            <p className="card-desc">
              Buradaki seçimler mezuniyet sanat şartı, AP Araştırma (Capstone) hakkı ve tekrar alınamayacak MEB derslerini otomatik denetler.
            </p>
          </div>
        </div>

        <div className="form-grid-2" style={{ marginBottom: 14 }}>
          <div className="field">
            <label>L10’da Alınan / Planlanan 5 Saatlik Ana Seçmeli Ders</label>
            <select
              value={profile.l10MainElectiveId}
              onChange={(e) => update('l10MainElectiveId', e.target.value)}
            >
              {l10Options.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.department}){c.fulfillsArtReq ? ' — Sanat Şartı ✓' : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label>Regenerative Fellows Mevcut Kredi (Varsa)</label>
            <input
              type="number"
              min={0}
              max={15}
              disabled={!profile.inRegenerativeFellows}
              value={profile.rfCurrentCredits}
              onChange={(e) => update('rfCurrentCredits', Number(e.target.value) || 0)}
            />
          </div>
        </div>

        <div className="check-grid">
          <label className={`check-card ${profile.tookApSeminarL10 ? 'checked' : ''}`}>
            <input
              type="checkbox"
              checked={profile.tookApSeminarL10}
              onChange={(e) => update('tookApSeminarL10', e.target.checked)}
            />
            <div>
              <strong>L10’da AP Seminer (2s) aldı / planlıyor</strong>
              <div style={{ fontSize: 11.5, color: '#556171' }}>L11/L12 AP Araştırma (AP Capstone) kapısını açar.</div>
            </div>
          </label>

          <label className={`check-card ${profile.l10MathPhysicsAbove85 ? 'checked' : ''}`}>
            <input
              type="checkbox"
              checked={profile.l10MathPhysicsAbove85}
              onChange={(e) => update('l10MathPhysicsAbove85', e.target.checked)}
            />
            <div>
              <strong>L10 Matematik &amp; Fizik %85+ bandında</strong>
              <div style={{ fontSize: 11.5, color: '#556171' }}>AP Fizik C (s. 34–35) ve AP Calc BC için önerilen eşik.</div>
            </div>
          </label>

          <label className={`check-card ${profile.doesHandDrawing ? 'checked' : ''}`}>
            <input
              type="checkbox"
              checked={profile.doesHandDrawing}
              onChange={(e) => update('doesHandDrawing', e.target.checked)}
            />
            <div>
              <strong>Çizim / 3B tasarım / görsel sanat pratiği var</strong>
              <div style={{ fontSize: 11.5, color: '#556171' }}>Mimarlık, tasarım ve sanat portfolyo başvurularıyla sinerji.</div>
            </div>
          </label>

          <label className={`check-card ${profile.hasTwoYearArtClub ? 'checked' : ''}`}>
            <input
              type="checkbox"
              checked={profile.hasTwoYearArtClub}
              onChange={(e) => update('hasTwoYearArtClub', e.target.checked)}
            />
            <div>
              <strong>2 yıllık okul sanat kulübü geçmişi var</strong>
              <div style={{ fontSize: 11.5, color: '#556171' }}>Yoksa AP Çizim / AP 3D için bölüm onayı (T4) uyarısı çıkar.</div>
            </div>
          </label>

          <label className={`check-card ${profile.inRegenerativeFellows ? 'checked' : ''}`}>
            <input
              type="checkbox"
              checked={profile.inRegenerativeFellows}
              onChange={(e) => update('inRegenerativeFellows', e.target.checked)}
            />
            <div>
              <strong>Regenerative Fellows Programında</strong>
              <div style={{ fontSize: 11.5, color: '#556171' }}>L11 sonuna kadar 8 kredi takipçisini etkinleştirir.</div>
            </div>
          </label>

          <label className={`check-card ${profile.tookProgrammingL9L10 ? 'checked' : ''}`}>
            <input
              type="checkbox"
              checked={profile.tookProgrammingL9L10}
              onChange={(e) => update('tookProgrammingL9L10', e.target.checked)}
            />
            <div>
              <strong>L9/L10’da Programlama (2s) aldı</strong>
              <div style={{ fontSize: 11.5, color: '#556171' }}>Aldıysa L11/L12 Programlama grup dersi tekrar alınamaz (s. 42).</div>
            </div>
          </label>
        </div>

        <div className="footer-nav">
          <div style={{ fontSize: 12.5, color: '#556171', display: 'flex', alignItems: 'center', gap: 6 }}>
            <UserCheck size={15} color="#136841" />
            Sanat Zorunluluğu Durumu:{' '}
            <strong>
              {profile.artCompletedInL10 ? 'L10’da Tamamlandı ✓' : 'L11 veya L12’de Tamamlanmalı'}
            </strong>
          </div>
          <button className="btn btn-primary" onClick={onNext}>
            Adım 2: Alanlar ve Ülke Seçimi →
          </button>
        </div>
      </div>
    </div>
  );
};
