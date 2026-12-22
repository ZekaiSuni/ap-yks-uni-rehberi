import React from 'react';
import { ExternalLink, Globe2, Layers } from 'lucide-react';
import { RegionId, RegionPriority, StudentProfile } from '../types/domain';
import { TRACKS } from '../data/tracks';
import { COMMUNITY_CONFIG } from '../config/community';

interface Step2TargetsProps {
  profile: StudentProfile;
  onChange: (next: StudentProfile) => void;
  onPrev: () => void;
  onNext: () => void;
}

const REGION_META: Array<{ id: RegionId; name: string; desc: string }> = [
  {
    id: 'EU',
    name: 'Kıta Avrupası (39 Doğrulanmış Üniversite — STEM, Tıp, EA, Sözel & Sanat)',
    desc: 'İtalya (PoliMi, PoliTo, Sapienza, Bologna, Padova, Bocconi, UniMi, Pavia), Almanya (TUM, RWTH, KIT, Saarland, LMU, Heidelberg, FU Berlin), İsviçre (ETH, EPFL, HSG, UZH), Hollanda (TU Delft, TU/e, Twente, EUR, UvA, Leiden), Fransa (Polytechnique, Sciences Po, PSL, Paris-Saclay, Sorbonne), İrlanda (TCD), Belçika, İspanya & İskandinavya.',
  },
  {
    id: 'TR',
    name: 'Türkiye (10 Doğrulanmış Üniversite — YKS SAY / EA / SÖZ)',
    desc: 'İTÜ, ODTÜ, Boğaziçi, Koç, Sabancı, Bilkent, Galatasaray, Hacettepe, İstanbul-Cerrahpaşa ve MSGSÜ. Aynı zamanda Almanya ve İtalya başvuruları için temel anahtar.',
  },
  {
    id: 'UK',
    name: 'İngiltere (18 Doğrulanmış Üniversite — STEM, Tıp/UCAT, Hukuk/LNAT, Ekonomi & Sanat)',
    desc: 'Oxford, Cambridge, Imperial, UCL, LSE, KCL, Edinburgh, Manchester, Warwick, Bristol, Durham, UAL, Birmingham, Glasgow, Leeds, Southampton, Sheffield ve Nottingham.',
  },
  {
    id: 'US',
    name: 'ABD (28 Doğrulanmış Üniversite — Ivy, MIT/Stanford/Caltech, Eyalet & Sanat)',
    desc: 'Uluslararası Need-Blind: MIT, Harvard, Yale, Princeton, Brown, Dartmouth. Need-Aware & önde gelen özel/eyalet: Stanford, UChicago, NYU, Duke, Northwestern, UC Berkeley, UCLA, UCSD, Caltech, UMich, UIUC, UT Austin, UW, CMU, RISD, JHU, Cornell, UPenn, Columbia, BU, Penn State ve Purdue.',
  },
];

