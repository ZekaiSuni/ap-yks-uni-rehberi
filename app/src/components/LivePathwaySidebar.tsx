import React, { useState } from 'react';
import { CheckCircle2, AlertTriangle, XCircle, ChevronDown, ChevronUp, Compass } from 'lucide-react';
import { EvaluationContext, PathwayEvaluation, RegionId } from '../types/domain';

interface LivePathwaySidebarProps {
  evaluations: PathwayEvaluation[];
  ctx: EvaluationContext;
  activeStep: number;
}

const REGION_LABELS: Record<RegionId, string> = {
  EU: 'Kıta Avrupası',
  TR: 'Türkiye (YKS)',
  UK: 'İngiltere',
  US: 'ABD',
};

export const LivePathwaySidebar: React.FC<LivePathwaySidebarProps> = ({
  evaluations,
  ctx,
  activeStep,
}) => {
  const [regionFilter, setRegionFilter] = useState<'ALL' | RegionId>('ALL');
  const [filterStatus, setFilterStatus] = useState<'all' | 'open' | 'conditional' | 'eliminated'>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    eu_italy_public: true,
    eu_germany_free_en: true,
    eu_switzerland_eth_epfl: false,
    eu_netherlands_3tu: false,
    tr_yks_top_public_foundation: false,
    uk_top_imperial_oxbridge_ucl: false,
  });

  const byRegion =
    regionFilter === 'ALL'
      ? evaluations
      : evaluations.filter((e) => e.pathway.region === regionFilter);

  const openCount = byRegion.filter((e) => e.status === 'open').length;
  const condCount = byRegion.filter((e) => e.status === 'conditional').length;
  const elimCount = byRegion.filter((e) => e.status === 'eliminated').length;

  const filtered =
    filterStatus === 'all'
      ? byRegion
      : byRegion.filter((e) => e.status === filterStatus);

  const euCount = evaluations.filter((e) => e.pathway.region === 'EU').length;
  const trCount = evaluations.filter((e) => e.pathway.region === 'TR').length;
  const ukCount = evaluations.filter((e) => e.pathway.region === 'UK').length;
  const usCount = evaluations.filter((e) => e.pathway.region === 'US').length;

  const toggle = (id: string) =>
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <aside className="sticky-sidebar">
      <div className="card" style={{ padding: 16 }}>
        <div className="card-header" style={{ marginBottom: 10 }}>
          <div>
            <h3 className="card-title" style={{ fontSize: 17, display: 'flex', alignItems: 'center', gap: 7 }}>
              <Compass size={18} color="#b58d3d" />
              Canlı Üniversite Kapıları &amp; Elenenler ({evaluations.length} Ülke/Yol)
            </h3>
            <p className="card-desc">
              Adım {activeStep}’teki her seçiminiz İtalya, Almanya, Avusturya, Macaristan, İspanya, Belçika, İsviçre, Hollanda, Fransa, İskandinavya, TR, UK ve ABD’yi anlık yeniden hesaplar.
            </p>
          </div>
        </div>

        {/* Çekirdek AP Özeti */}
        <div
          style={{
            background: '#f6f4ef',
            border: '1px solid #e2ddd2',
            borderRadius: 8,
            padding: '8px 10px',
            marginBottom: 10,
            fontSize: 12,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, color: '#0e2240' }}>
            <span>Çekirdek AP (UK/NL Sayılan)</span>
            <span>L11 Sonu: {ctx.totalCoreApByL11} • L12 Sonu: {ctx.totalCoreApByL12}</span>
          </div>
          <div style={{ color: '#556171', marginTop: 2, fontSize: 11.5 }}>
            AP Seminar / AP Research bu sayaca dahil edilmez (Imperial, UCL ve 3TU kuralı).
          </div>
        </div>

        {/* Bölge Sekmeleri */}
        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginBottom: 8 }}>
          <button
            className={`dept-tab ${regionFilter === 'ALL' ? 'active' : ''}`}
            onClick={() => setRegionFilter('ALL')}
          >
            Tümü ({evaluations.length})
          </button>
          <button
            className={`dept-tab ${regionFilter === 'EU' ? 'active' : ''}`}
            onClick={() => setRegionFilter('EU')}
          >
            Avrupa ({euCount})
          </button>
          <button
            className={`dept-tab ${regionFilter === 'TR' ? 'active' : ''}`}
            onClick={() => setRegionFilter('TR')}
          >
            TR ({trCount})
          </button>
          <button
            className={`dept-tab ${regionFilter === 'UK' ? 'active' : ''}`}
            onClick={() => setRegionFilter('UK')}
          >
            UK ({ukCount})
          </button>
          <button
            className={`dept-tab ${regionFilter === 'US' ? 'active' : ''}`}
            onClick={() => setRegionFilter('US')}
          >
            ABD ({usCount})
          </button>
        </div>

        {/* Durum Filtreleri */}
        <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap', marginBottom: 12 }}>
          <button
            className={`dept-tab ${filterStatus === 'all' ? 'active' : ''}`}
            onClick={() => setFilterStatus('all')}
          >
            Hepsi ({byRegion.length})
          </button>
          <button
            className={`dept-tab ${filterStatus === 'open' ? 'active' : ''}`}
            onClick={() => setFilterStatus('open')}
          >
            Açık ({openCount})
          </button>
          <button
            className={`dept-tab ${filterStatus === 'conditional' ? 'active' : ''}`}
            onClick={() => setFilterStatus('conditional')}
          >
            Şartlı ({condCount})
          </button>
          <button
            className={`dept-tab ${filterStatus === 'eliminated' ? 'active' : ''}`}
            onClick={() => setFilterStatus('eliminated')}
          >
            Elenen ({elimCount})
          </button>
        </div>

        {/* Yollar Listesi */}
        {filtered.map((ev) => {
          const isOpen = expandedIds[ev.pathway.id] ?? false;
          const badgeClass =
            ev.status === 'open'
              ? 'badge-open'
              : ev.status === 'conditional'
              ? 'badge-cond'
              : 'badge-elim';
          const statusLabel =
            ev.status === 'open'
              ? 'AÇIK'
              : ev.status === 'conditional'
              ? 'ŞARTLI / KÖPRÜ'
              : ev.eliminatedAtStep
              ? `ELENDİ (Adım ${ev.eliminatedAtStep})`
              : 'ELENDİ';

          return (
            <div key={ev.pathway.id} className={`pathway-card status-${ev.status}`}>
              <div
                className="pathway-top"
                style={{ cursor: 'pointer' }}
                onClick={() => toggle(ev.pathway.id)}
              >
                <div style={{ flex: 1 }}>
                  <div className="pathway-country">
                    {REGION_LABELS[ev.pathway.region]} • {ev.pathway.country}
                  </div>
                  <div className="pathway-name">{ev.pathway.title}</div>
                  <div style={{ fontSize: 11.5, color: '#6b7280', marginTop: 2 }}>
                    <strong>Harç:</strong> {ev.pathway.tuitionLabel}
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                  <span className={`badge ${badgeClass}`}>
                    {ev.status === 'open' && <CheckCircle2 size={11} />}
                    {ev.status === 'conditional' && <AlertTriangle size={11} />}
                    {ev.status === 'eliminated' && <XCircle size={11} />}
                    {statusLabel}
                  </span>
                  {isOpen ? <ChevronUp size={15} color="#556171" /> : <ChevronDown size={15} color="#556171" />}
                </div>
              </div>

              <div
                className="pathway-headline"
                style={{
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

              {isOpen && (
                <div className="pathway-details">
                  {ev.reasons.length > 0 && (
                    <>
                      <strong style={{ color: '#0e2240' }}>Neden bu durumda?</strong>
                      <ul>
                        {ev.reasons.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  {ev.advantages.length > 0 && (
                    <>
                      <strong style={{ color: 'var(--open-fg)' }}>Avantajlar:</strong>
                      <ul>
                        {ev.advantages.map((a, i) => (
                          <li key={i}>{a}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  {ev.risks.length > 0 && (
                    <>
                      <strong style={{ color: 'var(--elim-fg)' }}>Riskler / Dikkat:</strong>
                      <ul>
                        {ev.risks.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  {ev.bridgeActions.length > 0 && (
                    <>
                      <strong style={{ color: 'var(--info-fg)' }}>Köprü / Aksiyon:</strong>
                      <ul>
                        {ev.bridgeActions.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  <div style={{ marginTop: 6, paddingTop: 6, borderTop: '1px solid #eee', fontSize: 11 }}>
                    <strong>Örnek Programlar:</strong> {ev.pathway.examplePrograms.join(' • ')}
                    <br />
                    <span style={{ color: '#848e9c' }}>Kaynak: {ev.pathway.sourceNote}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </aside>
  );
};
