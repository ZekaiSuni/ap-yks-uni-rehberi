import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  ExternalLink,
  Search,
  Sparkles,
  Target,
  XCircle,
} from 'lucide-react';
import { RegionId, StudentProfile } from '../types/domain';
import {
  DOSSIER_FIELD_META,
  DOSSIER_FIELD_ORDER,
  DossierFieldCategory,
  UniversityDossier,
} from '../types/dossier';
import { VERIFIED_DOSSIERS, VERIFIED_DOSSIERS_BY_ID } from '../data/verifiedDossiers.generated';
import { getFieldQuickGuide, lookupUniversityField } from '../engine/reverseLookup';
import { UniversityDossierModal } from './UniversityDossierModal';

type QuickMode = 'explore' | 'by_field' | 'by_university';

interface QuickStartPanelProps {
  onStartExplore: () => void;
  onApplyFieldPlan: (profile: StudentProfile, presetId: string, goToStep: 3 | 4) => void;
  onOpenDossierById?: (dossierId: string) => void;
  isOpen: boolean;
  onToggleOpen: (open: boolean) => void;
}

const REGION_OPTIONS: Array<{ id: RegionId | 'ALL'; label: string }> = [
  { id: 'ALL', label: 'Tüm Bölgeler (95)' },
  { id: 'TR', label: 'Türkiye (10)' },
  { id: 'EU', label: 'Avrupa (39)' },
  { id: 'UK', label: 'İngiltere (18)' },
  { id: 'US', label: 'ABD (28)' },
];

const QUICK_EXAMPLES: Array<{
  label: string;
  mode: QuickMode;
  field: DossierFieldCategory;
  dossierId?: string;
  region?: RegionId | 'ALL';
}> = [
  { label: 'LSE • Hukuk', mode: 'by_university', field: 'law_ir_politics', dossierId: 'uk_lse' },
  { label: 'Sciences Po • Uİ', mode: 'by_university', field: 'law_ir_politics', dossierId: 'eu_sciencespo' },
  { label: 'Imperial • CS', mode: 'by_university', field: 'cs_software', dossierId: 'uk_imperial' },
  { label: 'Bocconi • Ekonomi', mode: 'by_university', field: 'econ_business_finance', dossierId: 'eu_bocconi' },
  { label: 'Tıp • Avrupa', mode: 'by_field', field: 'medicine_health', region: 'EU' },
  { label: 'RISD • Tasarım', mode: 'by_university', field: 'design_3d_modeling', dossierId: 'us_risd' },
];

function formatFlag(val: boolean | string | undefined): { text: string; color: string } {
  if (val === true || val === 'true') return { text: 'Evet', color: '#166534' };
  if (val === false || val === 'false') return { text: 'Hayır', color: '#991b1b' };
  if (!val) return { text: 'Belirtilmedi', color: '#64748b' };
  const s = String(val);
  if (s.toUpperCase().includes('UNVERIFIED')) return { text: 'Doğrulanmadı', color: '#92400e' };
  return { text: s.length > 48 ? `${s.slice(0, 48)}…` : s, color: '#334155' };
}

