import { RegionId, StudentProfile } from '../types/domain';
import {
  DossierFieldCategory,
  DossierProgram,
  UniversityDossier,
} from '../types/dossier';
import {
  TEMPLATE_EA_PROFILE,
  TEMPLATE_MED_PROFILE,
  TEMPLATE_SOZ_ARTS_PROFILE,
  TEMPLATE_STEM_PROFILE,
} from '../data/presets';
import { VERIFIED_DOSSIERS } from '../data/verifiedDossiers.generated';

export interface FieldTemplateRecommendation {
  presetId: string;
  profile: StudentProfile;
  recommendedTrackId: string;
  coreApSummary: string[];
  keyExamsSummary: string[];
  criticalWatchout: string;
}

const FIELD_TEMPLATES: Record<DossierFieldCategory, FieldTemplateRecommendation> = {
  cs_software: {
    presetId: 'preset_stem_balanced',
    profile: TEMPLATE_STEM_PROFILE,
    recommendedTrackId: 'cs_software_modeling',
    coreApSummary: ['AP Calculus BC (birçok UK/EU/US okulunda AB yerine BC şart)', 'AP Computer Science A', 'AP Physics C: Mechanics'],
    keyExamsSummary: ['TMUA (Imperial/Cambridge/Warwick/LSE)', 'SAT/ACT (US & İtalya ortak AI)', 'CEnT-S / TIL-I (İtalya)', 'YKS SAY (TR)'],
    criticalWatchout: 'Grainger (UIUC), Allen CS (UW) ve birçok ABD kamu okulunda CS iç transfere kapalı veya çok dardır; doğrudan tercih edilmelidir.',
  },
  core_engineering: {
    presetId: 'preset_stem_balanced',
    profile: TEMPLATE_STEM_PROFILE,
    recommendedTrackId: 'core_engineering_cad',
    coreApSummary: ['AP Calculus BC', 'AP Physics C: Mechanics', 'AP Physics C: E&M / AP Chemistry'],
    keyExamsSummary: ['ESAT (Imperial/Cambridge/Oxford)', 'SAT/ACT (US & bazı EU)', 'TIL-I / CEnT-S (İtalya)', 'YKS SAY + anabin (Almanya/TR)'],
    criticalWatchout: 'Birçok İngiltere ve Hollanda teknik programında AP Calculus AB yetersiz sayılır; Calculus BC + Physics zorunludur.',
  },
  design_3d_modeling: {
    presetId: 'preset_soz_arts_portfolio',
    profile: TEMPLATE_SOZ_ARTS_PROFILE,
    recommendedTrackId: 'design_3d_industrial',
    coreApSummary: ['AP 2-D / 3-D Art & Design veya Çizim (portfolyo desteği)', 'AP Calculus AB/BC (Mimarlık/Design Eng.)', 'AP Physics (Mimarlık/PDE)'],
    keyExamsSummary: ['SlideRoom / PebblePad Portfolyo (RISD/CMU/UAL/Cornell)', 'TIL-A / ARCHED (İtalya Mimarlık)', 'ESAT (Imperial Design Eng.)', 'YKS SAY / Özel Yetenek (TR)'],
    criticalWatchout: 'AP Art & Design çoğu okulda stüdyo kredisi vermez ve bazı Avrupa AP kotalarına sayılmaz; güçlü süreç portfolyosu esastır.',
  },
  biomedical_bioeng: {
    presetId: 'preset_stem_balanced',
    profile: TEMPLATE_STEM_PROFILE,
    recommendedTrackId: 'biomed_medtech',
    coreApSummary: ['AP Calculus BC', 'AP Chemistry', 'AP Biology ve/veya AP Physics C: Mechanics'],
    keyExamsSummary: ['ESAT (Cambridge/Oxford)', 'SAT/ACT (US)', 'YKS SAY (TR & Almanya)'],
    criticalWatchout: 'Oxford, Cambridge ve Harvard gibi okullarda ayrı Biyomedikal Müh. yoktur; Engineering Science veya Bioengineering dalından ilerlenir.',
  },
  molecular_compbio: {
    presetId: 'preset_stem_balanced',
    profile: TEMPLATE_STEM_PROFILE,
    recommendedTrackId: 'molbio_compbio',
    coreApSummary: ['AP Biology', 'AP Chemistry', 'AP Calculus BC / AP Statistics'],
    keyExamsSummary: ['ESAT (Cambridge NatSci)', 'SAT/ACT (US)', 'CEnT-S (İtalya)', 'YKS SAY (TR & Almanya)'],
    criticalWatchout: 'Biyoinformatik / hesaplamalı biyoloji için AP CS A ve AP Statistics önemli avantaj sağlar.',
  },
  medicine_health: {
    presetId: 'preset_med_bio_chem',
    profile: TEMPLATE_MED_PROFILE,
    recommendedTrackId: 'medicine_health',
    coreApSummary: ['AP Chemistry (kritik/zorunlu)', 'AP Biology (kritik/zorunlu)', 'AP Calculus AB/BC (veya AP Physics)'],
    keyExamsSummary: ['UCAT (UK — 15 Ekim erken UCAS!)', 'IMAT (İtalya EN Tıp — tek seçim kuralı!)', 'YKS SAY (TR / Almanya)', 'Almanca C1 / DSH-3 (DE)'],
    criticalWatchout: 'ABD\'de doğrudan lisans Tıp (MD) yoktur; İsviçre\'de Tıp/Diş standart yabancılara (Permit C yoksa) kapalıdır.',
  },
  econ_business_finance: {
    presetId: 'preset_ea_econ_law',
    profile: TEMPLATE_EA_PROFILE,
    recommendedTrackId: 'econ_business_finance',
    coreApSummary: ['AP Calculus BC (Ekonomi/Ekonometri için AB yetersiz kalabilir)', 'AP Microeconomics & AP Macroeconomics', 'AP Statistics'],
    keyExamsSummary: ['TMUA (LSE/Cambridge/Warwick)', 'Bocconi Test / SAT (Bocconi)', 'HSG Selection Test (St. Gallen)', '15 Ocak NF (EUR/UvA) • YKS EA (TR)'],
    criticalWatchout: 'LSE, Bocconi, EUR ve UvA gibi okullarda AP Seminar/Research çekirdek AP kotasına sayılmaz; matematik derinliği belirleyicidir.',
  },
  law_ir_politics: {
    presetId: 'preset_ea_econ_law',
    profile: TEMPLATE_EA_PROFILE,
    recommendedTrackId: 'law_ir_politics',
    coreApSummary: ['AP English Language / Literature', 'AP European / World / US History', 'AP Comparative Government & Politics'],
    keyExamsSummary: ['LNAT (Oxford/LSE/UCL/KCL/Durham/Glasgow)', 'Sciences Po Mülakat & Deneme', '15 Ocak NF (Leiden IRO / UvA PolSci)', 'YKS EA (TR Hukuk)'],
    criticalWatchout: 'ABD\'de doğrudan lisans Hukuk (LLB) yoktur — lisansüstü Law School içindir (en yakın yol: Political Science / Economics / History).',
  },
  psychology_cogsci: {
    presetId: 'preset_ea_econ_law',
    profile: TEMPLATE_EA_PROFILE,
    recommendedTrackId: 'psychology_cogsci',
    coreApSummary: ['AP Psychology', 'AP Statistics', 'AP Biology (sinirbilim / BSc Psychology için)'],
    keyExamsSummary: ['15 Ocak Numerus Fixus (UvA / Leiden / EUR — UvA ömür boyu tek deneme!)', 'SAT/ACT (US)', 'YKS EA (TR)'],
    criticalWatchout: 'Hollanda\'daki İngilizce Psikoloji programlarının çoğu 15 Ocak Numerus Fixus seçme sınavlıdır ve yılda en fazla 2 NF başvurusu yapılabilir.',
  },
  humanities_arts_media: {
    presetId: 'preset_soz_arts_portfolio',
    profile: TEMPLATE_SOZ_ARTS_PROFILE,
    recommendedTrackIds: ['humanities_arts_media'],
    recommendedTrackId: 'humanities_arts_media',
    coreApSummary: ['AP English Language / Literature', 'AP World / European History', 'AP Art History / Studio Art (hedefe göre)'],
    keyExamsSummary: ['Portfolyo / Kısa Film / Audition (UAL/RISD/CMU/TFT)', 'YKS SÖZ / Özel Yetenek (TR)', 'IELTS 6.5–7.5 (EN medya/edebiyat)'],
    criticalWatchout: 'Film, tasarım ve güzel sanatlarda süreç eskizleri/portfolyo son tarihleri ana başvuru tarihlerinden erken kapanabilir.',
  } as FieldTemplateRecommendation,
};

