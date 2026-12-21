import React from 'react';
import { Columns3, Printer, Trash2, ArrowUpRight, CheckCircle2, AlertTriangle, XCircle, Star } from 'lucide-react';
import { CoursePlan, SavedScenario, StudentProfile } from '../types/domain';
import { RK_COURSES_BY_ID } from '../data/courseCatalog';
import { validateCoursePlan } from '../engine/ruleValidator';
import { evaluateAllPathways } from '../engine/pathwayEvaluator';
import { analyzeWorkloadAndGpa } from '../engine/riskAndYksAnalyzer';

interface Step5CompareReportProps {
  activeProfile: StudentProfile;
  activePlan: CoursePlan;
  savedScenarios: SavedScenario[];
  shortlistIds: string[];
  onLoadScenario: (sc: SavedScenario) => void;
  onDeleteScenario: (id: string) => void;
  onPrint: () => void;
  onPrev: () => void;
}

const StatusChip: React.FC<{ status?: 'open' | 'conditional' | 'eliminated' }> = ({ status }) => {
  if (status === 'open') {
    return (
      <span className="badge badge-open">
        <CheckCircle2 size={11} /> Açık
      </span>
    );
  }
  if (status === 'conditional') {
    return (
      <span className="badge badge-cond">
        <AlertTriangle size={11} /> Şartlı
      </span>
    );
  }
  return (
    <span className="badge badge-elim">
      <XCircle size={11} /> Elendi
    </span>
  );
};

