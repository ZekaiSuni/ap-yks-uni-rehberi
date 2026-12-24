import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowRightLeft,
  BookmarkPlus,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Info,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react';
import {
  Course,
  CoursePlan,
  Department,
  PathwayStatus,
  StudentProfile,
  ValidationIssue,
} from '../types/domain';
import { MEB_GROUP_COURSES, COURSE_CATALOG, COURSES_BY_ID } from '../data/courseCatalog';
import { PRESET_SCENARIOS } from '../data/presets';
import {
  applySingleCourseSwap,
  buildPlanSensitivityReport,
  PathwayDelta,
} from '../engine/sensitivityAnalyzer';

const STATUS_TR: Record<PathwayStatus, string> = {
  open: 'AÇIK',
  conditional: 'ŞARTLI',
  eliminated: 'ELENDİ',
};

const renderDeltaBadge = (d: PathwayDelta) => (
  <span
    key={`${d.pathwayId}_${d.toStatus}`}
    className={`badge ${d.toStatus === 'open' ? 'badge-open' : d.toStatus === 'conditional' ? 'badge-cond' : 'badge-elim'}`}
    title={d.toHeadline}
  >
    [{d.region}] {d.university}: {STATUS_TR[d.fromStatus]} → {STATUS_TR[d.toStatus]}
  </span>
);

interface Step3CourseStudioProps {
  profile: StudentProfile;
  plan: CoursePlan;
  issues: ValidationIssue[];
  activePresetId: string | null;
  onChangePlan: (next: CoursePlan, presetId?: string | null) => void;
  onSaveScenario: (name: string) => void;
  onPrev: () => void;
  onNext: () => void;
}

const DEPT_FILTERS: Array<'ALL' | 'AP_ONLY' | 'RECOMMENDED' | Department> = [
  'ALL',
  'AP_ONLY',
  'RECOMMENDED',
  'Matematik',
  'Fen Bilimleri',
  'Bilişim Teknolojileri',
  'English Lang. and Lit.',
  'Sanat & Müzik',
  'Yabancı Diller',
  'Sosyal Bilimler',
  'Türk Dili ve Edebiyatı',
];

