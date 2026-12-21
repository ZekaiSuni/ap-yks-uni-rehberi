import {
  Course,
  CoursePlan,
  EvaluationContext,
  PathwayEvaluation,
  StudentProfile,
  TimelineItem,
  WorkloadAnalysis,
  YksGapItem,
  YksScoreType,
} from '../types/domain';
import { RK_COURSES_BY_ID } from '../data/courseCatalog';
import { TRACKS } from '../data/tracks';

function getWorkloadLabel(score: number): WorkloadAnalysis['l11Level'] {
  if (score <= 12) return 'Dengeli';
  if (score <= 15) return 'Yoğun';
  if (score <= 17) return 'Çok Yoğun';
  return 'Aşırı / Yüksek GPA Riski';
}

export function analyzeWorkloadAndGpa(
  profile: StudentProfile,
  plan: CoursePlan,
  ctx: EvaluationContext
): WorkloadAnalysis {
  const l11Courses = plan.l11MainIds.map((id) => RK_COURSES_BY_ID[id]).filter(Boolean);
  const l12Courses = plan.l12MainIds.map((id) => RK_COURSES_BY_ID[id]).filter(Boolean);

  const l11Score = l11Courses.reduce((s, c) => s + c.workloadScore, 0);
  const l12RawScore = l12Courses.reduce((s, c) => s + c.workloadScore, 0);
  const l12Normalized = Math.round((l12RawScore / 5) * 4);

  const l11Level = getWorkloadLabel(l11Score);
  const l12Level = getWorkloadLabel(l12Normalized);
  const estimatedObp = Number((profile.gpa * 0.6).toFixed(2));

  const advantages: string[] = [];
  const risks: string[] = [];

  if (ctx.totalCoreApByL11 >= 4) {
    advantages.push(`L11 sonu ${ctx.totalCoreApByL11} çekirdek AP: İngiltere, Hollanda ve ABD seçici rigor eşiği erken yakalanır.`);
  }
  if (ctx.hasApCalcBcByL11 && ctx.hasLamcL12) {
    advantages.push('AP Calc BC (L11) → LAMC (L12) zinciri: Mühendislik, CS, veri bilimi ve kantitatif ekonomi için en güçlü matematik hattı.');
  }
  if (ctx.hasApEcon || ctx.hasApStats) {
    advantages.push('AP Ekonomi / AP İstatistik seçimi: Ekonomi, işletme, finans ve sosyal bilim başvurularını güçlendirir.');
  }
  if (ctx.hasApCapstone) {
    advantages.push('L10 AP Seminer + AP Araştırma = AP Capstone deneyimi (özgün akademik araştırma makalesi avantajı).');
  }
  if (ctx.hasProjectOrDesignL11L12) {
    advantages.push('BiyoTasarım / Moleküler Biyoloji / Elektronik proje dersiyle uygulamalı Ar-Ge portfolyosu güçlenir.');
  }
  if (ctx.hasL12YksBridge) {
    advantages.push('L12 YKS destek dersleriyle AP müfredatından doğan TYT/AYT açıkları sistemli biçimde kapatılıyor.');
  }

  if (l11Score >= 17) {
    risks.push(
      `L11 iş yükü puanı ${l11Score}/20 (${l11Level}). Örnek katalogda AP ağırlığı olmadığı için (s. 6) ${profile.gpa} ortalama, sınıf sıralaması ve OBP (~${estimatedObp}/60) üzerinde düşüş riski vardır.`
    );
  } else if (l11Score >= 15) {
    risks.push(
      `L11 iş yükü yüksek (${l11Score}/20). AP sınavları + SAT/IELTS/YKS hazırlığıyla sıkı zaman planlaması gerekir.`
    );
  }

  if (plan.l11MainIds.includes('sci_ap_fizik_c_em')) {
    risks.push('AP Fizik C E&M tek yılda İKİ AP sınavını (Mekanik + E&M) birleştirir; en yüksek not riski taşıyan derstir.');
  }
  if ([...plan.l11MainIds, ...plan.l12MainIds].includes('eng_ap_research')) {
    risks.push('HATIRLATMA: AP Seminar & AP Research çoğu İngiltere ve Hollanda üniversitesinde çekirdek AP kotasına SAYILMAZ (destekleyici araştırma profili olarak görülür).');
  }

  const gpaRiskNote =
    l11Score >= 17
      ? `Yüksek GPA/OBP Riski: Ağırlıksız sistemde ~${profile.gpa} ortalamayı korumak için en az 1 slotu daha dengeli tutmak değerlendirilmelidir.`
      : l11Score >= 14
      ? `Yönetilebilir Yüksek Tempo: ~${profile.gpa} ortalamalı disiplinli bir öğrenci için sürdürülebilir, düzenli tempo gerekir.`
      : `Dengeli ve OBP Dostu Tempo: ~${profile.gpa} ortalamayı ve ~${estimatedObp} OBP’yi koruma olasılığı yüksektir.`;

  return {
    l11Score,
    l11Level,
    l12Score: l12RawScore,
    l12Level,
    estimatedObp,
    gpaRiskNote,
    advantages,
    risks,
  };
}

