import React, { useState } from 'react';
import {
  Activity,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  ShieldAlert,
  Shuffle,
  TrendingUp,
} from 'lucide-react';
import {
  CoursePlan,
  PathwayEvaluation,
  StudentProfile,
  TimelineItem,
  WorkloadAnalysis,
  YksGapItem,
} from '../types/domain';
import { getCourseFallbacks } from '../engine/riskAndYksAnalyzer';

interface Step4RisksTimelineProps {
  profile: StudentProfile;
  plan: CoursePlan;
  workload: WorkloadAnalysis;
  yksGaps: YksGapItem[];
  timeline: TimelineItem[];
  evaluations: PathwayEvaluation[];
  onPrev: () => void;
  onNext: () => void;
}

const COUNSELOR_CHECKS = [
  {
    code: 'T1',
    topic: 'L11 MEB Grup Ders Sayısı Çelişkisi',
    question:
      'Seçmeli Tablosu s. 1 "sadece 1 grup dersi", Katalog s. 4 "iki gruptan 2–3 saat" diyor. AP Calc BC ile gelen Matematik Uygulamaları (1s) tek hak mı, yanına 2. grup dersi daha mı seçiliyor?',
  },
  {
    code: 'T2',
    topic: 'AP Araştırma → Zorunlu İngilizce Sayımı',
    question:
      'L10’da AP Seminer alan öğrenci, L11 veya L12’de zorunlu 5 saatlik İngilizce şartını yalnızca AP Araştırma alarak karşılayabilir mi?',
  },
  {
    code: 'T3',
    topic: 'Modern Tiyatro Çift Sayım Durumu',
    question:
      'Modern Tiyatro tek başına hem zorunlu İngilizce hem de mezuniyet sanat zorunluluğunu aynı anda kapatıyor mu?',
  },
  {
    code: 'T4',
    topic: 'Sanat Bölümü AP Portfolyo Ön Onayı',
    question:
      '2 yıllık sanat kulübü olmadan mevcut çizim/tasarım çalışmalarıyla L11 veya L12’de doğrudan AP Çizim / AP 3D Tasarım alınabilir mi?',
  },
  {
    code: 'T5',
    topic: 'Ders Çakışması & Kontenjan Önceliği',
    question:
      'AP Calc BC + AP Fizik C + AP CS A / AP Bio kombinasyonlarında ders programında tipik blok çakışması yaşanıyor mu?',
  },
  {
    code: 'T6',
    topic: 'Kimya 3 (Organik) & L11 Fen Uygulamaları',
    question:
      'L10 AP Kimya ile L12 Kimya 3 (Organik) alınabilir mi? Tablodaki 1 saatlik Fen Uygulamaları dersinin kapsamı nedir?',
  },
];

