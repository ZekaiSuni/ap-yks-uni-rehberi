import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileCheck2,
  LayoutGrid,
  Search,
  Star,
  Table2,
  XCircle,
} from 'lucide-react';
import { COMMUNITY_CONFIG } from '../config/community';
import { EvaluationContext, PathwayEvaluation, RegionId } from '../types/domain';
import {
  DOSSIER_FIELD_META,
  DOSSIER_FIELD_ORDER,
  UniversityDossier,
} from '../types/dossier';
import { TRACKS } from '../data/tracks';
import {
  DOSSIER_PROGRESS,
  VERIFIED_DOSSIERS,
  VERIFIED_DOSSIERS_BY_ID,
} from '../data/verifiedDossiers.generated';
import { UniversityDossierModal } from './UniversityDossierModal';

interface Step4UniversitiesProps {
  evaluations: PathwayEvaluation[];
  ctx: EvaluationContext;
  shortlistIds: string[];
  onToggleShortlist: (id: string) => void;
  onPrev: () => void;
  onNext: () => void;
}

const REGION_LABELS: Record<RegionId, string> = {
  EU: 'Kıta Avrupası',
  TR: 'Türkiye',
  UK: 'İngiltere',
  US: 'ABD',
};

const COUNTRY_SHORT: Record<string, string> = {
  İtalya: 'IT',
  Almanya: 'DE',
  İsviçre: 'CH',
  Hollanda: 'NL',
  Fransa: 'FR',
  Belçika: 'BE',
  İspanya: 'ES',
  İngiltere: 'UK',
  Türkiye: 'TR',
  ABD: 'US',
  Finlandiya: 'FI',
  İsveç: 'SE',
};

