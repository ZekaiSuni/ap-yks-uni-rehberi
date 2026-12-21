import { RegionId } from './domain';

export type DossierFieldCategory =
  | 'cs_software'
  | 'core_engineering'
  | 'design_3d_modeling'
  | 'biomedical_bioeng'
  | 'molecular_compbio'
  | 'medicine_health'
  | 'econ_business_finance'
  | 'law_ir_politics'
  | 'psychology_cogsci'
  | 'humanities_arts_media';

export const DOSSIER_FIELD_META: Record<
  DossierFieldCategory,
  { label: string; shortLabel: string; color: string }
> = {
  cs_software: {
    label: 'Bilgisayar Bilimi, Yazılım & 3B Simülasyon',
    shortLabel: 'CS / Yazılım',
    color: '#1e40af',
  },
  core_engineering: {
    label: 'Çekirdek Mühendislik (Makine, EE, Malzeme, Robotik)',
    shortLabel: 'Çekirdek Müh.',
    color: '#0f766e',
  },
  design_3d_modeling: {
    label: '3B Modelleme, Mimarlık & Endüstriyel Tasarım',
    shortLabel: '3B / Mimarlık',
    color: '#9a3412',
  },
  biomedical_bioeng: {
    label: 'Biyomedikal / Biyomühendislik',
    shortLabel: 'Biyomedikal',
    color: '#6b21a8',
  },
  molecular_compbio: {
    label: 'Moleküler Biyoloji, Genetik & Temel Bilimler',
    shortLabel: 'MolBiyo / Fen',
    color: '#166534',
  },
  medicine_health: {
    label: 'Tıp, Diş Hekimliği & Sağlık Bilimleri',
    shortLabel: 'Tıp / Sağlık',
    color: '#b91c1c',
  },
  econ_business_finance: {
    label: 'Ekonomi, İşletme & Finans',
    shortLabel: 'Ekonomi / İşl.',
    color: '#b45309',
  },
  law_ir_politics: {
    label: 'Hukuk, Siyaset & Uluslararası İlişkiler',
    shortLabel: 'Hukuk / Uİ',
    color: '#334155',
  },
  psychology_cogsci: {
    label: 'Psikoloji & Bilişsel Bilimler',
    shortLabel: 'Psikoloji',
    color: '#0e7490',
  },
  humanities_arts_media: {
    label: 'Beşeri Bilimler, Edebiyat, Medya & Sanat',
    shortLabel: 'Sözel / Sanat',
    color: '#9d174d',
  },
};

export const DOSSIER_FIELD_ORDER: DossierFieldCategory[] = [
  'cs_software',
  'core_engineering',
  'design_3d_modeling',
  'biomedical_bioeng',
  'molecular_compbio',
  'medicine_health',
  'econ_business_finance',
  'law_ir_politics',
  'psychology_cogsci',
  'humanities_arts_media',
];

export interface DossierProgram {
  field_category: DossierFieldCategory;
  name: string;
  ucas_or_program_code?: string | null;
  degree_type: string | null;
  duration_years: number | string | null;
  language: string | null;
  numerus_fixus_or_capped?: boolean | null;
  subject_specific_prereqs: string[];
  official_program_url: string;
}

export interface DossierEntranceTest {
  exam_name: string;
  modules_or_topics: string;
  test_dates: string;
  applies_to_programs: string;
}

export interface DossierDeadline {
  round: string;
  date: string;
  note: string;
}

export interface DossierScholarship {
  name: string;
  coverage: string;
  criteria: string;
  deadline: string;
}

export interface UniversityDossier {
  id: string;
  university_name: string;
  country: string;
  region: RegionId;
  official_domain: string;
  academic_year_checked: string;
  qs_2026_overall: string | null;
  qs_2026_engineering_or_subject?: string | null;
  programs: DossierProgram[];
  turkish_diploma_policy: {
    direct_entry_allowed: boolean | string;
    requires_yks_placement: boolean | string;
    requires_foundation_or_studienkolleg: boolean | string;
    minimum_gpa_percent: string | null;
    details: string;
  };
  ap_requirements: {
    ap_required_or_accepted: string;
    min_ap_count: string;
    min_ap_scores: string;
    ap_calc_ab_accepted: boolean | string;
    mandatory_ap_subjects_by_field: Partial<Record<DossierFieldCategory, string[]>>;
    excluded_ap_subjects: string[];
    ap_seminar_research_counted: boolean | string;
    ap_credit_exemption_note: string;
  };
  standardized_and_entrance_tests: {
    sat_act_policy: string;
    subject_entrance_tests: DossierEntranceTest[];
    interview_required: string;
  };
  language_requirements: {
    english_tests_and_min_scores: string;
    rc_english_medium_waiver_accepted: boolean | string;
    local_language_requirement: string | null;
    notes?: string;
  };
  application_process: {
    portal: string;
    deadlines: DossierDeadline[];
    reference_letters_count: string;
    essays_or_personal_statement: string;
    portfolio_or_maker_supplement: string;
    required_documents_checklist: string[];
  };
  costs_and_scholarships: {
    annual_tuition_non_eu: string;
    annual_tuition_eu: string | null;
    estimated_annual_living_cost: string;
    visa_blocked_account_or_proof: string;
    scholarships_for_tr_citizens: DossierScholarship[];
    need_blind_for_internationals: boolean | string;
    notes?: string;
  };
  masters_bridge_note?: string | null;
  fit_by_field: Partial<Record<DossierFieldCategory, string | null>>;
  general_notes: {
    advantages: string[];
    risks_and_traps: string[];
    rk_l11_l12_course_advice: string;
  };
  verification_gaps: string[];
  source_urls: string[];
  verified_date: string;
}

export interface DossierQueueEntry {
  order: number;
  id: string;
  name: string;
  country: string;
  region: RegionId;
  official_domain: string;
  status: 'pending' | 'done' | string;
  verified_date: string | null;
}

export interface DossierProgressSummary {
  totalPlanned: number;
  verifiedCount: number;
  byRegion: Record<RegionId, { total: number; done: number }>;
  queue: DossierQueueEntry[];
  syncedAt: string;
}