export interface FieldQuickGuideResult {
  field: DossierFieldCategory;
  region: RegionId | 'ALL';
  template: FieldTemplateRecommendation;
  totalMatchingUniversities: number;
  totalPrograms: number;
  topApMentions: Array<{ label: string; count: number }>;
  topExams: Array<{ label: string; count: number }>;
  sampleUniversities: Array<{
    dossier: UniversityDossier;
    programCount: number;
    hasGapNote: boolean;
  }>;
}

const AP_KEYWORDS: Array<{ label: string; rx: RegExp }> = [
  { label: 'AP Calculus BC', rx: /calculus\s*bc|\bcalc\s*bc\b/i },
  { label: 'AP Calculus AB / BC', rx: /calculus\s*ab|calc\s*ab|\bcalculus\b/i },
  { label: 'AP Physics C', rx: /physics\s*c/i },
  { label: 'AP Physics', rx: /\bphysics\b/i },
  { label: 'AP Chemistry', rx: /chemistry|\bchem\b/i },
  { label: 'AP Biology', rx: /biology|\bbio\b/i },
  { label: 'AP Computer Science A', rx: /computer\s*science\s*a|\bcs\s*a\b|\bcsa\b/i },
  { label: 'AP Statistics', rx: /statistics|\bstats\b/i },
  { label: 'AP Micro / Macro Econ', rx: /macro|micro|econ/i },
  { label: 'AP Psychology', rx: /psych/i },
  { label: 'AP English Lang / Lit', rx: /english\s*(lang|lit)/i },
  { label: 'AP History', rx: /history/i },
  { label: 'AP Art / 2D / 3D / Drawing', rx: /art\s*&\s*design|2-?d|3-?d|drawing|studio\s*art/i },
];