export const Step5CompareReport: React.FC<Step5CompareReportProps> = ({
  activeProfile,
  activePlan,
  savedScenarios,
  shortlistIds,
  onLoadScenario,
  onDeleteScenario,
  onPrint,
  onPrev,
}) => {
  const activeIssues = validateCoursePlan(activeProfile, activePlan);
  const { ctx: activeCtx, evaluations: activeEvals } = evaluateAllPathways(activeProfile, activePlan);
  const activeWorkload = analyzeWorkloadAndGpa(activeProfile, activePlan, activeCtx);

  const courseNames = (ids: string[]) =>
    ids.map((id) => RK_COURSES_BY_ID[id]?.name ?? id).join(' • ');

  const shortlistEvals = activeEvals.filter((e) => shortlistIds.includes(e.pathway.id));

  return (
    <div>
      <div className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Columns3 size={20} color="#b58d3d" />
              Adım 6 — Alternatif L11+L12 Senaryolarının Yan Yana Karşılaştırması
            </h2>
            <p className="card-desc">
              Tüm alanlarda (SAY / Tıp / EA / SÖZ / Sanat) senaryoları bölge bazlı açık sayıları ve <strong>★ Kısa Listeniz ({shortlistIds.length} bölüm)</strong> üzerinden yan yana kıyaslayın.
            </p>
          </div>
          <button className="btn btn-gold no-print" onClick={onPrint}>
            <Printer size={15} /> Karar Destek Raporunu Yazdır / PDF
          </button>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ minWidth: 175 }}>Senaryo / Paket</th>
                <th style={{ minWidth: 190 }}>L11 (4 Slot)</th>
                <th style={{ minWidth: 190 }}>L12 (5 Slot)</th>
                <th>Kural / Çekirdek AP</th>
                <th>L11 Tempo</th>
                <th>★ Kısa Liste</th>
                <th>TR Açık</th>
                <th>EU Açık</th>
                <th>UK Açık</th>
                <th>US Açık</th>
                <th className="no-print">İşlem</th>
              </tr>
            </thead>
            <tbody>
              {savedScenarios.map((sc) => {
                const issues = validateCoursePlan(sc.profile, sc.plan);
                const errCount = issues.filter((i) => i.severity === 'error').length;
                const { ctx, evaluations } = evaluateAllPathways(sc.profile, sc.plan);
                const wl = analyzeWorkloadAndGpa(sc.profile, sc.plan, ctx);
                const countRegion = (reg: 'TR' | 'EU' | 'UK' | 'US') =>
                  evaluations.filter((e) => e.pathway.region === reg && e.status === 'open').length;
                const totalRegion = (reg: 'TR' | 'EU' | 'UK' | 'US') =>
                  evaluations.filter((e) => e.pathway.region === reg).length;

                const sl = evaluations.filter((e) => shortlistIds.includes(e.pathway.id));
                const slOpen = sl.filter((e) => e.status === 'open').length;
                const slCond = sl.filter((e) => e.status === 'conditional').length;

                return (
                  <tr key={sc.id}>
                    <td>
                      <strong style={{ color: '#0e2240' }}>{sc.name}</strong>
                      <div style={{ fontSize: 11.5, color: '#556171', marginTop: 2 }}>{sc.subtitle}</div>
                    </td>
                    <td style={{ fontSize: 12 }}>{courseNames(sc.plan.l11MainIds)}</td>
                    <td style={{ fontSize: 12 }}>{courseNames(sc.plan.l12MainIds)}</td>
                    <td>
                      {errCount > 0 ? (
                        <span className="badge badge-elim">{errCount} Hata</span>
                      ) : (
                        <span className="badge badge-open">Uygun ✓</span>
                      )}
                      <div style={{ fontSize: 11.5, marginTop: 4 }}>
                        L11: <strong>{ctx.totalCoreApByL11}</strong> • L12: <strong>{ctx.totalCoreApByL12}</strong> AP
                      </div>
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          wl.l11Score >= 17
                            ? 'badge-elim'
                            : wl.l11Score >= 14
                            ? 'badge-cond'
                            : 'badge-open'
                        }`}
                      >
                        {wl.l11Score}/20 ({wl.l11Level})
                      </span>
                    </td>
                    <td>
                      <span className="badge badge-gold">
                        <Star size={11} fill="#b58d3d" /> {slOpen} Açık • {slCond} Şartlı / {sl.length}
                      </span>
                    </td>
                    <td><strong>{countRegion('TR')}</strong> / {totalRegion('TR')}</td>
                    <td><strong>{countRegion('EU')}</strong> / {totalRegion('EU')}</td>
                    <td><strong>{countRegion('UK')}</strong> / {totalRegion('UK')}</td>
                    <td><strong>{countRegion('US')}</strong> / {totalRegion('US')}</td>
                    <td className="no-print">
                      <div style={{ display: 'flex', gap: 5 }}>
                        <button
                          className="btn btn-sm btn-primary"
                          onClick={() => onLoadScenario(sc)}
                          title="Bu paketi aktif plana yükle"
                        >
                          <ArrowUpRight size={13} /> Aç
                        </button>
                        <button
                          className="btn btn-sm"
                          onClick={() => onDeleteScenario(sc.id)}
                          title="Kıyaslama listesinden çıkar"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">Aktif Çalışma Planı — Kısa Liste &amp; Karar Destek Raporu</h3>
            <p className="card-desc">
              Profil: <strong>{activeProfile.name}</strong> • Sınıf: <strong>{activeProfile.currentGrade}</strong> • Ağırlıksız GPA: <strong>{activeProfile.gpa}</strong> (OBP: {activeWorkload.estimatedObp}/60) • Vatandaşlık: <strong>{activeProfile.citizenship}</strong>
            </p>
          </div>
          <span className="badge badge-gold">Karar Destek Özeti (Nihai Karar Değildir)</span>
        </div>

        <div className="form-grid" style={{ marginBottom: 14 }}>
          <div style={{ padding: 12, background: '#f6f4ef', borderRadius: 8 }}>
            <strong style={{ color: '#0e2240' }}>L11 Seçili Dersler ({activePlan.l11MainIds.length}/4)</strong>
            <ul style={{ margin: '6px 0 0 18px', fontSize: 13 }}>
              {activePlan.l11MainIds.map((id) => (
                <li key={id}>{RK_COURSES_BY_ID[id]?.name ?? id}</li>
              ))}
            </ul>
          </div>
          <div style={{ padding: 12, background: '#f6f4ef', borderRadius: 8 }}>
            <strong style={{ color: '#0e2240' }}>L12 Planlanan Dersler ({activePlan.l12MainIds.length}/5)</strong>
            <ul style={{ margin: '6px 0 0 18px', fontSize: 13 }}>
              {activePlan.l12MainIds.map((id) => (
                <li key={id}>{RK_COURSES_BY_ID[id]?.name ?? id}</li>
              ))}
            </ul>
          </div>
          <div style={{ padding: 12, background: '#f6f4ef', borderRadius: 8 }}>
            <strong style={{ color: '#0e2240' }}>Özet Göstergeler</strong>
            <ul style={{ margin: '6px 0 0 18px', fontSize: 13 }}>
              <li>Kural Hataları: <strong>{activeIssues.filter((i) => i.severity === 'error').length}</strong></li>
              <li>Çekirdek AP (UK/NL): <strong>L11={activeCtx.totalCoreApByL11} / L12={activeCtx.totalCoreApByL12}</strong></li>
              <li>L11 Tempo: <strong>{activeWorkload.l11Score}/20 ({activeWorkload.l11Level})</strong></li>
              <li>AP Capstone (Seminer+Araştırma): <strong>{activeCtx.hasApCapstone ? 'Evet' : 'Hayır'}</strong></li>
            </ul>
          </div>
        </div>

        <h4 style={{ margin: '10px 0 8px', color: '#0e2240' }}>
          ★ Kısa Listedeki Seçili Üniversiteler &amp; Programlar ({shortlistEvals.length} / {activeEvals.length})
        </h4>
        <table className="data-table">
          <thead>
            <tr>
              <th>Etiket / QS</th>
              <th>Üniversite &amp; Program</th>
              <th>Harç / Burs</th>
              <th>Durum</th>
              <th>Özet Değerlendirme</th>
            </tr>
          </thead>
          <tbody>
            {(shortlistEvals.length > 0 ? shortlistEvals : activeEvals.slice(0, 20)).map((ev) => (
              <tr key={ev.pathway.id}>
                <td><span className="badge badge-gold">{ev.pathway.qsRankLabel}</span></td>
                <td>
                  <strong>{ev.pathway.university}</strong> ({ev.pathway.country})
                  <div style={{ fontSize: 12, color: '#475569' }}>{ev.pathway.program}</div>
                </td>
                <td style={{ fontSize: 12 }}>{ev.pathway.tuitionLabel}</td>
                <td><StatusChip status={ev.status} /></td>
                <td style={{ fontSize: 12.5 }}>{ev.headline}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="footer-nav no-print">
          <button className="btn" onClick={onPrev}>
            ← Adım 5: Risk, YKS &amp; Takvim
          </button>
          <button className="btn btn-gold" onClick={onPrint}>
            <Printer size={15} /> Yazdır / PDF Olarak Kaydet
          </button>
        </div>
      </div>
    </div>
  );
};