export const Step4Universities: React.FC<Step4UniversitiesProps> = ({
  evaluations,
  ctx,
  shortlistIds,
  onToggleShortlist,
  onPrev,
  onNext,
}) => {
  const [regionFilter, setRegionFilter] = useState<'ALL' | RegionId>('ALL');
  const [trackFilter, setTrackFilter] = useState<string>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'open' | 'conditional' | 'eliminated'>('ALL');
  const [budgetFilter, setBudgetFilter] = useState<'ALL' | 'free_low' | 'moderate' | 'high'>('ALL');
  const [onlyShortlist, setOnlyShortlist] = useState(false);
  const [viewMode, setViewMode] = useState<'cards' | 'table' | 'dossiers'>('cards');
  const [search, setSearch] = useState('');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const [activeDossier, setActiveDossier] = useState<UniversityDossier | null>(null);
  const [showPendingQueue, setShowPendingQueue] = useState(false);

  const toggleExpand = (id: string) =>
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return evaluations
      .filter((ev) => (regionFilter === 'ALL' ? true : ev.pathway.region === regionFilter))
      .filter((ev) =>
        trackFilter === 'ALL' ? true : ev.pathway.relevantTrackIds.includes(trackFilter)
      )
      .filter((ev) => (statusFilter === 'ALL' ? true : ev.status === statusFilter))
      .filter((ev) => {
        if (budgetFilter === 'ALL') return true;
        if (budgetFilter === 'free_low') {
          return ev.pathway.tuitionBand === 'free' || ev.pathway.tuitionBand === 'low_scholarship';
        }
        if (budgetFilter === 'moderate') return ev.pathway.tuitionBand === 'moderate';
        return (
          ev.pathway.tuitionBand === 'high_self_funded' ||
          ev.pathway.tuitionBand === 'high_need_blind'
        );
      })
      .filter((ev) => (onlyShortlist ? shortlistIds.includes(ev.pathway.id) : true))
      .filter((ev) => {
        if (!q) return true;
        return (
          ev.pathway.university.toLowerCase().includes(q) ||
          ev.pathway.program.toLowerCase().includes(q) ||
          ev.pathway.country.toLowerCase().includes(q) ||
          ev.headline.toLowerCase().includes(q)
        );
      });
  }, [evaluations, regionFilter, trackFilter, statusFilter, budgetFilter, onlyShortlist, shortlistIds, search]);

  const counts = useMemo(() => {
    return {
      total: evaluations.length,
      eu: evaluations.filter((e) => e.pathway.region === 'EU').length,
      tr: evaluations.filter((e) => e.pathway.region === 'TR').length,
      uk: evaluations.filter((e) => e.pathway.region === 'UK').length,
      us: evaluations.filter((e) => e.pathway.region === 'US').length,
      open: filtered.filter((e) => e.status === 'open').length,
      cond: filtered.filter((e) => e.status === 'conditional').length,
      elim: filtered.filter((e) => e.status === 'eliminated').length,
    };
  }, [evaluations, filtered]);

  return (
    <div>
      {/* Üst Filtre ve Kontrol Kartı */}
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Award size={20} color="#b58d3d" />
              Adım 4 — QS 2026 İlk 300 Üniversiteler &amp; Bölümler Canlı Matrisi ({evaluations.length} Program)
            </h2>
            <p className="card-desc">
              Sayıyı şişirmeden yalnızca <strong>QS 2026 Dünya İlk 300</strong> (Avrupa, UK, ABD) ve <strong>QS Mühendislik İlk 300</strong> (Türkiye zirve 6) içindeki seçkin üniversite-bölümler. Her kart seçtiğiniz L11–L12 dersleriyle canlı <strong>✓ / ✗</strong> eşleşmesini gösterir.
            </p>
          </div>
          <div style={{ display: 'flex', gap: 6, flexShrink: 0, flexWrap: 'wrap' }}>
            <button
              className={`btn btn-sm ${viewMode === 'cards' ? 'btn-primary' : ''}`}
              onClick={() => setViewMode('cards')}
            >
              <LayoutGrid size={14} /> Kart Görünümü
            </button>
            <button
              className={`btn btn-sm ${viewMode === 'table' ? 'btn-primary' : ''}`}
              onClick={() => setViewMode('table')}
            >
              <Table2 size={14} /> Kompakt Tablo
            </button>
            <button
              className={`btn btn-sm ${viewMode === 'dossiers' ? 'btn-gold' : ''}`}
              onClick={() => setViewMode('dossiers')}
              style={
                viewMode !== 'dossiers'
                  ? { borderColor: '#136841', color: '#136841', background: '#ecf8f1' }
                  : undefined
              }
            >
              <FileCheck2 size={14} /> Resmi Dosyalar ({DOSSIER_PROGRESS.verifiedCount}/{DOSSIER_PROGRESS.totalPlanned})
            </button>
          </div>
        </div>

        {/* Çekirdek AP & Özet Bilgi Şeridi */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 10,
            padding: '10px 14px',
            borderRadius: 10,
            background: '#f6f4ef',
            border: '1px solid #e2ddd2',
            marginBottom: 14,
            fontSize: 12.5,
          }}
        >
          <div>
            <strong style={{ color: '#0e2240' }}>Aktif Ders Planınızdan Çekirdek AP (UK/NL):</strong>{' '}
            L11 Sonu <strong>{ctx.totalCoreApByL11}</strong> • L12 Sonu <strong>{ctx.totalCoreApByL12}</strong>{' '}
            <span style={{ color: '#556171' }}>(AP Seminer/Araştırma hariç)</span>
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <span className="badge badge-open">Görünen Açık: {counts.open}</span>
            <span className="badge badge-cond">Şartlı: {counts.cond}</span>
            <span className="badge badge-elim">Elendi: {counts.elim}</span>
            <span className="badge badge-gold">★ Kısa Listem: {shortlistIds.length}</span>
          </div>
        </div>

        {/* Filtre Satırı 1: Bölge + Kısa Liste + Arama */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 10 }}>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <button className={`dept-tab ${regionFilter === 'ALL' ? 'active' : ''}`} onClick={() => setRegionFilter('ALL')}>
              Tümü ({counts.total})
            </button>
            <button className={`dept-tab ${regionFilter === 'EU' ? 'active' : ''}`} onClick={() => setRegionFilter('EU')}>
              Kıta Avrupası ({counts.eu})
            </button>
            <button className={`dept-tab ${regionFilter === 'TR' ? 'active' : ''}`} onClick={() => setRegionFilter('TR')}>
              Türkiye ({counts.tr})
            </button>
            <button className={`dept-tab ${regionFilter === 'UK' ? 'active' : ''}`} onClick={() => setRegionFilter('UK')}>
              İngiltere ({counts.uk})
            </button>
            <button className={`dept-tab ${regionFilter === 'US' ? 'active' : ''}`} onClick={() => setRegionFilter('US')}>
              ABD ({counts.us})
            </button>
            <button
              className={`dept-tab ${onlyShortlist ? 'active' : ''}`}
              onClick={() => setOnlyShortlist((v) => !v)}
              style={onlyShortlist ? { background: '#b58d3d', borderColor: '#b58d3d' } : undefined}
            >
              ★ Sadece Kısa Listem ({shortlistIds.length})
            </button>
          </div>

          <div style={{ position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: 10, top: 9, color: '#777' }} />
            <input
              type="text"
              placeholder="Üniversite, bölüm veya ülke ara…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ padding: '6px 12px 6px 30px', borderRadius: 999, border: '1px solid #cfc7b8', fontSize: 12.5, width: 250 }}
            />
          </div>
        </div>

        {/* Filtre Satırı 2: Alan, Maliyet, Durum */}
        <div className="form-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))' }}>
          <div className="field">
            <label>Bölüm / Alan Kümesi</label>
            <select value={trackFilter} onChange={(e) => setTrackFilter(e.target.value)}>
              <option value="ALL">Tüm Alanlar</option>
              {TRACKS.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.shortName}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label>Harç / Burs Katmanı</label>
            <select value={budgetFilter} onChange={(e) => setBudgetFilter(e.target.value as typeof budgetFilter)}>
              <option value="ALL">Tüm Bütçeler</option>
              <option value="free_low">Ücretsiz / Düşük Harç (≤ €7.000/yıl — TR, IT, DE [TUM], CH)</option>
              <option value="moderate">Orta Harç (€7.001 – €22.500/yıl — ES, BE, FI/SE, NL, FR)</option>
              <option value="high">Yüksek Harç / Need-Blind (&gt; €22.500/yıl — UK &amp; ABD)</option>
            </select>
          </div>

          <div className="field">
            <label>Kabul Durumu</label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}>
              <option value="ALL">Tüm Durumlar</option>
              <option value="open">Yalnızca Açık (Yeşil)</option>
              <option value="conditional">Yalnızca Şartlı / Köprü (Sarı)</option>
              <option value="eliminated">Yalnızca Elenen (Kırmızı)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Görünüm 3: Resmi 2027 Kayıt-Kabul Dosyaları (Derin İnceleme Merkezi) */}
      {viewMode === 'dossiers' ? (
        <div>
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
              <div>
                <h3 className="card-title" style={{ fontSize: 17, display: 'flex', alignItems: 'center', gap: 7 }}>
                  <FileCheck2 size={18} color="#136841" />
                  Resmi Üniversite Sitelerinden Doğrulanmış Derin Kabul Dosyaları ({DOSSIER_PROGRESS.verifiedCount} / {DOSSIER_PROGRESS.totalPlanned})
                </h3>
                <p className="card-desc">
                  Her yeni araştırma partisi <code>gelen_json/</code> klasörüne düştükçe otomatik doğrulanarak buraya eklenir. 5 alanın tamamına eşit ve sıfır halüsinasyon kuralıyla hazırlanır.
                </p>
              </div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                <span className="badge badge-open">İngiltere: {DOSSIER_PROGRESS.byRegion.UK.done}/{DOSSIER_PROGRESS.byRegion.UK.total}</span>
                <span className="badge badge-info">Kıta Avrupası: {DOSSIER_PROGRESS.byRegion.EU.done}/{DOSSIER_PROGRESS.byRegion.EU.total}</span>
                <span className="badge badge-muted">ABD: {DOSSIER_PROGRESS.byRegion.US.done}/{DOSSIER_PROGRESS.byRegion.US.total}</span>
              </div>
            </div>

            {/* İlerleme Çubuğu */}
            <div style={{ marginTop: 12, height: 8, borderRadius: 999, background: '#ece8df', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${Math.round((DOSSIER_PROGRESS.verifiedCount / Math.max(1, DOSSIER_PROGRESS.totalPlanned)) * 100)}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #136841, #b58d3d)',
                  transition: 'width 0.3s ease',
                }}
              />
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(430px, 1fr))',
              gap: 16,
              marginBottom: 16,
            }}
          >
            {VERIFIED_DOSSIERS.filter((d) =>
              regionFilter === 'ALL' ? true : d.region === regionFilter
            )
              .filter((d) => {
                const q = search.trim().toLowerCase();
                if (!q) return true;
                return (
                  d.university_name.toLowerCase().includes(q) ||
                  d.country.toLowerCase().includes(q) ||
                  d.programs.some((pr) => pr.name.toLowerCase().includes(q))
                );
              })
              .map((d) => (
                <div
                  key={d.id}
                  className="card"
                  style={{
                    marginBottom: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    borderTop: '3px solid #136841',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                      <div>
                        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginBottom: 4 }}>
                          <span className="badge badge-open">
                            <CheckCircle2 size={11} /> Resmi 2027 ({d.verified_date})
                          </span>
                          {d.qs_2026_overall && (
                            <span className="badge badge-gold">{d.qs_2026_overall.split('(')[0].trim()}</span>
                          )}
                          <span className="badge badge-muted">{d.country}</span>
                        </div>
                        <div style={{ fontSize: 17, fontWeight: 700, color: '#0e2240', fontFamily: 'Newsreader, serif' }}>
                          {d.university_name}
                        </div>
                      </div>
                      <span className="badge badge-info">
                        {
                          d.programs.filter(
                            (pr) =>
                              pr.degree_type !== null &&
                              !pr.name.toLowerCase().includes('lisans yok')
                          ).length
                        }{' '}
                        Bölüm
                      </span>
                    </div>

                    {/* 5 Eşit Alan Kapsam Rozetleri */}
                    <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', margin: '10px 0' }}>
                      {DOSSIER_FIELD_ORDER.map((cat) => {
                        const progs = d.programs.filter((pr) => pr.field_category === cat);
                        const realProgs = progs.filter(
                          (pr) =>
                            pr.degree_type !== null &&
                            !pr.name.toLowerCase().includes('lisans yok')
                        );
                        const fitText = d.fit_by_field[cat];
                        const isFallbackOnly =
                          realProgs.length > 0 &&
                          realProgs.every((pr) => pr.name.toUpperCase().includes('DEĞİL'));
                        const hasDirect =
                          realProgs.length > 0 && fitText !== null && !isFallbackOnly;
                        return (
                          <span
                            key={cat}
                            className={`badge ${
                              hasDirect
                                ? 'badge-open'
                                : isFallbackOnly
                                ? 'badge-cond'
                                : 'badge-muted'
                            }`}
                            title={fitText || DOSSIER_FIELD_META[cat].label}
                          >
                            {hasDirect ? '✓' : isFallbackOnly ? '~' : '—'} {DOSSIER_FIELD_META[cat].shortLabel}
                            {isFallbackOnly ? ' (Yakın Alt.)' : ''}
                          </span>
                        );
                      })}
                    </div>

                    <div style={{ fontSize: 12, color: '#334155', background: '#f6f4ef', padding: '9px 11px', borderRadius: 8 }}>
                      <div><strong>AP / Diploma:</strong> {d.ap_requirements.min_ap_count}</div>
                      <div style={{ marginTop: 3 }}><strong>Harç (Non-EU):</strong> {d.costs_and_scholarships.annual_tuition_non_eu}</div>
                      <div style={{ marginTop: 3 }}>
                        <strong>Burslar:</strong>{' '}
                        {d.costs_and_scholarships.scholarships_for_tr_citizens.length > 0
                          ? d.costs_and_scholarships.scholarships_for_tr_citizens.map((s) => s.name).join(', ')
                          : 'Belirtilmedi'}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
                    <span style={{ fontSize: 11.5, color: '#556171' }}>
                      {d.source_urls.length} canlı resmi link • {d.verification_gaps.length} şeffaf teyit notu
                    </span>
                    <button className="btn btn-primary btn-sm" onClick={() => setActiveDossier(d)}>
                      <FileCheck2 size={14} /> Tam Resmi Dosyayı Aç →
                    </button>
                  </div>
                </div>
              ))}
          </div>

          {/* Bekleyen Üniversite Kuyruğu */}
          <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <div>
                <strong style={{ color: '#0e2240', fontSize: 14 }}>
                  Araştırma Kuyruğundaki Bekleyen Üniversiteler ({DOSSIER_PROGRESS.totalPlanned - DOSSIER_PROGRESS.verifiedCount})
                </strong>
                <div style={{ fontSize: 12, color: '#556171' }}>
                  Sıradaki parti:{' '}
                  {DOSSIER_PROGRESS.queue
                    .filter((q) => q.status !== 'done')
                    .slice(0, 3)
                    .map((q) => q.name)
                    .join(', ') || 'Tamamlandı!'}
                </div>
              </div>
              <button className="btn btn-sm" onClick={() => setShowPendingQueue((v) => !v)}>
                {showPendingQueue ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                {showPendingQueue ? 'Kuyruğu Gizle' : '37 Okulluk Kuyruğu Göster'}
              </button>
            </div>
            {showPendingQueue && (
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 12 }}>
                {DOSSIER_PROGRESS.queue.map((q) => (
                  <span
                    key={q.id}
                    className={`badge ${q.status === 'done' ? 'badge-open' : 'badge-muted'}`}
                  >
                    #{q.order} {q.name} ({q.country}) {q.status === 'done' ? '✓' : '…'}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : viewMode === 'cards' ? (
        <div className="bp-list">
          {filtered.map((ev, index) => {
            const p = ev.pathway;
            const starred = shortlistIds.includes(p.id);
            const expanded = Boolean(expandedIds[p.id]);
            const dossier = p.dossierId ? VERIFIED_DOSSIERS_BY_ID[p.dossierId] : undefined;
            const badgeClass =
              ev.status === 'open'
                ? 'badge-open'
                : ev.status === 'conditional'
                ? 'badge-cond'
                : 'badge-elim';
            const statusText =
              ev.status === 'open'
                ? 'AÇIK'
                : ev.status === 'conditional'
                ? 'ŞARTLI / KÖPRÜ'
                : ev.eliminatedAtStep
                ? `ELENDİ (ADIM ${ev.eliminatedAtStep})`
                : 'ELENDİ';
            const countryCode = COUNTRY_SHORT[p.country] ?? p.region;
            const gateNum = String(index + 1).padStart(2, '0');

            return (
              <article key={p.id} className={`bp-card status-${ev.status}`}>
                {/* Sol Dikey Bölge & Durum Şeridi */}
                <div className={`bp-spine status-${ev.status}`}>
                  <span className="bp-spine-code">
                    {p.region} • {countryCode}
                  </span>
                  <span className="bp-spine-num">{gateNum}</span>
                </div>

                {/* Orta Ana Panel: Akademik Eşleşme & Sınavlar */}
                <div className="bp-main">
                  <div className="bp-meta-row">
                    <span className={`badge ${badgeClass}`}>
                      {ev.status === 'open' && <CheckCircle2 size={11} />}
                      {ev.status === 'conditional' && <AlertTriangle size={11} />}
                      {ev.status === 'eliminated' && <XCircle size={11} />}
                      {statusText}
                    </span>
                    <span className="badge badge-gold">{p.qsRankLabel}</span>
                    <span className="badge badge-muted">
                      {REGION_LABELS[p.region]} • {p.country}
                    </span>
                    <span className="badge badge-muted">{p.degreeDuration}</span>
                    {p.verificationStatus === 'community_starter' && (
                      <span
                        className="badge badge-cond"
                        title="Topluluk JSON dosyasından üretilen başlangıç kartı — resmi dosya katkısına açıktır"
                      >
                        Topluluk Başlangıç Kartı
                      </span>
                    )}
                    {dossier && (
                      <span
                        className="badge badge-muted"
                        title="Resmi siteden son kontrol tarihi — başvuru öncesi yeniden kontrol edilmelidir"
                      >
                        Doğrulandı: {dossier.verified_date}
                      </span>
                    )}
                  </div>

                  <div className="bp-uni-name">{p.university}</div>
                  <div className="bp-prog-name">{p.program}</div>

                  {/* Özet Durum Cümlesi */}
                  <div
                    className="pathway-headline"
                    style={{
                      marginTop: 7,
                      color:
                        ev.status === 'open'
                          ? 'var(--open-fg)'
                          : ev.status === 'conditional'
                          ? 'var(--cond-fg)'
                          : 'var(--elim-fg)',
                    }}
                  >
                    {ev.headline}
                  </div>

                  {/* Canlı RK Ders Eşleşme Rozetleri */}
                  <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', margin: '8px 0' }}>
                    {ev.courseMatches.map((m, idx) => (
                      <span
                        key={idx}
                        className={`badge ${m.met ? 'badge-open' : m.required ? 'badge-elim' : 'badge-cond'}`}
                      >
                        {m.met ? '✓' : '✗'} {m.label}
                      </span>
                    ))}
                  </div>

                  {/* Sınavlar Özeti */}
                  <div className="bp-exams-box">
                    <span className="bp-field-label">SINAV &amp; KABUL KOŞULLARI</span>
                    <div className="bp-field-val">{p.requiredExams.join(' • ')}</div>
                  </div>

                  {/* Açılır Detay (Avantaj, Risk, Köprü) */}
                  {expanded && (
                    <div className="pathway-details">
                      {ev.reasons.length > 0 && (
                        <>
                          <strong className="detail-heading">Değerlendirme Gerekçesi:</strong>
                          <ul>{ev.reasons.map((r, i) => <li key={i}>{r}</li>)}</ul>
                        </>
                      )}
                      {ev.advantages.length > 0 && (
                        <>
                          <strong style={{ color: 'var(--open-fg)' }}>Avantajlar:</strong>
                          <ul>{ev.advantages.map((a, i) => <li key={i}>{a}</li>)}</ul>
                        </>
                      )}
                      {ev.risks.length > 0 && (
                        <>
                          <strong style={{ color: 'var(--elim-fg)' }}>Riskler / Dikkat:</strong>
                          <ul>{ev.risks.map((r, i) => <li key={i}>{r}</li>)}</ul>
                        </>
                      )}
                      {ev.bridgeActions.length > 0 && (
                        <>
                          <strong style={{ color: 'var(--info-fg)' }}>Tersine Rehberlik / Köprü Aksiyonu:</strong>
                          <ul>{ev.bridgeActions.map((b, i) => <li key={i}>{b}</li>)}</ul>
                        </>
                      )}
                      <div className="bp-source-note">Kaynak: {p.sourceNote}</div>
                    </div>
                  )}
                </div>

                {/* Sağ Kesikli İşlevsel Koçan (Barkodsuz — Tamamen Takvim, Harç & Aksiyon Odaklı) */}
                <div className="bp-stub">
                  <div className="bp-stub-top">
                    <span className="bp-stub-kicker">
                      {p.region}-{gateNum} // ÖZET
                    </span>
                    <button
                      className={`btn btn-sm bp-star-btn ${starred ? 'is-starred' : ''}`}
                      onClick={() => onToggleShortlist(p.id)}
                      title="Kısa Listeme ekle / çıkar"
                    >
                      <Star size={12} fill={starred ? 'currentColor' : 'none'} />
                      {starred ? 'Kısa Listede' : 'Kısa Liste'}
                    </button>
                  </div>

                  <div className="bp-stub-metrics">
                    <div className="bp-metric-block">
                      <span className="bp-field-label">HARÇ &amp; BURS</span>
                      <div className="bp-metric-cost">{p.tuitionLabel}</div>
                    </div>
                    <div className="bp-metric-block">
                      <span className="bp-field-label">SON BAŞVURU TAKVİMİ</span>
                      <div className="bp-metric-deadline">{p.deadlineNote}</div>
                    </div>
                  </div>

                  <div className="bp-stub-actions">
                    {dossier ? (
                      <button
                        className="btn btn-gold btn-sm bp-action-full"
                        onClick={() => setActiveDossier(dossier)}
                      >
                        <FileCheck2 size={14} /> Resmi 2027 Dosyası ↗
                      </button>
                    ) : (
                      <div className="bp-pending-pill">
                        {p.region === 'TR'
                          ? 'YÖK Atlas Referans (TR Dosyası Planlı)'
                          : 'Resmi Dosya Araştırma Sırasında'}
                      </div>
                    )}
                    <button className="btn btn-sm bp-action-full" onClick={() => toggleExpand(p.id)}>
                      {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                      {expanded ? 'Detayları Gizle' : 'Avantaj, Risk & Köprü'}
                    </button>
                    <a
                      className="btn btn-sm bp-action-full"
                      href={COMMUNITY_CONFIG.buildIssueUrl(
                        `Veri güncelleme: ${p.university}`,
                        `Üniversite: ${p.university} (${p.country})\nProgram / Kart ID: ${p.id}\n\nDeğişen kural / harç / tarih:\n\nResmi kaynak bağlantısı (URL):`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${p.university} için veri güncelleme veya hata bildir`}
                    >
                      <ExternalLink size={12} /> Veri Güncelle / Bildir
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        /* Görünüm 2: Kompakt Karşılaştırma Tablosu */
        <div className="card" style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>★</th>
                <th>QS 2026</th>
                <th>Ülke &amp; Üniversite</th>
                <th>Bölüm</th>
                <th>Durum</th>
                <th>RK Ders Eşleşmesi</th>
                <th>Harç &amp; Burs</th>
                <th>Giriş Sınavı / Takvim</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((ev) => {
                const p = ev.pathway;
                const starred = shortlistIds.includes(p.id);
                return (
                  <tr key={p.id}>
                    <td>
                      <button
                        onClick={() => onToggleShortlist(p.id)}
                        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2 }}
                        title="Kısa Liste"
                      >
                        <Star size={15} color="#b58d3d" fill={starred ? '#b58d3d' : 'none'} />
                      </button>
                    </td>
                    <td><span className="badge badge-gold">{p.qsRankLabel}</span></td>
                    <td>
                      <strong>{p.university}</strong>
                      <div style={{ fontSize: 11.5, color: '#556171' }}>{p.country}</div>
                      {p.dossierId && VERIFIED_DOSSIERS_BY_ID[p.dossierId] && (
                        <button
                          className="btn btn-sm"
                          style={{
                            marginTop: 4,
                            padding: '2px 7px',
                            fontSize: 11,
                            background: '#ecf8f1',
                            borderColor: '#136841',
                            color: '#136841',
                          }}
                          onClick={() => setActiveDossier(VERIFIED_DOSSIERS_BY_ID[p.dossierId!])}
                        >
                          <FileCheck2 size={11} /> Resmi Dosya
                        </button>
                      )}
                    </td>
                    <td style={{ fontSize: 12.5 }}>{p.program}</td>
                    <td>
                      <span className={`badge ${ev.status === 'open' ? 'badge-open' : ev.status === 'conditional' ? 'badge-cond' : 'badge-elim'}`}>
                        {ev.status === 'open' ? 'Açık' : ev.status === 'conditional' ? 'Şartlı' : 'Elendi'}
                      </span>
                      <div style={{ fontSize: 11.5, color: '#556171', marginTop: 3 }}>{ev.headline}</div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                        {ev.courseMatches.map((m, i) => (
                          <span key={i} className={`badge ${m.met ? 'badge-open' : m.required ? 'badge-elim' : 'badge-cond'}`}>
                            {m.met ? '✓' : '✗'} {m.label}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td style={{ fontSize: 12 }}>{p.tuitionLabel}</td>
                    <td style={{ fontSize: 12 }}>
                      {p.requiredExams.join(' • ')}
                      <div style={{ color: '#556171', marginTop: 2 }}>{p.deadlineNote}</div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {viewMode !== 'dossiers' && filtered.length === 0 && (
        <div className="card" style={{ textAlign: 'center', color: '#556171', padding: 32 }}>
          Seçili filtrelere uyan üniversite-bölüm bulunamadı. Filtreleri sıfırlayarak tüm {evaluations.length} programı görebilirsiniz.
        </div>
      )}

      {activeDossier && (
        <UniversityDossierModal
          dossier={activeDossier}
          onClose={() => setActiveDossier(null)}
        />
      )}

      <div className="footer-nav no-print">
        <button className="btn" onClick={onPrev}>
          ← Adım 3: L11–L12 Ders Stüdyosu
        </button>
        <button className="btn btn-primary" onClick={onNext}>
          Adım 5: Risk, YKS Açıkları &amp; Sınav Takvimi →
        </button>
      </div>
    </div>
  );
};
