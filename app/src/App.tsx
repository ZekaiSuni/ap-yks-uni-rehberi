import React, { useEffect, useMemo, useState } from 'react';
import { CoursePlan, SavedScenario, StudentProfile } from './types/domain';
import {
  DEFAULT_NEUTRAL_PROFILE,
  INITIAL_SAVED_SCENARIOS,
  PRESET_SCENARIOS,
} from './data/presets';
import { validateCoursePlan } from './engine/ruleValidator';
import { ALL_PATHWAYS, evaluateAllPathways } from './engine/pathwayEvaluator';
import {
  analyzeWorkloadAndGpa,
  analyzeYksGaps,
  buildTwoYearTimeline,
} from './engine/riskAndYksAnalyzer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HeaderBar } from './components/HeaderBar';
import { StepNav } from './components/StepNav';
import { Step1Profile } from './components/Step1Profile';
import { Step2Targets } from './components/Step2Targets';
import { Step3CourseStudio } from './components/Step3CourseStudio';
import { Step4Universities } from './components/Step4Universities';
import { Step4RisksTimeline } from './components/Step4RisksTimeline';
import { Step5CompareReport } from './components/Step5CompareReport';
import { QuickStartPanel } from './components/QuickStartPanel';

const STORAGE_KEY = 'ap_yks_uni_rehberi_v1';
const THEME_STORAGE_KEY = 'ap_yks_uni_theme_v1';
const QUICK_START_KEY = 'ap_yks_quick_start_open_v1';
export type UiTheme = 'swiss' | 'classic';

function loadInitialTheme(): UiTheme {
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'classic' || saved === 'swiss') return saved;
  } catch {
    // ignore storage errors
  }
  return 'swiss';
}

const DEFAULT_SHORTLIST_IDS = [
  'tr_itu_bme_cs',
  'tr_odtu_cs_mech_mbg',
  'comm_tr_top_ea',
  'comm_tr_top_med',
  'eu_polimi_eng_sci',
  'comm_eu_bocconi_econ',
  'comm_eu_italy_imat_med',
  'uk_imperial_computing',
  'comm_uk_lse_econ_law',
  'us_mit_course20_67',
];

interface PersistedState {
  profile: StudentProfile;
  plan: CoursePlan;
  savedScenarios: SavedScenario[];
  activePresetId: string | null;
  shortlistIds: string[];
}

const VALID_PATHWAY_IDS = new Set(ALL_PATHWAYS.map((p) => p.id));

function sanitizeShortlistIds(ids: unknown): string[] {
  if (!Array.isArray(ids)) return DEFAULT_SHORTLIST_IDS;
  const clean = ids.filter(
    (id): id is string => typeof id === 'string' && VALID_PATHWAY_IDS.has(id)
  );
  return clean.length > 0 ? Array.from(new Set(clean)) : DEFAULT_SHORTLIST_IDS;
}

function loadInitialState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (parsed.profile && parsed.plan && Array.isArray(parsed.savedScenarios)) {
        return {
          profile: {
            ...DEFAULT_NEUTRAL_PROFILE,
            ...parsed.profile,
            currentGrade: parsed.profile.currentGrade ?? 'L10',
          },
          plan: parsed.plan,
          savedScenarios: parsed.savedScenarios,
          activePresetId: parsed.activePresetId ?? null,
          shortlistIds: sanitizeShortlistIds(parsed.shortlistIds),
        };
      }
    }
  } catch (err) {
    console.warn('[AP-YKS Rehberi] localStorage okunamadı, varsayılan nötr profil yükleniyor:', err);
  }
  return {
    profile: DEFAULT_NEUTRAL_PROFILE,
    plan: PRESET_SCENARIOS[0].plan,
    savedScenarios: INITIAL_SAVED_SCENARIOS,
    activePresetId: PRESET_SCENARIOS[0].id,
    shortlistIds: DEFAULT_SHORTLIST_IDS,
  };
}

