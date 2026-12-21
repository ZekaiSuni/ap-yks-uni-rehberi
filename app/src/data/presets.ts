import { CoursePlan, SavedScenario, StudentProfile } from '../types/domain';

export const DEFAULT_NEUTRAL_PROFILE: StudentProfile = {
  name: 'Örnek Lise Öğrencisi (L10)',
  currentGrade: 'L10',
  citizenship: 'TR',
  budget: 'moderate',
  gpa: 90.0,
  secondLang: 'Almanca',
  secondLangLevel: 'A2',
  l10MainElectiveId: 'art_resim',
  tookApSeminarL10: false,
  artCompletedInL10: true,
  inRegenerativeFellows: false,
  rfCurrentCredits: 0,
  tookProgrammingL9L10: false,
  tookKlasikAhlakL9L10: false,
  tookKuranL9L10: false,
  tookGirisimcilikL9L10: false,
  hasTwoYearArtClub: false,
  doesHandDrawing: false,
  hasCodingBackground: false,
  l10MathPhysicsAbove85: true,
  regionPriorities: {
    EU: 'primary',
    TR: 'primary',
    UK: 'conditional',
    US: 'conditional',
  },
  selectedTrackIds: [
    'cs_software_modeling',
    'core_engineering_cad',
    'design_3d_industrial',
    'econ_business_finance',
    'law_ir_politics',
  ],
};

export const TEMPLATE_STEM_PROFILE: StudentProfile = {
  ...DEFAULT_NEUTRAL_PROFILE,
  name: 'Şablon: Mühendislik, CS & 3B Tasarım (SAY)',
  l10MainElectiveId: 'sci_ap_kimya',
  artCompletedInL10: false,
  tookApSeminarL10: true,
  doesHandDrawing: true,
  hasCodingBackground: true,
  selectedTrackIds: [
    'cs_software_modeling',
    'core_engineering_cad',
    'design_3d_industrial',
    'biomed_medtech',
    'molbio_compbio',
  ],
};

export const TEMPLATE_MED_PROFILE: StudentProfile = {
  ...DEFAULT_NEUTRAL_PROFILE,
  name: 'Şablon: Tıp, Diş & Yaşam Bilimleri (SAY)',
  l10MainElectiveId: 'sci_ap_kimya',
  artCompletedInL10: false,
  gpa: 94.0,
  selectedTrackIds: ['medicine_health', 'molbio_compbio', 'biomed_medtech'],
};

export const TEMPLATE_EA_PROFILE: StudentProfile = {
  ...DEFAULT_NEUTRAL_PROFILE,
  name: 'Şablon: Ekonomi, İşletme, Hukuk & Psikoloji (EA)',
  l10MainElectiveId: 'art_resim',
  artCompletedInL10: true,
  tookApSeminarL10: true,
  selectedTrackIds: ['econ_business_finance', 'law_ir_politics', 'psychology_cogsci'],
};

export const TEMPLATE_SOZ_ARTS_PROFILE: StudentProfile = {
  ...DEFAULT_NEUTRAL_PROFILE,
  name: 'Şablon: Sözel, Uluslararası İlişkiler & Sanat (SÖZ/DİL)',
  l10MainElectiveId: 'art_resim',
  artCompletedInL10: true,
  tookApSeminarL10: true,
  doesHandDrawing: true,
  hasTwoYearArtClub: true,
  selectedTrackIds: ['humanities_arts_media', 'law_ir_politics', 'design_3d_industrial'],
};

export const PROFILE_TEMPLATES: Array<{
  id: string;
  label: string;
  profile: StudentProfile;
  recommendedPresetId?: string;
}> = [
  { id: 'blank', label: 'Sıfırdan Öğrenci', profile: DEFAULT_NEUTRAL_PROFILE },
  {
    id: 'stem',
    label: 'Mühendislik / CS / 3B',
    profile: TEMPLATE_STEM_PROFILE,
    recommendedPresetId: 'preset_stem_balanced',
  },
  {
    id: 'med',
    label: 'Tıp / Sağlık (SAY)',
    profile: TEMPLATE_MED_PROFILE,
    recommendedPresetId: 'preset_med_bio_chem',
  },
  {
    id: 'ea',
    label: 'Ekonomi / Hukuk / Psik. (EA)',
    profile: TEMPLATE_EA_PROFILE,
    recommendedPresetId: 'preset_ea_econ_law',
  },
  {
    id: 'soz',
    label: 'Sözel / Sanat / Medya',
    profile: TEMPLATE_SOZ_ARTS_PROFILE,
    recommendedPresetId: 'preset_soz_arts_portfolio',
  },
];

export interface PresetScenario {
  id: string;
  name: string;
  badge: string;
  subtitle: string;
  plan: CoursePlan;
}

