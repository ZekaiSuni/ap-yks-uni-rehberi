import React from 'react';
import { AlertCircle, CheckCircle2, AlertTriangle, XCircle } from 'lucide-react';
import { PathwayEvaluation, ValidationIssue, WorkloadAnalysis } from '../types/domain';

interface StepNavProps {
  activeStep: number;
  onSelectStep: (step: number) => void;
  issues: ValidationIssue[];
  evaluations: PathwayEvaluation[];
  workload: WorkloadAnalysis;
}

const STEPS = [
  { num: 1, label: 'Öğrenci Profili' },
  { num: 2, label: 'Alanlar ve Ülke Seçimi' },
  { num: 3, label: 'L11–L12 Ders Stüdyosu' },
  { num: 4, label: 'Üniversiteler & Bölümler' },
  { num: 5, label: 'Risk, YKS & Takvim' },
  { num: 6, label: 'Senaryo Kıyas & Rapor' },
];

export const StepNav: React.FC<StepNavProps> = ({
  activeStep,
  onSelectStep,
  issues,
  evaluations,
  workload,
}) => {
  const errorCount = issues.filter((i) => i.severity === 'error').length;
  const openCount = evaluations.filter((e) => e.status === 'open').length;
  const condCount = evaluations.filter((e) => e.status === 'conditional').length;
  const elimCount = evaluations.filter((e) => e.status === 'eliminated').length;

  return (
    <div className="step-bar-wrap no-print">
      <div className="step-bar-inner">
        <nav className="step-tabs" aria-label="Yolculuk Adımları">
          {STEPS.map((s) => (
            <button
              key={s.num}
              className={`step-tab ${activeStep === s.num ? 'active' : ''}`}
              onClick={() => onSelectStep(s.num)}
            >
              <span className="step-num">{s.num}</span>
              <span>{s.label}</span>
            </button>
          ))}
        </nav>

        <div className="kpi-strip">
          {errorCount > 0 ? (
            <span
              className="kpi-pill elim"
              style={{ cursor: 'pointer' }}
              onClick={() => onSelectStep(3)}
              title="L11–L12 kurallarında çözülmesi gereken hata var"
            >
              <AlertCircle size={13} /> {errorCount} Kural Hatası
            </span>
          ) : (
            <span className="kpi-pill open" style={{ cursor: 'pointer' }} onClick={() => onSelectStep(3)}>
              <CheckCircle2 size={13} /> RK Kurallarına Uygun
            </span>
          )}

          <span
            className="kpi-pill open"
            style={{ cursor: 'pointer' }}
            onClick={() => onSelectStep(4)}
            title="Adım 4: Açık üniversite-bölümleri gör"
          >
            <CheckCircle2 size={13} /> {openCount} Açık
          </span>
          <span
            className="kpi-pill cond"
            style={{ cursor: 'pointer' }}
            onClick={() => onSelectStep(4)}
            title="Adım 4: Şartlı / köprü gereken bölümleri gör"
          >
            <AlertTriangle size={13} /> {condCount} Şartlı
          </span>
          <span
            className="kpi-pill elim"
            style={{ cursor: 'pointer' }}
            onClick={() => onSelectStep(4)}
            title="Adım 4: Elenen üniversite-bölümleri gör"
          >
            <XCircle size={13} /> {elimCount} Elenen
          </span>
          <span
            className="kpi-pill info"
            style={{ cursor: 'pointer' }}
            onClick={() => onSelectStep(5)}
            title="Adım 5: İş yükü ve GPA riskini incele"
          >
            L11 Tempo: {workload.l11Level}
          </span>
        </div>
      </div>
    </div>
  );
};