export function getActiveYksTypes(profile: StudentProfile): Set<YksScoreType> {
  const types = new Set<YksScoreType>();
  for (const tid of profile.selectedTrackIds) {
    const t = TRACKS.find((x) => x.id === tid);
    if (t) types.add(t.yksScoreType);
  }
  if (types.size === 0) {
    types.add('SAY');
    types.add('EA');
  }
  return types;
}

export function analyzeYksGaps(profile: StudentProfile, plan: CoursePlan): YksGapItem[] {
  const allIds = new Set([profile.l10MainElectiveId, ...plan.l11MainIds, ...plan.l12MainIds]);
  const namesOf = (ids: string[]) =>
    ids.filter((id) => allIds.has(id)).map((id) => RK_COURSES_BY_ID[id]?.name ?? id);
  const activeTypes = getActiveYksTypes(profile);
  const items: YksGapItem[] = [];

  const needSay = activeTypes.has('SAY');
  const needEa = activeTypes.has('EA');
  const needSoz = activeTypes.has('SOZ');

  // Ortak: Matematik ve Geometri (SAY ve EA)
  if (needSay || needEa) {
    const mathTaken = namesOf([
      'math_ap_calc_bc_l11',
      'math_ap_calc_ab',
      'math_m3',
      'math_ap_calc_bc_l12',
      'math_m7',
      'math_lamc',
    ]);
    const mathCovered =
      allIds.has('math_ap_calc_bc_l11') ||
      allIds.has('math_ap_calc_ab') ||
      allIds.has('math_m3') ||
      allIds.has('math_m7');

    items.push({
      subject: 'AYT Matematik (Limit-Türev-İntegral & Cebir)',
      scoreType: needSay ? 'SAY' : 'EA',
      status: mathCovered ? 'covered' : 'missing',
      takenCourses: mathTaken,
      missingTopics: mathCovered ? [] : ['Limit, Türev, İntegral ve AYT problem hızı'],
      bridgeOptions: mathCovered
        ? ['Katalog s. 37–38: AP Calc AB/BC veya M3, YKS kalkülüs konularını kapsar.']
        : ['L11’e AP Kalkülüs BC/AB veya M3, ya da L12’ye M7 ekleyin.'],
    });

    const geoTaken = namesOf(['math_m3', 'math_m4']);
    items.push({
      subject: 'TYT / AYT Geometri',
      scoreType: needSay ? 'SAY' : 'EA',
      status: geoTaken.length > 0 ? 'covered' : 'missing',
      takenCourses: geoTaken,
      missingTopics: geoTaken.length > 0 ? [] : ['Çokgenler, Çember-Daire, Katı Cisimler, Analitik Geometri'],
      bridgeOptions:
        geoTaken.length > 0
          ? ['Geometri müfredatı kapsanıyor.']
          : ['L12’ye "M4 İleri Geometri" ekleyin veya paralel YKS Geometri çalışması planlayın.'],
    });
  }

  // SAY: Fizik, Kimya, Biyoloji
  if (needSay) {
    const physTaken = namesOf(['sci_fizik2', 'sci_fizik_yks', 'sci_ap_fizik_c_mech', 'sci_ap_fizik_c_em', 'sci_fizik3']);
    const physFull = allIds.has('sci_fizik2') || allIds.has('sci_fizik_yks');
    const physPartial = !physFull && (allIds.has('sci_ap_fizik_c_mech') || allIds.has('sci_ap_fizik_c_em'));
    items.push({
      subject: 'AYT Fizik',
      scoreType: 'SAY',
      status: physFull ? 'covered' : physPartial ? 'partial_gap' : 'missing',
      takenCourses: physTaken,
      missingTopics: physFull
        ? []
        : allIds.has('sci_ap_fizik_c_em')
        ? ['Dalgalar, Optik, Modern Fizik (s. 35)']
        : physPartial
        ? ['Elektrik & Manyetizma, Dalgalar, Optik, Modern Fizik (s. 35)']
        : ['Tüm AYT 11–12 Fizik konuları'],
      bridgeOptions: physFull
        ? ['Fizik 2 veya Seçmeli Fizik (YKS) ile tam kapsam sağlanıyor.']
        : ['L12’ye Türkçe "Seçmeli Fizik (YKS)" ekleyin veya yaz döneminde eksikleri kapatın.'],
    });

    const chemTaken = namesOf(['sci_kimya2', 'sci_kimya_yks', 'sci_ap_kimya', 'sci_kimya3']);
    const chemFull = allIds.has('sci_kimya2') || allIds.has('sci_kimya_yks');
    const chemPartial = !chemFull && allIds.has('sci_ap_kimya');
    items.push({
      subject: 'AYT Kimya',
      scoreType: 'SAY',
      status: chemFull ? 'covered' : chemPartial ? 'partial_gap' : 'missing',
      takenCourses: chemTaken,
      missingTopics: chemFull
        ? []
        : ['Organik Kimya ve MEB AYT detayları (s. 33 — AP Kimya ile paralel değil)'],
      bridgeOptions: chemFull
        ? ['Kimya 2 veya Seçmeli Kimya (YKS) ile tam kapsam sağlanıyor.']
        : ['L12’ye "Seçmeli Kimya (YKS)" ekleyin veya Organik Kimya’yı ayrıca tamamlayın.'],
    });

    const bioTaken = namesOf(['sci_bio2', 'sci_bio_yks', 'sci_ap_bio', 'sci_mol_bio']);
    const bioFull = allIds.has('sci_bio2') || allIds.has('sci_bio_yks');
    const bioPartial = !bioFull && allIds.has('sci_ap_bio');
    items.push({
      subject: 'AYT Biyoloji',
      scoreType: 'SAY',
      status: bioFull ? 'covered' : bioPartial ? 'partial_gap' : 'missing',
      takenCourses: bioTaken,
      missingTopics: bioFull
        ? []
        : bioPartial
        ? ['İnsan Fizyolojisi (Sistemler) ve Bitki Biyolojisi (s. 29)']
        : ['Tüm AYT 11–12 Biyoloji konuları'],
      bridgeOptions: bioFull
        ? ['Biyoloji 2 veya Seçmeli Biyoloji (YKS) ile tam kapsam sağlanıyor.']
        : ['L11/L12’ye "Biyoloji 2" veya L12’ye "Seçmeli Biyoloji (YKS)" ekleyin.'],
    });
  }

  // EA & SÖZ: Edebiyat, Tarih, Coğrafya
  if (needEa || needSoz) {
    const litTaken = namesOf(['tde_yks']);
    items.push({
      subject: 'AYT Türk Dili ve Edebiyatı',
      scoreType: needEa ? 'EA' : 'SOZ',
      status: litTaken.length > 0 ? 'covered' : 'partial_gap',
      takenCourses: litTaken,
      missingTopics:
        litTaken.length > 0 ? [] : ['Edebiyat dönemleri, eser-yazar bilgisi ve AYT test hızı'],
      bridgeOptions:
        litTaken.length > 0
          ? ['L12 Seçmeli TDE (YKS) ile doğrudan destekleniyor.']
          : ['L12’ye "Seçmeli Türk Dili ve Edebiyatı (YKS)" ekleyin (s. 19).'],
    });

    const histTaken = namesOf(['soc_cagdas_tarih', 'soc_ap_euro', 'soc_ap_world']);
    const histCovered = allIds.has('soc_cagdas_tarih');
    items.push({
      subject: needSoz ? 'AYT Tarih-1 & Tarih-2' : 'AYT Tarih-1',
      scoreType: needSoz ? 'SOZ' : 'EA',
      status: histCovered ? 'covered' : histTaken.length > 0 ? 'partial_gap' : 'missing',
      takenCourses: histTaken,
      missingTopics: histCovered ? [] : ['MEB İnkılap, Osmanlı ve Türk Tarihi test detayları'],
      bridgeOptions: [
        'AP Avrupa/Dünya Tarihi MEB AYT tarih sorularıyla birebir örtüşmez; Çağdaş Türk ve Dünya Tarihi + YKS kaynaklarıyla destekleyin.',
      ],
    });

    const geoSocTaken = namesOf(['soc_cbs', 'soc_ap_hug']);
    const geoSocCovered = allIds.has('soc_cbs');
    items.push({
      subject: needSoz ? 'AYT Coğrafya-1 & Coğrafya-2' : 'AYT Coğrafya-1',
      scoreType: needSoz ? 'SOZ' : 'EA',
      status: geoSocCovered ? 'covered' : geoSocTaken.length > 0 ? 'partial_gap' : 'missing',
      takenCourses: geoSocTaken,
      missingTopics: geoSocCovered ? [] : ['Türkiye coğrafyası, harita ve ekonomik coğrafya AYT soruları'],
      bridgeOptions: ['Seçmeli Coğrafya (CBS) veya bireysel TYT/AYT Coğrafya çalışmasıyla tamamlayın.'],
    });
  }

  // SÖZ: Felsefe Grubu
  if (needSoz) {
    const philTaken = namesOf(['soc_psikoloji', 'soc_sosyoloji', 'soc_ap_psych']);
    const philFull = allIds.has('soc_psikoloji') && allIds.has('soc_sosyoloji');
    items.push({
      subject: 'AYT Felsefe Grubu (Felsefe, Psikoloji, Sosyoloji, Mantık)',
      scoreType: 'SOZ',
      status: philFull ? 'covered' : philTaken.length > 0 ? 'partial_gap' : 'missing',
      takenCourses: philTaken,
      missingTopics: philFull ? [] : ['Mantık, sosyoloji/psikoloji Türkçe kavram eşleşmesi (L11 zorunlu Felsefe temel sağlar)'],
      bridgeOptions: ['Zorunlu L11 Felsefe’ye ek olarak Psikoloji/Sosyoloji seçmelisi veya YKS soru bankası kullanın.'],
    });
  }

  return items;
}