export const App: React.FC = () => {
  const initial = useMemo(() => loadInitialState(), []);
  const [activeStep, setActiveStep] = useState<number>(1);
  const [profile, setProfile] = useState<StudentProfile>(initial.profile);
  const [plan, setPlan] = useState<CoursePlan>(initial.plan);
  const [savedScenarios, setSavedScenarios] = useState<SavedScenario[]>(initial.savedScenarios);
  const [activePresetId, setActivePresetId] = useState<string | null>(initial.activePresetId);
  const [shortlistIds, setShortlistIds] = useState<string[]>(initial.shortlistIds);
  const [uiTheme, setUiTheme] = useState<UiTheme>(() => loadInitialTheme());
  const [quickStartOpen, setQuickStartOpen] = useState<boolean>(() => {
    try {
      const saved = window.localStorage.getItem(QUICK_START_KEY);
      if (saved === 'false') return false;
    } catch {
      // ignore storage errors
    }
    return true;
  });
  const [toast, setToast] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(QUICK_START_KEY, String(quickStartOpen));
    } catch {
      // ignore storage errors
    }
  }, [quickStartOpen]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', uiTheme);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, uiTheme);
    } catch {
      // ignore storage errors
    }
  }, [uiTheme]);

  useEffect(() => {
    try {
      const payload: PersistedState = {
        profile,
        plan,
        savedScenarios,
        activePresetId,
        shortlistIds,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (err) {
      console.error('[AP-YKS Rehberi] localStorage yazılamadı:', err);
    }
  }, [profile, plan, savedScenarios, activePresetId, shortlistIds]);

  const showToast = (type: 'ok' | 'err', text: string) => {
    setToast({ type, text });
    window.setTimeout(() => setToast(null), 4000);
  };

  const issues = useMemo(() => validateCoursePlan(profile, plan), [profile, plan]);
  const { ctx, evaluations } = useMemo(
    () => evaluateAllPathways(profile, plan),
    [profile, plan]
  );
  const workload = useMemo(
    () => analyzeWorkloadAndGpa(profile, plan, ctx),
    [profile, plan, ctx]
  );
  const yksGaps = useMemo(() => analyzeYksGaps(profile, plan), [profile, plan]);
  const timeline = useMemo(
    () => buildTwoYearTimeline(profile, plan, evaluations),
    [profile, plan, evaluations]
  );

  const toggleShortlist = (id: string) => {
    setShortlistIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleExportJson = () => {
    try {
      const blob = new Blob(
        [JSON.stringify({ version: '3.0-community', profile, plan, savedScenarios, shortlistIds }, null, 2)],
        { type: 'application/json' }
      );
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `AP_YKS_Plan_${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('ok', 'Profil, ders planı, kısa liste ve senaryolar JSON olarak indirildi.');
    } catch (err) {
      showToast('err', `JSON dışa aktarma hatası: ${(err as Error).message}`);
    }
  };

  const handleImportJson = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as Partial<PersistedState>;
        if (!parsed.profile || !parsed.plan || !Array.isArray(parsed.plan.l11MainIds)) {
          throw new Error('Geçersiz JSON dosya biçimi (profile/plan alanları eksik).');
        }
        setProfile({
          ...DEFAULT_NEUTRAL_PROFILE,
          ...parsed.profile,
          currentGrade: parsed.profile.currentGrade ?? 'L10',
        });
        setPlan(parsed.plan);
        if (Array.isArray(parsed.savedScenarios)) {
          setSavedScenarios(parsed.savedScenarios);
        }
        if (Array.isArray(parsed.shortlistIds)) {
          setShortlistIds(sanitizeShortlistIds(parsed.shortlistIds));
        }
        setActivePresetId(null);
        showToast('ok', `"${file.name}" başarıyla yüklendi.`);
      } catch (err) {
        showToast('err', `JSON yükleme hatası: ${(err as Error).message}`);
      }
    };
    reader.onerror = () => showToast('err', 'Dosya okunurken bir hata oluştu.');
    reader.readAsText(file);
  };

  const handleSaveScenario = (name: string) => {
    const next: SavedScenario = {
      id: `custom_${Date.now()}`,
      name,
      subtitle: `${profile.name} • L11 (${plan.l11MainIds.length}) + L12 (${plan.l12MainIds.length})`,
      createdAt: new Date().toISOString().slice(0, 10),
      profile: { ...profile },
      plan: {
        l11MainIds: [...plan.l11MainIds],
        l11GroupIds: [...plan.l11GroupIds],
        l12MainIds: [...plan.l12MainIds],
        l12GroupIds: [...plan.l12GroupIds],
      },
    };
    setSavedScenarios((prev) => [next, ...prev]);
    showToast('ok', `"${name}" senaryosu Adım 6 kıyaslama tablosuna eklendi.`);
  };

  const handleApplyTemplate = (tplProfile: StudentProfile, presetId?: string) => {
    setProfile(tplProfile);
    if (presetId) {
      const found = PRESET_SCENARIOS.find((p) => p.id === presetId);
      if (found) {
        setPlan(found.plan);
        setActivePresetId(found.id);
      }
    }
    showToast('ok', `"${tplProfile.name}" şablonu yüklendi.`);
  };

  return (
    <ErrorBoundary>
      <HeaderBar
        uiTheme={uiTheme}
        onChangeTheme={setUiTheme}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
        onPrint={() => window.print()}
      />

      <StepNav
        activeStep={activeStep}
        onSelectStep={setActiveStep}
        issues={issues}
        evaluations={evaluations}
        workload={workload}
      />

      {toast && (
        <div
          className="no-print"
          style={{
            maxWidth: 1440,
            margin: '12px auto 0',
            padding: '0 24px',
          }}
        >
          <div className={`issue-box ${toast.type === 'ok' ? 'issue-info' : 'issue-error'}`}>
            <strong>{toast.type === 'ok' ? 'Bilgi:' : 'Hata:'}</strong> {toast.text}
          </div>
        </div>
      )}

      <main className="main-wrap">
        {activeStep === 1 && (
          <>
            <QuickStartPanel
              isOpen={quickStartOpen}
              onToggleOpen={setQuickStartOpen}
              onStartExplore={() => {
                setQuickStartOpen(false);
                showToast('ok', 'Keşfet Modu seçildi — Adım 1’den başlayıp tüm seçenekleri inceleyebilirsiniz.');
              }}
              onApplyFieldPlan={(tplProfile, presetId, goToStep) => {
                handleApplyTemplate(tplProfile, presetId);
                setActiveStep(goToStep);
              }}
            />
            <Step1Profile
              profile={profile}
              onChange={setProfile}
              onApplyTemplate={handleApplyTemplate}
              onNext={() => setActiveStep(2)}
            />
          </>
        )}
        {activeStep === 2 && (
          <Step2Targets
            profile={profile}
            onChange={setProfile}
            onPrev={() => setActiveStep(1)}
            onNext={() => setActiveStep(3)}
          />
        )}
        {activeStep === 3 && (
          <Step3CourseStudio
            profile={profile}
            plan={plan}
            issues={issues}
            activePresetId={activePresetId}
            onChangePlan={(next, pid) => {
              setPlan(next);
              if (pid !== undefined) setActivePresetId(pid);
            }}
            onSaveScenario={handleSaveScenario}
            onPrev={() => setActiveStep(2)}
            onNext={() => setActiveStep(4)}
          />
        )}
        {activeStep === 4 && (
          <Step4Universities
            evaluations={evaluations}
            ctx={ctx}
            shortlistIds={shortlistIds}
            onToggleShortlist={toggleShortlist}
            onPrev={() => setActiveStep(3)}
            onNext={() => setActiveStep(5)}
          />
        )}
        {activeStep === 5 && (
          <Step4RisksTimeline
            profile={profile}
            plan={plan}
            workload={workload}
            yksGaps={yksGaps}
            timeline={timeline}
            evaluations={evaluations}
            onPrev={() => setActiveStep(4)}
            onNext={() => setActiveStep(6)}
          />
        )}
        {activeStep === 6 && (
          <Step5CompareReport
            activeProfile={profile}
            activePlan={plan}
            savedScenarios={savedScenarios}
            shortlistIds={shortlistIds}
            onLoadScenario={(sc) => {
              setProfile({
                ...DEFAULT_NEUTRAL_PROFILE,
                ...sc.profile,
                currentGrade: sc.profile.currentGrade ?? 'L10',
              });
              setPlan(sc.plan);
              setActivePresetId(sc.id);
              setActiveStep(3);
              showToast('ok', `"${sc.name}" aktif çalışma planına yüklendi.`);
            }}
            onDeleteScenario={(id) => {
              setSavedScenarios((prev) => prev.filter((s) => s.id !== id));
              showToast('ok', 'Senaryo kıyaslama listesinden çıkarıldı.');
            }}
            onPrint={() => window.print()}
            onPrev={() => setActiveStep(5)}
          />
        )}
      </main>
    </ErrorBoundary>
  );
};

export default App;
