export type Citizenship = 'TR' | 'TR_EU' | 'TR_US_UK';

export type StudentGrade = 'Prep' | 'L9' | 'L10' | 'L11' | 'L12';

export type BudgetPreference =
  | 'tr_only'       // Yalnızca Türkiye / YKS odaklı (aile, yaşam veya kariyer tercihi)
  | 'free_or_low'   // Ücretsiz / düşük harç (≤ €7.000/yıl — TR, İtalya, Almanya [TUM], İsviçre)
  | 'moderate'      // Orta harç (€7.001 – €22.500/yıl — İspanya, Belçika, İskandinavya, Hollanda, Fransa)
  | 'flexible_top'; // Yüksek / esnek harç (> €22.500/yıl — İngiltere & ABD yüksek harç dahil)

export type SecondLang = 'Almanca' | 'Fransizca';
export type SecondLangLevel = 'beginner' | 'A2' | 'B1' | 'B2';

export type RegionId = 'EU' | 'TR' | 'UK' | 'US';
export type RegionPriority = 'primary' | 'conditional' | 'exceptional' | 'excluded';

export type GradeLevel = 'L10' | 'L11' | 'L12';
export type YksScoreType = 'SAY' | 'EA' | 'SOZ' | 'DIL';

export type Department =
  | 'Matematik'
  | 'Fen Bilimleri'
  | 'Bilişim Teknolojileri'
  | 'English Lang. and Lit.'
  | 'Sanat & Müzik'
  | 'Sosyal Bilimler'
  | 'Yabancı Diller'
  | 'Türk Dili ve Edebiyatı';

export type QuotaGroup = 'project_design' | 'science_app';

export interface Course {
  id: string;
  name: string;
  department: Department;
  hours: 5;
  grades: GradeLevel[];
  apExams: string[];
  /** İngiltere (Imperial/UCL) ve Hollanda (3TU) çekirdek AP kotasına sayılır mı? */
  countsAsCoreApUkNl: boolean;
  /** L11/L12 zorunlu 5 saatlik İngilizce slotu yerine geçer mi? */
  countsAsMandatoryEnglish?: boolean | 'needs_confirm';
  /** Mezuniyet 5 saatlik sanat zorunluluğunu karşılar mı? */
  fulfillsArtReq?: boolean;
  /** 1 (hafif) - 5 (çok yoğun) göreceli akademik iş yükü */
  workloadScore: 1 | 2 | 3 | 4 | 5;
  /** L11/L12'de zorunlu eş-koşul MEB grup dersi */
  requiresCoReqGroupId?: string;
  /** Önceki yılda alınması zorunlu ders/koşul ID'leri */
  requiresPrior?: string[];
  /** Tavsiye edilen not veya kulüp ön koşulu */
  recommendedNote?: string;
  /** Kulüp/ön sanat dersi gerektiriyorsa (T4 teyidi) */
  needsArtPortfolioApprovalIfNoPrereq?: boolean;
  quotaGroup?: QuotaGroup;
  yksAlignment: 'full' | 'partial_gap' | 'none' | 'support';
  yksNote: string;
  rfCredits: string;
  catalogPage: number;
  fallbackIds: string[];
  tags: string[];
}

export interface MebGroupCourse {
  id: string;
  name: string;
  group: 'İnsan, Toplum ve Bilim' | 'Din, Ahlak ve Değer' | 'Kültür, Spor ve Spor' | 'Kültür, Sanat ve Spor';
  hoursTable: 1 | 2;
  hoursCatalogConflictNote?: string;
  grades: ('L11' | 'L12')[];
  noRepeatIfTakenIn?: ('L9' | 'L10')[];
  coReqForCourseIds?: string[];
  rfCredits?: number;
  note?: string;
}

export interface StudentProfile {
  name: string;
  currentGrade: StudentGrade;
  citizenship: Citizenship;
  budget: BudgetPreference;
  gpa: number;
  secondLang: SecondLang;
  secondLangLevel: SecondLangLevel;
  l10MainElectiveId: string;
  tookApSeminarL10: boolean;
  artCompletedInL10: boolean;
  inRegenerativeFellows: boolean;
  rfCurrentCredits: number;
  tookProgrammingL9L10: boolean;
  tookKlasikAhlakL9L10: boolean;
  tookKuranL9L10: boolean;
  tookGirisimcilikL9L10: boolean;
  hasTwoYearArtClub: boolean;
  doesHandDrawing: boolean;
  hasCodingBackground: boolean;
  l10MathPhysicsAbove85: boolean;
  regionPriorities: Record<RegionId, RegionPriority>;
  selectedTrackIds: string[];
}