export const Step4RisksTimeline: React.FC<Step4RisksTimelineProps> = ({
  profile,
  plan,
  workload,
  yksGaps,
  timeline,
  onPrev,
  onNext,
}) => {
  const [checkedT, setCheckedT] = useState<Record<string, boolean>>({});
  const fallbacks = getCourseFallbacks(plan);

  return (
    <div>
      {/* 1. İş Yükü, GPA / OBP Barometresi + Avantaj/Risk */}
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Activity size={20} color="#b58d3d" />
              Adım 5 — Riskler, Avantajlar, GPA/OBP Barometresi ve YKS Açık Analizi
            </h2>
            <p className="card-desc">
              Örnek lise kataloğunda AP dersleri dâhil hiçbir dersin özel ağırlık katsayısı yoktur (Katalog s. 6). Bu nedenle iş yükü ile <strong>{profile.gpa} ortalama / {workload.estimatedObp} OBP</strong> dengesi kritik önemdedir.
            </p>
          </div>
        </div>

        <div className="form-grid" style={{ marginBottom: 16 }}>
          <div style={{ padding: 14, borderRadius: 10, background: '#f6f4ef', border: '1px solid #e2ddd2' }}>
            <div style={{ fontSize: 12, color: '#556171', fontWeight: 600 }}>L11 Yoğunluk Skoru (4 Slot)</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#0e2240', marginTop: 2 }}>
              {workload.l11Score} / 20
            </div>
            <span
              className={`badge ${
                workload.l11Score >= 17
                  ? 'badge-elim'
                  : workload.l11Score >= 14
                  ? 'badge-cond'
                  : 'badge-open'
              }`}
              style={{ marginTop: 4 }}
            >
              {workload.l11Level}
            </span>
          </div>

          <div style={{ padding: 14, borderRadius: 10, background: '#f6f4ef', border: '1px solid #e2ddd2' }}>
            <div style={{ fontSize: 12, color: '#556171', fontWeight: 600 }}>L12 Yoğunluk Skoru (5 Slot)</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#0e2240', marginTop: 2 }}>
              {workload.l12Score} / 25
            </div>
            <span
              className={`badge ${
                workload.l12Level.includes('Aşırı')
                  ? 'badge-elim'
                  : workload.l12Level.includes('Yoğun')
                  ? 'badge-cond'
                  : 'badge-open'
              }`}
              style={{ marginTop: 4 }}
            >
              {workload.l12Level}
            </span>
          </div>

          <div style={{ padding: 14, borderRadius: 10, background: '#f6f4ef', border: '1px solid #e2ddd2' }}>
            <div style={{ fontSize: 12, color: '#556171', fontWeight: 600 }}>Tahmini YKS OBP Sermayesi</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#0e2240', marginTop: 2 }}>
              {workload.estimatedObp} / 60
            </div>
            <div style={{ fontSize: 11.5, color: '#556171', marginTop: 4 }}>
              Mevcut ortalama: {profile.gpa} (L11 &amp; L12 1. dönem sıralama bildirilir)
            </div>
          </div>
        </div>

        <div className="issue-box issue-info" style={{ marginBottom: 14 }}>
          <strong>GPA / OBP Değerlendirmesi:</strong> {workload.gpaRiskNote}
        </div>

        <div className="form-grid">
          <div style={{ border: '1px solid var(--open-border)', background: 'var(--open-bg)', borderRadius: 10, padding: 14 }}>
            <div style={{ fontWeight: 700, color: 'var(--open-fg)', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
              <TrendingUp size={16} /> Bu Planın Somut Avantajları
            </div>
            {workload.advantages.length === 0 ? (
              <p style={{ fontSize: 12.5, margin: 0 }}>L11/L12 dersleri seçildikçe avantajlar burada listelenir.</p>
            ) : (
              <ul style={{ margin: '0 0 0 18px', padding: 0, fontSize: 13 }}>
                {workload.advantages.map((a, i) => (
                  <li key={i} style={{ marginBottom: 5 }}>{a}</li>
                ))}
              </ul>
            )}
          </div>

          <div style={{ border: '1px solid var(--elim-border)', background: 'var(--elim-bg)', borderRadius: 10, padding: 14 }}>
            <div style={{ fontWeight: 700, color: 'var(--elim-fg)', display: 'flex', alignItems: 'center', gap: 6, marginBottom: 6 }}>
              <ShieldAlert size={16} /> Temel Riskler ve Dikkat Noktaları
            </div>
            {workload.risks.length === 0 ? (
              <p style={{ fontSize: 12.5, margin: 0, color: 'var(--open-fg)' }}>Kritik yoğunluk veya çakışma riski tespit edilmedi.</p>
            ) : (
              <ul style={{ margin: '0 0 0 18px', padding: 0, fontSize: 13 }}>
                {workload.risks.map((r, i) => (
                  <li key={i} style={{ marginBottom: 5 }}>{r}</li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>

      {/* 2. YKS TYT/AYT Müfredat Kapsam & Açık Haritası */}
      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Türkiye YKS ({Array.from(new Set(yksGaps.map((g) => g.scoreType).filter(Boolean))).join(' / ') || 'SAY'}) — Müfredat Kapsam ve Konu Açığı Haritası</h3>
            <p className="card-desc">
              Katalog s. 29, 33, 35, 37–39 uyarınca seçilen L10–L12 derslerinin TYT/AYT kapsamıyla birebir karşılaştırması.
            </p>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>YKS Alanı</th>
                <th>Durum</th>
                <th>Plandaki İlgili Dersler</th>
                <th>Açık Kalan Konular</th>
                <th>Önerilen Köprü / Çözüm</th>
              </tr>
            </thead>
            <tbody>
              {yksGaps.map((g) => (
                <tr key={g.subject}>
                  <td><strong>{g.subject}</strong></td>
                  <td>
                    <span
                      className={`badge ${
                        g.status === 'covered'
                          ? 'badge-open'
                          : g.status === 'partial_gap'
                          ? 'badge-cond'
                          : 'badge-elim'
                      }`}
                    >
                      {g.status === 'covered'
                        ? 'Tam Kapsam'
                        : g.status === 'partial_gap'
                        ? 'Kısmi Açık (AP Farkı)'
                        : 'Açık / Eksik'}
                    </span>
                  </td>
                  <td>{g.takenCourses.length ? g.takenCourses.join(', ') : '—'}</td>
                  <td>{g.missingTopics.length ? g.missingTopics.join('; ') : 'Yok'}</td>
                  <td>{g.bridgeOptions.join(' ')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. İki Yıllık Entegre Sınav ve Başvuru Takvimi */}
      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <CalendarDays size={19} color="#b58d3d" />
              2 Yıllık Entegre Sınav &amp; Başvuru Yol Haritası (Mayıs 2027 → Temmuz 2029)
            </h3>
            <p className="card-desc">
              Seçtiğiniz dersler ve açık tuttuğunuz hedef ülkelere göre otomatik oluşturulan dinamik takvim.
            </p>
          </div>
        </div>

        <div className="timeline-list">
          {timeline.map((item, idx) => (
            <div key={idx} className="timeline-item">
              <div className="timeline-dot" />
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                <span className="badge badge-gold">{item.period}</span>
                <strong style={{ color: '#0e2240', fontSize: 14 }}>{item.title}</strong>
              </div>
              <p style={{ margin: '4px 0 6px', fontSize: 13, color: '#475569' }}>{item.detail}</p>
              <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                {item.appliesTo.map((tag) => (
                  <span key={tag} className="badge badge-muted">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4. Ders Açılmama / Yerleşememe Riskine Karşı B-Planı + Teknik Teyit Listesi */}
      <div className="form-grid">
        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title" style={{ fontSize: 17, display: 'flex', alignItems: 'center', gap: 7 }}>
                <Shuffle size={17} color="#b58d3d" />
                L11 Ders Açılmama / Yerleşme B-Planı (Katalog s. 3)
              </h3>
              <p className="card-desc">
                Her seçmeli dersin açılması veya ilk tercihe yerleşmek garanti değildir; her L11 dersi için hazır yedekler:
              </p>
            </div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>L11 Asıl Tercih</th>
                <th>Önerilen Yedek (B-Planı)</th>
              </tr>
            </thead>
            <tbody>
              {fallbacks.map((f) => (
                <tr key={f.course.id}>
                  <td><strong>{f.course.name}</strong></td>
                  <td>
                    {f.fallbacks.length > 0
                      ? f.fallbacks.map((x) => x.name).join(' veya ')
                      : 'İlgili bölüm başkanlığıyla alternatif belirleyin'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <div className="card-header">
            <div>
              <h3 className="card-title" style={{ fontSize: 17, display: 'flex', alignItems: 'center', gap: 7 }}>
                <ClipboardCheck size={17} color="#b58d3d" />
                Okul Yönetimi / Bölüm Başkanlığı Teknik Teyit Listesi (T1–T6)
              </h3>
              <p className="card-desc">
                Kesin teslimden önce okul yönetimi / ilgili bölüm başkanlıklarıyla doğrulanması önerilen noktalar:
              </p>
            </div>
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            {COUNSELOR_CHECKS.map((item) => (
              <label
                key={item.code}
                className={`check-card ${checkedT[item.code] ? 'checked' : ''}`}
                style={{ fontSize: 12.5 }}
              >
                <input
                  type="checkbox"
                  checked={Boolean(checkedT[item.code])}
                  onChange={(e) =>
                    setCheckedT((prev) => ({ ...prev, [item.code]: e.target.checked }))
                  }
                />
                <div>
                  <strong style={{ color: '#0e2240' }}>
                    [{item.code}] {item.topic}
                  </strong>
                  <div style={{ color: '#556171', marginTop: 2 }}>{item.question}</div>
                </div>
              </label>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-nav no-print">
        <button className="btn" onClick={onPrev}>
          ← Adım 4: Üniversiteler &amp; Bölümler
        </button>
        <button className="btn btn-primary" onClick={onNext}>
          <CheckCircle2 size={15} /> Adım 6: Yan Yana Senaryo Kıyas &amp; PDF Rapor →
        </button>
      </div>
    </div>
  );
};