export const Step2Targets: React.FC<Step2TargetsProps> = ({
  profile,
  onChange,
  onPrev,
  onNext,
}) => {
  const toggleTrack = (id: string) => {
    const exists = profile.selectedTrackIds.includes(id);
    const nextIds = exists
      ? profile.selectedTrackIds.filter((x) => x !== id)
      : [...profile.selectedTrackIds, id];
    onChange({ ...profile, selectedTrackIds: nextIds });
  };

  const setRegionPriority = (region: RegionId, prio: RegionPriority) => {
    onChange({
      ...profile,
      regionPriorities: { ...profile.regionPriorities, [region]: prio },
    });
  };

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Globe2 size={20} color="#9a311e" />
              Adım 2 — Alanlar ve Ülke Seçimi (Hedef Ülke Öncelikleri)
            </h2>
            <p className="card-desc">
              Bir bölgeyi “Kapsam Dışı” yaptığınız anda üst sayaçlar ve <strong>Adım 4: Üniversiteler &amp; Bölümler</strong> ekranındaki tüm programlar canlı güncellenir.
            </p>
          </div>
          {profile.budget !== 'tr_only' ? (
            <button
              className="btn btn-sm"
              onClick={() => onChange({ ...profile, budget: 'tr_only' })}
            >
              Yalnızca Türkiye (YKS) Modu
            </button>
          ) : (
            <button
              className="btn btn-gold btn-sm"
              onClick={() => onChange({ ...profile, budget: 'moderate' })}
            >
              Yurtdışını da Dahil Et
            </button>
          )}
        </div>

        <div className="form-grid">
          {REGION_META.map((r) => (
            <div
              key={r.id}
              style={{
                border: '1px solid var(--border-color)',
                borderRadius: 10,
                padding: 13,
                background:
                  profile.regionPriorities[r.id] === 'excluded'
                    ? '#faf7f7'
                    : profile.regionPriorities[r.id] === 'primary'
                    ? '#f5f8fc'
                    : '#ffffff',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6, marginBottom: 6 }}>
                <strong style={{ color: '#0e2240', fontSize: 14 }}>{r.name}</strong>
                <span
                  className={`badge ${
                    profile.regionPriorities[r.id] === 'primary'
                      ? 'badge-open'
                      : profile.regionPriorities[r.id] === 'excluded'
                      ? 'badge-elim'
                      : 'badge-cond'
                  }`}
                >
                  {profile.regionPriorities[r.id] === 'primary' && '1. Kademe'}
                  {profile.regionPriorities[r.id] === 'conditional' && '2. Kademe'}
                  {profile.regionPriorities[r.id] === 'exceptional' && '3. Kademe'}
                  {profile.regionPriorities[r.id] === 'excluded' && 'Kapsam Dışı'}
                </span>
              </div>
              <p style={{ fontSize: 12, color: '#556171', margin: '0 0 10px' }}>{r.desc}</p>
              <select
                aria-label={`${r.name} öncelik seçimi`}
                style={{ width: '100%', padding: '7px 9px', borderRadius: 7, border: '1px solid #cfc7b8', fontSize: 13 }}
                value={profile.regionPriorities[r.id]}
                onChange={(e) => setRegionPriority(r.id, e.target.value as RegionPriority)}
              >
                <option value="primary">1. Kademe — Ana Hedef</option>
                <option value="conditional">2. Kademe — Özel Koşullarda</option>
                <option value="exceptional">3. Kademe — Çok Özel Burs / Davet</option>
                <option value="excluded">Kapsam Dışı (Ele)</option>
              </select>
            </div>
          ))}
        </div>
      </div>

      {/* 10 Genel Akademik Alan */}
      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Layers size={19} color="#b58d3d" />
              Akademik İlgi Alanları (10 Alan: SAY • Tıp • EA • SÖZ / Sanat)
            </h3>
            <p className="card-desc">
              Seçtiğiniz alanlar <strong>Adım 5 YKS Açık Analizi</strong> tablosundaki puan türlerini (SAY / EA / SÖZ) otomatik belirler.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <button
              className="btn btn-sm"
              onClick={() => onChange({ ...profile, selectedTrackIds: TRACKS.map((t) => t.id) })}
            >
              Tümünü Seç
            </button>
            <button
              className="btn btn-sm"
              onClick={() => onChange({ ...profile, selectedTrackIds: [] })}
            >
              Temizle
            </button>
          </div>
        </div>

        <div className="form-grid-2">
          {TRACKS.map((t) => {
            const checked = profile.selectedTrackIds.includes(t.id);
            return (
              <label
                key={t.id}
                className={`check-card ${checked ? 'checked' : ''}`}
                style={{ padding: 12 }}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleTrack(t.id)}
                />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 }}>
                    <strong style={{ color: '#0e2240', fontSize: 13.5 }}>{t.name}</strong>
                    <span className={`badge ${t.yksScoreType === 'SAY' ? 'badge-info' : t.yksScoreType === 'EA' ? 'badge-cond' : 'badge-gold'}`}>
                      YKS: {t.yksScoreType}
                    </span>
                  </div>
                  <p style={{ margin: '4px 0 6px', fontSize: 12, color: '#475569' }}>{t.description}</p>
                  <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                    {t.exampleCareers.map((c) => (
                      <span key={c} className="badge badge-muted">{c}</span>
                    ))}
                  </div>
                </div>
              </label>
            );
          })}
        </div>

        <div
          style={{
            marginTop: 14,
            padding: 12,
            borderRadius: 8,
            background: '#f6f4ef',
            border: '1px dashed #cfc7b8',
            fontSize: 12,
            color: '#556171',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 10,
            flexWrap: 'wrap',
          }}
        >
          <div>
            <strong>Topluluk Katkısına Açık:</strong> Yeni bir üniversite veya bölüm eklemek için tek satır kod yazmadan <code>data/community_pathways.json</code> dosyasına kayıt ekleyebilirsiniz.
          </div>
          <a
            href={COMMUNITY_CONFIG.getContributingUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-sm"
          >
            <ExternalLink size={12} /> Katkı Rehberi
          </a>
        </div>

        <div className="footer-nav">
          <button className="btn" onClick={onPrev}>
            ← Adım 1: Profil
          </button>
          <button className="btn btn-primary" onClick={onNext}>
            Adım 3: L11–L12 Canlı Ders Stüdyosu →
          </button>
        </div>
      </div>
    </div>
  );
};