const EXAM_KEYWORDS: Array<{ label: string; rx: RegExp }> = [
  { label: 'UCAT', rx: /\bUCAT\b/i },
  { label: 'IMAT', rx: /\bIMAT\b/i },
  { label: 'LNAT', rx: /\bLNAT\b/i },
  { label: 'TMUA', rx: /\bTMUA\b/i },
  { label: 'ESAT', rx: /\bESAT\b/i },
  { label: 'SAT / ACT', rx: /\bSAT\b|\bACT\b/i },
  { label: 'CEnT-S / TOLC', rx: /CEnT|TOLC/i },
  { label: 'TIL-I / TIL-A / ARCHED', rx: /TIL-[IA]|ARCHED/i },
  { label: 'TestAS', rx: /TestAS/i },
  { label: 'Portfolyo / Audition', rx: /portfol|audition|slideroom|pebblepad/i },
  { label: 'YKS', rx: /\bYKS\b/i },
];

export function getFieldQuickGuide(
  field: DossierFieldCategory,
  region: RegionId | 'ALL'
): FieldQuickGuideResult {
  const pool = VERIFIED_DOSSIERS.filter((d) =>
    region === 'ALL' ? true : d.region === region
  );

  const apCounts = new Map<string, number>();
  const examCounts = new Map<string, number>();
  const matched: Array<{
    dossier: UniversityDossier;
    programCount: number;
    hasGapNote: boolean;
  }> = [];
  let totalPrograms = 0;

  for (const d of pool) {
    const progs = d.programs.filter((p) => p.field_category === field);
    if (progs.length === 0) continue;
    totalPrograms += progs.length;
    matched.push({
      dossier: d,
      programCount: progs.length,
      hasGapNote: (d.verification_gaps?.length ?? 0) > 0,
    });

    const apText = [
      ...(d.ap_requirements?.mandatory_ap_subjects_by_field?.[field] ?? []),
      ...progs.flatMap((p) => p.subject_specific_prereqs ?? []),
    ].join(' | ');
    const seenAp = new Set<string>();
    for (const kw of AP_KEYWORDS) {
      if (kw.rx.test(apText) && !seenAp.has(kw.label)) {
        seenAp.add(kw.label);
        apCounts.set(kw.label, (apCounts.get(kw.label) ?? 0) + 1);
      }
    }

    const examText = [
      d.standardized_and_entrance_tests?.sat_act_policy ?? '',
      ...(d.standardized_and_entrance_tests?.subject_entrance_tests ?? []).map(
        (t) => `${t.exam_name} ${t.applies_to_programs}`
      ),
      d.application_process?.portfolio_or_maker_supplement ?? '',
      d.turkish_diploma_policy?.requires_yks_placement === true ? 'YKS' : '',
    ].join(' | ');
    const seenEx = new Set<string>();
    for (const kw of EXAM_KEYWORDS) {
      if (kw.rx.test(examText) && !seenEx.has(kw.label)) {
        seenEx.add(kw.label);
        examCounts.set(kw.label, (examCounts.get(kw.label) ?? 0) + 1);
      }
    }
  }

  matched.sort((a, b) => b.programCount - a.programCount || a.dossier.university_name.localeCompare(b.dossier.university_name, 'tr'));

  return {
    field,
    region,
    template: FIELD_TEMPLATES[field],
    totalMatchingUniversities: matched.length,
    totalPrograms,
    topApMentions: Array.from(apCounts.entries())
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6),
    topExams: Array.from(examCounts.entries())
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6),
    sampleUniversities: matched.slice(0, 12),
  };
}

