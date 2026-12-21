import {
  CourseMatchPill,
  CoursePlan,
  EvaluationContext,
  PathwayDefinition,
  PathwayEvaluation,
  StudentProfile,
} from '../types/domain';

type TrSelectivityTier = 'ultra_scholarship' | 'top_state' | 'broad_top';

interface TrEvaluateConfig {
  tier: TrSelectivityTier;
  minOpenGpa: number;
  maxGapLabel: string;
  openHeadline: string;
  partialOpenHeadline?: string;
  conditionalReason: string;
  reasons: string[];
  advantages: string[];
  risks: string[];
  bridgeActions: string[];
  apCreditNote?: boolean;
}

/**
 * Türkiye Zirve 6 üniversitesi için OBP, L11/L12 Matematik varlığı ve 4 AYT alan açığını
 * seçicilik kademesine göre değerlendiren ortak yardımcı.
 */
function evaluateTrPathway(
  profile: StudentProfile,
  plan: CoursePlan,
  ctx: EvaluationContext,
  cfg: TrEvaluateConfig
): Omit<PathwayEvaluation, 'pathway'> {
  const hasYksMath =
    ctx.hasApCalcAbOrBcByL11 ||
    ctx.hasApCalcBcByL12 ||
    plan.l11MainIds.includes('math_m3') ||
    plan.l12MainIds.includes('math_m7');

  const missingSubjects: string[] = [];
  if (ctx.yksGeoGap) missingSubjects.push('Geometri');
  if (ctx.yksPhysicsGap) missingSubjects.push('Fizik');
  if (ctx.yksChemGap) missingSubjects.push('Kimya/Organik');
  if (ctx.yksBioGap) missingSubjects.push('Biyoloji');

  const gapCount = missingSubjects.length;
  const obp = Number((profile.gpa * 0.6).toFixed(1));

  const courseMatches: CourseMatchPill[] = [
    { label: 'YKS Kalkülüs & Mat.', met: hasYksMath, required: true },
    { label: 'YKS Geometri', met: !ctx.yksGeoGap, required: cfg.tier === 'ultra_scholarship' },
    { label: 'YKS Fizik Kapsamı', met: !ctx.yksPhysicsGap, required: true },
    { label: 'YKS Kimya/Biyo Kapsamı', met: !ctx.yksChemGap && !ctx.yksBioGap, required: false },
  ];
  if (cfg.apCreditNote) {
    courseMatches.push({
      label: 'AP 1. Sınıf Ders Muafiyeti (4–5)',
      met: ctx.totalCoreApByL12 >= 3,
      required: false,
    });
  }

  if (profile.regionPriorities.TR === 'excluded') {
    return {
      status: 'eliminated',
      headline: 'Türkiye kapsam dışı bırakıldı',
      courseMatches,
      reasons: ['Adım 2’de Türkiye kapsam dışı.'],
      advantages: [],
      risks: [],
      bridgeActions: [],
      eliminatedAtStep: 2,
    };
  }

  const obpOk = profile.gpa >= cfg.minOpenGpa;
  const missingStr = missingSubjects.join(', ');

  if (!hasYksMath || !obpOk) {
    const whyParts: string[] = [];
    if (!hasYksMath) whyParts.push('L11/L12 Matematik (AP Calc / M3 / M7) seçili değil');
    if (!obpOk) whyParts.push(`GPA ${profile.gpa} (~${obp}/60 OBP) < ${cfg.minOpenGpa} hedefi`);
    return {
      status: 'conditional',
      headline: `Şartlı — ${whyParts.join(' & ')} (${cfg.maxGapLabel})`,
      courseMatches,
      reasons: [cfg.conditionalReason, ...cfg.reasons],
      advantages: cfg.advantages,
      risks: [
        ...(gapCount > 0 ? [`Eksik AYT alanları (${gapCount}/4): ${missingStr}.`] : []),
        ...cfg.risks,
      ],
      bridgeActions: cfg.bridgeActions,
    };
  }

  if (cfg.tier === 'ultra_scholarship') {
    if (gapCount >= 3) {
      return {
        status: 'conditional',
        headline: `Şartlı — ${gapCount}/4 AYT Açığı (${missingStr}) Tam Burs Eşiğini Zorlar`,
        courseMatches,
        reasons: [
          `~${profile.gpa} (%yüksek not ortalaması bandı → ~${obp}/60 OBP) güçlü; ancak ${cfg.maxGapLabel} bandında ${gapCount} AYT dersinin (${missingStr}) okul dışı kapatılması gerekir.`,
          ...cfg.reasons,
        ],
        advantages: cfg.advantages,
        risks: [`Eksik AYT konuları: ${missingStr}.`, ...cfg.risks],
        bridgeActions: cfg.bridgeActions,
      };
    }
    return {
      status: 'open',
      headline:
        gapCount > 0
          ? `${cfg.openHeadline} (${gapCount} Kalan AYT Açığı: ${missingStr})`
          : cfg.openHeadline,
      courseMatches,
      reasons: cfg.reasons,
      advantages: cfg.advantages,
      risks: gapCount > 0 ? [`Kalan AYT açığı (${missingStr}) L12/yaz döneminde kapatılmalıdır.`, ...cfg.risks] : cfg.risks,
      bridgeActions: cfg.bridgeActions,
    };
  }

  // top_state ve broad_top
  const isBlockedByGaps = gapCount === 4 || (gapCount === 3 && !ctx.hasL12YksBridge);
  if (isBlockedByGaps) {
    return {
      status: 'conditional',
      headline: `Şartlı — ${gapCount}/4 AYT Açığı (${missingStr}) İçin L12 YKS Köprüsü Yok`,
      courseMatches,
      reasons: [
        `OBP (~${obp}/60) yüksek olsa da ${missingStr} alanlarında MEB AYT kapsam açığı bulunuyor ve L12'de YKS köprü dersi seçilmedi.`,
        ...cfg.reasons,
      ],
      advantages: cfg.advantages,
      risks: [`Eksik AYT konuları: ${missingStr}.`, ...cfg.risks],
      bridgeActions: cfg.bridgeActions,
    };
  }

  return {
    status: 'open',
    headline:
      gapCount === 3 && ctx.hasL12YksBridge
        ? `${cfg.partialOpenHeadline ?? cfg.openHeadline} — Kalan Açık (${missingStr}) Takip Edilmeli`
        : cfg.openHeadline,
    courseMatches,
    reasons: cfg.reasons,
    advantages: cfg.advantages,
    risks: gapCount > 0 ? [`Kalan AYT açığı (${missingStr}) sistemli tamamlanmalıdır.`, ...cfg.risks] : cfg.risks,
    bridgeActions: cfg.bridgeActions,
  };
}

/**
 * QS World University Rankings 2026 — İlk 300 (ve Türkiye Mühendislik İlk 300)
 * 26 Seçkin Somut "Üniversite × Bölüm" Karar Matrisi (Sayı şişirilmeden yüksek kalite eşiği)
 * Kaynaklar: QS WUR 2026 / QS Engineering 2026 + Resmi 2025-2026 üniversite kabul/harç sayfaları + YÖK Atlas
 */