export const PRESET_SCENARIOS: PresetScenario[] = [
  {
    id: 'preset_stem_balanced',
    name: 'STEM & Tasarım Dengeli (AP + Sanat)',
    badge: 'SAY • Yurtdışı & TR Dengeli',
    subtitle: 'L11: Edeb.&Tek. + AP Calc BC + AP Fizik C Mech + AP CS A | L12: Modern Roman + LAMC + AP Biyo + Resim + Fizik YKS',
    plan: {
      l11MainIds: ['eng_edebiyat_tek', 'math_ap_calc_bc_l11', 'sci_ap_fizik_c_mech', 'cs_ap_csa'],
      l11GroupIds: ['grp_l11_mat_uyg'],
      l12MainIds: ['eng_modern_roman', 'math_lamc', 'sci_ap_bio', 'art_resim', 'sci_fizik_yks'],
      l12GroupIds: [],
    },
  },
  {
    id: 'preset_med_bio_chem',
    name: 'Tıp & Yaşam Bilimleri (IMAT / UCAT / YKS)',
    badge: 'SAY • Tıp & Sağlık',
    subtitle: 'L11: Edeb.&Tek. + AP Calc AB + AP Biyoloji + Kimya 2 | L12: Modern Roman + Resim + Fizik 2 + Seçmeli Biyo YKS + İnsan Hastalıkları',
    plan: {
      l11MainIds: ['eng_edebiyat_tek', 'math_ap_calc_ab', 'sci_ap_bio', 'sci_kimya2'],
      l11GroupIds: [],
      l12MainIds: ['eng_modern_roman', 'art_resim', 'sci_fizik2', 'sci_bio_yks', 'sci_insan_hastaliklari'],
      l12GroupIds: [],
    },
  },
  {
    id: 'preset_ea_econ_law',
    name: 'Eşit Ağırlık: Ekonomi, İşletme & Hukuk',
    badge: 'EA • LSE / Bocconi / TR EA',
    subtitle: 'L11: AP English Lang + AP Calc BC + AP Ekonomi + AP Karşılaştırmalı Devlet | L12: Modern Roman + AP İstatistik + AP Psikoloji + Seçmeli TDE YKS + M4 Geo',
    plan: {
      l11MainIds: ['eng_ap_lang', 'math_ap_calc_bc_l11', 'soc_ap_econ', 'soc_ap_comp_gov'],
      l11GroupIds: ['grp_l11_mat_uyg'],
      l12MainIds: ['eng_modern_roman', 'math_ap_stats', 'soc_ap_psych', 'tde_yks', 'math_m4'],
      l12GroupIds: [],
    },
  },
  {
    id: 'preset_soz_arts_portfolio',
    name: 'Sözel, Uluslararası İlişkiler & Portfolyo',
    badge: 'SÖZ/EA • Sciences Po / Sanat',
    subtitle: 'L11: AP English Lit + AP Avrupa Tarihi + Sinema 1 + AP Sanat Tarihi | L12: AP Araştırma + Sinema 2 + Seçmeli TDE YKS + Çağdaş Tarih + AP Çizim',
    plan: {
      l11MainIds: ['eng_ap_lit', 'soc_ap_euro', 'eng_sinema1', 'art_ap_sanat_tarihi'],
      l11GroupIds: [],
      l12MainIds: ['eng_ap_research', 'eng_sinema2', 'tde_yks', 'soc_cagdas_tarih', 'art_ap_cizim'],
      l12GroupIds: [],
    },
  },
  {
    id: 'preset_tr_yks_obp',
    name: 'Türkiye YKS Sayısal & OBP Koruyucu',
    badge: 'SAY • Sıfır AYT Açığı',
    subtitle: 'L11: Edeb.&Tek. + M3 + Fizik 2 + Biyoloji 2 | L12: Modern Roman + Resim + M4 Geometri + Kimya YKS + Fizik YKS',
    plan: {
      l11MainIds: ['eng_edebiyat_tek', 'math_m3', 'sci_fizik2', 'sci_bio2'],
      l11GroupIds: ['grp_l11_mat_uyg'],
      l12MainIds: ['eng_modern_roman', 'art_resim', 'math_m4', 'sci_kimya_yks', 'sci_fizik_yks'],
      l12GroupIds: [],
    },
  },
];

export const INITIAL_SAVED_SCENARIOS: SavedScenario[] = PRESET_SCENARIOS.map((p) => ({
  id: p.id,
  name: p.name,
  subtitle: p.subtitle,
  createdAt: '2026-12-21',
  profile:
    p.id === 'preset_ea_econ_law'
      ? TEMPLATE_EA_PROFILE
      : p.id === 'preset_med_bio_chem'
      ? TEMPLATE_MED_PROFILE
      : p.id === 'preset_soz_arts_portfolio'
      ? TEMPLATE_SOZ_ARTS_PROFILE
      : TEMPLATE_STEM_PROFILE,
  plan: p.plan,
}));