export interface UniversityFieldLookupResult {
  dossier: UniversityDossier;
  field: DossierFieldCategory;
  matchingPrograms: DossierProgram[];
  fitNote: string;
  fieldApList: string[];
  isFaz1UnverifiedField: boolean;
}

export function lookupUniversityField(
  dossier: UniversityDossier,
  field: DossierFieldCategory
): UniversityFieldLookupResult {
  const matchingPrograms = dossier.programs.filter((p) => p.field_category === field);
  const rawFit = dossier.fit_by_field?.[field];
  const fitNote =
    typeof rawFit === 'string' && rawFit.trim()
      ? rawFit.trim()
      : matchingPrograms.length > 0
      ? `Bu alanda ${matchingPrograms.length} lisans programı doğrulandı.`
      : 'Bu alanda doğrudan lisans programı doğrulanmadı; lisansüstü köprü veya komşu alanlar için resmî dosyayı inceleyin.';
  const isFaz1UnverifiedField =
    matchingPrograms.length === 0 && fitNote.includes('Faz 1 dosyası');
  const fieldApList = dossier.ap_requirements?.mandatory_ap_subjects_by_field?.[field] ?? [];

  return {
    dossier,
    field,
    matchingPrograms,
    fitNote,
    fieldApList,
    isFaz1UnverifiedField,
  };
}