export const PATHWAYS: PathwayDefinition[] = [
  // ===================== 1. KITA AVRUPASI — QS 2026 İLK 300 (12 SEÇKİN PROGRAM) =====================
  {
    id: 'eu_polimi_eng_sci',
    dossierId: 'eu_polimi',
    region: 'EU',
    country: 'İtalya',
    university: 'Politecnico di Milano',
    program: 'B.Sc. Engineering Science / Industrial & Process / Interaction Design (İng.)',
    qsRankLabel: 'QS #98 (2027: #87)',
    qsRankNumeric: 98,
    title: 'Politecnico di Milano — Engineering Science / Industrial / Interaction Design',
    degreeDuration: '3 Yıl • İngilizce',
    tuitionBand: 'low_scholarship',
    tuitionLabel: '€157 – €3.943/yıl (ISEEU) | DSU Bursu: €5.857–€8.248/yıl + Yemek/Yurt',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'design_3d_industrial', 'biomed_medtech'],
    examplePrograms: [
      'Engineering Science (İng. — 180 yer, 35 Non-EU; CS/ML + Makine + EE + Malzeme çekirdek!)',
      'Industrial Eng. (Piacenza, 25 Non-EU) & Process Eng. (Cremona, 25 Non-EU)',
      'Interaction Design (İng. — Lecco, 10 Non-EU; TOLD-EN) & Architectural Design ENG',
    ],
    requiredExams: ['TOL / TOLC-I / CEnT-S / SAT (≥30/100; erken kayıt 75/100)', 'Interaction Design: TOLD-EN (Mart–Mayıs)', 'İngilizce (İngilizce eğitim veren özel Türk lisesi İng. lise belgesi geçerli!)'],
    deadlineNote: 'L12 Mart–Mayıs (Test) • 3 Haz SAT • DSU ~5 Ağu',
    sourceNote: 'Resmi 2027/28 Mühendislik & Tasarım Çağrıları Doğrulandı (polimi.it, 16.12.2026 — QS #98 / 2027 #87).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'L11 İleri Matematik (SAT/TOL)', met: ctx.hasApCalcAbOrBcByL11 || ctx.hasApCalcBcByL12, required: true },
        { label: 'L11/L12 Fizik (TOL/CEnT-S)', met: ctx.hasAnyPhysicsL11L12, required: true },
        { label: 'İngilizce Lise Belgesi (İngilizce eğitim veren özel Türk lisesi ✓)', met: true, required: false },
      ];
      if (profile.regionPriorities.EU === 'excluded') {
        return { status: 'eliminated', headline: 'Kıta Avrupası kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de Avrupa kapsam dışı seçildi.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (!ctx.hasAnyPhysicsL11L12) {
        return {
          status: 'conditional',
          headline: 'Şartlı — TOL/CEnT-S Mühendislik Testi İçin Fizik Eksik',
          courseMatches,
          reasons: ['PoliMi mühendislik giriş sınavında (TOL/CEnT-S) Fizik ve Matematik soruları bulunur; SAT alternatifi de mevcuttur.'],
          advantages: ['QS #98 (2027: #87), Design #7, Engineering #20; ISEEU ile €157’den başlayan harç + DSU bursu (€5.857–€8.248).'],
          risks: ['L11–L12 Fizik alınmazsa TOL/CEnT-S rekabeti düşer.'],
          bridgeActions: ['L11/L12’ye Fizik 2 veya AP Fizik C ekleyin + SAT (1400+) alın.'],
        };
      }
      return {
        status: 'open',
        headline: 'Tam Açık — QS #98 (2027 #87), DSU €5.8k–€8.2k & İngilizce lise eğitimi Muafiyeti ✓',
        courseMatches,
        reasons: ['12 yıllık Türk diploması + SAT / CEnT-S / TOL (≥30/100) ile kabul test temellidir; mülakat ve portfolyo şartı yoktur.'],
        advantages: ['QS Subject 2026: Design #7, Architecture #6, Mechanical #14, Engineering #20.', 'ISEEU Parificato ile €157–€3.943 harç + DSU bursu (€5.857–€8.248); İngilizce öğretim yapan İngilizce eğitim veren özel Türk lisesi diploması dil şartını karşılar!'],
        risks: ['CS, Mechanical, Biomedical ve Product Design lisansları YALNIZ İtalyanca (kayıt öncesi B2); İngilizce programlarda da mezuniyet öncesi İtalyanca B2 (OFA) gerekir; YKS şartı International Office’ten yazılı teyit edilmeli.'],
        bridgeActions: ['L11/L12’de yüksek SAT (1400+) veya CEnT-S alıp Engineering Science (35 Non-EU) / Interaction Design (TOLD-EN) sıralamasına girin; DSU için ISEEU belgelerini ilkbaharda hazırlayın.'],
      };
    },
  },
  {
    id: 'eu_sapienza_bioinfo',
    dossierId: 'eu_sapienza',
    region: 'EU',
    country: 'İtalya',
    university: 'Sapienza University of Rome',
    program: 'B.Sc. Applied CS & AI (60 Non-EU) • Bioinformatics (5) • MolBio Latina (30) • Sustainable Building',
    qsRankLabel: 'QS 2026 #128',
    qsRankNumeric: 128,
    title: 'Sapienza Roma — Applied CS & AI / Bioinformatics / Molecular Biology',
    degreeDuration: '3 Yıl • İngilizce',
    tuitionBand: 'low_scholarship',
    tuitionLabel: 'TR Band B Sabit Harç: €856/yıl! | LazioDiSCo: €186 Harç + €6.571–€7.557 + 2 Öğün',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'molbio_compbio', 'core_engineering_cad'],
    examplePrograms: [
      'Applied CS & AI (ACSAI — 60 Non-EU; CEnT-S/SAT >960; komisyon mülakat yapabilir)',
      'Bioinformatics (YALNIZ 5 Non-EU! Sadece CEnT-S >18, SAT yok!)',
      'Molecular Biology, MedChem & CS (Latina — 30 Non-EU; CEnT-S/SAT)',
    ],
    requiredExams: [
      'CEnT-S (@CASA dahil; Bioinformatics için tek yol!) veya SAT (ACSAI >960, kod 9038)',
      'YKS (TYT + AYT ≥ 0,5) + e-Devlet/ÖSYM Doğrulama + ARDI (KESİN ŞART!)',
      'MoveIN Önseçim (GPA ≥75; son tarih ~15 Mayıs) + IELTS 5.5 / TOEFL 72–80 (İngilizce lise muafiyeti yok)',
    ],
    deadlineNote: 'MoveIN ~15 May • Test ~18 Haz • Universitaly 30 Haz • DiSCo ~22 Tem',
    sourceNote: 'Resmi 2026/27 Çağrıları & 2027/28 MoveIN Doğrulandı (uniroma1.it, 17.12.2026 — QS #128).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'AP Kimya / Fen (CEnT-S)', met: ctx.hasApChemistry, required: true },
        { label: 'Biyoloji (Bioinfo/MolBio İçin)', met: ctx.hasApBiologyByL12 || !ctx.yksBioGap, required: false },
        { label: 'YKS TYT+AYT (Kesin Şart!)', met: profile.regionPriorities.TR !== 'excluded', required: true },
        { label: 'İleri Matematik (CEnT-S / SAT)', met: ctx.hasApCalcAbOrBcByL11, required: true },
      ];
      if (profile.regionPriorities.EU === 'excluded') {
        return { status: 'eliminated', headline: 'Kıta Avrupası kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de Avrupa kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (profile.regionPriorities.TR === 'excluded') {
        return {
          status: 'conditional',
          headline: 'Şartlı — Türkiye Kapsam Dışı Ama Sapienza YKS (TYT+AYT ≥0,5) Zorunlu Tutuyor!',
          courseMatches,
          reasons: ['Sapienza Türkiye kuralı: 12 yıllık diploma + ÖSYM doğrulanabilir YKS (TYT ve AYT min 0,5) + ARDI belgesi kesin şarttır.'],
          advantages: ['Türkiye Band B sabit harç €856/yıl! LazioDiSCo bursuyla €186 harç + €6.571–€7.557 + günde 2 öğün.'],
          risks: ['YKS olmadan kayıt yapılamaz.'],
          bridgeActions: ['L12’de YKS’ye (TYT+AYT) mutlaka girip belgeyi ÖSYM doğrulamalı saklayın.'],
        };
      }
      const hasBio = ctx.hasApBiologyByL12 || !ctx.yksBioGap;
      return {
        status: hasBio ? 'open' : 'conditional',
        headline: hasBio ? 'Tam Açık — TR Band B €856/yıl Sabit Harç + ACSAI (60) & MolBio (30)!' : 'ACSAI (60 Non-EU) Tam Açık; Bioinformatics/MolBio İçin L12 Biyoloji Önerilir',
        courseMatches,
        reasons: [
          hasBio
            ? 'Band B €856/yıl sabit harç + MoveIN GPA (≥75) rahatça aşılıyor; ACSAI (60), Latina MolBio (30) ve Bioinformatics (5) yolları açık.'
            : 'Applied CS & AI (60 Non-EU) tam açık; ancak Bioinformatics/Latina MolBio için L11/L12’de Biyoloji altyapısı CEnT-S’te avantaj sağlar.',
        ],
        advantages: ['Türkiye Band B ile ISEE olmadan bile €856/yıl sabit harç!', 'LazioDiSCo bursuyla €186 harç + €6.571–€7.557 + 2 öğün (kadın STEM +%20); CEnT-S @CASA evden alınabilir.'],
        risks: ['Bioinformatics Non-EU kontenjanı YALNIZ 5 yer (ve sadece CEnT-S >18, SAT geçmiyor!); YKS TYT+AYT kesin şart; ACSAI’de komisyon online mülakat yapabilir.'],
        bridgeActions: ['CEnT-S (ve ACSAI için SAT >960) + IELTS 5.5/TOEFL 80 + YKS belgesini MoveIN/Universitaly takvimine göre tamamlayın.'],
      };
    },
  },
  {
    id: 'eu_bologna_genomics',
    dossierId: 'eu_bologna',
    region: 'EU',
    country: 'İtalya',
    university: 'University of Bologna',
    program: 'B.Sc. Genomics (12 Non-EU • SAT) & Building Construction Eng. Ravenna (190 Non-EU • CEnT-S)',
    qsRankLabel: 'QS 2027 #123',
    qsRankNumeric: 123,
    title: 'University of Bologna — Genomics (SAT) & Building Construction Eng. (İng.)',
    degreeDuration: '3 Yıl • İngilizce',
    tuitionBand: 'low_scholarship',
    tuitionLabel: '€157 + ISEE (≤€27k: €0 değişken | Tavan ~€2.962) • ER.GO: €3.586–€8.247/yıl',
    instructionLanguage: 'EN',
    relevantTrackIds: ['molbio_compbio', 'core_engineering_cad'],
    examplePrograms: [
      'B.Sc. Genomics (İng. — 12 Non-EU; YALNIZ 1. tur SAT ≥600, kod 6993)',
      'B.Sc. Building Construction Engineering (Ravenna — 190 Non-EU; CEnT-S + B2)',
      'CS, Biomedical Eng. & Industrial Design lisansları YALNIZ İtalyanca (M.Sc. İng.!)',
    ],
    requiredExams: [
      'Genomics (Non-EU): YALNIZ SAT ≥600 (kod 6993, B2’yi karşılar!) | Building: CEnT-S (@HOME dahil) + B2',
      'YKS TYT+AYT Geçiş Belgesi (Kesin Şart!) + Değer Belgesi (CIMEA/ARDI)',
    ],
    deadlineNote: 'Genomics SAT ~25 May • Building CEnT-S Mar/Haz • ER.GO ~24 Ağu',
    sourceNote: 'Resmi 2026/27 Çağrıları & ER.GO Doğrulandı (unibo.it, 17.12.2026 — QS 2027 #123).',
    evaluate: (profile, _plan, ctx) => {
      const hasBio = ctx.hasApBiologyByL12 || !ctx.yksBioGap;
      const courseMatches: CourseMatchPill[] = [
        { label: 'AP Kimya (L10)', met: ctx.hasApChemistry, required: true },
        { label: 'Biyoloji (Genomics İçin)', met: hasBio, required: true },
        { label: 'YKS TYT+AYT (Kesin Şart!)', met: profile.regionPriorities.TR !== 'excluded', required: true },
      ];
      if (profile.regionPriorities.EU === 'excluded') {
        return { status: 'eliminated', headline: 'Kıta Avrupası kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de Avrupa kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (profile.regionPriorities.TR === 'excluded') {
        return { status: 'conditional', headline: 'Şartlı — Bologna Türkiye İçin YKS (TYT+AYT) Geçiş Belgesi İstiyor!', courseMatches, reasons: ['Bologna ülke kuralı: 12 yıllık diploma + YKS (TYT+AYT) geçiş belgesi zorunludur.'], advantages: ['QS 2027 #123; ER.GO bursuyla tam harç muafiyeti + €3.586–€8.247.'], risks: ['YKS belgesi olmadan kayıt tamamlanamaz.'], bridgeActions: ['L12’de YKS’ye mutlaka girin.'] };
      }
      return {
        status: hasBio ? 'open' : 'conditional',
        headline: hasBio ? 'Tam Açık — QS 2027 #123 Genomics (12 Non-EU SAT) & ER.GO Bursu' : 'Şartlı — Genomics İçin Biyoloji (AP Bio / Bio 2) Ekleyin',
        courseMatches,
        reasons: [hasBio ? 'Genomics 1. turda SAT (kod 6993) ile B2 dil şartını da karşılar; ER.GO ile ISEE ≤€27.000’de değişken harç €0.' : 'L9 sonrası Biyoloji açığı var; Genomics için L11/L12 Biyoloji dersi önerilir.'],
        advantages: ['QS 2027 #123; Genomics’te SAT yoluyla B2 şartı ayrıca belge gerektirmeden karşılanır.', 'ER.GO bursuyla €3.586–€8.247/yıl + tam harç muafiyeti (kadın STEM +%20).'],
        risks: ['CS, Biomedical Engineering ve Industrial Design lisansları YALNIZ İtalyanca! Genomics Non-EU kontenjanı dar (12 yer); Türkiye flat-tax listesinde yok (€500/€1.000 indirimi uygulanmaz); YKS kesin şart.'],
        bridgeActions: ['Genomics için yüksek SAT (1400+) skorunu Mayıs sonundan önce kod 6993’e gönderin; ER.GO için ISEE/gelir belgelerini Ağustos öncesi hazırlayın.'],
      };
    },
  },
  {
    id: 'eu_padova_info_bio',
    dossierId: 'eu_padova',
    region: 'EU',
    country: 'İtalya',
    university: 'University of Padua (Padova)',
    program: 'B.Sc. Information Engineering (100 Non-EU) & Biology of Human & Env. Health (30 Non-EU)',
    qsRankLabel: 'QS 2026 #233',
    qsRankNumeric: 233,
    title: 'University of Padua — Information Engineering & Human/Env. Biology (İng.)',
    degreeDuration: '3 Yıl • İngilizce',
    tuitionBand: 'low_scholarship',
    tuitionLabel: 'Grup B Sabit Harç: €2.990/yıl | Excellence: €8.000/yıl + €0 Harç | ESU: €7.171–€8.246',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'molbio_compbio'],
    examplePrograms: [
      'Information Engineering BSc (İng. — 100 Non-EU! CEnT-S ≥38 + Mat ≥7 doğru)',
      'Biology of Human & Environmental Health BSc (Padova-Bologna ortak, 30 Non-EU; CEnT-S ≥18)',
      'Mechanical, Biomedical & Product Innovation lisansları İtalyanca (M.Sc. İng.!)',
    ],
    requiredExams: [
      'YALNIZ CEnT-S (SAT KABUL EDİLMİYOR!) — Info Eng: ≥38 + Mat ≥7 | Bio: ≥18',
      'YKS (TYT + AYT) Geçiş Belgesi (2027/28 Ülke Belgesinde Kesin Şart!)',
      'IELTS 6.0 / TOEFL iBT 80 (İngilizce lise muafiyeti yok)',
    ],
    deadlineNote: '2027/28: 1. Çağrı Eyl–Kas (Excellence!) • Info Eng Non-EU: 7 Oca–7 Mar',
    sourceNote: 'Resmi 2027/28 Apply & 2026/27 Çağrıları Doğrulandı (unipd.it, 17.12.2026 — QS #233).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'İleri Matematik (CEnT-S Mat ≥7)', met: ctx.hasApCalcAbOrBcByL11, required: true },
        { label: 'Fizik & Kimya (CEnT-S)', met: ctx.hasAnyPhysicsL11L12 && ctx.hasApChemistry, required: true },
        { label: 'YKS TYT+AYT (Kesin Şart!)', met: profile.regionPriorities.TR !== 'excluded', required: true },
      ];
      if (profile.regionPriorities.EU === 'excluded') {
        return { status: 'eliminated', headline: 'Kıta Avrupası kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de Avrupa kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (profile.regionPriorities.TR === 'excluded') {
        return { status: 'conditional', headline: 'Şartlı — Padova 2027/28 Ülke Belgesinde YKS (TYT+AYT) Zorunlu!', courseMatches, reasons: ['Padova 2027/28 Türkiye belgesi Diploma + YKS (TYT+AYT) ikisini birlikte şart koşuyor.'], advantages: ['100 Non-EU İngilizce kontenjan + Padua International Excellence (€8.000/yıl + tam harç muafiyeti, başarı bursu!).'], risks: ['SAT geçmiyor — yalnız CEnT-S!'], bridgeActions: ['L12’de YKS’ye girin ve CEnT-S hazırlığı yapın.'] };
      }
      return {
        status: ctx.hasAnyPhysicsL11L12 ? 'open' : 'conditional',
        headline: ctx.hasAnyPhysicsL11L12 ? 'Tam Açık — 100 Non-EU Kontenjan + €8.000/yıl Başarı Bursu (Yalnız CEnT-S!)' : 'Biology Açık; Information Engineering CEnT-S İçin Fizik Önerilir',
        courseMatches,
        reasons: ['Information Engineering (100 Non-EU) ve Biology (30 Non-EU) güçlü İngilizce kapılar; ancak kabulde SAT yerine YALNIZ CEnT-S geçerlidir.'],
        advantages: ['Padua International Excellence Scholarship (liyakat bazlı — aile geliri şartı olmadan €8.000/yıl + tam harç muafiyeti, 73 burs; ağırlıklı 1. çağrı!).', 'ESU Padova bölgesel bursu (€7.171–€8.246, kadın STEM +%20) + 100 tam harç muafiyeti.'],
        risks: ['SAT alternatifi YOK (sadece CEnT-S!); AB-dışı Grup B €2.990/yıl harç ISEE ile indirilemiyor (ancak ESU/Excellence ile kalkar); YKS kesin şart; IELTS 6.0 / TOEFL 80 gerekli.'],
        bridgeActions: ['Excellence bursu şansı için L12 sonbaharında 1. çağrı penceresini (Eyl–Kas) ve erken CEnT-S oturumunu hedefleyin.'],
      };
    },
  },
  {
    id: 'eu_polito_comp_mech',
    dossierId: 'eu_polito',
    region: 'EU',
    country: 'İtalya',
    university: 'Politecnico di Torino',
    program: 'B.Sc. Computer (85) / Mechanical (110) / Electronic & Comm. (80) / Automotive (40) — İng.',
    qsRankLabel: 'QS #242 (2027: #206)',
    qsRankNumeric: 206,
    title: 'Politecnico di Torino — Computer, Mechanical, Electronic & Automotive (İng.)',
    degreeDuration: '3 Yıl • İngilizce',
    tuitionBand: 'low_scholarship',
    tuitionLabel: 'TR Sabit Harç: €1.709 + €161 = €1.870/yıl (ISEE Yok) | EDISU: €0 + €3.8k–€7.98k',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'design_3d_industrial'],
    examplePrograms: [
      'Computer Engineering (İng. — 85 Non-EU!)',
      'Mechanical Engineering (İng. — 110 Non-EU!) & Automotive (40 Non-EU)',
      'Electronic & Communications Eng. (İng. — 80 Non-EU) & Architecture ENG (85 Non-EU)',
    ],
    requiredExams: [
      '2027/28: CISIA TOLC@UNI / CEnT@UNI (Yüz Yüze — Uzaktan Kabul Edilmiyor!)',
      '2026/27 Ref: TIL-I (≥30, Garanti 60/100) veya SAT (Her İki Bölüm ≥650)',
      'YKS Geçme Belgesi (3 Çağrıda Açıkça Zorunlu!) + IELTS ≥ 5.5 (İngilizce eğitim veren özel Türk lisesi Muafiyeti Yok!)',
    ],
    deadlineNote: 'L12 Şubat – 22 Mayıs (Non-EU Dil & Test) • EDISU: Tem–Eyl',
    sourceNote: 'Resmi 2026/27 Çağrıları & Harç Yönetmeliği (701/2026) Doğrulandı (polito.it, 16.12.2026 — 2027/28 CISIA geçişi).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'İleri Matematik (CISIA / SAT)', met: ctx.hasApCalcAbOrBcByL11, required: true },
        { label: 'L11/L12 Fizik', met: ctx.hasAnyPhysicsL11L12, required: true },
        { label: 'YKS Geçme Belgesi (Zorunlu!)', met: profile.regionPriorities.TR !== 'excluded', required: true },
      ];
      if (profile.regionPriorities.EU === 'excluded') {
        return { status: 'eliminated', headline: 'Kıta Avrupası kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de Avrupa kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (!ctx.hasAnyPhysicsL11L12) {
        return { status: 'conditional', headline: 'Şartlı — Mühendislik Testi İçin Fizik Dersi Önerilir', courseMatches, reasons: ['PoliTo giriş testinde Fizik soruları bulunur.'], advantages: ['Geniş İngilizce Non-EU kontenjanları (CS 85, Makine 110) + sabit €1.870/yıl TR harcı + EDISU tam burs.'], risks: ['YKS geçme belgesi zorunlu; 2027/28’de yüz yüze CISIA testlerine geçiliyor.'], bridgeActions: ['Fizik 2 veya AP Fizik C ekleyin.'] };
      }
      return {
        status: profile.regionPriorities.TR === 'excluded' ? 'conditional' : 'open',
        headline:
          profile.regionPriorities.TR === 'excluded'
            ? 'Şartlı — Türkiye Kapsam Dışı Ama PoliTo 3 Çağrıda YKS Geçme Belgesi İstiyor!'
            : 'Tam Açık — Geniş İngilizce CS/Makine Kontenjanları & €1.870 Sabit TR Harcı!',
        courseMatches,
        reasons: ['Computer (85), Mechanical (110) ve Electronic & Comm (80) gibi çok geniş İngilizce Non-EU kontenjanlarıyla öne çıkar; mülakat/portfolyo/essay yoktur.'],
        advantages: ['QS 2027 #206, Engineering #53, Mechanical #30, EE #46!', 'Türkiye vatandaşlarına sabit €1.709 + €161/yıl harç; EDISU bursuyla (ISEE ≤ €26.306) €0 harç + €3.800–€7.983/yıl destek.'],
        risks: ['2027/28’den itibaren TIL yerine yüz yüze CISIA (TOLC@UNI/CEnT@UNI) testine geçiliyor (uzaktan kabul edilmiyor); Biomedical, Aerospace, Materials ve Design yalnız İtalyanca; IELTS 5.5 şart (İngilizce lise muafiyeti yok); YKS belgesi zorunlu!'],
        bridgeActions: ['2027/28 CISIA çağrısını ve SAT geçerliliğini yakından izleyin; IELTS 5.5+ ve YKS belgesini hazır tutun; EDISU için konsüler gelir belgelerini erken hazırlayın.'],
      };
    },
  },
  {
    id: 'eu_tum_info_aero',
    dossierId: 'eu_tum',
    region: 'EU',
    country: 'Almanya',
    university: 'Technical University of Munich (TUM)',
    program: 'B.Sc. Information Engineering (Heilbronn) / Aerospace (İng. + Almanca A2!)',
    qsRankLabel: 'QS 2026 #22',
    qsRankNumeric: 22,
    title: 'TUM Münih — Information Engineering / Aerospace (WS 2027/28 Harç Artışı)',
    degreeDuration: '3 Yıl • İngilizce (+ A2 Almanca)',
    tuitionBand: 'low_scholarship',
    tuitionLabel: 'WS 2027/28: €2.300 / €3.400/dönem (+€97) = €4.6k–€6.8k/yıl (AB: €0) • Waiver Mevcut',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad'],
    examplePrograms: [
      'B.Sc. Information Engineering (Heilbronn — İng., Almanca A2 zorunlu!)',
      'B.Sc. Aerospace (İng., Almanca A2 + 8 hafta ön staj zorunlu!)',
      'M.Sc. Biomedical Eng. & Medical Physics / AI in Biomedicine (%100 İng.)',
    ],
    requiredExams: [
      'Anabin: YKS 4 Yıllık Örgün Yerleştirme Belgesi (AP YKS Yerine GEÇMİYOR!)',
      'Almanca Min. A2 (İng. Aerospace/InfoEng İstisnası — Başvuru Sonuna Kadar!)',
      'uni-assist VPD + TUMonline Aptitude Assessment + Sperrkonto €992/ay (€11.904/yıl)',
    ],
    deadlineNote: 'L12 15 Mayıs – 15 Temmuz (VPD + TUMonline İkisi Birden!)',
    sourceNote: 'Resmi 2026/27 & WS 2027/28 Harç Artışı Doğrulandı (tum.de, 17.12.2026 — QS #22).',
    evaluate: (profile, _plan, ctx) => {
      const hasGermanA2 =
        profile.secondLang === 'Almanca' && profile.secondLangLevel !== 'beginner';
      const courseMatches: CourseMatchPill[] = [
        { label: 'İleri Matematik (Aptitude)', met: ctx.hasApCalcAbOrBcByL11, required: true },
        { label: 'Fizik (L11/L12)', met: ctx.hasAnyPhysicsL11L12, required: true },
        { label: 'YKS Yerleşme Belgesi (Kesin!)', met: profile.regionPriorities.TR !== 'excluded', required: true },
        { label: 'Almanca Min. A2 (İng. Lisans İstisnası)', met: hasGermanA2, required: true },
      ];
      if (profile.regionPriorities.EU === 'excluded') {
        return { status: 'eliminated', headline: 'Kıta Avrupası kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de Avrupa kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      const isEu = profile.citizenship === 'TR_EU';
      if (profile.regionPriorities.TR === 'excluded') {
        return {
          status: 'conditional',
          headline: 'Şartlı — Anabin YKS Yerleşme Olmadan Studienkolleg Gerekir',
          courseMatches,
          reasons: ['Türk Lise Diploması tek başına TUM doğrudan giriş (HZB) vermez; AP puanları yalnızca ABD lise diplomasında geçerlidir.'],
          advantages: ['QS Dünya #22 (AB #1 teknik üniversite); İngilizce M.Sc. köprüleri çok güçlü.'],
          risks: ['YKS yerleştirme belgesi olmadan doğrudan kabul yok.'],
          bridgeActions: ['YKS Sayısal’a girip 4 yıllık ilgili bölüme yerleşin.'],
        };
      }
      return {
        status: !hasGermanA2 ? 'conditional' : 'open',
        headline: !hasGermanA2
          ? 'Şartlı — İngilizce Aerospace/InfoEng İçin Bile Almanca A2 Sertifikası Şart!'
          : isEu
          ? 'Tam Açık (AB Vatandaşı €0 Harç — QS #22!)'
          : 'Tam Açık (≤ €7.000 Harç Bandında: WS 2027/28 €4.6k–€6.8k/yıl + A2 Almanca & VPD)',
        courseMatches,
        reasons: ['QS #22 kalitesi; Aerospace ve Information Engineering’de İngilizce aptitude içinde doğrulanır ama başvuru sonuna kadar min. A2 Almanca şarttır.'],
        advantages: ['Almanya #1, QS #22 (Engineering #19, Data Science/AI #20); Heilbronn’da yaşam maliyeti Münih’e göre daha düşük (€900–€1.200/ay).', 'TUM harç muafiyet bursu (waiver) ve dönemlik €500–€1.800 destek mevcut.'],
        risks: ['WS 2027/28’den itibaren B.Sc. harçları €2.300 / €3.400/dönem olarak artırılıyor; klasik Informatics/Mechanical/Bioinformatics lisansları Almanca DSH-2 ister; Aerospace 8 hafta ön staj şartı koyar; YKS sonuç takvimi ile 15 Temmuz VPD/TUMonline son tarihi çakışması yönetilmeli.'],
        bridgeActions: ['L10–L11’de Goethe/telc A2 Almanca sertifikasını hedefleyin; L12’de YKS yerleştirme belgesi + uni-assist VPD başvurusunu zamanlayın (gerekirse yaz dönemi girişi).'],
      };
    },
  },
  {
    id: 'eu_saarland_cs_cyber',
    dossierId: 'eu_saarland',
    region: 'EU',
    country: 'Almanya',
    university: 'Saarland University (SIC)',
    program: 'B.Sc. Computer Science (English) & Cybersecurity (English) — €0 Harç!',
    qsRankLabel: 'DFKI / MPI / CISPA CS Merkezi',
    qsRankNumeric: 300,
    title: 'Saarland Üniversitesi — Computer Science & Cybersecurity (%100 İngilizce, €0 Harç)',
    degreeDuration: '3 Yıl • İngilizce',
    tuitionBand: 'free',
    tuitionLabel: '€0 Öğrenim Harcı! Yalnız €412,30/dönem (Ülke Çapı Ulaşım Dahil) • Yaşam ~€950–€1.114/ay',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling'],
    examplePrograms: [
      'B.Sc. Computer Science (English — AI, Bilgisayar Grafikleri, Görsel Hesaplama, Sistemler)',
      'B.Sc. Cybersecurity (English — CISPA & Max Planck Ekosistemi)',
      'Bioinformatics / Systems Eng. / Materials B.Sc. (Almanca DSH-2 — M.Sc. İng.!)',
    ],
    requiredExams: [
      'Anabin UEQ: YKS 4 Yıllık Yerleşme + VPD (AP Kabul Edilen Testlerde YOK!)',
      'Aptitude Track: SAT (~1400+ / %95 Persentil) / ACT / TestAS + Video Mülakat VEYA Olympiad Track',
      'İngilizce Testi (IELTS / TOEFL / Cambridge / PTE — İngilizce eğitim veren özel Türk lisesi Muafiyeti YOK!) + Sperrkonto €992/ay',
    ],
    deadlineNote: 'Erken Kabul: 15 Ocak / 15 Nisan • Ana Son Tarih: 15 Temmuz (SIC Portal)',
    sourceNote: 'Resmi 2026/27 Program, SIC FAQ & SS 2027 Dönem Ücreti Doğrulandı (uni-saarland.de, 17.12.2026).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'İleri Matematik (SAT 1400+ / Algoritma)', met: ctx.hasApCalcAbOrBcByL11, required: true },
        { label: 'AP CS A (Güçlü İçerik/Mülakat Artısı)', met: ctx.hasApCsAByL12, required: false },
        { label: 'YKS 4 Yıllık Yerleşme (UEQ / VPD)', met: profile.regionPriorities.TR !== 'excluded', required: true },
      ];
      if (profile.regionPriorities.EU === 'excluded') {
        return { status: 'eliminated', headline: 'Kıta Avrupası kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de Avrupa kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (profile.regionPriorities.TR === 'excluded') {
        return {
          status: 'conditional',
          headline: 'Şartlı — Almanya UEQ/VPD İçin YKS 4 Yıllık Yerleşme Belgesi Gerekir',
          courseMatches,
          reasons: ['Saarland CS/Cybersecurity İngilizce yolunda dahi Alman üniversitelerine doğrudan giriş hakkı (UEQ — Türkiye için Lise Diploması + YKS yerleşme) zorunludur; AP puanları kabul testleri arasında sayılmaz.'],
          advantages: ['€0 öğrenim harcı (yalnız €412,30/dönem, ülke çapı ulaşım bileti dahil!) ve Avrupa’nın en güçlü CS araştırma kampüslerinden biri (DFKI, Max Planck Informatics/Software Systems, CISPA).'],
          risks: ['YKS yerleşme belgesi olmadan UEQ doğrudan sağlanmaz.'],
          bridgeActions: ['L12’de YKS Sayısal’a girip 4 yıllık ilgili bölüme yerleşin; L11’de SAT (1400+) ve IELTS/TOEFL hazırlığını tamamlayın.'],
        };
      }
      return {
        status: 'open',
        headline: 'Tam Açık — Avrupa’nın Öne Çıkan €0 Harçlı %100 İngilizce CS & Cybersecurity Kapısı!',
        courseMatches,
        reasons: ['Almanca şartı olmadan %100 İngilizce CS ve Cybersecurity lisansı + €0 öğrenim harcı (Non-EU farkı yok!).', 'Aptitude (SAT/TestAS/ACT + video mülakat) veya Olympiad track’ten biri seçilebilir (başvuru sonrası değiştirilemez).'],
        advantages: ['€0 harç + €412,30/dönem (Deutschlandticket dahil) + Saarbrücken düşük yurt maliyeti (€280–€380/ay)!', 'DFKI, Max Planck Enstitüleri ve CISPA aynı kampüste; 15 Ocak ve 15 Nisan erken kabul ara tarihleri; uyruktan bağımsız €300/ay Deutschlandstipendium (1–30 Haz).'],
        risks: ['Koltuklar sıralamayla doluyor ve rekabet çok yüksek (geçmiş başarılı profiller SAT 1400+ / %95 persentil); İngilizce eğitim veren özel Türk lisesi diploması İngilizce muafiyetine girmiyor (IELTS/TOEFL şart); AP puanları kullanılmıyor; Bioinformatics bile pratikte Almanca DSH-2 ister.'],
        bridgeActions: ['L11’de yüksek SAT (1400+) veya TestAS + IELTS/TOEFL sertifikasını tamamlayın; L12’de YKS yerleşmesiyle SIC portalından (mümkünse erken değerlendirme pencereleriyle) başvurun.'],
      };
    },
  },
  {
    id: 'eu_rwth_aachen',
    dossierId: 'eu_rwth',
    region: 'EU',
    country: 'Almanya',
    university: 'RWTH Aachen University',
    program: 'B.Sc. CS (Karma) • Mechanical (#25) / Materials (#29) • EE Biomedical • Molecular Biotech',
    qsRankLabel: 'QS 2026 Eng #53 / Mech #25',
    qsRankNumeric: 105,
    title: 'RWTH Aachen — Mühendislik (#25 Makine) / CS / Biyoteknoloji (€0 Harç!)',
    degreeDuration: '3 Yıl • Almanca (M.Sc. %100 İng.)',
    tuitionBand: 'free',
    tuitionLabel: '€0 Öğrenim Harcı! Yalnız ~€300/dönem Sosyal Katkı (Non-EU Ek Harç YOK!)',
    instructionLanguage: 'DE_FR_NL',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'biomed_medtech', 'molbio_compbio'],
    examplePrograms: [
      'B.Sc. Computer Science (Almanca+İngilizce karma — Açık kabul, self-assessment)',
      'B.Sc. Mechanical Eng. (QS #25, Almanca) & Materials Science (#29, karma)',
      'B.Sc. Electrical Eng. — Biomedical Eng. uzmanlaşması • Molecular Biotech (NC)',
      'M.Sc. %100 İngilizce Köprüler: Data Science, Software Systems, Biomedical Systems',
    ],
    requiredExams: [
      'Anabin HZB: YKS 4 Yıllık Yerleşme + Çevrilmiş Ort. ≤ 2.5 (daha kötüyse TestAS)',
      'Almanca Yeterlilik (C1/DSH-2 — lisansta şart; CS/Materials iki dil kanıtı)',
      'Doğrudan RWTHonline (uni-assist YOK!) + Sperrkonto €992/ay (€11.904/yıl)',
    ],
    deadlineNote: 'NC’li Lisans: 15 Temmuz • Açık Kabul (CS/Mech): 20 Ekim (RWTHonline)',
    sourceNote: 'Resmi 2026/27 RWTHonline, €0 Non-EU Harç Politikası & Programlar Doğrulandı (rwth-aachen.de, 17.12.2026).',
    evaluate: (profile, _plan, ctx) => {
      const hasGermanC1 = profile.secondLang === 'Almanca' && profile.secondLangLevel === 'B2';
      const courseMatches: CourseMatchPill[] = [
        { label: 'Anabin YKS + HZB Ort. ≤ 2.5', met: profile.regionPriorities.TR !== 'excluded' && profile.gpa >= 80, required: true },
        { label: 'Matematik & Fizik Temeli', met: ctx.hasApCalcAbOrBcByL11 && ctx.hasAnyPhysicsL11L12, required: true },
        { label: 'Almanca C1 / DSH-2 (Lisans Engeli)', met: hasGermanC1, required: true },
      ];
      if (profile.regionPriorities.EU === 'excluded') {
        return { status: 'eliminated', headline: 'Kıta Avrupası kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de Avrupa kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (profile.regionPriorities.TR === 'excluded') {
        return {
          status: 'conditional',
          headline: 'Şartlı — Anabin HZB İçin YKS 4 Yıllık Yerleşme Belgesi Gerekir',
          courseMatches,
          reasons: ['RWTH doğrudan girişinde Lise Diploması + YKS yerleşme sonucu ve ≤ 2.5 çevrilmiş HZB ortalaması (daha kötüyse TestAS) aranır; AP’ler İngilizce eğitim veren özel Türk lisesi diplomasında YKS yerine geçmez.'],
          advantages: ['Non-EU ek harç YOK (€0 öğrenim harcı) + QS Mechanical #25; uni-assist ücreti olmadan doğrudan RWTHonline başvuru!'],
          risks: ['YKS yerleşme belgesi olmadan doğrudan lisans kabulü yok; lisanslar Almanca/karma olduğundan C1 Almanca gerekir.'],
          bridgeActions: ['L12’de YKS Sayısal yerleşme belgesi alın veya lisans sonrası %100 İngilizce RWTH M.Sc. (Data Science, Biomedical Systems) köprüsünü hedefleyin.'],
        };
      }
      return {
        status: hasGermanC1 ? 'open' : 'conditional',
        headline: hasGermanC1 ? 'Tam Açık (€0 Harç, QS Mechanical #25 — Doğrudan RWTHonline)' : 'Dil Bariyerli — Lisansta Almanca C1 Şart (€0 Harçlı M.Sc. İng. Köprü Hazır)',
        courseMatches,
        reasons: ['QS Engineering #53, Mechanical #25; Non-EU öğrencilere €0 öğrenim harcı uygular (yalnız ~€300/dönem dönem katkısı).', 'Tamamen İngilizce B.Sc. yoktur; CS ve Materials karma dilde olsa da Almanca C1/DSH-2 kanıtı gerekir.'],
        advantages: ['€0 öğrenim harcı + uni-assist gerekmeden doğrudan RWTHonline başvurusu + açık kabul bölümlerde 20 Ekim son tarihi!', 'Lisans sonrası %100 İngilizce Data Science, Software Systems ve Biomedical Systems Engineering M.Sc. köprüleri mevcuttur.'],
        risks: ['Öğrencimiz Almanca başlangıç (<A1) seviyesinde olduğundan B.Sc. için yoğun Almanca (C1) veya Studienkolleg hazırlığı gerekir; bağımsız İngilizce tasarım/biyomedikal B.Sc. yoktur.'],
        bridgeActions: ['Almanca B2/C1 planlanmayacaksa RWTH’yı Türkiye/İngilizce Avrupa lisansı sonrası €0 harçlı M.Sc. hedefi olarak tutun.'],
      };
    },
  },
  {
    id: 'eu_kit_karlsruhe',
    dossierId: 'eu_kit',
    region: 'EU',
    country: 'Almanya',
    university: 'Karlsruhe Institute of Technology (KIT — CBS & Düzenli)',
    program: 'B.Sc. Mechanical Eng. International (CBS — %100 İng.) • Informatics/BME/Bio (Almanca)',
    qsRankLabel: 'QS 2026 #110',
    qsRankNumeric: 110,
    title: 'KIT Karlsruhe — CBS İngilizce Mechanical Eng. & Düzenli Almanca Lisanslar',
    degreeDuration: '3 Yıl • İngilizce (CBS) / Almanca',
    tuitionBand: 'moderate',
    tuitionLabel: 'CBS İng. MEI: €11.780/dönem (1–4, Yurt Dahil) + BW €1.500/dönem | Düzenli Almanca: €1.500/dönem',
    instructionLanguage: 'EN',
    relevantTrackIds: ['core_engineering_cad', 'cs_software_modeling', 'biomed_medtech', 'molbio_compbio'],
    examplePrograms: [
      'B.Sc. Mechanical Engineering International (CBS — %100 İngilizce, yurt dahil!)',
      'B.Sc. Informatics (443 yer, NC) • Biomedical Eng. (NC) • Maschinenbau (NC’siz) — Almanca',
      'B.Sc. Biology / Chemical Biology (NC, Almanca)',
      'M.Sc. %100 İngilizce Köprüler: Biomedical Eng., Computer Science, Mechatronics',
    ],
    requiredExams: [
      'Türkiye: Lise Diploması + ÖSYM/YKS Yerleşme Belgesi (AP YKS yerine GEÇMİYOR)',
      'CBS MEI İçin Zorunlu Test: SAT ≥ 1200 / ACT ≥ 24 / TestAS ≥ 75 + 1 Yıl Lise Mat & Fizik',
      'CBS İngilizce Muafiyeti: Son 2 Yıl İngilizce Eğitim + Declaration (İngilizce eğitim veren özel Türk liselerine Uygun!)',
    ],
    deadlineNote: 'CBS MEI (İngilizce): 30 Nisan • Düzenli Almanca Lisans (Non-EU): 15 Temmuz',
    sourceNote: 'Resmi 2026/27 & WS 2027/28 KIT/CBS Sayfaları Doğrulandı (kit.edu, 17.12.2026 — QS #110).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'Lise Diploması + YKS/ÖSYM', met: profile.regionPriorities.TR !== 'excluded', required: true },
        { label: 'Matematik + 1 Yıl Lise Fizik (CBS)', met: ctx.hasApCalcAbOrBcByL11 && ctx.hasAnyPhysicsL11L12, required: true },
        { label: 'İngilizce lise eğitimi Muafiyeti (CBS Declaration)', met: true, required: true },
      ];
      if (profile.regionPriorities.EU === 'excluded') {
        return { status: 'eliminated', headline: 'Kıta Avrupası kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de Avrupa kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (profile.regionPriorities.TR === 'excluded' || !ctx.hasAnyPhysicsL11L12) {
        return {
          status: 'conditional',
          headline: 'Şartlı — Türkiye YKS Yerleşmesi & Lise Fizik Şartı Kontrol Edilmeli',
          courseMatches,
          reasons: ['CBS MEI Türkiye satırında "Turkish Lise Diplomasi + ÖSYM/YKS" ister ve 1 yıl lise Fizik + Matematik şartı koyar (AP puanları SAT/ACT/TestAS yerine sayılmaz).'],
          advantages: ['İngilizce eğitim veren özel Türk lisesi son 2 yıl İngilizce öğretim Declaration formuyla CBS İngilizce test muafiyetine uygundur.'],
          risks: ['YKS belgesi olmadan CBS veya düzenli KIT programlarına doğrudan kabul alınmaz.'],
          bridgeActions: ['L11/L12 Fizik dersini koruyun, SAT ≥ 1200 veya TestAS ≥ 75 ve YKS yerleşmesiyle başvurun.'],
        };
      }
      const lowBudgetOnly = profile.budget === 'free_or_low' && profile.citizenship === 'TR';
      return {
        status: lowBudgetOnly ? 'conditional' : 'open',
        headline: lowBudgetOnly
          ? 'Bütçe Ayrımı — CBS İngilizce Paket Pahalı (~€72.7k/6 Dönem); Düzenli Almanca €1.500/Dönem'
          : 'Tam Açık — CBS İngilizce Mechanical Eng. (İngilizce eğitim veren özel Türk lisesi Dil Muafiyetli, SAT ≥ 1200)',
        courseMatches,
        reasons: ['KIT’in tek İngilizce B.Sc. programı Carl Benz School Mechanical Engineering International (CBS)’dır; Informatics/Biomedical Eng./Biology lisansları Almancadır.'],
        advantages: ['CBS’te son 2 yıl İngilizce eğitimle TOEFL/IELTS muafiyeti (İngilizce eğitim veren özel Türk liselerine uygun!), 30 Nisan WS 2027/28 açık son tarihi ve dönem 1–4 ücrete konaklama dahil!', 'Düzenli KIT programları yalnız Baden-Württemberg €1.500/dönem harcındadır; İngilizce M.Sc. (Biomedical Eng., CS, Mechatronics) köprüsü güçlüdür.'],
        risks: ['CBS toplam maliyeti 6 dönem için ~€72.700 mertebesindedir (≤ €7.000/yıl bütçesini aşar); düzenli €1.500/dönem programlar ise Almanca C1 ister.'],
        bridgeActions: ['Düşük harç önceliğinde KIT’i lisans sonrası İngilizce M.Sc. adayı olarak tutun; CBS düşünülürse L11’de SAT ≥ 1200 alın ve 30 Nisan’a kadar başvurun.'],
      };
    },
  },
  {
    id: 'eu_eth_zurich',
    dossierId: 'eu_eth',
    region: 'EU',
    country: 'İsviçre',
    university: 'ETH Zürich',
    program: 'B.Sc. CS / Mechanical / EE / Materials / Health Sci. (Almanca C1) → M.Sc. İng.',
    qsRankLabel: 'QS 2026 #7',
    qsRankNumeric: 7,
    title: 'ETH Zürich — CS / Mühendislik / Malzeme / Health Sciences',
    degreeDuration: '3 Yıl (+1 Yıl Sınav Bekleme!) • Almanca C1',
    tuitionBand: 'low_scholarship',
    tuitionLabel: 'CHF 4.380/yıl (Grup 2: 2.190×2) + 148 CHF Ücret | Zürih Toplam: ~CHF 28.100/yıl',
    instructionLanguage: 'DE_FR_NL',
    relevantTrackIds: ['biomed_medtech', 'cs_software_modeling', 'core_engineering_cad', 'molbio_compbio'],
    examplePrograms: [
      'B.Sc. CS / Mechanical / Electrical & IT / Materials / Biology / Health Sci. (Almanca C1)',
      'M.Sc. CS / Mechanical / Biomedical Eng. (%100 İng. + ESOP: CHF 13.500/dönem + €0 Harç!)',
    ],
    requiredExams: [
      'Almanca C1 Sertifikası (31 Mart — Pazarlık Edilemez, Maks. 2 Yıl Geçerli; ETH Kursu Yok!)',
      'TR (L) + Hedef Alanda TR Üni Kabul Belgesi → Reduced Entrance Exam (4 Ders, Almanca, 550 CHF)',
      'Belgesiz → Comprehensive Exam (800 CHF) • Sınavlı Giriş 1 Yıl Gecikmeli (Örn. 2027 Başv. → Eyl 2028)!',
    ],
    deadlineNote: 'eApply 1 Ara – 31 Mart (150 CHF + C1) • Sınav Kaydı: 15 Eyl–15 Eki',
    sourceNote: 'Resmi HS 2026/27 Ülke Listesi & Harç Yönetmeliği Doğrulandı (ethz.ch, 17.12.2026 — QS #7).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'Almanca C1 (31 Mart Sabit!)', met: profile.secondLang === 'Almanca' && profile.secondLangLevel === 'B2', required: true },
        { label: 'Mat + Fizik + Kimya + Biyo (4 Ders Sınav)', met: ctx.hasApCalcBcByL11 && ctx.hasAnyPhysicsL11L12 && ctx.hasApChemistry, required: true },
        { label: 'YKS Hedef Bölüm Kabulü (Reduced)', met: profile.regionPriorities.TR !== 'excluded', required: true },
      ];
      if (profile.regionPriorities.EU === 'excluded') {
        return { status: 'eliminated', headline: 'Kıta Avrupası kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de Avrupa kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (profile.secondLang !== 'Almanca' || profile.secondLangLevel === 'beginner' || profile.secondLangLevel === 'A2') {
        return {
          status: 'eliminated',
          headline: 'Lisansta Almanca C1 + 1 Yıl Gecikmeli Sınav Bariyeri (M.Sc. İng. & ESOP CHF 13.5k!)',
          courseMatches,
          reasons: [
            `Mevcut dil düzeyi (${profile.secondLang} — ${profile.secondLangLevel}) ile 31 Mart’a kadar Almanca C1 (maks. 2 yıl geçerli) + Almanca yapılan 4 derslik ETH giriş sınavı gerçekçi değildir.`,
            'Ayrıca Türkiye rotasında sınavlı adaylar bir yıl kaybeder (örn. Mart 2027 başvurusu → Eylül 2028 giriş); AP puanları Türkiye rotasında kullanılmaz (ABD diplomasında bile sınavı kaldırmaz).',
          ],
          advantages: ['QS Dünya #7 (Kıta Avrupası #1)!', 'M.Sc. programlarının çoğu İngilizce ve ESOP tam bursu HS27’den itibaren dönemlik CHF 13.500 + harç muafiyeti sağlıyor!'],
          risks: ['HS 2025 üç katı harç (Grup 2: CHF 4.380/yıl) + Zürih toplam yaşam/eğitim ~CHF 28.100/yıl; İngilizce eğitim veren özel Türk lisesi diplomasının Anadolu/Fen Lisesi kategorisi teyit edilmeli.'],
          bridgeActions: ['İki aşamalı strateji: İTÜ/ODTÜ/Boğaziçi/Koç/Sabancı veya PoliMi/Saarland’da güçlü lisans ortalaması yapıp İngilizce M.Sc. + ESOP bursu için ETH Zürich’e başvurun.'],
          eliminatedAtStep: 1,
        };
      }
      return {
        status: 'conditional',
        headline: 'Şartlı — Almanca C1 (31 Mart) + 4 Ders Reduced Exam + 1 Yıl Gecikme',
        courseMatches,
        reasons: ['Türk diplomasıyla sınavsız giriş yoktur; hedef alanda Türk üniversitesi kabul belgesiyle 4 derslik Reduced Exam (550 CHF, Almanca), aksi halde Comprehensive Exam (800 CHF) gerekir.'],
        advantages: ['QS #7 kalitesine Grup 2 CHF 4.380/yıl harçla erişim + M.Sc. aşamasında ESOP (CHF 13.500/dönem) imkânı.'],
        risks: ['31 Mart C1 son tarihi pazarlık edilemez; sınavlı giriş 1 yıl gecikme doğurur; toplam Zürih bütçesi ~CHF 28.100/yıl.'],
        bridgeActions: ['Goethe/TestDaF C1’i 31 Mart öncesi (en fazla 2 yıllık olacak şekilde) tamamlayın ve Almanca Mat/Fizik/Kimya/Biyo terminolojisine hazırlanın.'],
      };
    },
  },
  {
    id: 'eu_epfl_life_cs',
    dossierId: 'eu_epfl',
    region: 'EU',
    country: 'İsviçre',
    university: 'EPFL (Lozan)',
    program: 'B.Sc. CS / Mechanical / Microeng. / Life Sciences Eng. (Fransızca B2/C1) → M.Sc. İng.',
    qsRankLabel: 'QS 2026 #22',
    qsRankNumeric: 22,
    title: 'EPFL — CS / Mechanical & Microeng. / Life Sciences Engineering',
    degreeDuration: '1 Yıl CMS + 3 Yıl Lisans • Fransızca B2/C1',
    tuitionBand: 'low_scholarship',
    tuitionLabel: 'CHF 2.240/dönem (4.480/yıl, 3× Artış) + Yaşam ~CHF 29.000/yıl',
    instructionLanguage: 'DE_FR_NL',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'biomed_medtech', 'molbio_compbio'],
    examplePrograms: [
      'B.Sc. Computer Science / Mechanical / Microengineering / Materials / Life Sciences Eng. (FR)',
      'M.Sc. CS / Robotics / Mechanical / Bioengineering (İng. + Master Excellence: CHF 10.000/dönem + Konaklama!)',
    ],
    requiredExams: [
      'Fransızca B2 Zorunlu (C1 Kuvvetle Tavsiye — 30 Nisan’a Kadar Sertifika!)',
      'YKS ve AP ŞARTI YOK → 12 Yıl + 7 Ders Grubu + Mat/Fizik En Yüksek Seviye ≥%80 + Genel ≥%80 → CMS',
      'CMS Başarısıyla Lisansa Kontenjan Garantili Geçiş (3.000 Kontenjan Kısıtından Muaf!)',
    ],
    deadlineNote: 'Kasım Ortası – 30 Nisan (150 CHF) • Nihai Belgeler: 10 Temmuz',
    sourceNote: 'Resmi 2026/27 CMS & Harç Politikası Doğrulandı (epfl.ch, 17.12.2026 — QS #22).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'Fransızca B2 Zorunlu (C1 Tavsiye)', met: profile.secondLang === 'Fransizca' && (profile.secondLangLevel === 'B1' || profile.secondLangLevel === 'B2'), required: true },
        { label: 'Mat & Fizik En Yüksek Seviye ≥%80', met: profile.l10MathPhysicsAbove85 && ctx.hasAnyPhysicsL11L12, required: true },
        { label: 'YKS / AP Gerektirmez (CMS Yolu)', met: true, required: false },
      ];
      if (profile.regionPriorities.EU === 'excluded') {
        return { status: 'eliminated', headline: 'Kıta Avrupası kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de Avrupa kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (profile.secondLang !== 'Fransizca' || profile.secondLangLevel === 'beginner' || profile.secondLangLevel === 'A2') {
        return {
          status: 'eliminated',
          headline: 'Lisansta Fransızca B2 Bariyeriyle Elendi (M.Sc. İng. + CHF 10k/dönem Excellence!)',
          courseMatches,
          reasons: [
            `Öğrencinin 2. dili ${profile.secondLang} (${profile.secondLangLevel}); EPFL lisansı tamamen İngilizce takip edilemez ve 30 Nisan’a kadar Fransızca B2 sertifikası zorunludur (C1 kuvvetle tavsiye).`,
            'YKS ve AP şartı olmasa da Non-EU diplomalar önce 1 yıl Fransızca CMS hazırlık yılına girer.',
          ],
          advantages: ['QS #22 — Avrupa’nın en güçlü CS, makine/mikromühendislik, robotik ve Life Sciences Engineering merkezlerinden!', 'Yüksek lisansta derslerin büyük çoğunluğu İngilizce + Master Excellence Fellowship (dönemlik CHF 10.000 + garantili konaklama, son tarih 15 Ara)!'],
          risks: ['HS 2025 üç katı harç (CHF 2.240/dönem) + ~CHF 29.000/yıl Lozan yaşam maliyeti + 1 yıl CMS ek süresi.'],
          bridgeActions: ['Yüksek lisans (M.Sc. CS / Robotics / Mechanical / Bioengineering + Master Excellence Fellowship) için hedef listesinde tutun.'],
          eliminatedAtStep: 1,
        };
      }
      return {
        status: 'conditional',
        headline: 'Şartlı — Fransızca B2/C1 + CMS 1 Yıl (YKS & AP Yok, Lisansa Kontenjan Garantili!)',
        courseMatches,
        reasons: ['~%yüksek not ortalaması ortalama EPFL CMS %80 genel/Mat/Fizik eşiğini fazlasıyla karşılıyor; YKS ve AP şartı aranmıyor.'],
        advantages: ['QS #22; CMS’i başarıyla bitirenler 3.000 kişilik 1. sınıf kontenjan kısıtına rağmen doğrudan lisansa geçiş garantisi alır!'],
        risks: ['İngilizce eğitim veren özel Türk lisesi transkriptinde 7 zorunlu ders grubunun (tarih/coğrafya/ekonomi, 2. modern dil vb.) ve Mat/Fizik en yüksek seviyenin belgelenmesi gerekir; dönemlik CHF 2.240 harç + ~CHF 29.000/yıl yaşam.'],
        bridgeActions: ['DELF B2/DALF C1 sertifikasını 30 Nisan öncesi tamamlayın ve 7 ders grubu transkript uygunluğunu İngilizce eğitim veren özel Türk lisesi yönetimiyle kontrol edin.'],
      };
    },
  },
  {
    id: 'eu_tudelft_nanobiology',
    dossierId: 'eu_tudelft',
    region: 'EU',
    country: 'Hollanda',
    university: 'TU Delft (Erasmus MC Ortak)',
    program: 'B.Sc. Nanobiology (İng. — Fizik + Biyo + Mat + Modelleme)',
    qsRankLabel: 'QS 2026 #47',
    qsRankNumeric: 47,
    title: 'TU Delft — B.Sc. Nanobiology (TR Diploması: 60 ECTS Bariyeri!)',
    degreeDuration: '3 Yıl • İngilizce',
    tuitionBand: 'moderate',
    tuitionLabel: '2027/28 Non-EU: €20.563/yıl (+€14.2k IND = €34.1k | AB: €2.771) • Lisans Bursu YOK',
    instructionLanguage: 'EN',
    relevantTrackIds: ['biomed_medtech', 'molbio_compbio'],
    examplePrograms: [
      'B.Sc. Nanobiology (TU Delft + Erasmus MC, %100 İng.; Mat+Fizik+Kimya+Biyo)',
      'Clinical Technology / Health & Technology (Hollandaca NL, Numerus Fixus)',
      'M.Sc. Köprüsü (%100 İng. + Justus van Effen ~€60.000 Tam Burs — Yalnız M.Sc.!)',
    ],
    requiredExams: [
      'TR Lise Diploması VWO Denk DEĞİL! Resmi TR Yolu: Akredite Üni 1. Yıl (60 ECTS) + GPA ≥%75 (TR İçin 4-AP Yolu Sunulmuyor!)',
      'Zorunlu Dersler: Mat B + Fizik + Kimya + Biyoloji + Zorunlu Matching (YKS İstenmiyor)',
      'IELTS 6.5 / TOEFL iBT 90 (yeni ölçek 5; İngilizce lise muafiyeti yok)',
    ],
    deadlineNote: '1 Nisan / NF Programları 15 Ocak • Ödeme: 1 Temmuz',
    sourceNote: 'Resmi 2026/27 & 2027/28 Ülke Listesi ve Harç Tablosu Doğrulandı (tudelft.nl, 17.12.2026 — QS #47).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'TR 60 ECTS Üni 1. Yıl (GPA ≥%75 — VWO!)', met: false, required: true },
        { label: 'Mat + Fizik + Kimya + Biyo Altyapısı', met: (ctx.hasApCalcAbOrBcByL11 || ctx.hasApCalcBcByL12) && ctx.hasAnyPhysicsL11L12 && ctx.hasApChemistry && ctx.hasApBiologyByL12, required: true },
        { label: 'IELTS 6.5 / TOEFL 90', met: true, required: false },
      ];
      if (profile.regionPriorities.EU === 'excluded') {
        return { status: 'eliminated', headline: 'Kıta Avrupası kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de Avrupa kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      const isEu = profile.citizenship === 'TR_EU';
      if (!isEu && profile.budget === 'free_or_low') {
        return {
          status: 'eliminated',
          headline: 'Bütçe + TR Diploma Bariyeri (2027/28: €20.563/yıl + 60 ECTS Şartı, Burs YOK)',
          courseMatches,
          reasons: [
            'TU Delft 2027/28 AB-dışı harcı €20.563/yıl (+€14.200 IND = ilk transfer ~€34.106) ve lisans bursu kesinlikle YOK.',
            'Üstelik TU Delft Türkiye sayfası Türk Lise Diploması + 4 AP yolunu sunmuyor (AP yolu yalnız ABD lise diplomasına); Türkiye’den 60 ECTS üniversite 1. yılı (GPA ≥%75) şart!',
          ],
          advantages: ['QS #47 (Hollanda #1); TU Delft + Erasmus MC ortak Nanobiology programı ve M.Sc. aşamasında ~€60.000 Justus van Effen tam bursu.'],
          risks: ['İngilizce eğitim veren özel Türk lisesi Türk MEB diplomasıyla liseden doğrudan geçiş Delft resmi tablosunda görünmüyor (TU/e ve Twente ise 4 AP ile açık!).'],
          bridgeActions: ['Hollanda’da liseden doğrudan 4 AP ile giriş için TU/e veya Twente’yi; Delft için ise 1 yıl TR üniversitesi (60 ECTS, ≥%75) veya İngilizce M.Sc. köprüsünü değerlendirin.'],
          eliminatedAtStep: 1,
        };
      }
      return {
        status: 'conditional',
        headline: isEu
          ? 'Şartlı (AB Harç €2.771 Ama İngilizce eğitim veren özel Türk lisesi Türk Diploması İçin 60 ECTS Üni 1. Yıl Şart!)'
          : 'Şartlı — TR Diploması + 4 AP Sunulmuyor (60 ECTS + €20.563/yıl, Burs Yok)',
        courseMatches,
        reasons: [
          'TU Delft Türkiye sayfası: Türk Lise Diploması VWO denk değildir; kabul için ilgili alanda akredite üniversitede 60 ECTS (1. yıl) + GPA ≥%75 gerekir (4-AP yolu yalnızca akredite ABD lisesi diplomasına tanımlı).',
        ],
        advantages: ['QS #47 Hollanda #1; Nanobiology (İng.) fizik-biyoloji-matematik-modelleme kesişiminde eşsizdir ve 4 temel bilim altyapısını kullanır.'],
        risks: ['Liseden doğrudan giriş yok (60 ECTS gerekir); lisans bursu YOK (2027/28: €20.563/yıl + €14.200 IND); Delft’te konut krizi (ort. €909/ay); Nanobiology NC durumu sayfalarda çelişiyor (güncel teyit şart).'],
        bridgeActions: ['Delft hedefi için Contact Centre’dan ön uygunluk sorun veya Türkiye’de 1 yıl ilgili lisans (60 ECTS, ≥%75) sonrası geçiş / M.Sc. (+Justus van Effen €60k) köprüsünü planlayın.'],
      };
    },
  },
  {
    id: 'eu_tudelft_cse',
    dossierId: 'eu_tudelft',
    region: 'EU',
    country: 'Hollanda',
    university: 'TU Delft',
    program: 'B.Sc. CSE (590 NF) & Aerospace (308 EN NF) — Mechanical/IDE Hollandaca!',
    qsRankLabel: 'QS 2026 #47',
    qsRankNumeric: 47,
    title: 'TU Delft — CSE & Aerospace EN (TR Diploması: 60 ECTS Bariyeri!)',
    degreeDuration: '3 Yıl • İngilizce Track',
    tuitionBand: 'moderate',
    tuitionLabel: '2027/28 Non-EU: €20.563/yıl (+€14.2k IND | AB: €2.771) • Lisans Bursu YOK',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad'],
    examplePrograms: [
      'B.Sc. Computer Science & Engineering (İng. track — 590 yer NF, 15 Ocak)',
      'B.Sc. Aerospace Engineering (İng. track — 308 yer NF, 15 Ocak, online seçim testi)',
      'Mechanical, Electrical & Industrial Design Eng. B.Sc. YALNIZ HOLLANDACA (NL)!',
    ],
    requiredExams: [
      'TR Lise Diploması VWO Denk DEĞİL → Akredite Üni 1. Yıl (60 ECTS) + GPA ≥%75 (TR’ye AP Yolu Yok!)',
      '15 Ocak Numerus Fixus (Studielink + Osiaan) + Online Matching & Seçim Testi (Şub–Mar)',
      'IELTS 6.5 / TOEFL iBT 90 (İngilizce lise muafiyeti yok)',
    ],
    deadlineNote: 'L12 15 Ocak (Kesin NF!) • Sıralama: 15 Nisan • Ödeme: 1 Tem',
    sourceNote: 'Resmi 2026/27 & 2027/28 Ülke Listesi, NF & Harç Tablosu Doğrulandı (tudelft.nl, 17.12.2026 — QS #47).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'TR 60 ECTS Üni 1. Yıl (GPA ≥%75 — VWO!)', met: false, required: true },
        { label: 'Mat B + Fizik Altyapısı (Seçim Testi)', met: (ctx.hasApCalcAbOrBcByL11 || ctx.hasApCalcBcByL12) && ctx.hasAnyPhysicsL11L12, required: true },
        { label: 'AP CS A (CSE İçin Güçlü Artı)', met: ctx.hasApCsAByL12, required: false },
      ];
      if (profile.regionPriorities.EU === 'excluded') {
        return { status: 'eliminated', headline: 'Kıta Avrupası kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de Avrupa kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      const isEu = profile.citizenship === 'TR_EU';
      if (!isEu && profile.budget === 'free_or_low') {
        return {
          status: 'eliminated',
          headline: 'Bütçe + TR Diploma Bariyeri (€20.563/yıl + 60 ECTS Şartı, Burs YOK)',
          courseMatches,
          reasons: [
            '2027/28 AB-dışı harç €20.563/yıl + €14.200 IND (lisans bursu yok).',
            'TU Delft Türkiye satırında Lise + 4 AP kabulü yok — ilgili alanda 60 ECTS üniversite 1. yılı + GPA ≥%75 gerekiyor!',
          ],
          advantages: ['QS #47 Hollanda #1; CSE (590) ve Aerospace (308 EN) Avrupa’nın zirve programlarındandır.'],
          risks: ['Mechanical, Electrical ve Industrial Design lisansları YALNIZ Hollandaca (NL); 15 Ocak kesin NF son tarihi.'],
          bridgeActions: ['Liseden doğrudan AP ile Hollanda hedefi için TU/e veya Twente’yi inceleyin; Delft için 60 ECTS veya İngilizce M.Sc. (+Justus van Effen €60k) yolunu planlayın.'],
          eliminatedAtStep: 1,
        };
      }
      return {
        status: 'conditional',
        headline: isEu
          ? 'Şartlı (AB Harç €2.771 Ama İngilizce eğitim veren özel Türk lisesi Türk Diploması İçin 60 ECTS Üni 1. Yıl Şart!)'
          : 'Şartlı — TR Diploması İçin 60 ECTS (GPA ≥%75) + €20.563/yıl & 15 Ocak NF',
        courseMatches,
        reasons: ['TU Delft Türkiye sayfası Türk Lise Diploması + 4 AP yolunu sunmuyor; 60 ECTS 1. yıl üniversite + %75 GPA şartı nedeniyle liseden doğrudan geçiş kapalıdır.'],
        advantages: ['QS #47 Hollanda #1; online seçim testi (Şub–Mar) evden tamamlanabiliyor.'],
        risks: ['Mechanical, Electrical ve Industrial Design Engineering lisansları Hollandaca (NL); 15 Ocak NF son tarihi; lisans bursu yok; Delft konut ortalaması ~€909/ay.'],
        bridgeActions: ['Türkiye’de 1 yıl ilgili bölümde (60 ECTS, ≥%75) okuyup 15 Ocak NF başvurusunu yapın veya Delft’i İngilizce M.Sc. hedefi olarak tutun.'],
      };
    },
  },
  {
    id: 'eu_tue_eng_design',
    dossierId: 'eu_tue',
    region: 'EU',
    country: 'Hollanda',
    university: 'TU Eindhoven (TU/e)',
    program: 'B.Sc. CSE (NF) • Mechanical (NF) • Industrial Design • EE • Chemical EN',
    qsRankLabel: 'QS 2026 #140 (Eng #91)',
    qsRankNumeric: 140,
    title: 'TU Eindhoven (TU/e) — CSE / Makine / Industrial Design / EE (TR + 4 AP Açık!)',
    degreeDuration: '3 Yıl • İngilizce (Biomedical Kısmen NL!)',
    tuitionBand: 'moderate',
    tuitionLabel: '2027/28 Non-EU: €22.400/yıl (Sıçradı! +€14.4k IND | AB: €2.771) • Lisans Bursu YOK',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'design_3d_industrial', 'biomed_medtech', 'molbio_compbio'],
    examplePrograms: [
      'B.Sc. Computer Science & Engineering (İng. — NF 15 Oca, online test 6 Mar; yalnız Calc AB/BC!)',
      'B.Sc. Mechanical Engineering (İng. — NF 15 Oca, test 13 Mar) & Electrical Eng. (1 May)',
      'B.Sc. Industrial Design (İng. — Seçimsiz, 1 May!) • Biomedical Eng. (Kısmen Hollandaca — ek NL şart!)',
    ],
    requiredExams: [
      'TR Sayfası Resmen Kabul Ediyor: Lise Diploması + Min. 4 AP (≥3; Calc AB/BC + Prog. Zorunluları; Seminar/Research/Art HARİÇ!)',
      'YKS İstenmiyor • NF (CSE, Mech, Chemical EN): 15 Ocak + Mart Online Testi | ID/EE: 1 Mayıs',
      'IELTS 6.5 (bölüm ≥6.0) / TOEFL 90 (yeni ölçek 4.5) — İngilizce eğitim veren özel Türk lisesi Muafiyeti Yok',
    ],
    deadlineNote: 'NF (CSE/Mech/Chem): 15 Ocak • Normal (ID/EE): 1 Mayıs • Garanti Ödeme: Mayıs',
    sourceNote: 'Resmi 2027/28 Türkiye Sayfası (10.09.2026) & Harç Duyurusu Doğrulandı (tue.nl, 17.12.2026 — QS #140).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'AP Kalkülüs AB veya BC (≥3)', met: ctx.hasApCalcAbOrBcByL11 || ctx.hasApCalcBcByL12, required: true },
        { label: 'AP Fizik C (Mech/EE/ID İçin)', met: ctx.hasApPhysicsCByL12, required: true },
        { label: '4+ Çekirdek AP (Seminar/Art Hariç!)', met: ctx.totalCoreApByL12 >= 4, required: true },
        { label: 'YKS Gerektirmez (TR + 4 AP ✓)', met: true, required: false },
      ];
      if (profile.regionPriorities.EU === 'excluded') {
        return { status: 'eliminated', headline: 'Kıta Avrupası kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de Avrupa kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      const isEu = profile.citizenship === 'TR_EU';
      if (!isEu && profile.budget === 'free_or_low') {
        return {
          status: 'eliminated',
          headline: 'Bütçe Filtresiyle Elendi (2027/28 Harcı €22.400/yıl’a Sıçradı — Burs YOK)',
          courseMatches,
          reasons: [
            'TU/e Non-EEA BSc harcı 2027/28’de €18.600’dan €22.400/yıl’a yükseldi (+~€14.400 IND geçim kanıtı; lisans bursu yok).',
            'Akademik olarak Delft’ten farklı biçimde Türk Lise Diploması + 4 AP yolunu resmen kabul ediyor!',
          ],
          advantages: ['Brainport Eindhoven (ASML, Philips, NXP) ekosistemi; %100 İngilizce CSE, Mechanical, EE ve seçimsiz Industrial Design!'],
          risks: ['Yüksek harç + Eindhoven konut garantisi yok; Biomedical Eng. kısmen Hollandaca (ek NL şartı).'],
          bridgeActions: ['Bütçe esnerse 4 çekirdek AP (≥3; Calc AB/BC kabul) ile liseden doğrudan başvurulabilir.'],
          eliminatedAtStep: 1,
        };
      }
      if (ctx.totalCoreApByL12 < 4 || !(ctx.hasApCalcAbOrBcByL11 || ctx.hasApCalcBcByL12)) {
        return {
          status: 'eliminated',
          headline: 'AP Şartı Eksik (TR Diploması + Min. 4 Çekirdek AP + Calc AB/BC)',
          courseMatches,
          reasons: [`TU/e Türkiye sayfası Lise Diploması + min. 4 AP (≥3) istiyor (mevcut: ${ctx.totalCoreApByL12}/4). AP Seminar/Research/Art & Design sayılmaz.`],
          advantages: ['Delft’ten farklı olarak Türk diploması + 4 AP ile doğrudan giriş sunuyor ve Calc AB’yi de kabul ediyor.'],
          risks: ['Physics 1+2 birlikte tek AP sayılır (Physics C Mechanics doğrudan yeterlidir).'],
          bridgeActions: ['L11–L12’de en az 4 geçerli çekirdek AP (Calc + Physics + 2 AP; L10 AP Chemistry ≥3 alınınca 4 AP’den biri sayılır!) planlayın.'],
          eliminatedAtStep: 3,
        };
      }
      return {
        status: 'open',
        headline: isEu
          ? 'Tam Açık (TR + 4 AP Kabul + AB Harç €2.771 + Brainport Ekosistemi!)'
          : 'Tam Açık — TR + 4 AP ✓ (2027/28 Harç: €22.400/yıl, Burs Yok)',
        courseMatches,
        reasons: [`TU/e Türkiye sayfasında Lise Diploması + 4 AP (mevcut: ${ctx.totalCoreApByL12}) resmen kabul ediliyor; YKS şartı yok.`],
        advantages: ['QS #140, Engineering #91; Brainport Eindhoven (ASML/Philips) ekosistemi.', 'Industrial Design (İng.) ve EE seçimsiz (1 Mayıs); CSE ve Mechanical online Mart testiyle (15 Ocak NF).'],
        risks: ['2027/28 Non-EU harcı €22.400/yıl’a sıçradı (+€14.400 IND; lisans bursu yok); Biomedical Engineering kısmen Hollandaca (ek NL dil şartı); lisans öğrencilerine yurt garantisi yok; IELTS 6.5 (6.0) şart.'],
        bridgeActions: ['CSE/Mechanical/Chemical EN için 15 Ocak NF son tarihini, Industrial Design/EE için 1 Mayıs tarihini ve Mayıs garanti ödeme takvimini izleyin.'],
      };
    },
  },
  {
    id: 'eu_twente_eng_design',
    dossierId: 'eu_twente',
    region: 'EU',
    country: 'Hollanda',
    university: 'University of Twente (UT)',
    program: 'B.Sc. Technical CS • Mechanical • Industrial Design Eng. • EE • Chemical (İng.)',
    qsRankLabel: 'QS 2026 #203',
    qsRankNumeric: 203,
    title: 'University of Twente — Technical CS / Makine / IDE (3TU En Düşük Harç + Garantili Konut!)',
    degreeDuration: '3 Yıl • İngilizce (Biomedical/TechMed NL!)',
    tuitionBand: 'moderate',
    tuitionLabel: '2027/28 Non-EU: €16.869/yıl (3TU En Düşük! AB: €2.771) • Non-EEA 1. Yıl Garantili Konut ✓',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'design_3d_industrial', 'molbio_compbio'],
    examplePrograms: [
      'B.Sc. Technical Computer Science (İng. — NF YOK! Zorunlu Matching, 1 Mayıs)',
      'B.Sc. Mechanical Eng. (Enschede veya Amsterdam/VU) & Electrical Eng. (İng., 1 Mayıs)',
      'B.Sc. Industrial Design Engineering (İng. — NF YOK!) & Chemical Sci. & Eng. (İng.)',
    ],
    requiredExams: [
      'UT AP Sayfası TR’yi Açıkça Kapsar: Türk Diploması + Min. 4 AP (3/4/5) — Teknik Programlarda YALNIZ AP Calc BC (AB YETMEZ!)',
      'YKS İstenmiyor • İng. Teknik Programlarda 15 Ocak NF YOK (1 Mayıs + Zorunlu Matching!)',
      'IELTS 6.0 (bölüm ≥5.5 — 3TU En Düşük Dil Eşiği!) / TOEFL 90 — İngilizce eğitim veren özel Türk lisesi Muafiyeti Yok',
    ],
    deadlineNote: 'Non-EEA İng. Teknik Programlar: 1 Mayıs (Zorunlu Matching!) • TechMed NL NF: 15 Oca',
    sourceNote: 'Resmi 2026/27 & 2027/28 AP, Harç & Konut Sayfaları Doğrulandı (utwente.nl, 17.12.2026 — QS #203).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'AP Kalkülüs BC ZORUNLU (AB Yetmez!)', met: ctx.hasApCalcBcByL12, required: true },
        { label: 'AP Fizik C (Mech/EE/IDE İçin)', met: ctx.hasApPhysicsCByL12, required: true },
        { label: '4+ Geçerli AP (Seminar/Research Hariç)', met: ctx.totalCoreApByL12 >= 4, required: true },
        { label: '1. Yıl Garantili Konut + 15 Oca NF Yok ✓', met: true, required: false },
      ];
      if (profile.regionPriorities.EU === 'excluded') {
        return { status: 'eliminated', headline: 'Kıta Avrupası kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de Avrupa kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      const isEu = profile.citizenship === 'TR_EU';
      if (!isEu && profile.budget === 'free_or_low') {
        return {
          status: 'eliminated',
          headline: 'Bütçe Filtresiyle Elendi (2027/28: €16.869/yıl — 3TU En Düşük Ama Ücretsiz Değil)',
          courseMatches,
          reasons: [
            'Hollanda 3TU içinde en düşük Non-EU harç (€16.869/yıl) ve en uygun yaşam (Enschede ~€1.002/ay + 1. yıl garantili konut), ancak ücretsiz/düşük harç filtresini aşıyor.',
            'Türk diploması + 4 AP (YALNIZ Calculus BC!) ile liseden doğrudan başvuruya açık.',
          ],
          advantages: ['3TU içinde en düşük harç (€16.869 vs TU/e €22.400 / Delft €20.563), garantili 1. yıl konut, 15 Ocak NF yarışı yok ve sınırlı NL Scholarship istisnası!'],
          risks: ['AP Calculus BC kesin şart (AB reddediliyor); Biomedical Technology ve Technical Medicine Hollandaca (NL).'],
          bridgeActions: ['Bütçe esnerse AP Calculus BC + 3 geçerli AP ile 1 Mayıs Non-EEA son tarihine başvurun.'],
          eliminatedAtStep: 1,
        };
      }
      if (ctx.totalCoreApByL12 < 4 || !ctx.hasApCalcBcByL12) {
        return {
          status: 'eliminated',
          headline: !ctx.hasApCalcBcByL12
            ? 'AP Calculus BC Eksik! (Twente Teknik Programlarda AB Kabul Etmiyor!)'
            : '4 Geçerli AP Eksik (Türk Diploması + Min. 4 AP Şart)',
          courseMatches,
          reasons: [
            !ctx.hasApCalcBcByL12
              ? 'UT AP tablosuna göre tüm teknik lisanslarda (TCS, Mechanical, EE, IDE, Chemical) matematik şartını YALNIZCA AP Calculus BC karşılar (AB yetmez!).'
              : `Türk diploması + min. 4 geçerli AP (3/4/5) şartı var (mevcut: ${ctx.totalCoreApByL12}/4). AP Seminar/Research kapalı kabul listesinde yok.`,
          ],
          advantages: ['3TU en düşük harç (€16.869/yıl) + 1. yıl garantili konut + 15 Ocak NF yok.'],
          risks: ['Ek test (CCVX/Boswell-Bèta) 4 AP yerine geçmez; yalnız 4 AP tamamsa eksik ders tamamlar.'],
          bridgeActions: ['Plana mutlaka AP Calculus BC ekleyin ve toplamda en az 4 geçerli AP (≥3) tamamlayın.'],
          eliminatedAtStep: 3,
        };
      }
      return {
        status: 'open',
        headline: isEu
          ? 'Tam Açık (TR + 4 AP BC ✓ + AB Harç €2.771 + 15 Oca NF Yok!)'
          : 'Tam Açık — TR + 4 AP (BC) ✓ (3TU En Düşük €16.869/yıl + 1. Yıl Garantili Konut!)',
        courseMatches,
        reasons: [`Türk diploması + ${ctx.totalCoreApByL12} geçerli AP ve zorunlu AP Calculus BC şartı eksiksiz karşılanıyor; YKS gerekmiyor.`],
        advantages: [
          'Hollanda 3TU içinde en düşük Non-EU harç (€16.869/yıl), Enschede düşük yaşam (~€1.002/ay) ve Non-EEA ilk yıla GARANTİLİ konut teklifi!',
          'Technical CS, Mechanical, EE ve Industrial Design Engineering İngilizce ve 15 Ocak NF’siz (1 Mayıs son tarih + zorunlu matching); IELTS 6.0 (5.5); İngilizce BSc’de sınırlı NL Scholarship istisnası.',
        ],
        risks: ['Biomedical Technology ve Technical Medicine (kura, 150 yer) Hollandaca (NL); zorunlu matching’e katılmazsanız kabul iptal olur; lisans bursu çok sınırlı (asıl burs UTS M.Sc.’de €3k–€22k).'],
        bridgeActions: ['1 Mayıs Non-EEA son tarihine kadar Studielink + Osiris + AP skor/plan formunu tamamlayın ve zorunlu matching etkinliğine mutlaka katılın.'],
      };
    },
  },
  {
    id: 'eu_polytechnique_bsc',
    dossierId: 'eu_polytechnique',
    region: 'EU',
    country: 'Fransa',
    university: 'École Polytechnique (IP Paris)',
    program: 'B.Sc. Double Major: Math & CS • Math & Physics (%100 İng.)',
    qsRankLabel: 'QS 2026 #41 (Math #24, Eng #29)',
    qsRankNumeric: 41,
    title: 'École Polytechnique (l’X) — Double Major Math & CS / Math & Physics',
    degreeDuration: '3 Yıl • %100 İngilizce',
    tuitionBand: 'moderate',
    tuitionLabel: '2027 Non-EU: €19.600/yıl (+€1.500 idari | EU: €15.900) • Olimpiyat Tam Burs €87.9k / Kısmi Need-Based',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad'],
    examplePrograms: [
      'B.Sc. Double Major: Mathematics & Computer Science (%100 İng. + Bio/Chem Minor seçeneği)',
      'B.Sc. Double Major: Mathematics & Physics (%100 İng. + 3. yıl yurt dışı & araştırma stajı)',
      'Tek başvuruyla BS/MS Columbia track seçeneği (2. dönem seçimi)',
    ],
    requiredExams: [
      'YKS & AP Kotası YOK (Holistik: Transkript + 2 Referans [1’i Matematik Öğretmeni] + Motivasyon)',
      '50 dk Online İngilizce Mülakat (30 dk Lise Matematiği + 20 dk Bilimsel Kültür/Motivasyon)',
      'IELTS 6.5 (≥6.0) / TOEFL 90 (İngilizce lise muafiyeti komite onayına bağlı — sertifika güvenli!)',
    ],
    deadlineNote: '3 Tur: 17 Eyl–20 Eki • 21 Eki–8 Oca • 8 Oca–8 Şub (Yılda Tek Başvuru!)',
    sourceNote: 'Resmi 2026/27 & 2027 Giriş Kabul, Mülakat ve Harç Sayfaları Doğrulandı (polytechnique.edu, 17.12.2026 — QS #41).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'L11 AP Kalkülüs BC (İleri Mat)', met: ctx.hasApCalcBcByL11, required: true },
        { label: 'İleri Fen (AP Fizik C / Kimya)', met: ctx.hasApPhysicsCByL12 || ctx.hasApChemistry, required: true },
        { label: 'L12 LAMC (Mülakat İçin Büyük Artı)', met: ctx.hasLamcL12, required: false },
      ];
      if (profile.regionPriorities.EU === 'excluded') {
        return { status: 'eliminated', headline: 'Kıta Avrupası kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de Avrupa kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (!ctx.hasApCalcBcByL11 || !ctx.hasApPhysicsCByL12) {
        return { status: 'eliminated', headline: 'İleri Matematik/Fizik Eşiği Eksik (L11 Calc BC + Physics C)', courseMatches, reasons: ['l’X B.Sc. 30 dakikalık canlı sözlü matematik mülakatı ve ileri matematik+fen transkripti arar.'], advantages: [], risks: [], bridgeActions: ['L11 AP Calc BC + AP Physics C ekleyin.'], eliminatedAtStep: 3 };
      }
      const lowBudget = profile.citizenship !== 'TR_EU' && profile.budget === 'free_or_low';
      return {
        status: lowBudget ? 'conditional' : 'open',
        headline: lowBudget
          ? 'Akademik Çok Güçlü — €19.600/yıl (Tam Burs Yalnız Olimpiyat; Need-Based Kısmi!)'
          : 'Açık — QS #41 (Math #24) %100 İngilizce Double Major + Garantili Kampüs Yurdu!',
        courseMatches,
        reasons: ['YKS ve AP kotası yok; yüksek not ortalaması ortalama + ileri matematik/fen profili 50 dk online İngilizce sözlü mülakata çağrılma profiliyle tam örtüşür.'],
        advantages: [
          'QS #41 (IP Paris), Math #24, Engineering #29, CS #56; kampüs konutu tüm lisanslara garantili (~€606/ay, yaşam ~€12.000/yıl)!',
          'T.C. vatandaşlarına açık burslar: Olimpiyat tam bursu (maks. €87.900), Need-Based harç muafiyeti/0 faizli kredi (kısmi), Women in Science (€4.800/yıl), CMA CGM (€30.000/3 yıl).',
        ],
        risks: [
          '2027 Non-EU harcı €19.600/yıl (sabit) + €1.500/yıl idari ücret + kabulde 2×€1.500 iadesiz peşinat; Need-Based yardım kısmi kalır.',
          'Yılda yalnızca 1 tur ve 1 platformdan başvurulur; 2 referanstan 1’i mutlaka matematik öğretmeni olmalı; mezuniyet öncesi Fransızca B2 dersleri zorunlu; bağımsız tasarım/biyomedikal lisansı yok (Bio/Chem minor var).',
        ],
        bridgeActions: ['1. veya 2. turda (Eylül–Ocak) matematik öğretmeni referansı + IELTS 6.5/TOEFL 90 ile başvurun ve 30 dk sözlü matematik mülakatına hazırlanın.'],
      };
    },
  },
  {
    id: 'eu_kuleuven_engtech',
    dossierId: 'eu_kuleuven',
    region: 'EU',
    country: 'Belçika',
    university: 'KU Leuven (Group T)',
    program: 'B.Sc. Engineering Technology (İng.: Electronics-ICT / Electromechanical / Chemical)',
    qsRankLabel: 'QS 2026 #60',
    qsRankNumeric: 60,
    title: 'KU Leuven — B.Sc. Engineering Technology (2027/28: 15 Ocak • SAT Math / OMPT)',
    degreeDuration: '3 Yıl • %100 İngilizce',
    tuitionBand: 'moderate',
    tuitionLabel: 'Non-EEA Kademe: €1.181–€9.494/yıl (Calculator Teyidi!) • Blocked: €13.300/yıl • Burs YOK',
    instructionLanguage: 'EN',
    relevantTrackIds: ['core_engineering_cad', 'cs_software_modeling', 'biomed_medtech'],
    examplePrograms: [
      'Engineering Technology (Group T — 180 ECTS, %100 İng.): Electronics-ICT (Smart Electronics & Software)',
      'Electromechanical (Design & Manufacturing / Automation & Mechatronics) • Chemical / Biochemical Eng.',
      'Informatica (CS) ve Bioscience Engineering lisansları YALNIZ Hollandaca (M.Sc. İng.!)',
    ],
    requiredExams: [
      'TR Şartı: Lise Diploması + YKS Sonuç Belgesi (AP’ler YKS veya Mat Testi Yerine GEÇMİYOR!)',
      'Zorunlu Mat Testi: SAT Math ≥730 / ACT 32 / OMPT-D ≥%60 (2027/28 geçişinde OMPT-G ≥%60 güncellemesi teyit edilmeli!)',
      '2027/28 YENİ Son Tarih: 15 Ocak 2027 (Eski 1 Mart Kalktı!) • TOEFL 85 / IELTS 6.5 (İngilizce eğitim veren özel Türk lisesi Muafiyeti Yok)',
    ],
    deadlineNote: '2027/28 Non-EEA: 15 Ocak (Kesin!) • Tanıtım Kursu: Dönemden 3 Hafta Önce',
    sourceNote: 'Resmi 2026/27 & 2027/28 Kabul, Blocked Account & OMPT-D/G Takip Notu Doğrulandı (kuleuven.be, 17.12.2026 — QS #60).',
    evaluate: (profile, plan, ctx) => {
      const hasAnyMath =
        ctx.hasApCalcAbOrBcByL11 ||
        ctx.hasApCalcBcByL12 ||
        plan.l11MainIds.includes('math_m3') ||
        plan.l12MainIds.includes('math_m7');
      const hasAnyChem = ctx.hasApChemistry || !ctx.yksChemGap;

      const courseMatches: CourseMatchPill[] = [
        { label: 'Matematik Hazırlığı (AP Calc / M3 → SAT730 / OMPT)', met: hasAnyMath, required: false },
        { label: 'Fizik & Kimya Altyapısı (AP zorunlu değil)', met: ctx.hasAnyPhysicsL11L12 && hasAnyChem, required: false },
        { label: 'YKS Sonuç Belgesi (Kesin Şart)', met: profile.regionPriorities.TR !== 'excluded', required: true },
      ];
      if (profile.regionPriorities.EU === 'excluded') {
        return { status: 'eliminated', headline: 'Kıta Avrupası kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de Avrupa kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (profile.regionPriorities.TR === 'excluded') {
        return {
          status: 'conditional',
          headline: 'Şartlı — KU Leuven Türkiye İçin YKS Sonuç Belgesini Zorunlu Tutuyor!',
          courseMatches,
          reasons: ['KU Leuven Türkiye uygunluk satırı Lise Diploması + YKS sonuç belgesi birlikte ister; AP puanları YKS veya matematik testi yerine geçmez.'],
          advantages: ['QS #60 (Belçika #1), IMEC yarı iletken/donanım ekosistemi, Hollanda’nın yarısı kadar harç bandı.'],
          risks: ['2027/28 non-EEA son tarihi 15 Ocak’a çekildi; Engineering Technology’de burs/muafiyet yok.'],
          bridgeActions: ['L12’de YKS’ye mutlaka girin ve SAT Math ≥730 / ACT ≥32 / OMPT testini 15 Ocak öncesi tamamlayın.'],
        };
      }
      const isEu = profile.citizenship === 'TR_EU';
      if (!isEu && profile.budget === 'free_or_low') {
        return {
          status: 'conditional',
          headline: 'Orta Harç Bandı (Calculator Teyidi) + €13.300 Blocked Account — Burs YOK',
          courseMatches,
          reasons: ['Engineering Technology’de burs/harç muafiyeti bulunmuyor; ancak Non-EEA harç kademesi (€3k–€9.5k bandı) Hollanda/UK’nin çok altındadır.'],
          advantages: ['QS #60 araştırma devi; Group T içinde Electronics-ICT, Electromechanical (Design/Mechatronics) ve Biochemical uzmanlıkları + IMEC ekosistemi.'],
          risks: ['2027/28 non-EEA son tarihi 15 Ocak’a çekildi; Group T’de AP Calculus kabul edilmez; resmi metinde SAT Math ≥730 / ACT ≥32 / OMPT-D ≥%60 geçerli (2027/28 OMPT-G güncellemesi teyit edilmeli); TOEFL 85/IELTS 6.5 şart.'],
          bridgeActions: ['L11’de KU Leuven tuition fee calculator’dan kesin Group T kademesini kontrol edin ve SAT Math/OMPT + IELTS 6.5’i 15 Ocak öncesi tamamlayın.'],
        };
      }
      if (!hasAnyMath) {
        return {
          status: 'conditional',
          headline: 'Şartlı — SAT Math ≥730 / OMPT İçin L11/L12 Matematik Hazırlığı Önerilir',
          courseMatches,
          reasons: ['KU Leuven Group T için AP dersi zorunlu değildir; ancak zorunlu SAT Math ≥730 / ACT 32 / OMPT testi için düzenli lise matematik temeli gerekir.'],
          advantages: ['QS #60, IMEC Ar-Ge ekosistemi, Hollanda’ya kıyasla yarı yarıya harç bandı.'],
          risks: ['2027/28 non-EEA son tarihi 15 Ocak; Group T’de AP Calculus geçmiyor ve burs yok.'],
          bridgeActions: ['L11/L12’ye AP Calc veya M3/M7 ekleyin ve SAT Math ≥730 / OMPT hazırlığını tamamlayın.'],
        };
      }
      return {
        status: 'open',
        headline: isEu
          ? 'Tam Açık (AB Harcı €1.181/yıl — QS #60 & IMEC Ekosistemi!)'
          : 'Açık — QS #60 Group T (15 Ocak + SAT Math/OMPT + YKS Sonucu Şart)',
        courseMatches,
        reasons: ['Group T için AP Calculus/AP Kimya zorunlu değildir; İngilizce eğitim veren özel Türk lisesi Matematik+Fen altyapısı, YKS sonuç belgesi ve SAT Math ≥730 / ACT 32 / OMPT-D (veya 2027/28 OMPT-G) ile başvurulur.'],
        advantages: ['QS #60, IMEC Ar-Ge ekosistemi, Hollanda’ya kıyasla yarı yarıya harç bandı, Leuven öğrenci odaları €375–€550/ay.'],
        risks: ['2027/28 non-EEA son tarihi 15 Ocak’a çekildi (eski 1 Mart geçersiz!); Group T’de AP Calculus sayılmıyor (OMPT-D → 2027/28 OMPT-G geçişi kontrol edilmeli); burs yok; blocked account €13.300/yıl; Informatica/Bioscience Hollandaca.'],
        bridgeActions: ['SAT Math ≥730 / OMPT-D (güncel OMPT-G kontrolüyle) ve TOEFL 85/IELTS 6.5 belgelerini 15 Ocak öncesi hazır edin; L12 YKS sonuç belgesini dosyaya ekleyin.'],
      };
    },
  },
  {
    id: 'eu_uc3m_eng_biomed',
    dossierId: 'eu_uc3m',
    region: 'EU',
    country: 'İspanya',
    university: 'UC3M Madrid (Carlos III)',
    program: 'B.Sc. Robotics • Aerospace • Biomedical Eng. (%100 İng.) • CS / Mechanical (Bilingual)',
    qsRankLabel: 'QS #301 (CS #194, Eng Top 250)',
    qsRankNumeric: 301,
    title: 'UC3M Madrid — Robotics / Aerospace / Biomedical (%100 İng., €7.7k–€8.2k)',
    degreeDuration: '4 Yıl (240 ECTS) • İngilizce / Bilingual',
    tuitionBand: 'moderate',
    tuitionLabel: 'Non-EU: €7.714/yıl (Type 2) • Biomedical: €8.186/yıl (Type 1) | EU: ~€1.166/yıl',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'biomed_medtech', 'molbio_compbio'],
    examplePrograms: [
      'Robotics Engineering (%100 İng.) • Aerospace Engineering (%100 İng.)',
      'Biomedical Engineering (%100 İng. — €8.186/yıl) • Biomedical Sciences (%100 İng. — Eylül 2028 Yeni!)',
      'Computer Science & Eng. / Mechanical / Sound & Image (Bilingual EN/ES) • AI / Data Science (İng.)',
    ],
    requiredExams: [
      'Yol 1 — Early Admission (5 Eki–2 Nis Rolling, %8 Kontenjan): %90 Lise Not Ortalaması + %10 Liyakat! (YKS/PCE/AP Yok!)',
      'Yol 2 — UNED PCE (Min. 3 İspanyolca PCE Sınavı + Madrid Ön Kayıt) • Homologación Zorunlu!',
      'Düşük Dil Eşiği: IELTS 5.5 / TOEFL 72 (veya UC3M Seviye Testi — İngilizce eğitim veren özel Türk lisesi Muafiyeti Teyide Bağlı)',
    ],
    deadlineNote: 'Early Admission: 5 Eki – 2 Nis (Rolling!) • Madrid Ön Kayıt: Haz–6 Tem',
    sourceNote: 'Resmi 2026/27 Non-EU Harç Tablosu & Early Admission Doğrulandı (uc3m.es, 17.12.2026 — QS CS #194).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'Yüksek GPA (yüksek not ortalaması → Early %90 Ağırlık!)', met: true, required: true },
        { label: 'İleri Matematik & Fizik (Mühendislik)', met: ctx.hasApCalcAbOrBcByL11 && ctx.hasAnyPhysicsL11L12, required: true },
        { label: 'IELTS 5.5 / TOEFL 72 (Düşük B2 Eşiği)', met: true, required: false },
      ];
      if (profile.regionPriorities.EU === 'excluded') {
        return { status: 'eliminated', headline: 'Kıta Avrupası kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de Avrupa kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      const isEu = profile.citizenship === 'TR_EU';
      if (!isEu && profile.budget === 'free_or_low') {
        return {
          status: 'conditional',
          headline: 'Orta Harç (€7.714–€8.186/yıl) — yüksek not ortalaması GPA ile Early Admission Büyük Fırsat!',
          courseMatches,
          reasons: ['Ücretsiz değildir (€7.714–€8.186/yıl), ancak Hollanda/Fransa/UK’nin yarısından az maliyetle %100 İngilizce Robotics, Aerospace ve Biomedical sunar!'],
          advantages: ['Early Admission’da değerlendirmenin %90’ı lise not ortalaması (yüksek not ortalaması dev avantaj!) — YKS, SAT, AP veya İspanyolca PCE sınavı olmadan kabul yolu!', 'Eylül 2028’de başlayan %100 İngilizce Biomedical Sciences (MolBio + Biyoinformatik + Biyomedikal)!'],
          risks: ['Early Admission kontenjanı sınırlı (%8, rolling) ve €300 yer ayırma ücreti iadesiz; İspanya Eğitim Bakanlığı homologación şart; lisans bursları sınırlı (€2.100 Madrid Excelencia).'],
          bridgeActions: ['Bütçe ~€8k/yıl esnerse L12 Ekim başında (rolling açılır açılmaz) Early Admission başvurusu yapın ve ek liyakat belgelerini (%10) hazırlayın.'],
        };
      }
      return {
        status: ctx.hasAnyPhysicsL11L12 ? 'open' : 'conditional',
        headline: isEu
          ? 'Tam Açık (AB Harcı ~€1.166/yıl + %100 İngilizce Robotics/Aero/Biomed!)'
          : 'Tam Açık — yüksek not ortalaması GPA ile Early Admission (%90 Not Ağırlığı) + €7.7k–€8.2k Harç!',
        courseMatches,
        reasons: ['Early Admission yolunda %90 lise not ortalaması ağırlığı, yüksek not ortalaması ortalamalı İngilizce eğitim veren özel Türk lisesi profilini İspanyolca PCE sınavına girmeden çok avantajlı konuma taşır.'],
        advantages: [
          '%100 İngilizce Robotics, Aerospace, Biomedical Engineering ve 2028 yeni Biomedical Sciences (MolBio+Biyoinformatik)!',
          'Non-EU harcı Hollanda/Fransa’nın yarısından az (€7.714 / €8.186); Leganés/Getafe odaları €250–€500/ay; IELTS 5.5 düşük dil eşiği.',
        ],
        risks: [
          '4 yıllık derece (240 ECTS); Early Admission %8 kontenjanlı rolling (€150 başvuru + €300 iadesiz ayırma); İspanya homologación ilk yıl içinde tamamlanmazsa kayıt iptal olur; bağımsız ürün tasarımı lisansı yok; burslar sınırlı.',
        ],
        bridgeActions: ['L12 5 Ekim’de Early Admission açılır açılmaz transkript + motivasyon + IELTS 5.5 + belgeli ek liyakatlerle başvurun; homologación sürecini erkenden başlatın.'],
      };
    },
  },
  {
    id: 'eu_aalto_tech_design',
    dossierId: 'eu_aalto',
    region: 'EU',
    country: 'Finlandiya',
    university: 'Aalto University',
    program: 'B.Sc.+M.Sc. Computer Eng. • Data Sci. • Computational • Quantum • Design & Media (İng.)',
    qsRankLabel: 'QS #114 (Art & Design #9)',
    qsRankNumeric: 114,
    title: 'Aalto Üniversitesi — Tech & Design (%100 Burs Fırsatı, Dil Testi YOK!)',
    degreeDuration: '3+2 Yıl (B.Sc.+M.Sc.) • İngilizce',
    tuitionBand: 'moderate',
    tuitionLabel: 'Tech: €12.000/yıl • Design: €15.000 (AB: €0) | %100 Excellence Bursu + İlk Yıl %25 Erken Ödeme İndirimi',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'design_3d_industrial', 'biomed_medtech', 'molbio_compbio'],
    examplePrograms: [
      'Computer Eng. (2026 SAT taban: 1500) • Data Science (1550) • Quantum Tech (1450)',
      'Computational / Mech & Civil (1430) • Digital Systems & Design (1420) • Chemical (1410)',
      'Design and Media BA+MA (Art & Design #9! Portfolyo YOK — ön/kabul ödevleri + mülakat!)',
    ],
    requiredExams: [
      'Tech Round A: SAT ≥1350 + Mat ≥700 (Superscore YOK; 2026 Gerçek Tabanlar: 1410–1550! Kod: 1700)',
      'Design & Media: Portfolyosuz Özgün Ön/Kabul Ödevleri + Mülakat (SAT İstemez!)',
      'IELTS / TOEFL ZORUNLULUĞU YOK! • Migri Mali Kanıtı: €800/ay (€9.600/yıl) + Harç',
    ],
    deadlineNote: 'Studyinfo: 7–22 Ocak • Resmi SAT Teslimi: 29 Ocak • Burs Formda İşaretlenir!',
    sourceNote: 'Resmi 2027/28 Kabul, 2026 SAT İstatistikleri & %100 Burs Modeli Doğrulandı (aalto.fi, 17.12.2026 — QS #114).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'İleri Matematik (SAT Mat ≥700+)', met: ctx.hasApCalcAbOrBcByL11, required: true },
        { label: 'Dil Testi (IELTS/TOEFL) İstenmez ✓', met: true, required: false },
        { label: 'AP CS A / Fizik / 3B Tasarım (İçerik)', met: ctx.hasApCsAByL12 || ctx.hasAnyPhysicsL11L12, required: false },
      ];
      if (profile.regionPriorities.EU === 'excluded') {
        return { status: 'eliminated', headline: 'Kıta Avrupası kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de Avrupa kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      const isEu = profile.citizenship === 'TR_EU';
      if (isEu) {
        return {
          status: 'open',
          headline: 'Tam Açık (AB Vatandaşı €0 Harç + 3+2 B.Sc./M.Sc. Hakkı + Dil Testi Yok!)',
          courseMatches,
          reasons: ['AB vatandaşları için harç €0; 3+2 yıllık B.Sc.+M.Sc. hakkı tek kabulle verilir.'],
          advantages: ['QS #114 (Finlandiya #1), Art & Design #9; IELTS/TOEFL istenmiyor; SAT puan sıralaması tamamen şeffaf.'],
          risks: ['2026 gerçek SAT tabanları yüksek (1410–1550 bandı); 7–22 Ocak tek pencere.'],
          bridgeActions: ['L11 bahar/L12 güzünde SAT 1500+ (Mat ≥750) hedefleyip 7–22 Ocak’ta Studyinfo’dan başvurun.'],
        };
      }
      return {
        status: profile.budget === 'free_or_low' ? 'conditional' : 'open',
        headline:
          profile.budget === 'free_or_low'
            ? 'Bütçe Şartlı — %100 Excellence Harç Bursu Hedeflenebilir (2026 SAT Taban: 1410–1550!)'
            : 'Açık — QS #114 (Design #9) + Dil Testi YOK + %100 Burs & İlk Yıl %25 Erken İndirim!',
        courseMatches,
        reasons: ['Tek sınavla (SAT, superscore yok) şeffaf sıralama; IELTS/TOEFL ve referans/essay şartı yok; 3+2 yıl otomatik M.Sc. geçiş hakkı!'],
        advantages: [
          '1 Ağustos 2025 sonrası burs modeli %100 tam harç muafiyeti (eski %50 kalktı; 3 yılda GPA ≥3,50 ile master’da da sürer)!',
          'Kabul sonrası 21 gün içinde ödemede ilk yıl %25 indirim (Tech €9.000’a iner); Design & Media portfolyosuz özgün ödev + mülakatla öğrenci alır.',
        ],
        risks: [
          '2026 gerçek SAT tabanları 1350 barajının çok üstünde (Data Science 1550, Computer Eng 1500, Quantum 1450, Chemical 1410); AP puanları kullanılmaz.',
          'Excellence bursu sınırlı sayıda (bazı programlarda hiç verilmeyebilir) ve yaşamı karşılamaz (Migri €9.600/yıl + harç kanıtı); yıllık 45 ECTS ilerleme zorunlu; diploma uygunluğu için YKS yerleşmesi destekleyicidir.',
        ],
        bridgeActions: ['L11’de SAT 1500+ hedefleyin; 7–22 Ocak Studyinfo başvurusunda Excellence burs kutusunu mutlaka işaretleyin (sonradan başvurulamaz!).'],
      };
    },
  },
  {
    id: 'eu_kth_ict',
    dossierId: 'eu_kth',
    region: 'EU',
    country: 'İsveç',
    university: 'KTH Royal Institute of Technology',
    program: 'B.Sc. Information & Communication Technology (ICT — KTH’nin Tek İng. Lisansı)',
    qsRankLabel: 'QS 2026 #78',
    qsRankNumeric: 78,
    title: 'KTH Stockholm — B.Sc. ICT (Tek İng. Lisans, %10 Kabul, Tamamlanmış Diploma Şart!)',
    degreeDuration: '3 Yıl • %100 İngilizce',
    tuitionBand: 'moderate',
    tuitionLabel: 'Non-EU: SEK 151.000/yıl (453k / 3 Yıl • AB: 0 SEK) • Lisans Bursu YOK • 1. Yıl Garantili Yurt ✓',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad'],
    examplePrograms: [
      'B.Sc. Information & Communication Technology (ICT — Elektronik, Yazılım, AI, Robotik, Siber Güvenlik)',
      'Mechanical, Industrial Design & Medical Eng. lisansları İsveççe (50+ İngilizce M.Sc. köprüsü!)',
    ],
    requiredExams: [
      'Seçim YALNIZ Lise GPA’sı (%10 Kabul Oranı! Essay/Referans/SAT/AP Etkisiz — YKS İstenmiyor)',
      'KRİTİK: 1. Tur (15 Ocak) Tahmini Not/Şartlı Kabul YOK — Tamamlanmış Lise Diploması Şart (Non-EU’da Mezuniyet Sonrası Tur)!',
      'Math 4 + Physics 2 Eşdeğerliği (UHR) + IELTS 6.5 (5.5) / TOEFL 90 (İngilizce eğitim veren özel Türk lisesi Muafiyeti Yok)',
    ],
    deadlineNote: 'Tur 1 (Non-EU): 16 Eki–15 Oca (Belgeler 1 Şub — Tam Diploma!) • Ödeme: 31 May',
    sourceNote: 'Resmi 2026/27 & 2027/28 Kabul, Harç ve UA Türkiye Talimatı Doğrulandı (kth.se, 17.12.2026 — QS #78).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'Yüksek GPA (yüksek not ortalaması → Tek Seçim Kriteri!)', met: true, required: true },
        { label: 'Math 4 + Physics 2 (İleri Mat & Fizik)', met: ctx.hasApCalcAbOrBcByL11 && ctx.hasAnyPhysicsL11L12, required: true },
        { label: '1. Turda Tam Diploma (L12’de Şartlı Yok!)', met: false, required: true },
      ];
      if (profile.regionPriorities.EU === 'excluded') {
        return { status: 'eliminated', headline: 'Kıta Avrupası kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de Avrupa kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      const isEu = profile.citizenship === 'TR_EU';
      if (!isEu && profile.budget === 'free_or_low') {
        return {
          status: 'eliminated',
          headline: 'Bütçe + Takvim Bariyeri (SEK 151.000/yıl, Burs YOK & 1. Turda Tam Diploma Şart)',
          courseMatches,
          reasons: [
            'KTH lisans düzeyinde kesinlikle burs vermiyor (SEK 151.000/yıl + Stockholm yaşam gideri).',
            'Üstelik Non-EU için önerilen 15 Ocak Tur 1’de şartlı kabul/tahmini not yok — son sınıf öğrencisi başvuramadığından mezuniyet sonrası 1 yıl bekleniyor!',
          ],
          advantages: ['QS #78 (İsveç #2); yüksek not ortalaması GPA ile yalnız not bazlı seçimde çok rekabetçi; ücret ödeyene 1. yıl garantili konaklama + FAS+ sigorta.'],
          risks: ['%10 kabul oranı; Mechanical/Industrial Design/Medical Eng. yalnız İsveççe; IELTS 6.5 şart (İngilizce lise muafiyeti yok).'],
          bridgeActions: ['KTH’yi lisansta ara yıl + bütçe yerine, %100 İngilizce 50+ M.Sc. programı (+ KTH/SI bursları) için hedefleyin.'],
          eliminatedAtStep: 1,
        };
      }
      return {
        status: 'conditional',
        headline: isEu
          ? 'Şartlı (AB Harç 0 SEK — Tur 2: 15 Nis / 21 Haz Diploma İle Başvurulabilir!)'
          : 'Şartlı — Non-EU Tur 1 (15 Oca) Tam Diploma İster (L12’de Şartlı Kabul Yok!) + SEK 151k',
        courseMatches,
        reasons: [
          isEu
            ? 'AB vatandaşları €0 harçla ve 21 Haziran belge teslimli Tur 2 üzerinden liseden mezun olduğu yıl başvurabilir.'
            : 'Non-EU oturum izni için Tur 1 (15 Ocak) gerekir ama KTH son sınıftaki öğrencilere tahmini notla şartlı kabul vermez — fiilen mezuniyet sonrası başvuru (1 yıl ara) doğurur.',
        ],
        advantages: ['QS #78; %100 GPA bazlı sade seçim (yüksek not ortalaması büyük güç); 1. yıl garantili konaklama + FAS+ sigorta.'],
        risks: ['%10 kabul oranı (684’te 71); lisans bursu YOK; Türkiye Math 4/Physics 2 UHR eşdeğerliği başvuru öncesi kontrol edilmeli; IELTS 6.5 zorunlu.'],
        bridgeActions: ['Math 4 + Physics 2 ders içeriklerini transkriptte netleştirin; L12 sonrası ara yıl istemiyorsanız KTH’yi İngilizce M.Sc. (+SI/KTH bursu) hedefinde tutun.'],
      };
    },
  },
  {
    id: 'eu_karolinska_biomed',
    dossierId: 'eu_karolinska',
    region: 'EU',
    country: 'İsveç',
    university: 'Karolinska Institutet (KI)',
    program: 'B.Sc. Biomedicine (KI-D7000 — %100 İngilizce Moleküler & Biyotıp Ar-Ge)',
    qsRankLabel: 'QS Life Sci #11 (Med #10)',
    qsRankNumeric: 11,
    title: 'Karolinska Institutet — B.Sc. Biomedicine (Klinik Değil, Moleküler Ar-Ge!)',
    degreeDuration: '3 Yıl (180 ECTS) • %100 İngilizce',
    tuitionBand: 'moderate',
    tuitionLabel: 'Non-EU: SEK 180.000/yıl (540k / 3 Yıl • AB: 0 SEK) • Lisans Bursu YOK • Vize: SEK 10.656/ay',
    instructionLanguage: 'EN',
    relevantTrackIds: ['biomed_medtech', 'molbio_compbio'],
    examplePrograms: [
      'B.Sc. Biomedicine (Solna — Hücre/Kök Hücre, Organik Kimya, Hastalıkların Moleküler Mekanizmaları; Hasta Teması Yok!)',
      'M.Sc. Biomedicine / Biostatistics & Data Science / Toxicology (+ Swedish Institute & KI Master Bursları!)',
    ],
    requiredExams: [
      'Özel Ders Şartları: Biology 2 + Chemistry 2 + Mathematics 4 (UHR) + English 6 (IELTS 6.5/5.5 — İngilizce eğitim veren özel Türk lisesi Muafiyeti Yok!)',
      'Seçim 1. Turda YALNIZ Lise Notları (Essay/Referans/YKS Yok) — Tamamlanmış Lise Diploması Şart!',
      'L9 Biyoloji Açığını Kapatmak İçin L11/L12 Biyoloji veya AP Biology Şiddetle Önerilir!',
    ],
    deadlineNote: 'Tur 1 (Non-EU): 16 Eki–15 Oca (Belgeler 1 Şub — Tam Diploma!) • SEK 900 Ücret',
    sourceNote: 'Resmi 2026/27 KI Biomedicine, Harç, Burs & Migrationsverket Doğrulandı (ki.se, 17.12.2026 — Life Sci #11).',
    evaluate: (profile, _plan, ctx) => {
      const hasBio = ctx.hasApBiologyByL12 || !ctx.yksBioGap;
      const courseMatches: CourseMatchPill[] = [
        { label: 'Biology 2 (L11/L12 Bio / AP Bio!)', met: hasBio, required: true },
        { label: 'Chemistry 2 (AP Kimya L10)', met: ctx.hasApChemistry, required: true },
        { label: 'Mathematics 4 (İleri Matematik)', met: ctx.hasApCalcAbOrBcByL11, required: true },
        { label: '1. Turda Tam Diploma (L12’de Şartlı Yok!)', met: false, required: true },
      ];
      if (profile.regionPriorities.EU === 'excluded') {
        return { status: 'eliminated', headline: 'Kıta Avrupası kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de Avrupa kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      const isEu = profile.citizenship === 'TR_EU';
      if (!isEu && profile.budget === 'free_or_low') {
        return {
          status: 'eliminated',
          headline: 'Bütçe + Takvim Bariyeri (SEK 180.000/yıl, Burs YOK & 1. Turda Tam Diploma Şart)',
          courseMatches,
          reasons: [
            'Karolinska lisans düzeyinde burs vermiyor (SEK 180.000/yıl + aylık SEK 10.656 Migrationsverket geçim kanıtı).',
            'Non-EU için önerilen 15 Ocak 1. turda tamamlanmış lise diploması zorunlu (L12’de tahmini notla başvuru yok).',
          ],
          advantages: ['QS Life Sciences & Medicine #11 (Nobel Tıp Komitesi üniversitesi!); klinik hasta bakımı değil tamamen moleküler/hücresel Ar-Ge!'],
          risks: ['L9 sonrası biyoloji açığı Biology 2 eşdeğerliğinde risk yaratır; IELTS 6.5 şart.'],
          bridgeActions: ['Lisansı TR/Avrupa’da yapıp M.Sc. Biomedicine / Biostatistics & Data Science için Swedish Institute tam bursuyla Karolinska’ya başvurun.'],
          eliminatedAtStep: 1,
        };
      }
      if (!hasBio) {
        return {
          status: 'eliminated',
          headline: 'Biology 2 Eşdeğerliği Riski — L11/L12 Biyoloji / AP Biology Eksik!',
          courseMatches,
          reasons: ['Karolinska Biomedicine için Biology 2 + Chemistry 2 + Mathematics 4 özel uygunluk şartıdır; L9 sonrası biyoloji dersi olmadan UHR eşdeğerliği risklidir.'],
          advantages: ['QS Life Sciences #11, tamamen moleküler Ar-Ge odağı.'],
          risks: ['Non-EU 1. turda tamamlanmış diploma şartı + SEK 180.000/yıl harç (burs yok).'],
          bridgeActions: ['Plana L11/L12 Biyoloji veya AP Biology ekleyin.'],
          eliminatedAtStep: 3,
        };
      }
      return {
        status: 'conditional',
        headline: isEu
          ? 'Şartlı (AB Harç 0 SEK + Bio/Chem/Mat Tamam — Tur 2: 15 Nis / 21 Haz!)'
          : 'Şartlı — Bio/Chem/Mat Güçlü Ama Non-EU 1. Tur Tam Diploma İster (+ SEK 180k, Burs Yok)',
        courseMatches,
        reasons: ['L11/L12 Biyoloji + L10 AP Kimya + İleri Matematik ile özel ders şartları destekleniyor; ancak Non-EU 1. tur (15 Ocak) tamamlanmış diploma gerektirir.'],
        advantages: ['QS Life Sciences & Medicine #11, Medicine #10; hasta teması olmadan dünya zirvesi moleküler/hücresel araştırma ortamı!'],
        risks: ['Lisans bursu YOK (SEK 180.000/yıl + Stockholm yaşam); Türkiye UHR Biology 2/Chemistry 2/Math 4 eşdeğerliği UA tarafından bireysel incelenir; IELTS 6.5 zorunlu.'],
        bridgeActions: ['L12 sonrası 1 yıl ara vermek istemiyorsanız Karolinska’yı M.Sc. (+ Swedish Institute tam bursu) hedefinde tutun.'],
      };
    },
  },

  // ===================== 2. İNGİLTERE — QS 2026 İLK 70 (6 EŞİT ALANLI SEÇKİN PROGRAM) =====================
  {
    id: 'uk_imperial_computing',
    dossierId: 'uk_imperial',
    region: 'UK',
    country: 'İngiltere',
    university: 'Imperial College London',
    program: 'MEng Computing (G401) / AI, Software, Visual Computing & Robotics',
    qsRankLabel: 'QS 2026 #2',
    qsRankNumeric: 2,
    title: 'Imperial College London — MEng Computing (Yazılım & AI)',
    degreeDuration: '4 Yıl (MEng) • İngilizce',
    tuitionBand: 'high_self_funded',
    tuitionLabel: '£47.800/yıl (2027) • Imperial Inspires Bursu £15.000/yıl (150 ödül)',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling'],
    examplePrograms: ['MEng Computing (G401)', 'MEng Computing (Visual Computing & Robotics)', 'BEng Computing (G400)'],
    requiredExams: ['5 AP (5,5,5,4,4 — Türk diploması tabloda yok!)', 'TMUA (Ekim veya Ocak)', 'IELTS 6.5 (alt 6.0) + Online Mülakat'],
    deadlineNote: 'L12 13 Ocak (TMUA Ekim/Ocak • Inspires 5 Şub)',
    sourceNote: 'Resmi 2027 Dosyası Doğrulandı (imperial.ac.uk, 16.12.2026 — QS #2).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'AP Kalkülüs BC (Güçlü Öneri)', met: ctx.hasApCalcBcByL12, required: true },
        { label: '5 Çekirdek AP (5,5,5,4,4 — Sem/Res Hariç)', met: ctx.totalCoreApByL12 >= 5, required: true },
        { label: 'AP CS A (Güçlü Artı)', met: ctx.hasApCsAByL12, required: false },
      ];
      if (profile.regionPriorities.UK === 'excluded') {
        return { status: 'eliminated', headline: 'İngiltere kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de İngiltere kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (!ctx.hasApCalcBcByL12 || ctx.totalCoreApByL12 < 3) {
        return {
          status: 'eliminated',
          headline: 'Zorunlu AP Şartıyla Elendi (AP Calc BC + 5 Çekirdek AP Hedefi)',
          courseMatches,
          reasons: ['Imperial kabul edilen diploma tablosunda Türkiye yer almıyor; 5 AP (5,5,5,4,4) rotası (AP Seminar/Research hariç planlanmalı) gerekir.'],
          advantages: [],
          risks: ['TMUA giriş sınavı yüksek matematiksel muhakeme ölçer; başvuru/yer oranı 13:1.'],
          bridgeActions: ['L11’e AP Kalkülüs BC ve AP CS A ekleyin; Admissions’tan AP ders eşlemesini yazılı teyit edin.'],
          eliminatedAtStep: 3,
        };
      }
      return {
        status: ctx.hasApCalcBcByL11 && ctx.totalCoreApByL12 >= 5 ? 'open' : 'conditional',
        headline: ctx.totalCoreApByL12 >= 5 ? 'Tam Açık — QS #2 Imperial Computing (5 AP Rotası + TMUA)' : `Şartlı — 5 AP Rotası İçin +${5 - ctx.totalCoreApByL12} Çekirdek AP (5,5,5,4,4)`,
        courseMatches,
        reasons: [`L12 sonu ${ctx.totalCoreApByL12} çekirdek AP + AP Calc BC; Türk Lise Diploması tabloda olmadığından 5 AP (5,5,5,4,4) en güvenli yoldur.`],
        advantages: ['QS #2; Visual Computing & Robotics uzmanlaşması 3B grafik + yazılım ilgisiyle birebir örtüşür.', 'Imperial Inspires bursu (£15.000/yıl × 4 yıl) uluslararası öğrencilere açıktır.'],
        risks: ['2027 harcı £47.800/yıl + Londra yaşam (£16.4k–£22.7k); İngilizce lise eğitimi muafiyeti geçerli değil (IELTS 6.5/6.0).'],
        bridgeActions: ['L11 yazında TMUA hazırlığı yapın ve UCAS 13 Ocak / Inspires 5 Şubat tarihlerini takip edin.'],
      };
    },
  },
  {
    id: 'uk_imperial_mech_design',
    dossierId: 'uk_imperial',
    region: 'UK',
    country: 'İngiltere',
    university: 'Imperial College London',
    program: 'MEng Mechanical Engineering (H301) / MEng Design Engineering (28G3)',
    qsRankLabel: 'QS 2026 #2',
    qsRankNumeric: 2,
    title: 'Imperial College London — Mechanical & Design Engineering (3B / Ürün)',
    degreeDuration: '4 Yıl (MEng) • İngilizce',
    tuitionBand: 'high_self_funded',
    tuitionLabel: '£47.800/yıl (2027) • Imperial Inspires Bursu £15.000/yıl',
    instructionLanguage: 'EN',
    relevantTrackIds: ['core_engineering_cad', 'design_3d_industrial'],
    examplePrograms: ['MEng Design Engineering (28G3 — CAD/CAE + 3B Prototip + 6 Ay Ücretli Staj)', 'MEng Mechanical Engineering (H301)'],
    requiredExams: ['5 AP (5,5,5,4,4)', 'ESAT (Makine: Mat1-2+Fizik | Design 28G3: Yalnızca Mat1-2!)', 'IELTS 6.5 (alt 6.0) + Online Mülakat'],
    deadlineNote: 'L12 13 Ocak (ESAT Ekim/Ocak)',
    sourceNote: 'Resmi 2027 Dosyası Doğrulandı (imperial.ac.uk, 16.12.2026 — QS #2).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'AP Kalkülüs BC', met: ctx.hasApCalcBcByL12, required: true },
        { label: 'AP Fizik C (Makine H301)', met: ctx.hasApPhysicsCByL12, required: true },
        { label: '5 Çekirdek AP (5,5,5,4,4)', met: ctx.totalCoreApByL12 >= 5, required: true },
        { label: '2 dk Mülakat Proje Örneği (28G3)', met: ctx.hasArtPortfolioL11L12 || ctx.hasProjectOrDesignL11L12, required: false },
      ];
      if (profile.regionPriorities.UK === 'excluded') {
        return { status: 'eliminated', headline: 'İngiltere kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de İngiltere kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (!ctx.hasApCalcBcByL12 || !ctx.hasApPhysicsCByL12 || ctx.totalCoreApByL12 < 3) {
        return { status: 'eliminated', headline: 'AP Calc BC + AP Fizik C Şartıyla Elendi', courseMatches, reasons: ['Imperial Mechanical (H301) Matematik+Fizik, Design Engineering (28G3) Matematik (A*) + 5 AP (5,5,5,4,4) rotası gerektirir.'], advantages: [], risks: [], bridgeActions: ['L11’e AP Calc BC + AP Physics C ekleyin.'], eliminatedAtStep: 3 };
      }
      return {
        status: ctx.hasApCalcBcByL11 && ctx.hasApPhysicsCByL11 && ctx.totalCoreApByL12 >= 5 ? 'open' : 'conditional',
        headline: ctx.totalCoreApByL12 >= 5 ? 'Tam Açık — Design Engineering (28G3 — Portfolyo Şartsız!) & Makine' : `Şartlı — 5 AP Rotası İçin +${5 - ctx.totalCoreApByL12} Çekirdek AP Gerekir`,
        courseMatches,
        reasons: ['Design Engineering (28G3) resmi başvuru portfolyosu istemez (mülakatta 2 dk proje sunumu teşvik edilir) ve ESAT’ta yalnızca Maths 1–2 ister!'],
        advantages: ['QS #2; 28G3 3. sınıfta 6 aylık ücretli endüstriyel staj (Dyson, Apple, JLR) sunar.', 'Imperial Inspires £15.000/yıl bursu mevcut.'],
        risks: ['2027 harcı £47.800/yıl + Londra yaşam; Mechanical için ESAT Physics modülü zorunlu; İngilizce lise eğitimi muafiyeti geçerli değil.'],
        bridgeActions: ['Design mülakatı için CAD/3B/çizim/tasarım pratiği projelerinden 2 dakikalık görsel sunum hazırlayın.'],
      };
    },
  },
  {
    id: 'uk_imperial_bio',
    dossierId: 'uk_imperial',
    region: 'UK',
    country: 'İngiltere',
    university: 'Imperial College London',
    program: 'MEng Biomedical (BH9C) • MEng Molecular Bioeng. (H160) • BSc Biochemistry (C700)',
    qsRankLabel: 'QS 2026 #2',
    qsRankNumeric: 2,
    title: 'Imperial College London — Biomedical, Molecular Bioeng. & Biochemistry',
    degreeDuration: '4 Yıl (MEng) / 3 Yıl (BSc) • İngilizce',
    tuitionBand: 'high_self_funded',
    tuitionLabel: '£47.800/yıl (2027) • Imperial Inspires Bursu £15.000/yıl',
    instructionLanguage: 'EN',
    relevantTrackIds: ['biomed_medtech', 'molbio_compbio'],
    examplePrograms: ['MEng Biomedical Engineering (BH9C — Sınavsız!)', 'MEng Molecular Bioengineering (H160 — Sınavsız!)', 'BSc Biochemistry (C700) / Biological Sciences (C100)'],
    requiredExams: ['5 AP (5,5,5,4,4 — BH9C: Mat+Fizik | H160: Mat+Kimya)', 'Giriş Sınavı YOK (ESAT/TMUA İstenmez!)', 'IELTS 7.0 (alt 6.5 — HIGHER!)'],
    deadlineNote: 'L12 13 Ocak (Giriş Sınavı Yok!)',
    sourceNote: 'Resmi 2027 Dosyası Doğrulandı (imperial.ac.uk, 16.12.2026 — QS #2).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'AP Kalkülüs BC', met: ctx.hasApCalcBcByL12, required: true },
        { label: 'AP Fizik C (BH9C) / AP Kimya (H160)', met: ctx.hasApPhysicsCByL12 || ctx.hasApChemistry, required: true },
        { label: '5 Çekirdek AP (5,5,5,4,4 — Sem/Res Hariç)', met: ctx.totalCoreApByL12 >= 5, required: true },
      ];
      if (profile.regionPriorities.UK === 'excluded') {
        return { status: 'eliminated', headline: 'İngiltere kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de İngiltere kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (!ctx.hasApCalcBcByL12 || ctx.totalCoreApByL12 < 3 || (!ctx.hasApPhysicsCByL12 && !ctx.hasApChemistry)) {
        return { status: 'eliminated', headline: 'AP Calc BC + Fizik/Kimya Şartıyla Elendi', courseMatches, reasons: ['BH9C için Mat+Fizik, H160 için Mat+Kimya + 5 AP (5,5,5,4,4) rotası gerekir.'], advantages: [], risks: [], bridgeActions: ['AP Calc BC + ilgili fen AP’lerini tamamlayın.'], eliminatedAtStep: 3 };
      }
      return {
        status: ctx.hasApCalcBcByL11 && ctx.totalCoreApByL12 >= 5 ? 'open' : 'conditional',
        headline: ctx.totalCoreApByL12 >= 5 ? 'Tam Açık — Giriş Sınavı (ESAT/TMUA) YOK! (Higher IELTS 7.0/6.5)' : `Şartlı — 5 AP Rotası İçin +${5 - ctx.totalCoreApByL12} Çekirdek AP (Sınavsız!)`,
        courseMatches,
        reasons: [`Resmi 2027 sayfalarında doğrulandı: Imperial Bioengineering (BH9C, H160) ve Life Sciences (C700, C100) giriş testi KULLANMIYOR.`],
        advantages: ['QS #2; TMUA/ESAT sınav baskısı olmadan başvuru yapılabilen nadir Imperial bölümleridir.', 'L10 AP Kimya, H160 (Molecular Bioengineering) ve C700 (Biochemistry) için doğrudan güçlü temel oluşturur.'],
        risks: ['İngilizce HIGHER seviye ister (IELTS 7.0 / alt 6.5 — İngilizce lise muafiyeti geçerli değil); 2027 harcı £47.800/yıl.'],
        bridgeActions: ['AP ders eşlemesini Imperial Admissions’a yazılı teyit ettirin ve IELTS 7.0/6.5 hedefleyin.'],
      };
    },
  },
  {
    id: 'uk_oxford_eng_cs',
    dossierId: 'uk_oxford',
    region: 'UK',
    country: 'İngiltere',
    university: 'University of Oxford',
    program: 'Computer Science (G400) • Engineering Science (H100/H811) • Materials (FJ22) • Biochemistry (C700)',
    qsRankLabel: 'QS 2026 #4',
    qsRankNumeric: 4,
    title: 'University of Oxford — CS / Engineering / Materials / Biochemistry',
    degreeDuration: '4 Yıl (MEng/MCompSci) / 3 Yıl • İngilizce',
    tuitionBand: 'high_self_funded',
    tuitionLabel: '£66.580 (CS/Müh/Malz.) / £58.280 (Biyo) • Reach Oxford Tam Bursu (TR Açık!)',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'biomed_medtech', 'molbio_compbio'],
    examplePrograms: ['Computer Science (G400 — TMUA)', 'Engineering Science (H100 / H811 — ESAT)', 'Materials Science (FJ22 — Sınavsız!)', 'Biochemistry (C700 — Sınavsız!)'],
    requiredExams: ['4 AP (hepsi 5) veya 3 AP (5) + SAT 1470–1480 (Sem/Res Hariç!)', 'TMUA (CS) / ESAT (Müh, BiomedSci) — EKİM! | Materials & Biochem Sınavsız', 'IELTS 7.5 (alt 7.0) — 21 Oca 2026 sonrası TOEFL KABUL EDİLMİYOR!'],
    deadlineNote: 'L12 15 EKİM (Reach Oxford: 26 Ocak)',
    sourceNote: 'Resmi 2027 Dosyası Doğrulandı (ox.ac.uk, 16.12.2026 — QS #4).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'L11 AP Kalkülüs BC', met: ctx.hasApCalcBcByL11, required: true },
        { label: 'L11 AP Fizik C (Müh/Malz)', met: ctx.hasApPhysicsCByL11, required: true },
        { label: '4 Çekirdek AP (5) — Sem/Res Hariç!', met: ctx.totalCoreApByL12 >= 4, required: true },
      ];
      if (profile.regionPriorities.UK === 'excluded') {
        return { status: 'eliminated', headline: 'İngiltere kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de İngiltere kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (!ctx.hasApCalcBcByL12 || !ctx.hasApPhysicsCByL12 || ctx.totalCoreApByL12 < 3) {
        return { status: 'eliminated', headline: 'AP Şartıyla Elendi (4 AP×5 veya 3 AP×5 + SAT 1470–1480)', courseMatches, reasons: ['Oxford Türk Lise Diplomasını doğrudan kabul etmiyor; 4 AP (5) veya 3 AP (5) + SAT 1470–1480 şarttır. AP Seminar/Research sayılmaz.'], advantages: [], risks: [], bridgeActions: ['L11’e AP Calc BC + AP Physics C ekleyin.'], eliminatedAtStep: 3 };
      }
      return {
        status: ctx.hasApCalcBcByL11 && ctx.hasApPhysicsCByL11 && ctx.totalCoreApByL12 >= 4 ? 'open' : 'conditional',
        headline: ctx.hasApCalcBcByL11 && ctx.hasApPhysicsCByL11 ? 'Açık — 4 AP Rotası Hazır (Dikkat: TOEFL Yasağı & Cambridge Çakışması!)' : 'Şartlı — L12’ye Kalan AP’ler 15 Ekim Başvurusunu Zayıflatır',
        courseMatches,
        reasons: ['Oxford 2027 kuralları net: 4 AP (hepsi 5) veya 3 AP (5) + SAT 1470–1480; AP Seminar/Research sayılmaz. Materials Science ve Biochemistry sınavsızdır!'],
        advantages: ['QS #4; Türkiye vatandaşları Reach Oxford Tam Bursuna (harç + yaşam + uçak, son başvuru 26 Ocak) başvurabilir.', 'Materials Science (FJ22) ve Biochemistry (C700) için yazılı giriş sınavı yoktur.'],
        risks: ['KRİTİK: 21 Ocak 2026 sonrası TOEFL iBT kabul edilmiyor → IELTS 7.5 (alt 7.0) şart!', 'Oxford’da 3B/Endüstriyel Tasarım lisansı YOK; Cambridge ile aynı yıl başvurulamaz; 2027 harcı £66.580/£58.280; Materials için ATAS izni gerekir.'],
        bridgeActions: ['IELTS 7.5/7.0 hedefleyin, Oxbridge kararını L11 sonunda verin ve L11 yazında ESAT/TMUA çalışın.'],
      };
    },
  },
  {
    id: 'uk_cambridge_eng_cs',
    dossierId: 'uk_cambridge',
    region: 'UK',
    country: 'İngiltere',
    university: 'University of Cambridge',
    program: 'Computer Science (G400) • Engineering (H100) • Design (KH11) • ChemEng • Natural Sciences (BCF0)',
    qsRankLabel: 'QS 2026 #6',
    qsRankNumeric: 6,
    title: 'University of Cambridge — CS / Engineering / Design / Natural Sciences',
    degreeDuration: '4 Yıl (MEng/MDes/MSci) / 3 Yıl • İngilizce',
    tuitionBand: 'high_self_funded',
    tuitionLabel: '£46.872 (CS/Müh/NatSci) / £40.296 (Design) + Kolej Ücreti • Cambridge Trust (Kısmi)',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'design_3d_industrial', 'biomed_medtech', 'molbio_compbio'],
    examplePrograms: ['Computer Science (G400 — TMUA)', 'Engineering (H100 — ESAT)', 'Design BA/MDes (KH11 — 18 Kas Grafik Sınav + 6s Portfolyo)', 'Natural Sciences (BCF0 — Math & CompBio!)'],
    requiredExams: ['5+ AP (hepsi 5 — AP Capstone Hariç!) + Türk Diploması ≥ 85', 'TMUA (CS) / ESAT (Müh, ChemEng, NatSci) — EKİM! | Design: Grafik Sınav + Portfolyo', 'IELTS 7.5 (alt 7.0) + Aralık Mülakatı'],
    deadlineNote: 'L12 15 EKİM (My Cambridge: 22 Ekim, £60)',
    sourceNote: 'Resmi 2027 Dosyası Doğrulandı (cam.ac.uk, 16.12.2026 — QS #6).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'L11 AP Kalkülüs BC', met: ctx.hasApCalcBcByL11, required: true },
        { label: 'AP Fizik C', met: ctx.hasApPhysicsCByL12, required: true },
        { label: 'Toplam 5 Çekirdek AP (5×5, Sem/Res Hariç!)', met: ctx.totalCoreApByL12 >= 5, required: true },
        { label: 'İngilizce eğitim veren özel Türk lisesi Diploma ≥ 85 (Pekiyi)', met: profile.gpa >= 85, required: true },
      ];
      if (profile.regionPriorities.UK === 'excluded') {
        return { status: 'eliminated', headline: 'İngiltere kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de İngiltere kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (!ctx.hasApCalcBcByL12 || !ctx.hasApPhysicsCByL12 || ctx.totalCoreApByL12 < 4) {
        return { status: 'eliminated', headline: `5-AP Cambridge Barajı Altında (Mevcut: ${ctx.totalCoreApByL12}/5 Çekirdek AP)`, courseMatches, reasons: ['Cambridge Türk Lise Diploması (≥85 pekiyi) yanında en az 5 çekirdek AP sınavından 5 arar; AP Capstone (Seminar/Research) sayılmaz.'], advantages: [], risks: [], bridgeActions: ['L11+L12 toplamında 5 çekirdek STEM AP’ye ulaşın (AP Seminar/Research hariç!).'], eliminatedAtStep: 3 };
      }
      return {
        status: ctx.totalCoreApByL12 >= 5 && ctx.hasApCalcBcByL11 && profile.gpa >= 85 ? 'open' : 'conditional',
        headline: ctx.totalCoreApByL12 >= 5 ? 'Tam Açık — 5×5 Çekirdek AP + ≥85 Diploma Eşiği Tamam (15 Ekim!)' : `Şartlı — 5-AP Eşiği İçin +${5 - ctx.totalCoreApByL12} Çekirdek AP Gerekir`,
        courseMatches,
        reasons: [`L12 sonu ${ctx.totalCoreApByL12} çekirdek AP (AP Seminar/Research hariç) ve ~${profile.gpa} diploma notu (≥85 pekiyi ✓).`],
        advantages: ['QS #6; 5 eşit alanın tamamında resmi lisans yolu var (CS, Engineering, Design KH11, Bioengineering dalı ve Natural Sciences Math & Computational Biology).', '2027 harcı (£46.872 / Design £40.296) Oxford’a kıyasla belirgin daha düşüktür (+ kolej ücreti).'],
        risks: ['Oxford ile AYNI YIL başvurulamaz; en katı AP şartı (5×5); Design yapılı çevre/mimarlık ağırlıklıdır ve 6 sayfa PDF sanat portfolyosu ister; IELTS 7.5/7.0.'],
        bridgeActions: ['5 çekirdek AP’nin tamamından 5, L12 Ekim ESAT/TMUA ve (Design için) 18 Kasım grafik-uzamsal değerlendirmeyi planlayın; Türk diploması+5 AP’de SAT gerekliliğini hedef kolejle teyit edin.'],
      };
    },
  },
  {
    id: 'uk_ucl_eng_cs',
    dossierId: 'uk_ucl',
    region: 'UK',
    country: 'İngiltere',
    university: 'University College London (UCL)',
    program: 'CS / Robotics & AI (TARA) • Mechanical (TARA) • EEE (ESAT) • Biomedical Eng. & Biochem (Sınavsız)',
    qsRankLabel: 'QS 2026 #9',
    qsRankNumeric: 9,
    title: 'UCL — CS / Mühendislik (TARA/ESAT) & Biyomedikal/Biyokimya (Sınavsız)',
    degreeDuration: '3–4 Yıl • İngilizce',
    tuitionBand: 'high_self_funded',
    tuitionLabel: '£40.800 – £48.600/yıl (2027/28) • UCL Global Undergraduate Scholarship (İhtiyaç)',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'design_3d_industrial', 'biomed_medtech', 'molbio_compbio'],
    examplePrograms: [
      'BSc/MEng Computer Science & Robotics and AI (TARA zorunlu — AP Calc BC şart!)',
      'BEng/MEng Mechanical Engineering (TARA) • EEE BEng/MEng (ESAT)',
      'BEng/MEng Biomedical Engineering (Sınavsız!) • MEngArch Engineering & Architectural Design',
      'BSc Biochemistry / Biological Sciences (Sınavsız! AP Calc BC + Chemistry)',
    ],
    requiredExams: [
      'AP Rotası (USA Sayfası): 5 AP (5,5,5,5,5 / 5,5,5,5,4) veya 4 AP (5) / 2 AP (5,5) + SAT 1440–1500 + Lise Diploması',
      'AP Capstone (Seminar/Research) SAYILMAZ! CS & Biochemistry için AP Calc BC zorunlu',
      'TARA (CS/Robotics/Mech) • ESAT (EEE) • IELTS 6.5–7.5 (İngilizce eğitim veren özel Türk lisesi Muafiyeti YOK!)',
    ],
    deadlineNote: 'L12 13 Ocak UCAS (TARA / ESAT Ekim veya Ocak oturumları)',
    sourceNote: 'Resmi 2027/28 Sayfaları & TARA/ESAT Giriş Kuralları Doğrulandı (ucl.ac.uk, 16.12.2026 — QS #9).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'L11/L12 AP Calc BC (CS/Biochem/Müh)', met: ctx.hasApCalcBcByL12, required: true },
        { label: '4–5 Çekirdek AP (Sem/Res Hariç)', met: ctx.totalCoreApByL12 >= 4, required: true },
        { label: 'AP Fizik C + AP Kimya', met: ctx.hasApPhysicsCByL12 && ctx.hasApChemistry, required: false },
        { label: 'IELTS + TARA/ESAT (CS/Müh)', met: ctx.totalCoreApByL12 >= 4, required: false },
      ];
      if (profile.regionPriorities.UK === 'excluded') {
        return { status: 'eliminated', headline: 'İngiltere kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de İngiltere kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (ctx.totalCoreApByL12 >= 4 && ctx.hasApCalcBcByL12) {
        return {
          status: 'open',
          headline: 'Tam Açık — UCL (#9): CS/Müh (TARA), Biomedical & Biochemistry (Sınavsız)',
          courseMatches,
          reasons: ['4–5 çekirdek AP (Seminer/Research hariç!) + AP Calc BC ile UCL’in 5 alandaki programlarına başvurulabilir.', 'Biomedical Engineering ve Biological Sciences/Biochemistry için ayrı giriş sınavı yoktur; CS/Robotics/Mechanical’da TARA, EEE’de ESAT uygulanır.'],
          advantages: ['QS 2026 #9; mülakat yükü düşük, UCL Global Undergraduate Scholarship (ihtiyaç esaslı, T.C. açık) mevcut.'],
          risks: ['Türkiye sayfası yalnızca 1 yıl lisans (CGPA 3.3 / %80) verir — Türk Lise Diploması + AP kombinasyonunun USA rotasıyla kabul edildiğine dair yazılı teyit önerilir; İngilizce lise eğitimi muafiyeti geçerli değildir.'],
          bridgeActions: ['Kabul ofisinden Türk diploması + AP rotası için yazılı teyit alın; CS/Mechanical hedeflenirse TARA oturumuna girin.'],
        };
      }
      return {
        status: 'conditional',
        headline: 'Şartlı — UCL İçin En Az 4 Çekirdek AP (veya 2 AP + SAT 1440–1500) + Calc BC Gerekir',
        courseMatches,
        reasons: ['UCL Türk Lise Diplomasını tek başına kabul etmez; AP Calc BC + yeterli çekirdek AP veya SAT ikamesi gerekir.'],
        advantages: ['Biomedical Eng. ve Biosciences ek giriş sınavı istemez.'],
        risks: ['AP Seminar/Research çekirdek AP sayısına sayılmaz.'],
        bridgeActions: ['L11–L12 çekirdek AP sayısını 4–5’e tamamlayın veya SAT 1440–1500 ile 2 AP rotasını netleştirin.'],
      };
    },
  },
  {
    id: 'uk_edinburgh_cs_design',
    dossierId: 'uk_edinburgh',
    region: 'UK',
    country: 'İngiltere',
    university: 'University of Edinburgh',
    program: 'CS (#22) • Mechanical / EEE • Product Design BA (W240) • Biological Sciences (Molecular)',
    qsRankLabel: 'QS 2026 #34 (CS #22)',
    qsRankNumeric: 34,
    title: 'Edinburgh — CS (#22) / Product Design (Portfolyo) / Mühendislik (Sınavsız & Mülakatsız!)',
    degreeDuration: '4–5 Yıl (İskoçya) • İngilizce',
    tuitionBand: 'high_self_funded',
    tuitionLabel: '£40.900/yıl (2027/28 Sabit) • T.C. Defne-Muhtar Kent Bursu (£25.000/yıl!)',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'design_3d_industrial', 'molbio_compbio'],
    examplePrograms: [
      'BSc/BEng Computer Science / Informatics (QS Subject #22 — Giriş sınavı & mülakat YOK!)',
      'BEng/MEng Mechanical Engineering & Electronics Engineering (Sınavsız!)',
      'BA Product Design (W240 — Dijital portfolyo: 27 Ocak 2027, mülakatsız)',
      'BSc Biological Sciences (Molecular Biology/Biotechnology) • Biomedical Sciences BSc (BEng Bioeng. YOK!)',
    ],
    requiredExams: [
      'AP Rotası (USA Sayfası): Profil 1 = 3 Farklı AP (4+) VEYA Profil 2 = 2 AP (4+) + SAT 1290 (650/620)',
      'AP Calc AB ve BC ikisi de kabul (4+); AP Seminar yalnız CAHSS (Product Design), STEM’de sayılmaz!',
      'Giriş Sınavı YOK • Mülakat YOK • IELTS 6.5 (alt ≥ 5.5 — İngilizce eğitim veren özel Türk lisesi Muafiyeti YOK!)',
    ],
    deadlineNote: 'L12 13 Ocak UCAS (Product Design W240 Portfolyo: 27 Ocak 2027)',
    sourceNote: 'Resmi 2027/28 Degree Finder & Kent Bursu Doğrulandı (ed.ac.uk, 16.12.2026 — QS #34).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: '3 Çekirdek AP (4+) veya 2 AP + SAT 1290', met: ctx.totalCoreApByL12 >= 3 || ctx.totalCoreApByL12 >= 2, required: true },
        { label: 'AP Calc AB/BC (4+)', met: ctx.hasApCalcAbOrBcByL11 || ctx.hasApCalcBcByL12, required: true },
        { label: 'Product Design Dijital Portfolyo (W240)', met: ctx.hasArtPortfolioL11L12 || ctx.hasProjectOrDesignL11L12, required: false },
      ];
      if (profile.regionPriorities.UK === 'excluded') {
        return { status: 'eliminated', headline: 'İngiltere kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de İngiltere kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (ctx.totalCoreApByL12 >= 3 && (ctx.hasApCalcAbOrBcByL11 || ctx.hasApCalcBcByL12)) {
        return {
          status: 'open',
          headline: 'Tam Açık — Edinburgh (#34 / CS #22): Sınavsız & £25k/yıl T.C. Kent Bursu!',
          courseMatches,
          reasons: ['3 farklı çekirdek AP (4+) veya 2 AP + SAT 1290 ile Informatics (#22), Mechanical/EEE, Product Design W240 ve Biological Sciences (Molecular) sınavsız ve mülakatsız açıktır.'],
          advantages: ['Sabit £40.900/yıl harç + T.C. vatandaşlarına Defne-Muhtar Kent (£25.000/yıl) bursu!', 'Giriş sınavı (ESAT/TMUA) ve mülakat yok; AP Calc AB bile kabul ediliyor; Product Design W240 3B/çizim/tasarım pratiği profili için güçlü.'],
          risks: ['2027’de ayrı BEng Bioengineering/Biomedical Engineering lisansı yoktur (en yakın Biomedical Sciences BSc); Defne-Muhtar Kent bursunun 2027/28 devamı ayrıca teyit edilmelidir; İngilizce lise eğitimi muafiyeti yok; Türk diploması + AP için yazılı teyit önerilir.'],
          bridgeActions: ['Product Design hedeflenirse 27 Ocak dijital portfolyosunu hazırlayın; Defne-Muhtar Kent bursu ve AP kombinasyonu için kabul ofisinden teyit alın.'],
        };
      }
      return {
        status: 'conditional',
        headline: 'Şartlı — Edinburgh İçin 3 AP (4+) veya 2 AP + SAT 1290 Gerekir',
        courseMatches,
        reasons: ['Türk Lise Diploması tek başına kabul edilmez; en az 2–3 çekirdek AP (+ Calculus AB/BC 4+) gerekir.'],
        advantages: ['Sınavsız ve mülakatsız başvuru süreci.'],
        risks: ['AP Seminar STEM bölümlerinde kotaya sayılmaz.'],
        bridgeActions: ['3 çekirdek AP veya 2 AP + SAT 1290 kombinasyonunu tamamlayın.'],
      };
    },
  },
  {
    id: 'uk_manchester_eng_cs',
    dossierId: 'uk_manchester',
    region: 'UK',
    country: 'İngiltere',
    university: 'University of Manchester',
    program: 'CS • Mechanical (UK #4) / Mechatronic / Materials • Biochemistry (Onaylı Lise / 3 AP)',
    qsRankLabel: 'QS 2026 #35',
    qsRankNumeric: 35,
    title: 'Manchester — CS / Makine / Mekatronik / Malzeme (£12k/yıl T.C. Bursu, Sınavsız!)',
    degreeDuration: '3–4 Yıl • İngilizce',
    tuitionBand: 'high_self_funded',
    tuitionLabel: '£33.000 – £41.900/yıl (2027/28) • Türkiye Global Futures Bursu (£12.000/yıl × 3 yıl!)',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'molbio_compbio'],
    examplePrograms: [
      'BSc Computer Science • BEng/MEng Mechatronic Engineering',
      'BEng/MEng Mechanical Engineering • Materials Science and Engineering',
      'BSc Biochemistry / Biological Sciences (Sınavsız & Mülakatsız!)',
      'Not: 2027’de bağımsız Biomedical Eng. BEng, Product Design ve Bioinformatics lisansı YOK',
    ],
    requiredExams: [
      'Yol 1: Onaylı Özel Lise Diploması (%80–%90, Mat %87 + Fen %85 — İngilizce eğitim veren özel Türk lisesi liste teyidi gerekir)',
      'Yol 2: Lise Diploması + 3 AP (5,5,5 — Mühendislikte Calc BC + Physics 2/C Mech, AB & Physics 1 HARİÇ!)',
      'Giriş Sınavı YOK • Mülakat YOK • IELTS 6.0–7.0 (EEE/Mechatronic 7.0; İngilizce eğitim veren özel Türk lisesi Muaf değil)',
    ],
    deadlineNote: 'L12 13 Ocak UCAS • Global Futures (£12k/yıl): AP/IB/A-Level Şartlı',
    sourceNote: 'Resmi 2027/28 Giriş Şartları & Global Futures TR Bursu Doğrulandı (manchester.ac.uk, 16.12.2026).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'Onaylı Özel Lise %87–90 (İngilizce eğitim veren özel Türk lisesi Teyit)', met: profile.gpa >= 90 && ctx.hasAnyPhysicsL11L12, required: false },
        { label: 'VEYA 3 AP (Müh: Calc BC + Physics C Mech)', met: ctx.totalCoreApByL12 >= 3 && ctx.hasApCalcBcByL12 && ctx.hasApPhysicsCByL12, required: false },
        { label: 'Sınavsız & Mülakatsız + £12k/yıl T.C. Bursu', met: true, required: false },
      ];
      if (profile.regionPriorities.UK === 'excluded') {
        return { status: 'eliminated', headline: 'İngiltere kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de İngiltere kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      const apReady = ctx.totalCoreApByL12 >= 3 && ctx.hasApCalcBcByL12 && ctx.hasApPhysicsCByL12;
      if (apReady) {
        return {
          status: 'open',
          headline: 'Tam Açık — Manchester (#35): 3 AP + £12.000/yıl Türkiye Global Futures Bursu!',
          courseMatches,
          reasons: ['3 AP (5,5,5; mühendislikte Calc BC + Physics C Mech) ile doğrudan kabul + Türkiye Global Futures Bursu (£12.000/yıl × 3 yıl) koşulları sağlanır; giriş sınavı ve mülakat yoktur.'],
          advantages: ['Türkiye’de ikamet eden adaylara £12.000/yıl (3 yıl) Global Futures Bursu; giriş sınavı ve mülakat yok; yüksek not ortalaması ortalama onaylı lise eşiklerinin (%87–%90) çok üstünde.'],
          risks: ['2027’de bağımsız Biomedical Engineering, Product Design, Molecular Biology ve Bioinformatics lisansı yoktur (en yakın Biochemistry BSc / Mechatronic Eng.); İngilizce eğitim veren özel Türk liselerinin onaylı listede olduğu kamuya açık değil (jamie.vegad@manchester.ac.uk); Global Futures bursu AP/IB/A-Level ister.'],
          bridgeActions: ['jamie.vegad@manchester.ac.uk adresinden İngilizce eğitim veren özel Türk lisesi onaylı lise teyidi alın ve burs için AP yolunu koruyun.'],
        };
      }
      if (profile.gpa >= 90 && ctx.hasAnyPhysicsL11L12) {
        return {
          status: 'conditional',
          headline: 'Şartlı — Onaylı Lise Diploması (%87–90) İle Kabul Mümkün (Burs İçin AP Gerekir)',
          courseMatches,
          reasons: ['yüksek not ortalaması ortalama onaylı özel lise şartını aşar ancak İngilizce eğitim veren özel Türk liselerinin listede olduğu teyit edilmelidir ve Global Futures (£12k/yıl) bursu AP/IB/A-Level şartı arar.'],
          advantages: ['Sınavsız ve mülakatsız giriş.'],
          risks: ['Onaylı listede değilse AP olmadan kabul alınmaz; mühendislikte AP Calc AB ve Physics 1 kabul edilmez.'],
          bridgeActions: ['jamie.vegad@manchester.ac.uk adresinden İngilizce eğitim veren özel Türk lisesi onayını sorun.'],
        };
      }
      return { status: 'eliminated', headline: 'Mühendislik Fizik / Matematik Temeli Yetersiz', courseMatches, reasons: ['Matematik/Fizik derinliği eksik.'], advantages: [], risks: [], bridgeActions: ['AP Calc BC + Fizik ekleyin.'], eliminatedAtStep: 3 };
    },
  },
  {
    id: 'uk_warwick_cs_biomed',
    dossierId: 'uk_warwick',
    region: 'UK',
    country: 'İngiltere',
    university: 'University of Warwick',
    program: 'CS (TMUA!) • Mechanical / Manufacturing • Biomedical Systems Eng. (H161) • Design (W201)',
    qsRankLabel: 'QS 2027 #68',
    qsRankNumeric: 68,
    title: 'Warwick — CS (TMUA) / Biomedical Systems Eng. / Makine & Tasarım',
    degreeDuration: '3–4 Yıl • İngilizce',
    tuitionBand: 'high_self_funded',
    tuitionLabel: '£21.950 / £29.260 / £37.310/yıl (2027/28) • Global Excellence Scholarship',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'design_3d_industrial', 'biomed_medtech', 'molbio_compbio'],
    examplePrograms: [
      'BSc/MEng Computer Science (TMUA zorunlu + AP Calc BC 5! Computer Systems Eng. TMUA’sız)',
      'BEng/MEng Mechanical Engineering & Systems Engineering (AP Calc BC 5 + Physics AP 5)',
      'BEng/MEng Biomedical Systems Engineering (H161/H163 — 5. alan eşit erişim!)',
      'BASc Design for Sustainable Innovation (W201 — Portfolyosuz) • Biochemistry BSc',
    ],
    requiredExams: [
      'Yol 1: Onaylı Okul 4 Yıllık Ort. %80–%90 (İngilizce eğitim veren özel Türk lisesi teyidi: eurusca@warwick.ac.uk)',
      'Yol 2: 4–5 AP (5,5,5,5,5 / 5,5,5,4) — CS & TÜM Mühendislikte AP Calc BC 5 ZORUNLU (AB YOK!)',
      'TMUA (CS & Discrete Math; Ekim/Ocak) • Mülakat/Portfolyo YOK • IELTS 6.0/5.5 (Design 6.5)',
    ],
    deadlineNote: 'L12 13 Ocak 2027 18:00 UCAS (TMUA: 12–16 Eki 2026 / 4–8 Oca 2027)',
    sourceNote: 'Resmi 2027/28 Giriş Şartları, TMUA & Ücret Bantları Doğrulandı (warwick.ac.uk, 16.12.2026).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'AP Calc BC 5 (CS/Müh Kesin — AB Yok!)', met: ctx.hasApCalcBcByL12, required: true },
        { label: 'AP Physics C (Müh için 5)', met: ctx.hasApPhysicsCByL12, required: true },
        { label: '4–5 Çekirdek AP veya Onaylı Lise (%85–90)', met: ctx.totalCoreApByL12 >= 4 || profile.gpa >= 90, required: true },
        { label: 'TMUA (Yalnız CS & Discrete Math)', met: ctx.hasApCalcBcByL12, required: false },
      ];
      if (profile.regionPriorities.UK === 'excluded') {
        return { status: 'eliminated', headline: 'İngiltere kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de İngiltere kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (!ctx.hasApCalcBcByL12 || !ctx.hasApPhysicsCByL12) {
        return { status: 'conditional', headline: 'Şartlı — CS & Tüm Mühendislikte AP Calc BC 5 + Physics 5 Şartı', courseMatches, reasons: ['Warwick CS ve tüm mühendislik bölümlerinde AP Calculus BC 5 zorunludur (AB kabul edilmez).'], advantages: ['Mülakat ve portfolyo yok; IELTS eşiği Band A 6.0/5.5 ile daha ulaşılabilir.'], risks: ['AP Calc BC ve Physics eksikse yalnız onaylı lise notuyla kabul eurusca@warwick.ac.uk teyidine bağlıdır.'], bridgeActions: ['AP Calc BC + AP Physics C alın; İngilizce eğitim veren özel Türk lisesi onaylı lise durumunu eurusca@warwick.ac.uk üzerinden teyit edin.'], };
      }
      return {
        status: ctx.totalCoreApByL12 >= 4 ? 'open' : 'conditional',
        headline: ctx.totalCoreApByL12 >= 4 ? 'Tam Açık — Warwick: Biomedical Systems (H161), CS (TMUA) & Mühendislik' : 'Şartlı — 4–5 Çekirdek AP veya Onaylı Lise Teyidi Gerekir',
        courseMatches,
        reasons: ['Biomedical Systems Engineering (H161/H163), Computer Science (TMUA), Mechanical/Systems Engineering ve portfolyosuz Design W201 ile 5 eşit alana açıktır.'],
        advantages: ['Mülakat ve portfolyo yok; 2027/28 harç bantları (£21.950–£37.310) Oxford/Imperial’e göre daha düşüktür; IELTS 6.0 (AP English Lang 3 bile yeterli).'],
        risks: ['CS ve Discrete Mathematics’ta TMUA zorunludur (Computer Systems Eng. hariç); CS ve tüm mühendislikte AP Calculus AB kabul edilmez (BC 5 şart); Global Excellence 2027 burs döngüsü henüz yayımlanmadı.'],
        bridgeActions: ['CS düşünülüyorsa TMUA’ya kaydolun; İngilizce eğitim veren özel Türk lisesi onaylı okul statüsünü eurusca@warwick.ac.uk adresinden teyit edin.'],
      };
    },
  },

  // ===================== 3. TÜRKİYE — QS 2026 MÜHENDİSLİK İLK 300 (6 ZİRVE ÜNİVERSİTE) =====================
  {
    id: 'tr_itu_bme_cs',
    dossierId: 'tr_itu',
    verificationStatus: 'verified_dossier',
    region: 'TR',
    country: 'Türkiye',
    university: 'İTÜ (İstanbul Teknik Üniversitesi)',
    program: 'Bilgisayar (~2.503) / Makine / Endüstriyel Tasarım / Ekonomi / MBG',
    qsRankLabel: 'QS #298 • Müh. #91',
    qsRankNumeric: 91,
    title: 'İTÜ — Bilgisayar / Makine / Endüstriyel Tasarım / Biyomüh. (UOLP) / Ekonomi / MBG',
    degreeDuration: '4 Yıl • Devlet (İng. / %30 İng.)',
    tuitionBand: 'free',
    tuitionLabel: '€0 (Devlet Üniversitesi; UOLP çift diploma hariç)',
    instructionLanguage: 'TR',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'design_3d_industrial', 'biomed_medtech', 'molbio_compbio', 'econ_business_finance'],
    examplePrograms: ['Bilgisayar Müh. İng. (~2.503)', 'Elektronik ve Haberleşme İng. (~1.832)', 'Ekonomi İng. (EA ~1.409)', 'Mimarlık / Endüstriyel Tasarım', 'MBG İng. (~32.590)'],
    requiredExams: ['YKS Sayısal / EA (TYT + AYT)', 'OBP', 'İTÜ Yeterlilik (60+) / TOEFL iBT / PTE'],
    deadlineNote: 'L12 Haziran YKS',
    sourceNote: 'Resmî itu.edu.tr + YÖK Atlas (2026) + QS 2026 (#298 genel, #91 Mühendislik) doğrulandı.',
    evaluate: (profile, plan, ctx) =>
      evaluateTrPathway(profile, plan, ctx, {
        tier: 'top_state',
        minOpenGpa: 85,
        maxGapLabel: 'CS ~2.500 / MBG ~28.000',
        openHeadline: 'Tam Açık — QS Mühendislik İlk 100 (#91) & Ücretsiz Devlet',
        partialOpenHeadline: 'Geniş Bant Açık (İlk 3.000 CS İçin Kapanmalı)',
        conditionalReason: 'İTÜ Bilgisayar (~2.503), Makine/EE ve MBG hedeflerinde AYT Matematik + Fen + OBP bütünlüğü gereklidir.',
        reasons: [
          `~${profile.gpa} ortalama ≈ ${(profile.gpa * 0.6).toFixed(1)}/60 OBP ile Bilgisayar (~2.500), Makine, Endüstriyel Tasarım, Biyomedikal ve MBG için güçlü temel.`,
        ],
        advantages: [
          'QS 2026 Mühendislik & Teknoloji Dünya #91! (Türkiye #1 Mühendislik)',
          '5 hedef alanın tamamı (CS, Makine/Malzeme, Endüstriyel Tasarım, Biyomedikal, MBG) aynı çatı altında, €0 harç.',
        ],
        risks: [
          'AP Fen dersleri MEB AYT ile paralel değildir; yüksek not ortalaması OBP’yi korumak ilk 3.000’de kritiktir.',
        ],
        bridgeActions: [
          'L12’ye Seçmeli Fizik/Kimya YKS veya M4 Geometri ekleyin ya da L11 yazından itibaren YKS takviyesi kurgulayın.',
        ],
      }),
  },
  {
    id: 'tr_odtu_cs_mech_mbg',
    dossierId: 'tr_odtu',
    verificationStatus: 'verified_dossier',
    region: 'TR',
    country: 'Türkiye',
    university: 'ODTÜ (Orta Doğu Teknik Üniversitesi)',
    program: 'Bilgisayar (~2.989) / EE (~1.205) / Makine / Tasarım / İktisat / Hukuk dışı Uİ / Psikoloji',
    qsRankLabel: 'QS 2026 #269 (TR #1)',
    qsRankNumeric: 103,
    title: 'ODTÜ — CS / EE / Makine / Tasarım / MBG / İktisat / Uİ / Psikoloji',
    degreeDuration: '4 Yıl • %100 İngilizce Devlet',
    tuitionBand: 'free',
    tuitionLabel: '€0 (Devlet Üniversitesi)',
    instructionLanguage: 'TR',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'design_3d_industrial', 'molbio_compbio', 'econ_business_finance', 'law_ir_politics', 'psychology_cogsci', 'humanities_arts_media'],
    examplePrograms: ['EE (~1.205) / Bilgisayar Müh. (~2.989)', 'Havacılık & Uzay (~2.888) / Makina (~4.555)', 'Endüstriyel Tasarım (~31.111) / Mimarlık (~39.128)', 'İşletme (EA ~1.585) / İktisat (~1.605) / Uİ (~2.162) / Psikoloji (~2.443)'],
    requiredExams: ['YKS SAY / EA / SÖZ / DİL (TYT + AYT)', 'OBP', 'ODTÜ İYS (60+) / TOEFL iBT 75 / PTE 65'],
    deadlineNote: 'L12 Haziran YKS',
    sourceNote: 'Resmî metu.edu.tr + YÖK Atlas (2026) + QS 2026 (#269 genel, TR #1) doğrulandı.',
    evaluate: (profile, plan, ctx) =>
      evaluateTrPathway(profile, plan, ctx, {
        tier: 'top_state',
        minOpenGpa: 85,
        maxGapLabel: 'CS ~2.989 / MBG ~21.622',
        openHeadline: 'Tam Açık — QS Türkiye #1 (#285) & %100 İngilizce Devlet',
        partialOpenHeadline: 'Geniş Bant Açık (İlk 3.000 CS İçin Kapanmalı)',
        conditionalReason: 'ODTÜ Bilgisayar (~2.989) ve Makine hedefleri için güçlü AYT Fen/Geometri + OBP dengesi gerekir.',
        reasons: [
          'ODTÜ %100 İngilizce eğitim ve uluslararası yüksek lisans (ETH, EPFL, MIT, Imperial) yerleştirme gücüyle öne çıkar.',
        ],
        advantages: [
          'QS 2026 #285 (Türkiye #1), %100 İngilizce, €0 harç.',
          'ODTÜ Endüstriyel Tasarım + Makine/CS/MBG öğrencinin 3B modelleme + Ar-Ge profiliyle mükemmel örtüşür.',
        ],
        risks: ['İlk 3.000 (CS) için YKS AYT Fen/Geometri açığı bırakılmamalıdır.'],
        bridgeActions: ['L12 YKS köprü dersleri veya yapılandırılmış AYT hazırlığıyla OBP avantajını koruyun.'],
      }),
  },
  {
    id: 'tr_koc_mbg_cs',
    dossierId: 'tr_koc',
    verificationStatus: 'verified_dossier',
    region: 'TR',
    country: 'Türkiye',
    university: 'Koç Üniversitesi',
    program: 'Tıp (65) / Hukuk (105) / Bilgisayar (520) / EE (123) / Ekonomi (67) / MBG (1.919)',
    qsRankLabel: 'QS 2026 #323',
    qsRankNumeric: 243,
    title: 'Koç Üniversitesi — Tıp / Hukuk / Mühendislik / Ekonomi / Psikoloji / AP Muafiyeti',
    degreeDuration: '4–6 Yıl • %100 İngilizce (Hukuk %30+ İng.)',
    tuitionBand: 'free',
    tuitionLabel: 'Ücretli 2.18M TL (2026/27) • YKS Tam Burslu / %50 • Max 3 AP muafiyeti',
    instructionLanguage: 'TR',
    relevantTrackIds: ['medicine_health', 'law_ir_politics', 'econ_business_finance', 'psychology_cogsci', 'biomed_medtech', 'molbio_compbio', 'cs_software_modeling', 'core_engineering_cad', 'humanities_arts_media'],
    examplePrograms: ['Tıp (Tam Burs 65 / %50 1.361) • Hukuk (Tam 105 / %50 4.141)', 'EE (123) / Endüstri (497) / Bilgisayar Müh. (Tam 520 / %50 41.535)', 'Ekonomi (67) / İşletme (128) / Psikoloji (329)', 'MBG (Tam 1.919 / %50 98.360) • Medya ve Görsel Sanatlar (SÖZ 245)'],
    requiredExams: ['YKS SAY / EA / SÖZ / DİL (Burs için belirleyici)', 'AP 4–5 (max 3 ders muafiyeti: Calc, Chem, Phys C, Bio, Stat, CS)', 'KUEPE 60+ / TOEFL yeni 4.5+ / PTE 67+ (IELTS kabul edilmez)'],
    deadlineNote: 'L12 Haziran YKS',
    sourceNote: 'Resmî ku.edu.tr (2026/27 ücret, 2026 YKS, AP muafiyeti) + QS 2026 (#323) doğrulandı.',
    evaluate: (profile, plan, ctx) =>
      evaluateTrPathway(profile, plan, ctx, {
        tier: 'ultra_scholarship',
        minOpenGpa: 88,
        maxGapLabel: 'Tam Burs ~520–2.045',
        openHeadline: 'Tam Açık — MBG + Mühendislik Çift Anadal & AP Ders Muafiyeti',
        conditionalReason: 'Koç Tam Burs bandı (CS ~520, MBG ~2.045) en yüksek AYT hassasiyeti ve 90+ OBP sermayesi gerektirir.',
        reasons: [
          'Koç’ta AP skorları YKS yerine geçmez ama yerleşince 1. sınıf ders muafiyeti vererek MBG + Bilgisayar/Makine Çift Anadal’ını çok kolaylaştırır.',
        ],
        advantages: [
          'Güçlü Bilgisayar, Makine/Elektrik, MBG ve KUTTAM araştırma laboratuvarları + Mühendislik Çift Anadal esnekliği.',
          `${ctx.totalCoreApByL12} AP ile 1. sınıf kredi muafiyeti avantajı.`,
        ],
        risks: ['Tam burs sıralaması çok yüksektir (CS ~520, MBG ~2.045); yüksek not ortalaması OBP ve tam AYT kapsamı şarttır.'],
        bridgeActions: ['Tam burs hedefinde AYT Fen ve Geometri eksiği bırakmayın; ücretli/%50 opsiyon dışında L12 YKS odağını artırın.'],
        apCreditNote: true,
      }),
  },
  {
    id: 'tr_sabanci_bio_mat_cs',
    dossierId: 'tr_sabanci',
    verificationStatus: 'verified_dossier',
    region: 'TR',
    country: 'Türkiye',
    university: 'Sabancı Üniversitesi',
    program: 'MDBF (5.121) / SSBF (441) / YBF (284) — Özgür Bölüm Seçimi',
    qsRankLabel: 'QS 2026 #404 • Müh. #266',
    qsRankNumeric: 266,
    title: 'Sabancı Üniversitesi — Özgür Bölüm Seçimi (CS / Mekatronik / Nano / Ekonomi / Psikoloji)',
    degreeDuration: '4 Yıl • %100 İngilizce (YKS Burslu)',
    tuitionBand: 'free',
    tuitionLabel: 'Ücretli 2.17M TL (2026/27) • YKS Tam Burslu / %50',
    instructionLanguage: 'TR',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'biomed_medtech', 'molbio_compbio', 'econ_business_finance', 'law_ir_politics', 'psychology_cogsci', 'humanities_arts_media'],
    examplePrograms: ['MDBF (SAY Tam 5.121 / %50 57.775): CS, Veri, Mekatronik, Elektronik, Endüstri, Nano, MBG+Biyomüh.', 'SSBF (EA Tam 441 / %50 92.169): Ekonomi, Psikoloji, Siyaset/Uİ, Görsel Sanatlar', 'YBF (EA Tam 284 / %50 58.619): Yönetim Bilimleri'],
    requiredExams: ['YKS SAY / EA (Fakülte girişi — özgür bölüm seçimi)', 'ELAE ≥70 / TOEFL yeni 4.5+ / PTE ≥71 (IELTS kabul edilmez)'],
    deadlineNote: 'L12 Haziran YKS',
    sourceNote: 'Resmî sabanciuniv.edu (2026/27 ücret, 2026 YKS, ELAE) + QS 2026 (#404 genel, #266 Mühendislik) doğrulandı.',
    evaluate: (profile, plan, ctx) =>
      evaluateTrPathway(profile, plan, ctx, {
        tier: 'broad_top',
        minOpenGpa: 82,
        maxGapLabel: 'Tam Burs ~5k–7k',
        openHeadline: 'Tam Açık — CS / Mekatronik / Nano / Biyo Arasında Özgür Seçim!',
        partialOpenHeadline: 'Fakülte Girişi Açık (Tam Burs İçin AYT Açığı Takibi)',
        conditionalReason: 'Sabancı MDBF tam burs (~5.000–7.000) hedefinde AYT Fen ve Geometri açıklarının kapanması gerekir.',
        reasons: [
          'Yazılım, mekatronik/malzeme, biyomühendislik ve moleküler biyoloji arasında henüz kesin karar vermemiş öğrenci için ilk yıl sonunda özgür bölüm seçimi muazzam bir güvencedir.',
        ],
        advantages: [
          'SUNUM (Nanoteknoloji Araştırma Merkezi) — malzeme, mikroelektronik ve biyoteknoloji Ar-Ge’sinde öncü merkez.',
          'İlk 1 yıl tüm alanları görüp sonra bölüm seçme özgürlüğü.',
        ],
        risks: ['Tam burs için YKS Sayısal ilk 5.000–7.000 bandı gerekir.'],
        bridgeActions: ['OBP’yi koruyun ve L12’de YKS hızına odaklanın.'],
        apCreditNote: true,
      }),
  },
  {
    id: 'tr_bogazici_cs_mech_mbg',
    dossierId: 'tr_bogazici',
    verificationStatus: 'verified_dossier',
    region: 'TR',
    country: 'Türkiye',
    university: 'Boğaziçi Üniversitesi',
    program: 'CS (~4.560) / EE (~2.530) / İktisat (~649) / İşletme (~560) / Hukuk (~1.158) / Psikoloji',
    qsRankLabel: 'QS 2026 #371 • Müh. #236',
    qsRankNumeric: 236,
    title: 'Boğaziçi Üniversitesi — CS / Mühendislik / MBG / İktisat / Hukuk / Psikoloji / Beşeri',
    degreeDuration: '4 Yıl • %100 İngilizce Devlet (Hukuk %30+ İng.)',
    tuitionBand: 'free',
    tuitionLabel: '€0 (Devlet Üniversitesi)',
    instructionLanguage: 'TR',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'molbio_compbio', 'biomed_medtech', 'econ_business_finance', 'law_ir_politics', 'psychology_cogsci', 'humanities_arts_media'],
    examplePrograms: ['Endüstri (~2.197) / EE (~2.530) / Bilgisayar Müh. (~4.560)', 'İşletme (EA ~560) / İktisat (~649) / YBS (~884)', 'Hukuk (~1.158) / Siyaset ve Uİ (~1.607) / Psikoloji (~1.991)', 'MBG (~25.905) / Tarih (SÖZ ~511)'],
    requiredExams: ['YKS SAY / EA / SÖZ / DİL (TYT + AYT)', 'OBP', 'BUEPT / TOEFL iBT (yeni 4.5+) / IELTS 6.5'],
    deadlineNote: 'L12 Haziran YKS',
    sourceNote: 'Resmî bogazici.edu.tr (2026 YKS istatistikleri) + QS 2026 (#371 genel, #236 Mühendislik, #217 Sosyal Bilimler) doğrulandı.',
    evaluate: (profile, plan, ctx) =>
      evaluateTrPathway(profile, plan, ctx, {
        tier: 'broad_top',
        minOpenGpa: 82,
        maxGapLabel: 'CS ~4.560 / MBG ~25.905',
        openHeadline: 'Tam Açık — %100 İngilizce Devlet & Güçlü Mezun Ağı',
        partialOpenHeadline: 'Geniş Bant Açık (İlk 4.500 CS İçin AYT Takibi)',
        conditionalReason: 'Boğaziçi Bilgisayar (~4.560), EE (~2.530) ve İktisat/İşletme/Hukuk hedeflerinde düzenli YKS Matematik ve AYT kapsamı gerekir.',
        reasons: [
          '%100 İngilizce köklü kampüs kültürü; güçlü yurtdışı yüksek lisans/doktora yerleştirme geçmişi ve geniş SAY/EA/SÖZ/DİL yelpazesi.',
        ],
        advantages: [
          '€0 devlet üniversitesi, QS Mühendislik #236; Bilgisayar, Makine, MBG ve yüksek lisansta Biyomedikal Enstitüsüyle çok yönlü Ar-Ge olanağı.',
        ],
        risks: ['İlk 4.500 (CS) için yüksek AYT neti ve OBP korunumu gerekir.'],
        bridgeActions: ['YKS Geometri + AYT Fen köprüsünü L12’de güvenceye alın.'],
      }),
  },
  {
    id: 'tr_bilkent_cs_mbg',
    dossierId: 'tr_bilkent',
    verificationStatus: 'verified_dossier',
    region: 'TR',
    country: 'Türkiye',
    university: 'Bilkent Üniversitesi',
    program: 'EE (288) / Bilgisayar (2.646) / Hukuk (318) / İktisat (432) / MBG (4.402)',
    qsRankLabel: 'QS 2026 #415',
    qsRankNumeric: 290,
    title: 'Bilkent Üniversitesi — EE / CS / Hukuk / İktisat / Tasarım / MBG (Burslu)',
    degreeDuration: '4 Yıl • %100 İngilizce (Hukuk %60 TR/%40 EN)',
    tuitionBand: 'free',
    tuitionLabel: 'Ücretli 1.295M TL (2026/27, peşin 1.245M) • Tam / %50 / Kapsamlı Burs',
    instructionLanguage: 'TR',
    relevantTrackIds: ['cs_software_modeling', 'molbio_compbio', 'core_engineering_cad', 'design_3d_industrial', 'econ_business_finance', 'law_ir_politics', 'psychology_cogsci', 'humanities_arts_media'],
    examplePrograms: ['EE (Tam 288) / Bilgisayar Müh. (2.646) / Makine (2.669) / MBG (4.402)', 'Hukuk (EA 318) / İktisat (432) / İşletme (529) / Psikoloji (996)', 'Mimarlık (28.108) / İç Mimarlık (6.058) / İletişim ve Tasarımı (SÖZ 449)'],
    requiredExams: ['YKS SAY / EA / SÖZ / DİL (Burs için belirleyici)', 'Bilkent PAE (C+) / TOEFL iBT 87 / IELTS 6.5 (alt ≥5.5)'],
    deadlineNote: 'L12 Haziran YKS',
    sourceNote: 'Resmî bilkent.edu.tr (2026/27 ücret, 2026 YKS, Kapsamlı Burs, PAE) + QS 2026 doğrulandı.',
    evaluate: (profile, plan, ctx) =>
      evaluateTrPathway(profile, plan, ctx, {
        tier: 'ultra_scholarship',
        minOpenGpa: 88,
        maxGapLabel: 'Tam Burs ~2.646–7.158',
        openHeadline: 'Tam Açık — Bilgisayar, Makine/EE, MBG & UNAM Ar-Ge Lideri',
        conditionalReason: 'Bilkent Tam Burs bandı (CS ~2.646, MBG ~7.158) yüksek OBP ve eksiksiz AYT Fen/Geometri hazırlığı ister.',
        reasons: [
          'Güçlü CS, Makine/EE ve MBG bölümlerinin yanı sıra UNAM (Ulusal Nanoteknoloji Araştırma Merkezi) lisans öğrencilerine ileri malzeme, optik ve biyoteknoloji laboratuvar kapısı açar.',
        ],
        advantages: ['QS Mühendislik #290, çok güçlü uluslararası doktora/master geçişi, kapsamlı burs+yurt.'],
        risks: ['Tam burs için CS ~2.600, MBG ~7.100 bandı gerekir.'],
        bridgeActions: ['YKS Sayısal hazırlığıyla AP ders muafiyeti fırsatını birleştirin.'],
        apCreditNote: true,
      }),
  },

  // ===================== 4. ABD — QS 2026 (10/10 RESMİ DOĞRULANDI — 37/37 TAMAMLANDI!) =====================
  {
    id: 'us_mit_course20_67',
    dossierId: 'us_mit',
    region: 'US',
    country: 'ABD',
    university: 'MIT (Massachusetts Institute of Technology)',
    program: 'Course 6 (EECS/CS/AI) • Course 2 (Mechanical & Product Design) • Course 3 • Course 4-B • Course 20 & 6-7',
    qsRankLabel: 'QS 2026 #1',
    qsRankNumeric: 1,
    title: 'MIT — CS / Makine & Ürün Tasarımı / Malzeme / Biyomühendislik / MolBio (Need-Blind %100 Burs!)',
    degreeDuration: '4 Yıl • İngilizce',
    tuitionBand: 'high_need_blind',
    tuitionLabel: 'Need-Blind %100 İhtiyaç Bursu — <$100k Gelir $0, <$200k Harçsız! (Liste: 92.760 $/yıl)',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'design_3d_industrial', 'biomed_medtech', 'molbio_compbio'],
    examplePrograms: [
      'Course 6: 6-3 CS & Eng. • 6-4 AI & Decision Making • 6-5 EE+Computing (QS Subject #1)',
      'Course 2: Mechanical Eng. & Product Design (2.007–2.009) • Course 3: Materials Science (#1)',
      'Course 4-B: Art & Design • Course 4: Architecture (#2) — + isteğe bağlı SlideRoom Maker / Visual Art Portfolyo',
      'Course 20: Biological Eng. • Course 6-7: CS & Molecular Biology • Course 7: Biology (#2)',
    ],
    requiredExams: [
      'SAT veya ACT ZORUNLU (superscore; Class of 2030 orta %50: SAT Math 780–800, ERW 740–770, ACT 34–36)',
      'Resmi AP kotası yok — İngilizce eğitim veren özel Türk lisesi rigor: L11 AP Calc BC → L12 LAMC + AP Physics C (kredi: yalnız Calc BC 5 & Physics C 5+5; Bio/Chem/CS kredi yok!)',
      'İngilizce testi zorunlu değil (İngilizce eğitim veren özel Türk lisesi eğitim dili İngilizce → tavsiye grubu dışı; sunulursa IELTS 7.5 / TOEFL 100)',
    ],
    deadlineNote: 'EA 1 Kasım (non-binding; Harvard REA ile çakışır; ret→RA kapalı!) • RA 4 Ocak • CSS+IDOC 30 Kas / 15 Şub',
    sourceNote: 'Resmi 2026/27 Mali Yardım, AP & Class of 2030 istatistikleri doğrulandı (mit.edu, 17.12.2026 — QS #1).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'L11 AP Calc BC → L12 LAMC', met: ctx.hasApCalcBcByL11 && ctx.hasLamcL12, required: true },
        { label: 'AP Fizik C + AP Kimya', met: ctx.hasApPhysicsCByL12 && ctx.hasApChemistry, required: true },
        { label: 'AP CS A / AP Bio', met: ctx.hasApCsAByL12 || ctx.hasApBiologyByL12, required: true },
        { label: 'Maker / Visual Art / Araştırma Spike (isteğe bağlı)', met: ctx.hasApCapstone || ctx.hasProjectOrDesignL11L12 || ctx.hasArtPortfolioL11L12, required: false },
      ];
      if (profile.regionPriorities.US === 'excluded') {
        return { status: 'eliminated', headline: 'ABD kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de ABD kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (!ctx.hasApCalcBcByL11 || !ctx.hasApPhysicsCByL12) {
        return { status: 'eliminated', headline: 'Zirve STEM Rigor Eşiğinin Altında (L11 Calc BC + Physics C Gerekli)', courseMatches, reasons: ['MIT uluslararası kabul oranı ~%1,9’dur (Class of 2030: 122/6.469); İngilizce eğitim veren özel Türk lisesi bağlamında L11 AP Calc BC + AP Physics C temel eşiktir.'], advantages: [], risks: [], bridgeActions: ['ABD son sırada olduğundan yalnızca yan fayda olarak açık tutun.'], eliminatedAtStep: 3 };
      }
      const allMet = courseMatches.every((m) => m.met);
      return {
        status: allMet ? 'open' : 'conditional',
        headline: allMet ? 'Rigor & Maker Profili Hazır — Need-Blind %100 Burs, ~%1,9 Uluslararası Kabul' : 'Akademik Omurga Güçlü — L12 LAMC / Maker Portfolyo Katmanı Önerilir',
        courseMatches,
        reasons: ['Course 6 (EECS/CS/AI), Course 2 (Makine & Ürün Tasarımı), Course 3 (Malzeme), Course 4-B (Art & Design) ve Course 20/6-7 (Biyomüh./MolBio) 5 eşit alanın tamamını tek çatıda toplar; major 1. yıl baharında seçilir.'],
        advantages: ['QS 2026 Dünya #1; uluslararası dahil Need-Blind + %100 ihtiyaç bursu (<$100k $0, <$200k harçsız; burslu medyan net 11.432 $/yıl); SlideRoom Maker Portfolio (≤25 medya, ≤2 dk video) el işi/3B projelerini fakülte incelemesine taşır.'],
        risks: ['Class of 2030: 6.469 uluslararası başvuruda 122 kabul (~%1,9); EA reddi aynı yıl RA’ya kapatır ve Harvard REA ile aynı dönemde başvurulamaz; AP Bio/Chem/CS/Physics 1-2 kredi vermez.'],
        bridgeActions: ['SAT Math 780–800 hedeflenmeli (EA 30 Kas, RA 31 Ara); CSS Profile (3514) + IDOC erken hazırlanmalı; çizim/3B/maker projeleri süreç fotoğraflarıyla belgelenmelidir.'],
      };
    },
  },
  {
    id: 'us_harvard_college',
    dossierId: 'us_harvard',
    region: 'US',
    country: 'ABD',
    university: 'Harvard University (Harvard College — FAS & SEAS)',
    program: 'CS A.B. • EE / Mechanical Eng. S.B. • Biomedical Eng. • MCB A.B. (50 concentration)',
    qsRankLabel: 'QS 2026 #5',
    qsRankNumeric: 5,
    title: 'Harvard — CS / Mühendislik / Biyomedikal / MCB (Need-Blind %100 Burs, Uluslararası Dahil!)',
    degreeDuration: '4 Yıl • İngilizce',
    tuitionBand: 'high_need_blind',
    tuitionLabel: 'Need-Blind %100 İhtiyaç Bursu — <$100k Gelir $0, <$200k Tam Harç! (Liste: 95.134–100.134 $/yıl)',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'design_3d_industrial', 'biomed_medtech', 'molbio_compbio'],
    examplePrograms: [
      'CS A.B. (SEAS — tek CS derecesi; A.B.–S.M. eşzamanlı; 50 concentration, major sophomore güzünde seçilir)',
      'Mechanical Eng. S.B. (MSME; ENG-SCI 51 CAD/FEM) • Electrical Eng. S.B. • Engineering Sciences A.B. (4 track)',
      'Biomedical Eng. A.B. • Eng.Sci. S.B. Bioengineering (ABET) • Molecular & Cellular Biology A.B. (MCB + Quant)',
      'Tasarım: ürün tasarımı lisansı yok → AFVS Studio Arts A.B. (12 ders) + MDE yüksek lisans köprüsü',
    ],
    requiredExams: [
      'SAT veya ACT ZORUNLU (self-report + Score Choice; SAT 3434 / ACT 1840; CDS 25–75: SAT Math 730–790, EBRW 720–770, ACT 33–35)',
      'Resmi lise ders şartı yok — İngilizce eğitim veren özel Türk lisesi rigor hedefi: L11 AP Calc BC + L12 AP Physics C; 4 yıl Mat + 4 yıl Fen önerilir',
      'İngilizce sınavı ZORUNLU DEĞİL (İngilizce eğitim veren özel Türk lisesi diploması yeterli) • AP lisans kredisi YOK (yalnızca placement)',
    ],
    deadlineNote: 'REA 1 Kasım (kısıtlayıcı: MIT EA dahil özel EA/ED yasak!) • RD 1 Ocak • CSS+IDOC 1 Kas / 1 Şub',
    sourceNote: 'Resmi 2026/27 Mali Yardım, 2027-28 CSS/IDOC takvimi & CDS 2025-26 doğrulandı (harvard.edu, 17.12.2026 — QS #5).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'L11 AP Calc BC (SEAS için güçlü temel)', met: ctx.hasApCalcBcByL11, required: true },
        { label: 'L12 AP Physics C', met: ctx.hasApPhysicsCByL12, required: true },
        { label: 'AP Kimya + Biyo/CS (kredi vermez, ek kanıt)', met: ctx.hasApChemistry && (ctx.hasApBiologyByL12 || ctx.hasApCsAByL12), required: false },
        { label: 'SlideRoom Sanat / Araştırma / Proje (isteğe bağlı)', met: ctx.hasApCapstone || ctx.hasProjectOrDesignL11L12 || ctx.hasArtPortfolioL11L12, required: false },
      ];
      if (profile.regionPriorities.US === 'excluded') {
        return { status: 'eliminated', headline: 'ABD kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de ABD kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (!ctx.hasApCalcBcByL11 || !ctx.hasApPhysicsCByL12) {
        return { status: 'eliminated', headline: 'Zirve STEM Rigor Eşiğinin Altında', courseMatches, reasons: ['Harvard resmi ders şartı koymuyor; ancak SAT/ACT zorunlu ve İngilizce eğitim veren özel Türk lisesi havuzunda L11 AP Calc BC + L12 Physics C rekabet için temel eşiktir.'], advantages: [], risks: [], bridgeActions: ['SAT/ACT + AP Calculus BC ve Physics C rigor’ıyla RD’de değerlendirin.'], eliminatedAtStep: 3 };
      }
      const hasSpike = ctx.hasApCapstone || ctx.hasProjectOrDesignL11L12 || ctx.hasArtPortfolioL11L12;
      return {
        status: hasSpike ? 'open' : 'conditional',
        headline: hasSpike ? 'Rigor + Portfolyo Hazır — Need-Blind %100 Burs, %3,7 Seçicilik' : 'Akademik Eşik Hazır — SlideRoom Sanat veya Araştırma Spike Önerilir',
        courseMatches,
        reasons: ['Uluslararasılar dahil need-blind kabul + %100 ihtiyaç bursu; 50 concentration, major başvuruda seçilmiyor (beyan sophomore güzü).', 'SAT/ACT zorunlu; İngilizce sınavı yok; AP kredisi yok; REA kısıtlayıcı olduğu için MIT EA ile çakışır.'],
        advantages: ['<$100k aile gelirinde veli katkısı $0, <$200k’ya kadar en az tam harç; sınıfın %39’u harçsız, %22’si ücretsiz (Class of 2030).', 'SEAS’ta CS A.B., EE/ME S.B., BME A.B. + ABET Bioengineering S.B. ve MCB A.B. aynı başvuru çatısı altında; AFVS Studio Arts + MDE tasarım köprüsü.'],
        risks: ['Class of 2030: 55.104 başvuru, 2.037 kabul (%3,7); sınıfın %15’i uluslararası (ikamet adresine göre).', 'REA’ya başvurursan MIT EA dahil başka özel okula EA/ED/REA yasak; CSS Profile (3434) + IDOC 2025 vergi belgeleri ayrı takvim (1 Kas / 1 Şub); COA 95.134–100.134 $/yıl.'],
        bridgeActions: ['SAT/ACT’yi REA için Ekim sonuna, RD için Aralık’a kadar yetiştirin; tasarım hikâyesi için SlideRoom’a çizim/3B çalışma ekleyin (isteğe bağlı).'],
      };
    },
  },
  {
    id: 'us_yale_college_seas',
    dossierId: 'us_yale',
    region: 'US',
    country: 'ABD',
    university: 'Yale University (Yale College & SEAS)',
    program: 'CS B.S./B.A. • ME/EE/EECS ABET • Computing & the Arts B.S. • BME B.S. • MB&B B.S.',
    qsRankLabel: 'QS 2026 #21',
    qsRankNumeric: 21,
    title: 'Yale — CS / Mühendislik / Computing & the Arts / BME / MB&B (Need-Blind %100 Burs!)',
    degreeDuration: '4 Yıl • İngilizce',
    tuitionBand: 'high_need_blind',
    tuitionLabel: 'Need-Blind %100 İhtiyaç (Kredisiz) — <$100k $0 + 2 Uçak + $2k Başlangıç! (Liste: 97.985 $/yıl)',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'design_3d_industrial', 'biomed_medtech', 'molbio_compbio'],
    examplePrograms: [
      'CS B.S. (12 ders) / B.A. (10 ders) • EECS B.S. • Combined B.S./M.S. (8 dönemde yüksek lisans!)',
      'Mechanical Eng. B.S. (ABET) • Electrical Eng. B.S. (ABET) • Eng. Sciences B.S./B.A. (esnek çift anadal)',
      'Computing and the Arts B.S. (7 CS + 7 Sanat/Mimarlık dersi!) • Art B.A. (Yale School of Art)',
      'Biomedical Eng. B.S. (SEAS + Tıp Fak. ortak; 4 odak) • Molecular Biophysics & Biochemistry (MB&B) B.S.',
    ],
    requiredExams: [
      'SAT veya ACT ZORUNLU (27 Mayıs 2026 duyurusu — test-flexible bitti; AP/IB artık SAT/ACT yerine GEÇMİYOR! Superscore var)',
      'İngilizce sınavı MUAF (≥2 yıl İngilizce ortaöğretim → İngilizce eğitim veren özel Türk lisesi diploması yeterli; muaf değilse IELTS 7.0 / TOEFL 5+)',
      'AP yalnız hızlandırma (acceleration credit): Calc BC 5 & Physics C 5+5 kredi verir; AP Kimya / CS / Biyo kredi VERMEZ!',
    ],
    deadlineNote: 'SCEA 1 Kasım (kısıtlı: MIT EA/Harvard REA/Princeton SCEA/Brown ED yasak!) • RD 2 Oca • Ulusl. Burs: 1 Ara / 15 Şub',
    sourceNote: 'Resmi 2026/27 Mali Yardım, 27.05.2026 SAT/ACT zorunluluğu & SEAS katalogları doğrulandı (yale.edu, 17.12.2026 — QS #21).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'L11 AP Calc BC', met: ctx.hasApCalcBcByL11, required: true },
        { label: 'L12 AP Physics C', met: ctx.hasApPhysicsCByL12, required: true },
        { label: 'AP Kimya / Biyo / CS (ek kanıt; kredi vermez)', met: ctx.hasApChemistry || ctx.hasApBiologyByL12 || ctx.hasApCsAByL12, required: false },
        { label: 'Arts Portfolyo (5–8 eser) / STEM Research Supplement', met: ctx.hasArtPortfolioL11L12 || ctx.hasProjectOrDesignL11L12 || ctx.hasApCapstone, required: false },
      ];
      if (profile.regionPriorities.US === 'excluded') {
        return { status: 'eliminated', headline: 'ABD kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de ABD kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (!ctx.hasApCalcBcByL11 || !ctx.hasApPhysicsCByL12) {
        return { status: 'eliminated', headline: 'Zirve STEM Rigor Eşiğinin Altında', courseMatches, reasons: ['Yale 2027 girişinden itibaren SAT/ACT’yi yeniden zorunlu yaptı; İngilizce eğitim veren özel Türk lisesi havuzunda L11 AP Calc BC + L12 Physics C temel eşiktir.'], advantages: [], risks: [], bridgeActions: ['SAT/ACT + AP Calc BC ve Physics C rigor’ıyla RD’de değerlendirin.'], eliminatedAtStep: 3 };
      }
      const hasSpike = ctx.hasArtPortfolioL11L12 || ctx.hasProjectOrDesignL11L12 || ctx.hasApCapstone;
      return {
        status: hasSpike ? 'open' : 'conditional',
        headline: hasSpike ? 'Rigor + Sanat/STEM Profili Hazır — Need-Blind %100 Burs (~%4,2 Kabul)' : 'Akademik Eşik Hazır — Arts / STEM Research Supplement Önerilir',
        courseMatches,
        reasons: ['Uluslararasılar dahil Need-Blind + %100 ihtiyaç bursu; kabul edilen uluslararası öğrenciler her yıl yeniden burs başvurusu yapmak zorunda değil!', 'Computing and the Arts B.S. (7 CS + 7 Sanat/Mimarlık), ABET ME/EE, BME (SEAS + Tıp Fak.) ve MB&B ile 5 eşit alanın tamamına güçlü kapı açar.'],
        advantages: ['<$100k aile gelirinde ebeveyn katkısı $0 (+ yılda 2 gidiş-dönüş uçak + sağlık sigortası + $2.000 başlangıç bursu); <$200k en az harçsız.', 'İngilizce eğitim veren özel Türk lisesi diplomasıyla İngilizce sınavından muaf; Combined B.S./M.S. (CS, BME, MB&B) 4 yılda yüksek lisans olanağı; ayrı Graded Paper yok.'],
        risks: ['27 Mayıs 2026 kararıyla SAT/ACT kesin ZORUNLU (AP/IB artık ikame değil); Class of 2030 kabul ~%4,2 (54.919 / 2.328); SCEA diğer özel erken turlarla çakışır.', 'Ayrı Aerospace/Materials/Industrial Design major’ı yok; AP Kimya/CS/Biyo kredi vermez; 2026/27 COA ulaşım hariç 97.985 $/yıl.'],
        bridgeActions: ['SAT/ACT’yi SCEA için Ekim/Kasım, RD için Aralık’a tamamlayın; çizim/3B işleri için 5–8 eserlik Visual Art Supplement (8 Kas / 9 Oca) değerlendirin.'],
      };
    },
  },
  {
    id: 'us_princeton_seas_ab',
    dossierId: 'us_princeton',
    region: 'US',
    country: 'ABD',
    university: 'Princeton University (A.B. & SEAS B.S.E.)',
    program: 'CS B.S.E./A.B. • Mechanical & Aerospace / EE / CBE (ABET) • Architecture/Visual Arts • MolBio A.B.',
    qsRankLabel: 'QS 2026 #25',
    qsRankNumeric: 25,
    title: 'Princeton — CS / Makine-Uzay / EE / CBE Biyo / MolBio (Need-Blind PFAA %100 Burs!)',
    degreeDuration: '4 Yıl • İngilizce',
    tuitionBand: 'high_need_blind',
    tuitionLabel: 'Need-Blind %100 Grant (PFAA Ücretsiz, CSS Yok!) — ABD <$150k $0 (2027/28 COA: 98.698 $/yıl)',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'design_3d_industrial', 'biomed_medtech', 'molbio_compbio'],
    examplePrograms: [
      'Computer Science B.S.E. (36 ders, tez opsiyonel) veya A.B. (34 ders, zorunlu senior thesis)',
      'Mechanical & Aerospace Eng. B.S.E. (ABET) • Electrical Eng. B.S.E. (BME konsantrasyonlu) • ORFE B.S.E.',
      'Chemical & Biological Eng. B.S.E. (Bioengineering & Biotech track) + Omenn-Darling Bioengineering Minor',
      'Molecular Biology A.B. (senior thesis) • Architecture A.B. / Practice of Art A.B. (+ Arts Supplement)',
    ],
    requiredExams: [
      'SAT veya ACT 2027–28 DÖNGÜSÜNDEN İTİBAREN ZORUNLU (öğrencimizin 2028–29 başvurusu dahil! SAT 2672 / ACT 2588)',
      'Graded Written Paper ZORUNLU (İngilizce özgün analitik yazı, son 3 yıl, not+yorum dahil — çeviri yasak!)',
      'İngilizce sınavı MUAF (≥3 yıl İngilizce eğitim → İngilizce eğitim veren özel Türk lisesi muaf) • AP kredi vermez (yalnız placement: Calc BC 5, Chem 5, Bio 5; AB YOK!)',
    ],
    deadlineNote: 'SCEA 1 Kasım (kısıtlı!) / Arts 6 Kas / PFAA 9 Kas • RD 1 Ocak / Arts 8 Oca / PFAA 1 Şub',
    sourceNote: 'Resmi 2027/28 COA (98.698 $), PFAA, 2027/28+ SAT/ACT zorunluluğu & SEAS katalogları doğrulandı (princeton.edu, 17.12.2026 — QS #25).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'L11 AP Calc BC (AB placement yok!)', met: ctx.hasApCalcBcByL11, required: true },
        { label: 'L12 AP Physics C', met: ctx.hasApPhysicsCByL12, required: true },
        { label: 'AP Kimya 5 / AP Biyo 5 (placement)', met: ctx.hasApChemistry || ctx.hasApBiologyByL12, required: false },
        { label: 'Arts Supplement / Araştırma / Tez Yazımı', met: ctx.hasApCapstone || ctx.hasArtPortfolioL11L12 || ctx.hasProjectOrDesignL11L12, required: false },
      ];
      if (profile.regionPriorities.US === 'excluded') {
        return { status: 'eliminated', headline: 'ABD kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de ABD kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (!ctx.hasApCalcBcByL11 || !ctx.hasApPhysicsCByL12) {
        return { status: 'eliminated', headline: 'Zirve STEM Rigor Eşiğinin Altında', courseMatches, reasons: ['Princeton 2027–28 döngüsünden itibaren SAT/ACT’yi zorunlu yapıyor ve yalnızca AP Calculus BC’ye placement veriyor; L11 Calc BC + L12 Physics C temel eşiktir.'], advantages: [], risks: [], bridgeActions: ['SAT/ACT + AP Calc BC ve Physics C rigor’ıyla RD’de değerlendirin.'], eliminatedAtStep: 3 };
      }
      const hasSpike = ctx.hasApCapstone || ctx.hasArtPortfolioL11L12 || ctx.hasProjectOrDesignL11L12;
      return {
        status: hasSpike ? 'open' : 'conditional',
        headline: hasSpike ? 'Rigor + Yazı/Portfolyo Hazır — Need-Blind PFAA %100 Grant' : 'Akademik Eşik Hazır — Graded Paper & Arts/Araştırma Katmanı Planlanmalı',
        courseMatches,
        reasons: ['Uluslararasılar dahil Need-Blind + %100 geri ödemesiz grant (kredi yok); CSS Profile/IDOC yerine tamamen ücretsiz kendi PFAA formunu kullanır.', 'CS hem B.S.E. hem A.B.; MAE/EE/CBE ABET mühendislik; Omenn-Darling Bioengineering Minor; Molecular Biology A.B. (senior thesis) ile 5 alana dengeli erişim.'],
        advantages: ['Ortalama grant $83.000, mezunların %89’u borçsuz; 2027–28 resmi COA şeffaf ($98.698); İngilizce eğitim veren özel Türk lisesi diplomasıyla İngilizce sınavından muaf.', 'AP Chemistry 5 bir dönem genel kimya, AP Calc BC 5 Math 103 placement sağlar; küçük sınıf mevcudu (~1.414 kayıt) ve zorunlu araştırma kültürü.'],
        risks: ['Class of 2029 uluslararası kabul ~%2,3 (250/10.897); SCEA başka özel erken turlarla çakışır; Graded Written Paper (İngilizce özgün analitik yazı) zorunlu.', 'Ayrı Biomedical Eng. veya Industrial Design major’ı yok (CBE Bioeng. track + Minor / Architecture & Practice of Art); ABD dışındaki ailelerde gelir eşiği yaşam maliyetine göre düzeltilir.'],
        bridgeActions: ['L11 İngilizce/Tarih/AP Seminar derslerinden notlu, öğretmen yorumlu güçlü bir İngilizce analitik ödev (Graded Written Paper) saklayın; PFAA belgelerini erken hazırlayın.'],
      };
    },
  },
  {
    id: 'us_jhu_homewood',
    dossierId: 'us_jhu',
    region: 'US',
    country: 'ABD',
    university: 'Johns Hopkins University (Whiting Engineering & Krieger Arts & Sciences)',
    program: 'CS B.S. • Mechanical & Materials Eng. B.S. • Biomedical Eng. B.S. (ayrı seçici) • Molecular & Cellular Biology',
    qsRankLabel: 'QS 2026 #24',
    qsRankNumeric: 24,
    title: 'Johns Hopkins — CS / Makine & Malzeme / Biyomedikal (BME) / MCB',
    degreeDuration: '4 Yıl • İngilizce',
    tuitionBand: 'high_self_funded',
    tuitionLabel: 'Need-Aware (uluslararası, ~%10 burslu) ama kabulde %100 İhtiyaç, Kredisiz — ≤$100k $0, ≤$200k Harçsız (Liste: 94.858 $/yıl)',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'biomed_medtech', 'molbio_compbio'],
    examplePrograms: [
      'CS B.S. (Krieger & Whiting ortak) • Computer Engineering • Applied Math & Statistics',
      'Mechanical Eng. B.S. • Materials Science & Engineering B.S.',
      'Biomedical Eng. B.S. (first-choice; ayrı seçici kabul — BME reddi ≠ üniversite reddi)',
      'Molecular & Cellular Biology B.S./B.A. • Chemical & Biomolecular Eng.',
    ],
    requiredExams: [
      'SAT veya ACT ZORUNLU (superscore; SAT Math+ERW / ACT Math+Reading+English)',
      'İngilizce eğitim veren özel Türk lisesi rigor hedefi: L11 AP Calc BC + L12 AP Physics C; AP Kimya/Biyo/CS ek kanıt (AP katalog kredisi mümkün)',
      'İngilizce: SAT ERW ≥690 ise genellikle istenmez; altındaysa TOEFL yeni ölçek 5.0 / IELTS 7.0 önerilir — İngilizce lise muafiyeti tanımlı değil',
    ],
    deadlineNote: 'ED I 1 Kas (bağlayıcı) • ED II 2 Oca (bağlayıcı) • RD 2 Oca • Burs: ED I 15 Kas, ED II/RD 15 Oca',
    sourceNote: 'Resmi 2026/27 mali yardım, BME kabul & CDS doğrulandı (jhu.edu, 17.12.2026 — QS 2026 #24).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'L11 AP Calc BC', met: ctx.hasApCalcBcByL11, required: true },
        { label: 'L12 AP Physics C', met: ctx.hasApPhysicsCByL12, required: true },
        { label: 'AP Kimya + Biyo/CS (katalog kredisi olabilir)', met: ctx.hasApChemistry && (ctx.hasApBiologyByL12 || ctx.hasApCsAByL12), required: false },
        { label: 'Araştırma / Proje / Tasarım Spike', met: ctx.hasApCapstone || ctx.hasProjectOrDesignL11L12, required: false },
      ];
      if (profile.regionPriorities.US === 'excluded') {
        return { status: 'eliminated', headline: 'ABD kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de ABD kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (!ctx.hasApCalcBcByL11 || !ctx.hasApPhysicsCByL12) {
        return { status: 'eliminated', headline: 'Zirve STEM Rigor Eşiğinin Altında', courseMatches, reasons: ['SAT/ACT zorunlu; L11 AP Calc BC + L12 AP Physics C İngilizce eğitim veren özel Türk lisesi havuzunda rekabet için temel eşiktir.'], advantages: [], risks: [], bridgeActions: ['Rigor tamamlanmadan JHU ED/RD başvurusu güçlü değildir.'], eliminatedAtStep: 3 };
      }
      const hasSpike = ctx.hasApCapstone || ctx.hasProjectOrDesignL11L12;
      return {
        status: hasSpike ? 'open' : 'conditional',
        headline: hasSpike ? 'Rigor + Araştırma Profili Hazır — Need-Aware Uluslararası Burs Riski' : 'Akademik Eşik Hazır — Araştırma/Proje Spike Önerilir',
        courseMatches,
        reasons: ['Whiting + Krieger çatısı altında CS, Mechanical/Materials, BME ve MCB aynı başvuruyla; BME first-choice seçilirse ayrı seçici değerlendirme yapılır (BME reddi ≠ üniversite reddi).', 'Uluslararasılar için need-aware ama kabul edilenlere %100 ihtiyaç karşılanır; kredi zorunlu değil.'],
        advantages: ['Hopkins Within Reach (2026/27): ≤$100k gelirde ebeveyn katkısı $0, ≤$200k’da harçsız; COA 2026/27 kampüs toplamı 94.858 $/yıl.', 'BME’de Johns Hopkins Hastanesi ve tıp fakültesi araştırma ekosistemi; ED I/ED II bağlayıcı turlarıyla erken karar seçeneği.'],
        risks: ['Uluslararası öğrencilerin yalnızca ~%10’u mali yardım alıyor; yardım yalnızca birinci sınıf başvurusunda isteniyor (CSS Profile 5332 + COF zorunlu, sonradan başvuru yok).', 'ED I/ED II bağlayıcı; SAT/ACT zorunlu; İngilizce testi SAT ERW <690 ise öneriliyor (İngilizce lise muafiyeti tanımlı değil).'],
        bridgeActions: ['Mali yardım gerekiyorsa CSS Profile (kod 5332) + COF’u ED I için 15 Kasım’a, ED II/RD için 15 Ocak’a kadar tamamlayın; BME hedefi için first-choice işaretleyin.'],
      };
    },
  },
  {
    id: 'us_brown_open_risd',
    dossierId: 'us_brown',
    region: 'US',
    country: 'ABD',
    university: 'Brown University (Open Curriculum & School of Engineering + RISD)',
    program: 'CS A.B./Sc.B. • EE/ME/Materials (ABET) • Design Engineering Sc.B. & Brown|RISD 5 Yıl • BME • Biochem/MolBio',
    qsRankLabel: 'QS 2026 #69',
    qsRankNumeric: 69,
    title: 'Brown — Design Eng. + RISD Çift Diploma / CS / Mühendislik / BME / MolBio (Need-Blind!)',
    degreeDuration: '4 Yıl (BRDD: 5 Yıl) • İngilizce',
    tuitionBand: 'high_need_blind',
    tuitionLabel: 'Need-Blind (Class of 2029+, Uluslararası Dahil!) + Brown Promise Kredisiz — ≤$125k Harçsız, <$60k Tam (Liste: 99.994 $/yıl)',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'design_3d_industrial', 'biomed_medtech', 'molbio_compbio'],
    examplePrograms: [
      'Design Engineering Sc.B. (19 ders: Industrial Design / Sustainable / HCI-UX pathway) + Visual Art A.B. (RISD seçmeli!)',
      'Brown|RISD Dual Degree (5 yıl: Brown A.B./Sc.B. + RISD B.F.A.; iki okula ayrı başvuru + 650 kelime deneme)',
      'CS A.B. (9 ders) / Sc.B. (15 ders + capstone) • EE / ME / Materials Sc.B. (ABET) • Engineering A.B.',
      'Biomedical Engineering Sc.B. (ABET) • Biochemistry & Molecular Biology Sc.B. (1 yıl zorunlu lab araştırması)',
    ],
    requiredExams: [
      'SAT veya ACT ZORUNLU (2024–25’ten beri; superscore; orta %50: SAT 1470–1550, ACT 34–36; SAT 3094 / ACT 3800)',
      'İngilizce sınavı MUAF (tüm ortaöğretim İngilizce → İngilizce eğitim veren özel Türk lisesi muaf; muaf değilse IELTS 8.0 / TOEFL 105!)',
      'AP kredi VERMEZ (yalnız 0.0 kredi placement notation: Calc BC, Chem, Bio; AP CS/İstatistik/Seminar notasyon YOK)',
    ],
    deadlineNote: 'ED 1 Kas (BAĞLAYICI! CSS 2 Kas, SlideRoom/Video 4 Kas) • RD 5 Oca (SlideRoom/Video 7 Oca, CSS 1 Şub)',
    sourceNote: 'Resmi 2026/27 Need-Blind, Brown Promise, Design Eng., BRDD & AP tablosu doğrulandı (brown.edu, 17.12.2026 — QS #69).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'L11 AP Calc BC', met: ctx.hasApCalcBcByL11, required: true },
        { label: 'L12 AP Physics C + AP Kimya', met: ctx.hasApPhysicsCByL12 && ctx.hasApChemistry, required: true },
        { label: '3B / çizim/tasarım pratiği / SlideRoom Portfolyo (isteğe bağlı)', met: ctx.hasArtPortfolioL11L12 || ctx.hasProjectOrDesignL11L12, required: false },
        { label: 'Open Curriculum Çok-Disiplinli Hikâye', met: ctx.hasApCsAByL12 || ctx.hasApBiologyByL12 || ctx.hasApCapstone, required: false },
      ];
      if (profile.regionPriorities.US === 'excluded') {
        return { status: 'eliminated', headline: 'ABD kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de ABD kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (!ctx.hasApCalcBcByL11 || !ctx.hasApPhysicsCByL12) {
        return { status: 'eliminated', headline: 'Zirve STEM Rigor Eşiğinin Altında', courseMatches, reasons: ['Brown’da SAT/ACT zorunludur ve Sc.B. mühendislik/CS için L11 AP Calc BC + L12 Physics C İngilizce eğitim veren özel Türk lisesi bağlamında temel eşiktir.'], advantages: [], risks: [], bridgeActions: ['SAT/ACT + AP Calc BC/Physics C rigor’ıyla değerlendirin.'], eliminatedAtStep: 3 };
      }
      const hasDesignOrBio = ctx.hasArtPortfolioL11L12 || ctx.hasProjectOrDesignL11L12;
      return {
        status: hasDesignOrBio ? 'open' : 'conditional',
        headline: hasDesignOrBio ? 'Open Curriculum + Design Eng./RISD Profili Hazır — Need-Blind %100 Burs' : 'Akademik Eşik Hazır — çizim/tasarım pratiği / 3B SlideRoom & 90 sn Video Önerilir',
        courseMatches,
        reasons: ['Class of 2029’dan itibaren uluslararası first-year adaylara Need-Blind + %100 ihtiyaç bursu (Brown Promise: kredisiz)!', 'Design Engineering Sc.B. (19 ders), Brown|RISD 5 Yıllık Çift Diploma, ABET EE/ME/Materials/BME, CS ve Biochem/MolBio ile 5 eşit alanın tamamında nadir birleşim sunar.'],
        advantages: ['≤$125k gelirde harçsız, <$60k gelir & <$100k varlıkta harç+yurt+yemek tam kapsam (çoğunda veli katkısı $0); BCMS zorunlu ders kitaplarını karşılar.', 'Open Curriculum ile zorunlu genel eğitim çekirdeği yok; İngilizce eğitim veren özel Türk lisesi diploması İngilizce sınavından muaf; isteğe bağlı 90 sn video tanıtımı.'],
        risks: ['Class of 2030 kabul ~%5,35 (2.564/47.937; BRDD ~25 kabul); ED 1 Kasım BAĞLAYICI (başka ED/REA/SCEA yasak); uluslararası CSS Profile zorunlu ve Brown ücret muafiyeti vermiyor.', '2026/27 COA 99.994 $/yıl (ulaşım hariç); AP ders kredisi vermez (sadece 0.0 placement notation); mülakat yok.'],
        bridgeActions: ['çizim/3B çalışmalarınız için SlideRoom portfolyosunu (ED 4 Kas / RD 7 Oca) ve 90 sn videoyu hazırlayın; BRDD düşünüyorsanız Brown ve RISD’ye ayrı başvuru + 650 kelimelik denemeyi planlayın.'],
      };
    },
  },
  {
    id: 'us_dartmouth_thayer',
    dossierId: 'us_dartmouth',
    region: 'US',
    country: 'ABD',
    university: 'Dartmouth College (Thayer School of Engineering)',
    program: 'CS A.B. • Engineering Sciences A.B. + ABET B.E. • Human-Centered Design • BME • Cell & MolBio',
    qsRankLabel: 'QS 2026 #247',
    qsRankNumeric: 247,
    title: 'Dartmouth — Thayer Mühendislik + B.E. / HCD Tasarım / CS / BME (Need-Blind No-Loan!)',
    degreeDuration: '4 Yıl (B.E.: +1–3 dönem) • İngilizce',
    tuitionBand: 'high_need_blind',
    tuitionLabel: 'Need-Blind %100 No-Loan (Uluslararası Dahil!) — ≤$125k $0, ≤$175k Tam Harç (Liste: 98.427 $/yıl)',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'design_3d_industrial', 'biomed_medtech', 'molbio_compbio'],
    examplePrograms: [
      'Engineering Sciences A.B. + ABET B.E. (5. yıl burslu! Mech/Materials/EE/Bio focus; ileri AP ile 4 yılda mümkün)',
      'CS A.B. & Modified Majors (CS+Engineering / CS+Digital Arts + DALI Lab)',
      'Human-Centered Design Minor (ENGS 12) • Engineering Modified with Studio Art • Studio Art A.B.',
      'Biomedical Engineering Sciences A.B. • Biological Sciences (Cell & Molecular Biology)',
    ],
    requiredExams: [
      'ABD dışı liselerde (İngilizce eğitim veren özel Türk lisesi!) esnek test: SAT/ACT VEYA 3 farklı AP sınavı (ancak diğer ABD okulları için SAT/ACT gerekecektir)',
      'İngilizce sınavı MUAF (≥2 yıl İngilizce eğitim → İngilizce eğitim veren özel Türk lisesi muaf)',
      'AP Credit-on-Entrance (27 Mar 2026): Calc AB/BC, Chem, CS A, Physics C (4/5) placement verir (35 krediden düşmez); AP Bio/Seminar YOK',
    ],
    deadlineNote: 'ED 1 Kasım (BAĞLAYICI!) • RD 1 Ocak • CSS Profile (3351) veya ISFAA 1 Kas / 1 Şub + Peer Recommendation',
    sourceNote: 'Resmi 2026/27 Universal Need-Blind, COA (98.427 $), 27.03.2026 AP Tablosu & Thayer doğrulandı (dartmouth.edu, 17.12.2026).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'L11 AP Calc BC', met: ctx.hasApCalcBcByL11, required: true },
        { label: 'L12 AP Physics C + AP Kimya', met: ctx.hasApPhysicsCByL12 && ctx.hasApChemistry, required: true },
        { label: 'AP CS A / Biyo', met: ctx.hasApCsAByL12 || ctx.hasApBiologyByL12, required: false },
        { label: 'çizim/tasarım pratiği / HCD / Studio Art Portfolyosu + Peer Rec', met: ctx.hasArtPortfolioL11L12 || ctx.hasProjectOrDesignL11L12 || ctx.hasApCapstone, required: false },
      ];
      if (profile.regionPriorities.US === 'excluded') {
        return { status: 'eliminated', headline: 'ABD kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de ABD kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (!ctx.hasApCalcBcByL11 || !ctx.hasApPhysicsCByL12) {
        return { status: 'eliminated', headline: 'Zirve STEM Rigor Eşiğinin Altında', courseMatches, reasons: ['Thayer AB/BE mühendislik ve CS rigor’ı için L11 AP Calc BC + L12 Physics C temel eşiktir.'], advantages: [], risks: [], bridgeActions: ['SAT/ACT veya 3 farklı AP + Calc BC rigor’ıyla değerlendirin.'], eliminatedAtStep: 3 };
      }
      const hasSpike = ctx.hasArtPortfolioL11L12 || ctx.hasProjectOrDesignL11L12 || ctx.hasApCapstone;
      return {
        status: hasSpike ? 'open' : 'conditional',
        headline: hasSpike ? 'Thayer + Tasarım Profili Hazır — Need-Blind No-Loan (~%5,8 Kabul)' : 'Akademik Eşik Hazır — Studio Art Supplement & Peer Rec Önerilir',
        courseMatches,
        reasons: ['Uluslararasılar dahil Need-Blind + %100 No-Loan burs (≤$125k $0 veli katkısı, ≤$175k tam harç + uçak ödeneği); CSS zorlarsa ISFAA kabul edilir.', 'Thayer A.B. + ABET B.E. (5. yıl burslu!), Human-Centered Design, CS+Digital Arts ve Biomedical Engineering ile 5 eşit alanın tamamını birleştirir.'],
        advantages: ['ABD dışı liselere 3 AP test esnekliği, İngilizce eğitim veren özel Türk lisesi diplomasıyla İngilizce testi muafiyeti ve Calc BC/Physics C/Chem/CS A için 4/5 placement.', 'D-Plan 4 dönem esnekliğiyle staj/araştırma; 5. yıl B.E. ile Thayer M.Eng. hızlandırma köprüsü.'],
        risks: ['Genel kabul ~%5,8 (uluslararası daha düşük); ED 1 Kasım BAĞLAYICI; profesyonel ABET B.E. için genelde +1–3 dönem ek süre gerekir.', 'AP Bio ve AP Seminar credit-on-entrance vermez; 2026–27 COA 98.427 $/yıl; küçük/kırsal Hanover kampüsü.'],
        bridgeActions: ['Güçlü bir Akran Tavsiye Mektubu (Peer Recommendation) ve çizim/tasarım işleri için isteğe bağlı Studio Art supplement planlayın.'],
      };
    },
  },
  {
    id: 'us_cornell_eng_dea',
    dossierId: 'us_cornell',
    region: 'US',
    country: 'ABD',
    university: 'Cornell University (Duffield Engineering & Human Ecology DEA)',
    program: 'CS B.S./B.A. • Mechanical / Materials / ECE • DEA Tasarım (Farklı Fakülte!) • BME • Biological Sciences',
    qsRankLabel: 'QS 2026 #=16',
    qsRankNumeric: 16,
    title: 'Cornell — Duffield Mühendislik / CS / BME / DEA Tasarım (Uluslararası Need-Aware!)',
    degreeDuration: '4 Yıl • İngilizce',
    tuitionBand: 'high_self_funded',
    tuitionLabel: 'Need-Aware (uluslararası) ama kabulde %100 İhtiyaç (Kredi İçerebilir!) — Tek Şans CSS 2098 (Liste: 99.734 $/yıl)',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'design_3d_industrial', 'biomed_medtech', 'molbio_compbio'],
    examplePrograms: [
      'Duffield Engineering: CS B.S. • Mechanical B.S. • Materials Science B.S. • ECE B.S. • Biomedical Eng. B.S.',
      'College of Human Ecology: Design + Environmental Analysis (DEA — B.S., STEM-certified; ZORUNLU SlideRoom Design Challenge!)',
      'College of Arts & Sciences / CALS: Biological Sciences (Molecular & Cell Bio / Genetics & Genomics / Biochem)',
      'Not: Başvuruda 8 fakülteden TEK BİRİ seçilir — Engineering ile DEA aynı başvuruda seçilemez!',
    ],
    requiredExams: [
      'SAT veya ACT ZORUNLU (Fall 2026+ tüm 8 fakültede geri döndü! Superscore; SAT 2098 / ACT 2726; ACT Science opsiyonel)',
      'İngilizce sınavı MUAF (tam ortaöğretim İngilizce → İngilizce eğitim veren özel Türk lisesi muaf; aksi IELTS 7.5 / TOEFL yeni 5.0–5.5)',
      'Engineering’de en fazla 18 AP/ön-kredi (Calc BC 5 → MATH 1910, Physics C Mech 5 → PHYS 1112); DEA için SlideRoom Challenge ZORUNLU!',
    ],
    deadlineNote: 'ED 1 Kasım (BAĞLAYICI! Ulusl. CSS + DEA Portfolyo 1 Kas) • RD 2 Ocak (CSS + DEA Portfolyo 2 Oca)',
    sourceNote: 'Resmi 2026/27 COA (99.734 $), Need-Aware politikası, Fall 2026+ SAT/ACT & Duffield/Human Ecology doğrulandı (cornell.edu, 17.12.2026).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'L11 AP Calc BC', met: ctx.hasApCalcBcByL11, required: true },
        { label: 'L12 AP Physics C + AP Kimya', met: ctx.hasApPhysicsCByL12 && ctx.hasApChemistry, required: true },
        { label: 'AP CS A / AP Biyo (max 18 kredi)', met: ctx.hasApCsAByL12 || ctx.hasApBiologyByL12, required: false },
        { label: 'DEA Zorunlu Design Challenge / Araştırma', met: ctx.hasArtPortfolioL11L12 || ctx.hasProjectOrDesignL11L12 || ctx.hasApCapstone, required: false },
      ];
      if (profile.regionPriorities.US === 'excluded') {
        return { status: 'eliminated', headline: 'ABD kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de ABD kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (!ctx.hasApCalcBcByL11 || !ctx.hasApPhysicsCByL12) {
        return { status: 'eliminated', headline: 'Zirve STEM Rigor Eşiğinin Altında', courseMatches, reasons: ['Duffield Engineering ve genel Cornell havuzu için SAT/ACT zorunlu; L11 AP Calc BC + L12 Physics C temel eşiktir.'], advantages: [], risks: [], bridgeActions: ['SAT/ACT + AP Calc BC ve Physics C ile değerlendirin.'], eliminatedAtStep: 3 };
      }
      const hasSpike = ctx.hasArtPortfolioL11L12 || ctx.hasProjectOrDesignL11L12 || ctx.hasApCapstone;
      return {
        status: hasSpike ? 'open' : 'conditional',
        headline: hasSpike ? 'Fakülte Odaklı Profil Hazır — Need-Aware (~%9,2 Genel Kabul)' : 'Akademik Eşik Hazır — Tek Fakülte Seçimi & DEA/Mühendislik Hikâyesi Netleştirilmeli',
        courseMatches,
        reasons: ['Duffield Engineering CS, Mechanical, Materials, ECE ve Biomedical Engineering’i ortak 1. yıl havuzunda sunar; Human Ecology DEA STEM-certified tasarım derecesidir.', 'Uluslararasılar için NEED-AWARE’dir ve kabul edilirse %100 ihtiyaç karşılanır ama paketler makul öğrenci kredisi içerebilir (tam no-loan değildir).'],
        advantages: ['QS 2026 #=16; Ivy içindeki en geniş klasik mühendislik ve laboratuvar altyapısı; Class of 2030 genel kabul ~%9,2.', 'İngilizce eğitim veren özel Türk lisesi diplomasıyla İngilizce sınavı muafiyeti; Duffield’da 18 krediye kadar AP kredisi ve 4+1 M.Eng. köprüsü.'],
        risks: ['TEK ŞANS KURALI: İlk başvuruda CSS Profile (2098; ücret muafiyeti yok!) ile burs istenmezse 4 yıl boyunca Cornell kurumsal burs hakkı yanar.', 'FAKÜLTE KİLİDİ: Engineering (CS/ME/MSE/BME) ile Human Ecology (DEA Tasarım) veya CALS/A&S (Biological Sciences) aynı başvuruda seçilemez; DEA için SlideRoom Challenge zorunludur.'],
        bridgeActions: ['5 alandan ağırlığa göre fakülte kararını netleştirin: CS/ME/MSE/BME için Duffield Engineering, 3B/mekân tasarımı için Human Ecology DEA (+ SlideRoom); burs gerekiyorsa CSS 2098’i zamanında gönderin.'],
      };
    },
  },
  {
    id: 'us_upenn_seas_dmd',
    dossierId: 'us_upenn',
    region: 'US',
    country: 'ABD',
    university: 'University of Pennsylvania (Penn Engineering SEAS & SAS)',
    program: 'CS B.S.E. • Digital Media Design (→ Visual & Interactive Computing Fall 2027!) • MEAM • MSE • Bioeng. • Biochem',
    qsRankLabel: 'QS 2026 #15',
    qsRankNumeric: 15,
    title: 'UPenn — DMD 3B Grafik-CS (Visual Computing) / MEAM / MSE / Bioeng. (T.C. Need-Aware!)',
    degreeDuration: '4 Yıl • İngilizce',
    tuitionBand: 'high_self_funded',
    tuitionLabel: 'T.C. İçin Need-Aware (Need-Blind Yalnız US/CA/MX!) ama Kabulde %100 No-Loan — Tek Şans CSS 2933 (Liste: 99.082 $/yıl)',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'design_3d_industrial', 'biomed_medtech', 'molbio_compbio'],
    examplePrograms: [
      'Digital Media Design B.S.E. (DİKKAT: Fall 2027’de "Visual and Interactive Computing B.S.E." adına geçiyor — 3B Grafik + CS + Weitzman!)',
      'Computer Science B.S.E./B.A.S. • Mechanical Eng. & Applied Mechanics (MEAM) B.S.E. • Materials Science B.S.E.',
      'Bioengineering (BE) B.S.E. • Integrated Product Design (IPD — yüksek lisans köprüsü, seçili lisans dersleri)',
      'Biochemistry B.A. & Biology (Molecular/Genomics) — College of Arts & Sciences (SEAS’tan farklı fakülte!)',
    ],
    requiredExams: [
      'SAT veya ACT ZORUNLU (superscore; self-report kabul; SAT 2926 / ACT 3732)',
      'İngilizce sınavı OTOMATİK MUAF (≥3 yıl İngilizce eğitim → İngilizce eğitim veren özel Türk lisesi muaf)',
      'SEAS AP Kredisi (yalnız 5 puan!): Calc BC, Physics C Mech/E&M, Chem (EAS 0091), CS A; Calc AB / Bio / Seminar KREDİ VERMEZ!',
    ],
    deadlineNote: 'ED 1 Kasım (BAĞLAYICI! Tek fakülte: SEAS vs SAS) • RD 5 Ocak (karar 1 Nis, yanıt 1 May)',
    sourceNote: 'Resmi 2026/27 COA (99.082 $), International Aid, SAT/ACT & DMD→Visual Computing kataloğu doğrulandı (upenn.edu, 17.12.2026).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'L11 AP Calc BC (AB kredi vermez!)', met: ctx.hasApCalcBcByL11, required: true },
        { label: 'L12 AP Physics C + AP Kimya', met: ctx.hasApPhysicsCByL12 && ctx.hasApChemistry, required: true },
        { label: 'AP CS A (5 → CIS 1100 kredisi)', met: ctx.hasApCsAByL12, required: false },
        { label: '3B Grafik / çizim/tasarım pratiği / Tasarım Portfolyosu', met: ctx.hasArtPortfolioL11L12 || ctx.hasProjectOrDesignL11L12, required: false },
      ];
      if (profile.regionPriorities.US === 'excluded') {
        return { status: 'eliminated', headline: 'ABD kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de ABD kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (!ctx.hasApCalcBcByL11 || !ctx.hasApPhysicsCByL12) {
        return { status: 'eliminated', headline: 'Zirve STEM Rigor Eşiğinin Altında', courseMatches, reasons: ['UPenn’de SAT/ACT zorunlu; SEAS için AP Calc AB kredi vermediğinden L11 AP Calc BC + L12 Physics C temel eşiktir.'], advantages: [], risks: [], bridgeActions: ['SAT/ACT + Calc BC + Physics C ile değerlendirin.'], eliminatedAtStep: 3 };
      }
      const hasDesign = ctx.hasArtPortfolioL11L12 || ctx.hasProjectOrDesignL11L12;
      return {
        status: hasDesign ? 'open' : 'conditional',
        headline: hasDesign ? 'DMD / Visual Computing + SEAS Profili Hazır — T.C. Need-Aware (~%5 Kabul)' : 'Akademik Eşik Hazır — 3B/Görsel Tasarım Portfolyosu Önerilir',
        courseMatches,
        reasons: ['Penn Engineering (SEAS), CS + MEAM + Materials + Bioengineering yanında Fall 2027’de "Visual and Interactive Computing B.S.E." adını alacak eşsiz DMD (3B grafik/animasyon/CS) programını sunar.', 'UPenn Need-Blind statüsünü yalnız ABD/Kanada/Meksika’ya tanır; Türkiye dahil diğer uluslararasılar NEED-AWARE’dir ama kabulde %100 No-Loan ihtiyaç bursu verilir.'],
        advantages: ['Quaker Commitment (kabulde): <$75k gelirde tüm faturalanan giderler + laptop/yaz desteği, ≤$200k’da tam harç (kredisiz!).', 'İngilizce eğitim veren özel Türk lisesi ≥3 yıl İngilizce eğitimle dil sınavı muafiyeti; SEAS’ta Calc BC, Physics C, Chem ve CS A (5) gerçek ders kredisi verir (eşdeğer ders alınırsa yanar).'],
        risks: ['TEK ŞANS KURALI: 1. sınıfta CSS Profile (2933) ile burs istenmezse 8 dönem boyunca burs başvurusu kalıcı olarak kapanır!', 'Biochemistry B.A. ve Design B.A., Arts & Sciences altındadır (SEAS ile aynı anda başvurulamaz); IPD ise yüksek lisanstır; AP Bio/Calc AB/Seminar kredi vermez.'],
        bridgeActions: ['SEAS çatısında CS/MEAM/Visual Computing (DMD)/Bioengineering tek başvuruda birleşir; 3B grafik/çizim/tasarım pratiği portfolyosu ekleyin ve burs gerekiyorsa CSS 2933’ü başvuruda gönderin.'],
      };
    },
  },
  {
    id: 'us_columbia_seas_cc',
    dossierId: 'us_columbia',
    region: 'US',
    country: 'ABD',
    university: 'Columbia University (Fu Foundation SEAS & Columbia College)',
    program: 'CS B.S./B.A. • Computer Eng. • Mechanical • Electrical • Materials • Biomedical Eng. • BioSci/CompBio (CC)',
    qsRankLabel: 'QS 2026 #38',
    qsRankNumeric: 38,
    title: 'Columbia — SEAS Mühendislik / CS / BME & Maker Portfolio (Need-Aware No-Loan)',
    degreeDuration: '4 Yıl • İngilizce',
    tuitionBand: 'high_self_funded',
    tuitionLabel: 'Need-Aware (uluslararası) ama Kabulde %100 No-Loan (Columbia Grant) — CSS 2116 + IDOC (Liste: ~99.774 $/yıl)',
    instructionLanguage: 'EN',
    relevantTrackIds: ['cs_software_modeling', 'core_engineering_cad', 'design_3d_industrial', 'biomed_medtech', 'molbio_compbio'],
    examplePrograms: [
      'SEAS B.S.: Computer Science • Computer Engineering • Mechanical Engineering • Electrical Eng. • Materials Science',
      'SEAS B.S.: Biomedical Engineering (biomechanics, tissue/cellular eng., imaging — Columbia Tıp Merkezi bağlantılı)',
      'Columbia College B.A. (SEAS’tan farklı fakülte!): Biological Sciences • Biochemistry • Biophysics • Computational Biology',
      'Tasarım: SEAS’ta bağımsız ürün tasarımı B.S. yok → ME capstone + SlideRoom Maker Portfolio veya CC Visual Arts / Architecture B.A.',
    ],
    requiredExams: [
      '2027–28 DÖNGÜSÜNDE (Fall 2028 — L12!) SAT veya ACT YENİDEN ZORUNLU! (2026–27 son test-optional yıl; superscore var)',
      'İngilizce sınavı MUAF (tüm ortaöğretim İngilizce → İngilizce eğitim veren özel Türk lisesi muaf veya SAT R&W ≥700)',
      'SEAS maks. 16 AP kredisi (Calc BC, Physics C, Chem, CS A, Bio); AP Seminar/Research kredi VERMEZ!',
    ],
    deadlineNote: 'ED 1 Kasım (BAĞLAYICI! SEAS vs CC tek seçim) • RD 1 Ocak • SlideRoom Maker / Arts Portfolio',
    sourceNote: 'Resmi 2026/27 COA (~99.774 $), Need-Aware No-Loan, Fall 2028 SAT/ACT & SEAS/CC bültenleri doğrulandı (columbia.edu, 17.12.2026).',
    evaluate: (profile, _plan, ctx) => {
      const courseMatches: CourseMatchPill[] = [
        { label: 'L11 AP Calc BC', met: ctx.hasApCalcBcByL11, required: true },
        { label: 'L12 AP Physics C + AP Kimya', met: ctx.hasApPhysicsCByL12 && ctx.hasApChemistry, required: true },
        { label: 'AP CS A / AP Biyo (SEAS max 16 kredi)', met: ctx.hasApCsAByL12 || ctx.hasApBiologyByL12, required: false },
        { label: 'SlideRoom Maker / Arts Portfolio', met: ctx.hasProjectOrDesignL11L12 || ctx.hasArtPortfolioL11L12 || ctx.hasApCapstone, required: false },
      ];
      if (profile.regionPriorities.US === 'excluded') {
        return { status: 'eliminated', headline: 'ABD kapsam dışı bırakıldı', courseMatches, reasons: ['Adım 2’de ABD kapsam dışı.'], advantages: [], risks: [], bridgeActions: [], eliminatedAtStep: 2 };
      }
      if (!ctx.hasApCalcBcByL11 || !ctx.hasApPhysicsCByL12) {
        return { status: 'eliminated', headline: 'Zirve STEM Rigor Eşiğinin Altında', courseMatches, reasons: ['Columbia Ağustos 2027 (Fall 2028) itibarıyla SAT/ACT’yi zorunlu yapıyor; SEAS için L11 AP Calc BC + L12 Physics C temel eşiktir.'], advantages: [], risks: [], bridgeActions: ['SAT/ACT + Calc BC + Physics C ile değerlendirin.'], eliminatedAtStep: 3 };
      }
      const hasSpike = ctx.hasProjectOrDesignL11L12 || ctx.hasArtPortfolioL11L12 || ctx.hasApCapstone;
      return {
        status: hasSpike ? 'open' : 'conditional',
        headline: hasSpike ? 'SEAS & Maker Profili Hazır — Need-Aware No-Loan (~%4,2 Kabul)' : 'Akademik Eşik Hazır — SlideRoom Maker/Arts Portfolio Önerilir',
        courseMatches,
        reasons: ['Fu Foundation SEAS içinde CS, Mechanical, Electrical, Materials ve Biomedical Engineering ortak 1. yıl temeli paylaşır; SlideRoom Maker Portfolio doğrudan tasarım/üretim işlerini gösterir.', 'Uluslararası adaylar için NEED-AWARE’dir; kabul edilenlerin %100 ihtiyacı 4 yıl boyunca kredisiz (Columbia Grant) karşılanır.'],
        advantages: ['QS 2026 #38; NYC araştırma ve Tıp Merkezi ekosistemi; İngilizce eğitim veren özel Türk lisesi tüm ortaöğretim İngilizce diliyle dil testinden muaf; SEAS max 16 AP kredisi kabul eder.', 'Maker Portfolio + Arts Portfolio ayrı kanalları ile çizim/robotik/3B projeler desteklenebilir.'],
        risks: ['Class of 2030 kabul ~%4,23 (61.031 / 2.585) ve Need-Aware burs rekabeti; ED 1 Kasım bağlayıcı.', 'Ağustos 2027+ (L12 döngüsü) SAT/ACT ZORUNLU; SEAS (mühendislik/CS) ile Columbia College (MolBio/CompBio/Visual Arts) farklı başvurudur; AP Seminar kredi vermez.'],
        bridgeActions: ['El işi/robotik/3B tasarım projelerini süreç fotoğraflarıyla SlideRoom Maker Portfolio için belgeleyin; Ağustos 2027+ zorunlu SAT/ACT skorunu tamamlayın.'],
      };
    },
  },
];