export const Step3CourseStudio: React.FC<Step3CourseStudioProps> = ({
  profile,
  plan,
  issues,
  activePresetId,
  onChangePlan,
  onSaveScenario,
  onPrev,
  onNext,
}) => {
  const [editingGrade, setEditingGrade] = useState<'L11' | 'L12'>('L11');
  const [deptFilter, setDeptFilter] = useState<'ALL' | 'AP_ONLY' | 'RECOMMENDED' | Department>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [saveName, setSaveName] = useState('');
  const [showWhatIf, setShowWhatIf] = useState(true);
  const [selectedWhatIfKey, setSelectedWhatIfKey] = useState<string | null>(null);

  const sensitivityReport = useMemo(
    () => buildPlanSensitivityReport(profile, plan),
    [profile, plan]
  );

  const activeWhatIf = useMemo(() => {
    if (sensitivityReport.length === 0) return null;
    const matched = sensitivityReport.find(
      (item) => `${item.grade}_${item.courseId}` === selectedWhatIfKey
    );
    return matched ?? sensitivityReport[0];
  }, [sensitivityReport, selectedWhatIfKey]);

  const selectedIds = editingGrade === 'L11' ? plan.l11MainIds : plan.l12MainIds;
  const otherGradeIds = editingGrade === 'L11' ? plan.l12MainIds : plan.l11MainIds;
  const selectedGroupIds = editingGrade === 'L11' ? plan.l11GroupIds : plan.l12GroupIds;
  const maxSlots = editingGrade === 'L11' ? 4 : 5;

  const gradeCourses = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return COURSE_CATALOG.filter((c) => c.grades.includes(editingGrade))
      .filter((c) => {
        if (q) {
          return (
            c.name.toLowerCase().includes(q) ||
            c.department.toLowerCase().includes(q) ||
            c.tags.some((t) => t.toLowerCase().includes(q)) ||
            c.yksNote.toLowerCase().includes(q)
          );
        }
        if (deptFilter === 'ALL') return true;
        if (deptFilter === 'AP_ONLY') return c.apExams.length > 0;
        if (deptFilter === 'RECOMMENDED') {
          return (
            c.apExams.length > 0 ||
            c.department === 'Matematik' ||
            c.department === 'Fen Bilimleri' ||
            c.department === 'Bilişim Teknolojileri' ||
            c.department === 'Yabancı Diller' ||
            c.id === 'eng_edebiyat_tek' ||
            c.id === 'eng_ap_research' ||
            c.id === 'eng_ap_lang' ||
            c.id === 'eng_ap_lit' ||
            c.id === 'eng_modern_roman' ||
            c.id === 'soc_ap_econ' ||
            c.id === 'soc_ap_psych' ||
            c.id === 'soc_ap_comp_gov' ||
            c.id === 'soc_ap_euro' ||
            c.id === 'soc_cagdas_tarih' ||
            c.id === 'tde_yks' ||
            c.id === 'art_resim' ||
            c.id === 'art_seramik' ||
            c.id === 'art_grafik' ||
            c.id === 'art_ap_cizim' ||
            c.id === 'art_ap_2d' ||
            c.id === 'art_ap_3d' ||
            c.id === 'art_ap_sanat_tarihi'
          );
        }
        return c.department === deptFilter;
      });
  }, [editingGrade, deptFilter, searchTerm]);

  const toggleMainCourse = (course: Course) => {
    const isSelected = selectedIds.includes(course.id);
    if (editingGrade === 'L11') {
      const nextMain = isSelected
        ? plan.l11MainIds.filter((id) => id !== course.id)
        : [...plan.l11MainIds, course.id];
      let nextGroups = [...plan.l11GroupIds];
      // AP Calc BC veya M3 eklendiğinde zorunlu L11 Matematik Uygulamaları otomatik eklenir
      if (!isSelected && course.requiresCoReqGroupId && !nextGroups.includes(course.requiresCoReqGroupId)) {
        nextGroups.push(course.requiresCoReqGroupId);
      }
      onChangePlan({ ...plan, l11MainIds: nextMain, l11GroupIds: nextGroups }, null);
    } else {
      const nextMain = isSelected
        ? plan.l12MainIds.filter((id) => id !== course.id)
        : [...plan.l12MainIds, course.id];
      onChangePlan({ ...plan, l12MainIds: nextMain }, null);
    }
  };

  const toggleGroupCourse = (gid: string) => {
    if (editingGrade === 'L11') {
      const next = plan.l11GroupIds.includes(gid)
        ? plan.l11GroupIds.filter((id) => id !== gid)
        : [...plan.l11GroupIds, gid];
      onChangePlan({ ...plan, l11GroupIds: next }, null);
    } else {
      const next = plan.l12GroupIds.includes(gid)
        ? plan.l12GroupIds.filter((id) => id !== gid)
        : [...plan.l12GroupIds, gid];
      onChangePlan({ ...plan, l12GroupIds: next }, null);
    }
  };

  const errors = issues.filter((i) => i.severity === 'error');
  const warnings = issues.filter((i) => i.severity === 'warning');
  const infos = issues.filter((i) => i.severity === 'info');

  const groupOptions = MEB_GROUP_COURSES.filter((g) => g.grades.includes(editingGrade));

  return (
    <div>
      {/* Hazır Senaryo Hızlı Yükleme */}
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Sparkles size={19} color="#b58d3d" />
              Adım 3 — Canlı L11 &amp; L12 Ders Seçim Stüdyosu
            </h2>
            <p className="card-desc">
              Hazır paketlerden birini tek tıkla yükleyip üzerinde oynayabilir ya da dersleri kendiniz seçerek üst çubuktaki canlı sayaçları ve <strong>Adım 4: Üniversiteler &amp; Bölümler</strong> ekranındaki eşleşmeleri anlık gözlemleyebilirsiniz.
            </p>
          </div>
        </div>

        <div className="preset-strip">
          {PRESET_SCENARIOS.map((p) => (
            <button
              key={p.id}
              className={`preset-btn ${activePresetId === p.id ? 'active' : ''}`}
              onClick={() => onChangePlan(p.plan, p.id)}
            >
              <div style={{ marginBottom: 4 }}>
                <span className="badge badge-gold">
                  {p.badge}
                </span>
              </div>
              <div className="preset-title">{p.name}</div>
              <div className="preset-sub">{p.subtitle}</div>
            </button>
          ))}
        </div>

        {/* Canlı Kural Denetimi */}
        {errors.map((iss) => (
          <div key={iss.id} className="issue-box issue-error">
            <div className="issue-title">
              <AlertCircle size={15} /> [{iss.grade}] {iss.title}
            </div>
            <div>{iss.detail}</div>
            {iss.actionHint && (
              <div style={{ marginTop: 4, fontWeight: 600 }}>Öneri: {iss.actionHint}</div>
            )}
          </div>
        ))}

        {warnings.map((iss) => (
          <div key={iss.id} className="issue-box issue-warning">
            <div className="issue-title">
              <AlertTriangle size={15} /> [{iss.grade}{iss.code ? ` • ${iss.code}` : ''}] {iss.title}
            </div>
            <div>{iss.detail}</div>
          </div>
        ))}

        {infos.map((iss) => (
          <div key={iss.id} className="issue-box issue-info">
            <div className="issue-title">
              <Info size={15} /> [{iss.grade}{iss.code ? ` • ${iss.code}` : ''}] {iss.title}
            </div>
            <div>{iss.detail}</div>
          </div>
        ))}
      </div>

      {/* L11 / L12 Slot Panosu */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              className={`btn ${editingGrade === 'L11' ? 'btn-primary' : ''}`}
              onClick={() => setEditingGrade('L11')}
            >
              L11 Seçmelileri ({plan.l11MainIds.length}/4 Ana Slot)
            </button>
            <button
              className={`btn ${editingGrade === 'L12' ? 'btn-primary' : ''}`}
              onClick={() => setEditingGrade('L12')}
            >
              L12 Seçmelileri ({plan.l12MainIds.length}/5 Ana Slot)
            </button>
          </div>

          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <input
              type="text"
              placeholder="Senaryo adı yazıp kaydet..."
              value={saveName}
              onChange={(e) => setSaveName(e.target.value)}
              style={{ padding: '6px 10px', borderRadius: 7, border: '1px solid #cfc7b8', fontSize: 12.5, width: 195 }}
            />
            <button
              className="btn btn-gold btn-sm"
              disabled={!saveName.trim()}
              onClick={() => {
                onSaveScenario(saveName.trim());
                setSaveName('');
              }}
            >
              <BookmarkPlus size={14} /> Kıyaslamaya Kaydet
            </button>
          </div>
        </div>

        {/* Seçili Slot Kutuları */}
        <div className="slot-row">
          {Array.from({ length: Math.max(maxSlots, selectedIds.length) }).map((_, idx) => {
            const cid = selectedIds[idx];
            const course = cid ? COURSES_BY_ID[cid] : null;
            const isOverflow = idx >= maxSlots;
            return (
              <div
                key={idx}
                className={`slot-box ${course ? 'filled' : ''} ${isOverflow ? 'slot-error' : ''}`}
              >
                <div className="slot-meta">
                  <span>
                    {editingGrade} SLOT {String(idx + 1).padStart(2, '0')}
                    {idx === 0 ? ' (EN AZ 1 İNG. ZORUNLU)' : ''}
                  </span>
                  {course && (
                    <button
                      onClick={() => toggleMainCourse(course)}
                      className="slot-remove-btn"
                      title="Slotu kaldır"
                    >
                      <Trash2 size={13} />
                    </button>
                  )}
                </div>
                {course ? (
                  <div style={{ marginTop: 6 }}>
                    <div className="slot-title">{course.name}</div>
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 4 }}>
                      <span className="badge badge-muted">{course.department}</span>
                      {course.apExams.length > 0 && (
                        <span className={`badge ${course.countsAsCoreApUkNl ? 'badge-info' : 'badge-cond'}`}>
                          {course.apExams.length > 1 ? `${course.apExams.length} AP` : 'AP'}
                          {!course.countsAsCoreApUkNl ? ' (UK/NL Saymaz)' : ''}
                        </span>
                      )}
                      {course.fulfillsArtReq && <span className="badge badge-gold">Sanat ✓</span>}
                    </div>
                  </div>
                ) : (
                  <div style={{ fontSize: 12, color: '#8b95a5', marginTop: 8 }}>
                    Aşağıdan 5 saatlik ders seçin…
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* MEB 1-2 Saatlik Grup Seçmelileri */}
        <div className="group-courses-panel">
          <div className="group-courses-title">
            {editingGrade} MEB Grup Seçmelileri (1–2 Saatlik Dersler — T1 Teyit Notuna Bakınız)
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {groupOptions.map((g) => {
              const checked = selectedGroupIds.includes(g.id);
              const isRequiredCoReq =
                editingGrade === 'L11' &&
                g.coReqForCourseIds?.some((cid) => plan.l11MainIds.includes(cid));
              return (
                <button
                  key={g.id}
                  onClick={() => toggleGroupCourse(g.id)}
                  className={`btn btn-sm ${checked ? 'btn-primary' : ''}`}
                  title={g.note || g.hoursCatalogConflictNote || g.group}
                >
                  {checked && <Check size={13} />}
                  {g.name}
                  {isRequiredCoReq ? ' [ZORUNLU]' : ''}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Canlı "Bu Ders Olmazsa Ne Olur?" Duyarlılık Paneli */}
      {sensitivityReport.length > 0 && (
        <div className="card">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 10,
            }}
          >
            <div>
              <h3
                className="card-title"
                style={{ fontSize: 16, display: 'flex', alignItems: 'center', gap: 7, margin: 0 }}
              >
                <ArrowRightLeft size={17} color="#a83b24" />
                Bu Ders Olmazsa Ne Olur? — Canlı Etki &amp; Takas Analizi
              </h3>
              <p className="card-desc" style={{ marginTop: 3 }}>
                Seçili L11 ve L12 derslerinden birini çıkardığınızda veya katalogdaki yedeğiyle takas ettiğinizde hangi üniversite yollarının etkilendiğini anında görün.
              </p>
            </div>
            <button
              className="btn btn-sm"
              aria-expanded={showWhatIf}
              aria-label="Canlı ders duyarlılık analizini aç veya gizle"
              onClick={() => setShowWhatIf((prev) => !prev)}
            >
              {showWhatIf ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
              {showWhatIf ? 'Analizi Gizle' : 'Analizi Göster'}
            </button>
          </div>

          {showWhatIf && activeWhatIf && (
            <div style={{ marginTop: 12 }}>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
                {sensitivityReport.map((item) => {
                  const key = `${item.grade}_${item.courseId}`;
                  const isActive =
                    `${activeWhatIf.grade}_${activeWhatIf.courseId}` === key;
                  const impactCount = item.degraded.length;
                  const hasRuleRisk = item.newRuleErrors.length > 0;
                  return (
                    <button
                      key={key}
                      className={`btn btn-sm ${isActive ? 'btn-primary' : ''}`}
                      aria-pressed={isActive}
                      onClick={() => setSelectedWhatIfKey(key)}
                    >
                      <span>[{item.grade}] {item.courseName}</span>
                      {hasRuleRisk && (
                        <span className="badge badge-elim" style={{ marginLeft: 4 }}>
                          Kural Riski
                        </span>
                      )}
                      <span
                        className={`badge ${impactCount > 0 ? 'badge-cond' : 'badge-muted'}`}
                        style={{ marginLeft: 2 }}
                      >
                        {impactCount > 0 ? `-${impactCount} okul` : '0 okul'}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="form-grid-2" style={{ gap: 12 }}>
                <div
                  style={{
                    border: '1px solid #e2dad0',
                    borderRadius: 8,
                    padding: 12,
                    background: '#fcfbf8',
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: 13, color: '#22384f', marginBottom: 6 }}>
                    [{activeWhatIf.grade}] {activeWhatIf.courseName} çıkarılırsa:
                  </div>

                  {activeWhatIf.newRuleErrors.length > 0 && (
                    <div className="issue-box issue-error" style={{ marginBottom: 8 }}>
                      <strong>Yeni Kural Hataları:</strong>
                      <ul style={{ margin: '4px 0 0', paddingLeft: 18 }}>
                        {activeWhatIf.newRuleErrors.map((err, i) => (
                          <li key={i}>{err}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {activeWhatIf.degraded.length > 0 ? (
                    <div style={{ marginBottom: 6 }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: '#962e18', marginBottom: 4 }}>
                        Statüsü Düşen veya Kapanan Okullar ({activeWhatIf.degraded.length}):
                      </div>
                      <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                        {activeWhatIf.degraded.map(renderDeltaBadge)}
                      </div>
                    </div>
                  ) : (
                    <div style={{ fontSize: 12.5, color: '#556171' }}>
                      Bu dersi tek başına çıkarmak mevcut üniversite yollarının statüsünü düşürmüyor.
                    </div>
                  )}

                  {activeWhatIf.improved.length > 0 && (
                    <div style={{ marginTop: 8 }}>
                      <div style={{ fontSize: 12, fontWeight: 600, color: '#1b5e3a', marginBottom: 4 }}>
                        Açılan / İyileşen Okullar ({activeWhatIf.improved.length}):
                      </div>
                      <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                        {activeWhatIf.improved.map(renderDeltaBadge)}
                      </div>
                    </div>
                  )}
                </div>

                <div
                  style={{
                    border: '1px solid #e2dad0',
                    borderRadius: 8,
                    padding: 12,
                    background: '#fcfbf8',
                  }}
                >
                  <div style={{ fontWeight: 700, fontSize: 13, color: '#22384f', marginBottom: 6 }}>
                    Katalog Alternatifiyle Takas (T5 B Planı / Seçenekler):
                  </div>

                  {activeWhatIf.swaps.length === 0 ? (
                    <div style={{ fontSize: 12.5, color: '#556171' }}>
                      Bu sınıf ve mevcut seçimler için uygun boşta alternatif ders bulunmuyor.
                    </div>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {activeWhatIf.swaps.map((sw) => (
                        <div
                          key={sw.toCourseId}
                          style={{
                            border: '1px solid #ddd5c7',
                            borderRadius: 6,
                            padding: 9,
                            background: '#ffffff',
                          }}
                        >
                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: 8,
                              flexWrap: 'wrap',
                              marginBottom: 5,
                            }}
                          >
                            <strong style={{ fontSize: 12.5, color: '#0e2240' }}>
                              {activeWhatIf.courseName} → {sw.toCourseName}
                            </strong>
                            <button
                              className="btn btn-gold btn-sm"
                              aria-label={`${activeWhatIf.courseName} yerine ${sw.toCourseName} takasını uygula`}
                              onClick={() =>
                                onChangePlan(
                                  applySingleCourseSwap(
                                    plan,
                                    activeWhatIf.grade,
                                    activeWhatIf.courseId,
                                    sw.toCourseId
                                  ),
                                  null
                                )
                              }
                            >
                              Bu Takası Uygula
                            </button>
                          </div>

                          {sw.newRuleErrors.length > 0 && (
                            <div style={{ fontSize: 11.5, color: '#962e18', marginBottom: 4 }}>
                              Kural uyarısı: {sw.newRuleErrors.join(' • ')}
                            </div>
                          )}

                          <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                            {sw.degraded.map(renderDeltaBadge)}
                            {sw.improved.map(renderDeltaBadge)}
                            {sw.degraded.length === 0 && sw.improved.length === 0 && sw.newRuleErrors.length === 0 && (
                              <span className="badge badge-muted">
                                Üniversite statülerinde net değişim yok (iş yükü/YKS kapsamı değişebilir)
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="card">
        {/* Arama ve Bölüm Filtreleri */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 10 }}>
          <div style={{ fontWeight: 700, fontSize: 14, color: '#0e2240', display: 'flex', alignItems: 'center', gap: 6 }}>
            <BookOpen size={16} /> {editingGrade} Katalog Dersleri (5 Saatlik)
          </div>
          <div style={{ position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: 9, top: 9, color: '#777' }} />
            <input
              type="text"
              placeholder="Ders, AP, YKS veya etiket ara…"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                padding: '6px 10px 6px 28px',
                borderRadius: 999,
                border: '1px solid #cfc7b8',
                fontSize: 12.5,
                width: 235,
              }}
            />
          </div>
        </div>

        <div className="dept-tabs">
          {DEPT_FILTERS.map((d) => (
            <button
              key={d}
              className={`dept-tab ${deptFilter === d ? 'active' : ''}`}
              onClick={() => setDeptFilter(d)}
            >
              {d === 'ALL'
                ? 'Tüm Katalog'
                : d === 'AP_ONLY'
                ? 'Sadece AP Dersleri'
                : d === 'RECOMMENDED'
                ? '★ Profille Öne Çıkanlar'
                : d}
            </button>
          ))}
        </div>

        {/* Ders Kartları (Mekanik Tuş Takımı) */}
        <div className="course-grid">
          {gradeCourses.map((c) => {
            const isSelected = selectedIds.includes(c.id);
            const takenInOther = otherGradeIds.includes(c.id) || profile.l10MainElectiveId === c.id;
            return (
              <div
                key={c.id}
                className={`course-item ${isSelected ? 'selected' : ''} ${takenInOther && !isSelected ? 'taken-other' : ''}`}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 6, alignItems: 'flex-start' }}>
                    <strong className="course-item-title">{c.name}</strong>
                    <span className="badge badge-muted">s. {c.catalogPage}</span>
                  </div>
                  <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginTop: 6 }}>
                    <span className="badge badge-muted">{c.department}</span>
                    {c.apExams.length > 0 && (
                      <span className={`badge ${c.countsAsCoreApUkNl ? 'badge-info' : 'badge-cond'}`}>
                        {c.apExams.length > 1 ? `2 AP Sınavı` : 'AP Sınavı'}
                        {!c.countsAsCoreApUkNl ? ' • UK/NL Saymaz' : ' • Çekirdek'}
                      </span>
                    )}
                    {c.fulfillsArtReq && <span className="badge badge-gold">Sanat Şartı ✓</span>}
                    {c.yksAlignment === 'full' && <span className="badge badge-open">YKS Tam</span>}
                    {c.yksAlignment === 'support' && <span className="badge badge-open">YKS Köprü</span>}
                    {c.yksAlignment === 'partial_gap' && <span className="badge badge-cond">YKS Açık Bırakır</span>}
                    {c.requiresCoReqGroupId && <span className="badge badge-elim">+Mat. Uyg. Zorunlu</span>}
                    {c.countsAsMandatoryEnglish === false && (
                      <span className="badge badge-elim">Zorunlu İng. Sayılmaz!</span>
                    )}
                  </div>
                  <p className="course-item-note">
                    {c.recommendedNote || c.yksNote}
                  </p>
                </div>

                <div className="course-item-footer">
                  <span className="course-workload">
                    Yük: <strong>{'●'.repeat(c.workloadScore)}{'○'.repeat(5 - c.workloadScore)}</strong>
                  </span>
                  <button
                    className={`btn btn-sm ${isSelected ? 'btn-gold' : ''}`}
                    onClick={() => toggleMainCourse(c)}
                  >
                    {isSelected
                      ? 'Seçildi ✓ (Çıkar)'
                      : takenInOther
                      ? 'Diğer Yılda Var'
                      : `${editingGrade}’e Ekle`}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="footer-nav">
          <button className="btn" onClick={onPrev}>
            ← Adım 2: Alanlar ve Ülke Seçimi
          </button>
          <button className="btn btn-primary" onClick={onNext}>
            Adım 4: QS İlk 300 Üniversiteler &amp; Bölümler →
          </button>
        </div>
      </div>
    </div>
  );
};