export function buildTwoYearTimeline(
  profile: StudentProfile,
  plan: CoursePlan,
  evaluations: PathwayEvaluation[]
): TimelineItem[] {
  const items: TimelineItem[] = [];
  const l10Course = RK_COURSES_BY_ID[profile.l10MainElectiveId];
  const l11Aps = plan.l11MainIds
    .map((id) => RK_COURSES_BY_ID[id])
    .filter((c): c is Course => Boolean(c && c.apExams.length > 0))
    .flatMap((c) => c.apExams);
  const l12Aps = plan.l12MainIds
    .map((id) => RK_COURSES_BY_ID[id])
    .filter((c): c is Course => Boolean(c && c.apExams.length > 0))
    .flatMap((c) => c.apExams);

  const ukActive = evaluations.some((e) => e.pathway.region === 'UK' && e.status !== 'eliminated');
  const euActive = evaluations.some((e) => e.pathway.region === 'EU' && e.status !== 'eliminated');
  const usActive = evaluations.some((e) => e.pathway.region === 'US' && e.status !== 'eliminated');
  const trActive = evaluations.some((e) => e.pathway.region === 'TR' && e.status !== 'eliminated');
  const medActive = profile.selectedTrackIds.includes('medicine_health');
  const lawActive = profile.selectedTrackIds.includes('law_ir_politics');

  if (profile.currentGrade === 'Prep' || profile.currentGrade === 'L9') {
    items.push({
      period: `${profile.currentGrade === 'Prep' ? 'Hazırlık' : 'L9'} → L10 Hazırlığı`,
      title: 'Erken Yol Haritası: 2. Yabancı Dil, Kulüpler & L10 Seçmeli Kararı',
      category: 'OKUL',
      detail: 'İkinci yabancı dilde B1/B2 kulvarını korumak Avrupa seçeneklerini açar. 2 yıllık Sanat kulübü ileride AP Çizim/3D (T4) ön onayını kolaylaştırır. L10 tek 5s seçmelisini (Sanat şartını erkenden kapatma vs ilk AP) bilinçli seçin.',
      appliesTo: ['Okul', 'Avrupa', 'Portfolyo'],
    });
  }

  const l10Exams: string[] = [];
  if (l10Course?.apExams.length) l10Exams.push(...l10Course.apExams);
  if (profile.tookApSeminarL10) l10Exams.push('AP Seminar');
  if (l10Exams.length > 0 && profile.currentGrade !== 'L12') {
    items.push({
      period: profile.currentGrade === 'L11' ? 'Geçmiş • Mayıs (L10 Sonu)' : 'Mayıs (L10 Sonu)',
      title: `L10 AP Sınavları: ${l10Exams.join(', ')}`,
      category: 'AP',
      detail:
        profile.currentGrade === 'L11'
          ? 'Bu adım L10 sonunda tamamlandı; resmî skorların başvuruda kullanılması için College Board hesabınızda saklayın.'
          : 'İlk AP skorlarını L10 sonunda tamamlamak L11–L12 sınav ve başvuru yoğunluğunu azaltır.',
      appliesTo: ['İngiltere', 'Avrupa', 'ABD', 'TR Muafiyet'],
    });
  }

  if (profile.currentGrade !== 'L12') {
    items.push({
      period: 'Ekim (L11 Başı)',
      title: 'PSAT / Pre-ACT Denemesi & L11 1. Dönem Not Sıralaması',
      category: 'OKUL',
      detail: 'Örnek katalogda sınıf sıralaması L11 1. dönem sonunda bildirilir (s. 6). Ağırlıksız GPA’yı korumak hem YKS OBP hem yurtdışı için kritiktir.',
      appliesTo: ['Okul', 'OBP', 'Yurtdışı'],
    });

    if (euActive || usActive || ukActive) {
      items.push({
        period: 'Mart – Haziran (L11 2. Dönem)',
        title: 'Digital SAT / Bocconi Test & IELTS Academic / TOEFL',
        category: 'EU_IT',
        detail: 'Güçlü bir SAT skoru ve güncel IELTS 6.5–7.5 sertifikası Avrupa, İngiltere ve ABD başvurularında ortak geçerlidir (Oxford TOEFL kabul etmez!).',
        appliesTo: ['Avrupa', 'İngiltere', 'ABD'],
      });
    }

    if (l11Aps.length > 0) {
      items.push({
        period: 'Mayıs (L11 Sonu)',
        title: `L11 AP Sınavları (${l11Aps.length} sınav): ${l11Aps.join(', ')}`,
        category: 'AP',
        detail: 'Başvuru öncesinde resmi skoru çıkan en stratejik AP dönemidir.',
        appliesTo: ['İngiltere', 'Hollanda', 'ABD', 'TR Muafiyet'],
      });
    }

    items.push({
      period: 'Yaz (L11 → L12 Geçiş)',
      title: 'Stratejik Yaz Penceresi: Alan Sınavları, Portfolyo & YKS Temeli',
      category: 'YKS',
      detail: [
        trActive ? 'TYT düzenli deneme + seçili puan türündeki (SAY/EA/SÖZ) AYT eksikleri' : '',
        ukActive ? 'Bölüme göre ESAT / TMUA / UCAT / LNAT pratiği + UCAS Personal Statement taslağı' : '',
        medActive ? 'İtalya IMAT veya UK UCAT sınav hazırlığı' : '',
        lawActive ? 'UK Hukuk için LNAT argüman yazma pratiği' : '',
      ]
        .filter(Boolean)
        .join(' • '),
      appliesTo: ['Türkiye', 'İngiltere', 'Avrupa'],
    });
  }

  if (ukActive) {
    items.push({
      period: 'Ekim (L12 — 15 Ekim)',
      title: 'Oxbridge & İngiltere Tıp UCAS Son Tarihi + Ekim Testleri',
      category: 'UK',
      detail: 'Oxford/Cambridge ve tüm UK Tıp başvuruları 15 Ekim’de kapanır. (Oxford ve Cambridge’e aynı yıl başvurulamaz.)',
      appliesTo: ['İngiltere'],
    });
  }

  if (usActive) {
    items.push({
      period: 'Kasım – Ocak (L12)',
      title: 'ABD Early / Regular Başvurular + CSS Profile / PFAA',
      category: 'US',
      detail: 'EA/ED/REA/SCEA çakışma kurallarını kontrol edin; mali yardım için CSS Profile (Princeton’da PFAA) son tarihlerini ayrı takip edin.',
      appliesTo: ['ABD'],
    });
  }

  if (euActive || ukActive) {
    items.push({
      period: 'Ocak – Nisan (L12)',
      title: 'UCAS Ana Tarih (Ocak), Hollanda/KU Leuven (15 Ocak) & Avrupa Pencereleri',
      category: 'EU_IT',
      detail: 'Hollanda Numerus Fixus ve KU Leuven 15 Ocak’ta; İtalya/İspanya/Fransa pencereleri kış–ilkbahar arasında açılır.',
      appliesTo: ['İngiltere', 'Avrupa'],
    });
  }

  if (l12Aps.length > 0) {
    items.push({
      period: 'Mayıs (L12 Sonu)',
      title: `L12 AP Sınavları (${l12Aps.length} sınav): ${l12Aps.join(', ')}`,
      category: 'AP',
      detail: 'Koşullu (conditional) yurtdışı tekliflerini kesinleştirmek ve TR vakıf üniversitelerinde ders muafiyeti almak için.',
      appliesTo: ['İngiltere', 'Hollanda', 'TR Muafiyet'],
    });
  }

  if (trActive || euActive) {
    items.push({
      period: 'Haziran – Eylül (L12 Mezuniyet)',
      title: 'YKS (TYT + AYT) • Almanya VPD (15 Tem) • İtalya IMAT / Universitaly',
      category: 'YKS',
      detail: 'YKS sonucu hem Türkiye (SAY/EA/SÖZ) hem de Almanya/İtalya ülke belgeleri için temel anahtardır.',
      appliesTo: ['Türkiye', 'Almanya', 'İtalya'],
    });
  }

  return items;
}

export function getCourseFallbacks(plan: CoursePlan): Array<{
  grade: 'L11' | 'L12';
  course: Course;
  fallbacks: Course[];
}> {
  const result: Array<{ grade: 'L11' | 'L12'; course: Course; fallbacks: Course[] }> = [];
  for (const id of plan.l11MainIds) {
    const course = RK_COURSES_BY_ID[id];
    if (!course) continue;
    result.push({
      grade: 'L11',
      course,
      fallbacks: course.fallbackIds.map((fid) => RK_COURSES_BY_ID[fid]).filter(Boolean),
    });
  }
  return result;
}