export const QuickStartPanel: React.FC<QuickStartPanelProps> = ({
  onStartExplore,
  onApplyFieldPlan,
  isOpen,
  onToggleOpen,
}) => {
  const [mode, setMode] = useState<QuickMode>('by_field');
  const [selectedField, setSelectedField] = useState<DossierFieldCategory>('medicine_health');
  const [selectedRegion, setSelectedRegion] = useState<RegionId | 'ALL'>('ALL');
  const [uniQuery, setUniQuery] = useState<string>('');
  const [selectedDossierId, setSelectedDossierId] = useState<string>('uk_lse');
  const [modalDossier, setModalDossier] = useState<UniversityDossier | null>(null);

  const sortedDossiers = useMemo(
    () => [...VERIFIED_DOSSIERS].sort((a, b) => a.university_name.localeCompare(b.university_name, 'tr')),
    []
  );

  const filteredDossiers = useMemo(() => {
    const q = uniQuery.trim().toLocaleLowerCase('tr');
    if (!q) return sortedDossiers;
    return sortedDossiers.filter(
      (d) =>
        d.university_name.toLocaleLowerCase('tr').includes(q) ||
        d.country.toLocaleLowerCase('tr').includes(q) ||
        d.official_domain.toLocaleLowerCase('tr').includes(q)
    );
  }, [sortedDossiers, uniQuery]);

  const fieldGuide = useMemo(
    () => getFieldQuickGuide(selectedField, selectedRegion),
    [selectedField, selectedRegion]
  );

  const activeDossier = VERIFIED_DOSSIERS_BY_ID[selectedDossierId] ?? sortedDossiers[0];
  const uniLookup = useMemo(
    () => lookupUniversityField(activeDossier, selectedField),
    [activeDossier, selectedField]
  );

  const handleExample = (ex: (typeof QUICK_EXAMPLES)[number]) => {
    setMode(ex.mode);
    setSelectedField(ex.field);
    if (ex.region) setSelectedRegion(ex.region);
    if (ex.dossierId) {
      setSelectedDossierId(ex.dossierId);
      setUniQuery('');
    }
    if (!isOpen) onToggleOpen(true);
  };

  if (!isOpen) {
    return (
      <div
        className="card no-print"
        style={{
          padding: '10px 16px',
          marginBottom: 14,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          flexWrap: 'wrap',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13 }}>
          <Sparkles size={16} color="var(--accent, #b45309)" />
          <strong>Hedefin belli mi?</strong>
          <span className="muted">
            6 adımı beklemeden “Tıp için hangi AP’ler?” veya “Yale + Hukuk” tersine aramasını aç.
          </span>
        </div>
        <button className="btn btn-outline btn-sm" onClick={() => onToggleOpen(true)}>
          <ChevronDown size={14} /> Hızlı Başla / Tersine Arama
        </button>
      </div>
    );
  }

  return (
    <section className="card no-print" style={{ marginBottom: 16 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          gap: 12,
          marginBottom: 14,
          flexWrap: 'wrap',
        }}
      >
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.06em', opacity: 0.7, textTransform: 'uppercase' }}>
            Hızlı Başla • Tersine Planlama (95 Resmî Dosya)
          </div>
          <h2 style={{ margin: '2px 0 4px', fontSize: 19 }}>
            Nasıl başlamak istersiniz?
          </h2>
          <p className="muted" style={{ margin: 0, fontSize: 13 }}>
            Ön kabulünüz yoksa <strong>Keşfet</strong> ile tüm adımlardan ilerleyin; bölüm veya üniversite hedefiniz belliyse doğrudan tersine arama yapın.
          </p>
        </div>
        <button className="btn btn-outline btn-sm" onClick={() => onToggleOpen(false)}>
          <ChevronUp size={14} /> Paneli Gizle
        </button>
      </div>

      {/* 3 Mod Kartı */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 10,
          marginBottom: 14,
        }}
      >
        <button
          type="button"
          onClick={() => {
            setMode('explore');
            onStartExplore();
          }}
          style={{
            textAlign: 'left',
            padding: '12px 14px',
            borderRadius: 10,
            border: mode === 'explore' ? '2px solid var(--accent, #b45309)' : '1px solid var(--border, #d6d3d1)',
            background: mode === 'explore' ? 'rgba(180,83,9,0.06)' : 'var(--surface, #fff)',
            cursor: 'pointer',
            color: 'inherit',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 14 }}>
            <Compass size={16} /> Keşfet Modu
          </div>
          <div className="muted" style={{ fontSize: 12, marginTop: 4 }}>
            Henüz bölüm/okul kararım yok. Aşağıdaki Adım 1’den başlayıp tüm seçenekleri göreyim.
          </div>
        </button>

        <button
          type="button"
          onClick={() => setMode('by_field')}
          style={{
            textAlign: 'left',
            padding: '12px 14px',
            borderRadius: 10,
            border: mode === 'by_field' ? '2px solid var(--accent, #b45309)' : '1px solid var(--border, #d6d3d1)',
            background: mode === 'by_field' ? 'rgba(180,83,9,0.06)' : 'var(--surface, #fff)',
            cursor: 'pointer',
            color: 'inherit',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 14 }}>
            <Target size={16} /> Alan / Bölüm Belli
          </div>
          <div className="muted" style={{ fontSize: 12, marginTop: 4 }}>
            Örn: “Tıp veya Hukuk okuyacağım — hangi AP’leri ve sınavları almalıyım?”
          </div>
        </button>

        <button
          type="button"
          onClick={() => setMode('by_university')}
          style={{
            textAlign: 'left',
            padding: '12px 14px',
            borderRadius: 10,
            border: mode === 'by_university' ? '2px solid var(--accent, #b45309)' : '1px solid var(--border, #d6d3d1)',
            background: mode === 'by_university' ? 'rgba(180,83,9,0.06)' : 'var(--surface, #fff)',
            cursor: 'pointer',
            color: 'inherit',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, fontSize: 14 }}>
            <Building2 size={16} /> Okul + Bölüm Belli
          </div>
          <div className="muted" style={{ fontSize: 12, marginTop: 4 }}>
            Örn: “Yale + Hukuk”, “Imperial + CS” — tek okulun resmî AP, sınav ve burs şartları.
          </div>
        </button>
      </div>

      {/* Hızlı Örnek Çipleri */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 6, marginBottom: 14 }}>
        <span className="muted" style={{ fontSize: 11, fontWeight: 700 }}>Hızlı örnekler:</span>
        {QUICK_EXAMPLES.map((ex) => (
          <button
            key={ex.label}
            type="button"
            className="btn btn-outline btn-sm"
            style={{ fontSize: 11, padding: '3px 9px' }}
            onClick={() => handleExample(ex)}
          >
            {ex.label}
          </button>
        ))}
      </div>

      {/* MOD 2: ALAN / BÖLÜM ODAKLI */}
      {mode === 'by_field' && (
        <div
          style={{
            borderTop: '1px solid var(--border, #e5e7eb)',
            paddingTop: 14,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12, fontWeight: 600 }}>
              Hedef Alan / Bölüm
              <select
                className="input"
                value={selectedField}
                onChange={(e) => setSelectedField(e.target.value as DossierFieldCategory)}
              >
                {DOSSIER_FIELD_ORDER.map((fid) => (
                  <option key={fid} value={fid}>
                    {DOSSIER_FIELD_META[fid].label}
                  </option>
                ))}
              </select>
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12, fontWeight: 600 }}>
              Ülke / Bölge Filtresi
              <select
                className="input"
                value={selectedRegion}
                onChange={(e) => setSelectedRegion(e.target.value as RegionId | 'ALL')}
              >
                {REGION_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="issue-box issue-info" style={{ fontSize: 13 }}>
            <strong>{DOSSIER_FIELD_META[selectedField].shortLabel}:</strong>{' '}
            Seçili bölgede <strong>{fieldGuide.totalMatchingUniversities} üniversitede</strong> toplam{' '}
            <strong>{fieldGuide.totalPrograms} doğrulanmış lisans programı</strong> bulundu.
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
            <div style={{ border: '1px solid var(--border, #e5e7eb)', borderRadius: 8, padding: 12 }}>
              <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 6 }}>Önerilen Çekirdek AP / Lise Dersleri</div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, lineHeight: 1.55 }}>
                {fieldGuide.template.coreApSummary.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {fieldGuide.topApMentions.length > 0 && (
                <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                  {fieldGuide.topApMentions.map((m) => (
                    <span key={m.label} className="badge" style={{ fontSize: 11 }}>
                      {m.label} ({m.count})
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div style={{ border: '1px solid var(--border, #e5e7eb)', borderRadius: 8, padding: 12 }}>
              <div style={{ fontWeight: 700, fontSize: 13, marginBottom: 6 }}>Sık Karşılaşılan Giriş Sınavları</div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 12.5, lineHeight: 1.55 }}>
                {fieldGuide.template.keyExamsSummary.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {fieldGuide.topExams.length > 0 && (
                <div style={{ marginTop: 8, display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                  {fieldGuide.topExams.map((m) => (
                    <span key={m.label} className="badge" style={{ fontSize: 11 }}>
                      {m.label} ({m.count})
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="issue-box issue-warning" style={{ fontSize: 12.5 }}>
            <AlertTriangle size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
            <strong>Kritik Not:</strong> {fieldGuide.template.criticalWatchout}
          </div>

          {fieldGuide.sampleUniversities.length > 0 && (
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, marginBottom: 6 }}>
                Bu alandaki öne çıkan üniversiteler (detay için tıklayın):
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {fieldGuide.sampleUniversities.map((item) => (
                  <button
                    key={item.dossier.id}
                    type="button"
                    className="btn btn-outline btn-sm"
                    style={{ fontSize: 11.5 }}
                    onClick={() => {
                      setMode('by_university');
                      setSelectedDossierId(item.dossier.id);
                    }}
                  >
                    {item.dossier.university_name} ({item.programCount})
                  </button>
                ))}
              </div>
            </div>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 2 }}>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() =>
                onApplyFieldPlan(fieldGuide.template.profile, fieldGuide.template.presetId, 3)
              }
            >
              Önerilen Ders Planını Adım 3’e Yükle <ArrowRight size={14} />
            </button>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() =>
                onApplyFieldPlan(fieldGuide.template.profile, fieldGuide.template.presetId, 4)
              }
            >
              Üniversite Matrisini Aç (Adım 4)
            </button>
          </div>
        </div>
      )}

      {/* MOD 3: ÜNİVERSİTE + BÖLÜM TERSİNE ARAMA */}
      {mode === 'by_university' && activeDossier && (
        <div
          style={{
            borderTop: '1px solid var(--border, #e5e7eb)',
            paddingTop: 14,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12, fontWeight: 600 }}>
              Üniversite Ara (95 Resmî Dosya)
              <div style={{ position: 'relative' }}>
                <Search
                  size={14}
                  style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', opacity: 0.55 }}
                />
                <input
                  type="text"
                  className="input"
                  style={{ paddingLeft: 30, width: '100%' }}
                  placeholder="Örn: Yale, Imperial, Bocconi, İTÜ..."
                  value={uniQuery}
                  onChange={(e) => {
                    const v = e.target.value;
                    setUniQuery(v);
                    const q = v.trim().toLocaleLowerCase('tr');
                    const first = sortedDossiers.find(
                      (d) =>
                        d.university_name.toLocaleLowerCase('tr').includes(q) ||
                        d.country.toLocaleLowerCase('tr').includes(q)
                    );
                    if (first) setSelectedDossierId(first.id);
                  }}
                />
              </div>
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12, fontWeight: 600 }}>
              Üniversite Seç ({filteredDossiers.length})
              <select
                className="input"
                value={activeDossier.id}
                onChange={(e) => setSelectedDossierId(e.target.value)}
              >
                {filteredDossiers.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.university_name} — {d.country}
                  </option>
                ))}
              </select>
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 12, fontWeight: 600 }}>
              Hedef Alan / Bölüm
              <select
                className="input"
                value={selectedField}
                onChange={(e) => setSelectedField(e.target.value as DossierFieldCategory)}
              >
                {DOSSIER_FIELD_ORDER.map((fid) => (
                  <option key={fid} value={fid}>
                    {DOSSIER_FIELD_META[fid].label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {/* Sonuç Özeti */}
          <div style={{ border: '1px solid var(--border, #d6d3d1)', borderRadius: 10, padding: 14 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10, flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontSize: 16, fontWeight: 700 }}>
                  {activeDossier.university_name}{' '}
                  <span className="muted" style={{ fontSize: 13, fontWeight: 400 }}>
                    ({activeDossier.country} • {activeDossier.official_domain})
                  </span>
                </div>
                <div className="muted" style={{ fontSize: 12, marginTop: 2 }}>
                  Alan: <strong>{DOSSIER_FIELD_META[selectedField].label}</strong> • Doğrulama: {activeDossier.verified_date}
                </div>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setModalDossier(activeDossier)}
              >
                <ExternalLink size={13} /> Tam Resmî Dosyayı Aç
              </button>
            </div>

            <div
              className={`issue-box ${
                uniLookup.matchingPrograms.length > 0
                  ? 'issue-info'
                  : uniLookup.isFaz1UnverifiedField
                  ? 'issue-warning'
                  : 'issue-error'
              }`}
              style={{ marginTop: 10, fontSize: 12.5 }}
            >
              {uniLookup.matchingPrograms.length > 0 ? (
                <>
                  <CheckCircle2 size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
                  <strong>{uniLookup.matchingPrograms.length} lisans programı mevcut:</strong>{' '}
                  {uniLookup.matchingPrograms.slice(0, 6).map((p) => p.name).join(' • ')}
                  {uniLookup.matchingPrograms.length > 6 ? ` (+${uniLookup.matchingPrograms.length - 6})` : ''}
                </>
              ) : (
                <>
                  {uniLookup.isFaz1UnverifiedField ? (
                    <AlertTriangle size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
                  ) : (
                    <XCircle size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 6 }} />
                  )}
                  <strong>Doğrudan lisans kaydı yok:</strong> {uniLookup.fitNote}
                </>
              )}
              {activeDossier.region === 'US' &&
                (selectedField === 'law_ir_politics' || selectedField === 'medicine_health') && (
                  <div style={{ marginTop: 6, fontSize: 12 }}>
                    <strong>ABD Sistemi Notu:</strong> ABD’de{' '}
                    {selectedField === 'law_ir_politics'
                      ? 'Hukuk (JD / Law School) lisansüstüdür; lisans düzeyinde Political Science, Economics veya History gibi ön-hazırlık alanları seçilir.'
                      : 'Tıp (MD / Medical School) lisansüstüdür; lisans düzeyinde Biology, Chemistry, Biomedical Engineering veya Pre-Med rotası izlenir.'}
                  </div>
                )}
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: 10,
                marginTop: 10,
                fontSize: 12.5,
              }}
            >
              <div style={{ border: '1px solid var(--border, #e5e7eb)', borderRadius: 8, padding: 10 }}>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>AP Gereksinimi</div>
                <div><strong>Durum:</strong> {activeDossier.ap_requirements.min_ap_count || 'Belirtilmedi'}</div>
                <div><strong>Puan:</strong> {activeDossier.ap_requirements.min_ap_scores || 'Belirtilmedi'}</div>
                <div>
                  <strong>AP Calc AB:</strong>{' '}
                  <span style={{ color: formatFlag(activeDossier.ap_requirements.ap_calc_ab_accepted).color, fontWeight: 600 }}>
                    {formatFlag(activeDossier.ap_requirements.ap_calc_ab_accepted).text}
                  </span>
                  {' • '}
                  <strong>Seminar/Research:</strong>{' '}
                  <span style={{ color: formatFlag(activeDossier.ap_requirements.ap_seminar_research_counted).color, fontWeight: 600 }}>
                    {formatFlag(activeDossier.ap_requirements.ap_seminar_research_counted).text}
                  </span>
                </div>
                {uniLookup.fieldApList.length > 0 && (
                  <div style={{ marginTop: 4 }}>
                    <strong>Bu alana özel:</strong> {uniLookup.fieldApList.join('; ')}
                  </div>
                )}
              </div>

              <div style={{ border: '1px solid var(--border, #e5e7eb)', borderRadius: 8, padding: 10 }}>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>Türk Diploması, Sınav &amp; Dil</div>
                <div>
                  <strong>YKS Şartı:</strong>{' '}
                  {formatFlag(activeDossier.turkish_diploma_policy.requires_yks_placement).text}
                </div>
                <div>
                  <strong>İng. Lise Muafiyeti:</strong>{' '}
                  {formatFlag(activeDossier.language_requirements.rc_english_medium_waiver_accepted).text}
                </div>
                <div style={{ marginTop: 4 }}>
                  <strong>SAT/ACT:</strong>{' '}
                  {(activeDossier.standardized_and_entrance_tests.sat_act_policy || '').slice(0, 140)}
                  {(activeDossier.standardized_and_entrance_tests.sat_act_policy || '').length > 140 ? '…' : ''}
                </div>
                {activeDossier.standardized_and_entrance_tests.subject_entrance_tests.length > 0 && (
                  <div style={{ marginTop: 4 }}>
                    <strong>Özel sınavlar:</strong>{' '}
                    {activeDossier.standardized_and_entrance_tests.subject_entrance_tests
                      .map((t) => t.exam_name)
                      .slice(0, 4)
                      .join(', ')}
                  </div>
                )}
              </div>

              <div style={{ border: '1px solid var(--border, #e5e7eb)', borderRadius: 8, padding: 10 }}>
                <div style={{ fontWeight: 700, marginBottom: 4 }}>Harç &amp; Son Tarihler</div>
                <div>
                  <strong>AB-dışı harç:</strong>{' '}
                  {(activeDossier.costs_and_scholarships.annual_tuition_non_eu || 'UNVERIFIED').slice(0, 120)}
                  {(activeDossier.costs_and_scholarships.annual_tuition_non_eu || '').length > 120 ? '…' : ''}
                </div>
                {activeDossier.application_process.deadlines.slice(0, 3).map((dl, idx) => (
                  <div key={idx} style={{ marginTop: 3 }}>
                    <strong>{dl.round}:</strong> {dl.date}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {modalDossier && (
        <UniversityDossierModal dossier={modalDossier} onClose={() => setModalDossier(null)} />
      )}
    </section>
  );
};