export interface CoursePlan {
  l11MainIds: string[];
  l11GroupIds: string[];
  l12MainIds: string[];
  l12GroupIds: string[];
}

export interface TrackDefinition {
  id: string;
  name: string;
  shortName: string;
  phase: 1 | 2;
  description: string;
  exampleCareers: string[];
  keyCourseIds: string[];
  yksScoreType: YksScoreType;
}

export type PathwayStatus = 'open' | 'conditional' | 'eliminated';

export interface CourseMatchPill {
  label: string;
  met: boolean;
  required: boolean;
}

export interface PathwayDefinition {
  id: string;
  region: RegionId;
  country: string;
  university: string;
  program: string;
  qsRankLabel: string;
  qsRankNumeric: number;
  title: string;
  degreeDuration: string;
  tuitionBand: 'free' | 'low_scholarship' | 'moderate' | 'high_self_funded' | 'high_need_blind';
  tuitionLabel: string;
  instructionLanguage: 'EN' | 'TR' | 'DE_FR_NL';
  relevantTrackIds: string[];
  examplePrograms: string[];
  requiredExams: string[];
  deadlineNote: string;
  sourceNote: string;
  /** Varsa gelen_json/<dossierId>.json derin resmi dosyasına bağlanır */
  dossierId?: string;
  /** Topluluk JSON dosyası ile eklenen başlangıç kartı ise true */
  verificationStatus?: 'verified_dossier' | 'yok_atlas_ref' | 'community_starter';
  evaluate: (
    profile: StudentProfile,
    plan: CoursePlan,
    ctx: EvaluationContext
  ) => Omit<PathwayEvaluation, 'pathway'>;
}

export interface EvaluationContext {
  l10CoreApIds: string[];
  l11CoreApExams: string[];
  l12CoreApExams: string[];
  totalCoreApByL11: number;
  totalCoreApByL12: number;
  hasApCalcBcByL11: boolean;
  hasApCalcBcByL12: boolean;
  hasApCalcAbOrBcByL11: boolean;
  hasApPhysicsCByL11: boolean;
  hasApPhysicsCByL12: boolean;
  hasAnyPhysicsL11L12: boolean;
  hasApChemistry: boolean;
  hasApBiologyByL11: boolean;
  hasApBiologyByL12: boolean;
  hasApCsAByL11: boolean;
  hasApCsAByL12: boolean;
  hasLamcL12: boolean;
  hasApCapstone: boolean;
  hasProjectOrDesignL11L12: boolean;
  hasArtPortfolioL11L12: boolean;
  // EA / SÖZ / Tıp genişletilmiş bayraklar
  hasApEcon: boolean;
  hasApStats: boolean;
  hasApPsych: boolean;
  hasApHistory: boolean;
  hasApEngLangOrLit: boolean;
  hasFullYksLit: boolean;
  hasFullYksSocial: boolean;
  // YKS açıkları
  yksPhysicsGap: boolean;
  yksChemGap: boolean;
  yksBioGap: boolean;
  yksGeoGap: boolean;
  hasL12YksBridge: boolean;
}

export interface ValidationIssue {
  id: string;
  severity: 'error' | 'warning' | 'info';
  grade: 'L11' | 'L12' | 'GENEL';
  code?: string;
  title: string;
  detail: string;
  actionHint?: string;
}

export interface PathwayEvaluation {
  pathway: PathwayDefinition;
  status: PathwayStatus;
  headline: string;
  courseMatches: CourseMatchPill[];
  reasons: string[];
  advantages: string[];
  risks: string[];
  bridgeActions: string[];
  eliminatedAtStep?: 1 | 2 | 3;
}

export interface WorkloadAnalysis {
  l11Score: number;
  l11Level: 'Dengeli' | 'Yoğun' | 'Çok Yoğun' | 'Aşırı / Yüksek GPA Riski';
  l12Score: number;
  l12Level: 'Dengeli' | 'Yoğun' | 'Çok Yoğun' | 'Aşırı / Yüksek GPA Riski';
  estimatedObp: number;
  gpaRiskNote: string;
  advantages: string[];
  risks: string[];
}

export interface YksGapItem {
  subject: string;
  scoreType?: YksScoreType;
  status: 'covered' | 'partial_gap' | 'missing';
  takenCourses: string[];
  missingTopics: string[];
  bridgeOptions: string[];
}

export interface TimelineItem {
  period: string;
  title: string;
  category: 'AP' | 'YKS' | 'EU_IT' | 'UK' | 'US' | 'OKUL';
  detail: string;
  appliesTo: string[];
}

export interface SavedScenario {
  id: string;
  name: string;
  subtitle: string;
  createdAt: string;
  profile: StudentProfile;
  plan: CoursePlan;
}
