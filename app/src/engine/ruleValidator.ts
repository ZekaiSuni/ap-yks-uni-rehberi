import { CoursePlan, StudentProfile, ValidationIssue } from '../types/domain';
import { MEB_GROUP_BY_ID, COURSES_BY_ID } from '../data/courseCatalog';

/**
 * Örnek 2027-2028 Lise Seçmeli Ders Kural Motoru (Saf fonksiyon, yan etkisiz)
 * Kaynak: Referans 2027-2028 Ders Kataloğu & Seçmeli Dersler Çizelgesi
 */
export function validateCoursePlan(
  profile: StudentProfile,
  plan: CoursePlan
): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const l11Courses = plan.l11MainIds.map((id) => COURSES_BY_ID[id]).filter(Boolean);
  const l12Courses = plan.l12MainIds.map((id) => COURSES_BY_ID[id]).filter(Boolean);

  // 1. Slot Sayıları (L11 = 4, L12 = 5)
  if (l11Courses.length > 4) {
    issues.push({
      id: 'l11_slot_overflow',
      severity: 'error',
      grade: 'L11',
      title: `L11’de 5 saatlik seçmeli limiti aşıldı (${l11Courses.length}/4)`,
      detail: 'Örnek 2027–2028 çizelgesine göre L11’de 1 Zorunlu İngilizce + 3 diğer seçmeli olmak üzere toplam 4 adet 5 saatlik ders seçilebilir.',
      actionHint: 'En az 1 dersi L12’ye (5 slotluk daha geniş alana) kaydırın.',
    });
  } else if (l11Courses.length < 4) {
    issues.push({
      id: 'l11_slot_underflow',
      severity: 'warning',
      grade: 'L11',
      title: `L11’de eksik ana seçmeli slotu (${l11Courses.length}/4)`,
      detail: 'L11 için toplam 4 adet 5 saatlik ana seçmeli ders tanımlanmalıdır.',
    });
  }

  if (l12Courses.length > 5) {
    issues.push({
      id: 'l12_slot_overflow',
      severity: 'error',
      grade: 'L12',
      title: `L12’de 5 saatlik seçmeli limiti aşıldı (${l12Courses.length}/5)`,
      detail: 'L12’de 1 Zorunlu İngilizce + 4 diğer seçmeli olmak üzere toplam 5 adet 5 saatlik ders seçilebilir.',
    });
  } else if (l12Courses.length < 5) {
    issues.push({
      id: 'l12_slot_underflow',
      severity: 'warning',
      grade: 'L12',
      title: `L12’de eksik ana seçmeli slotu (${l12Courses.length}/5)`,
      detail: 'L12 için toplam 5 adet 5 saatlik ana seçmeli ders tanımlanmalıdır.',
    });
  }

  // 2. Zorunlu Seçmeli İngilizce Kontrolü (Dilbilimi hariç, AP Araştırma T2 teyitli)
  const checkMandatoryEnglish = (courses: typeof l11Courses, grade: 'L11' | 'L12') => {
    const definiteEng = courses.filter((c) => c.countsAsMandatoryEnglish === true);
    const confirmEng = courses.filter((c) => c.countsAsMandatoryEnglish === 'needs_confirm');
    const dilbilimi = courses.find((c) => c.id === 'eng_dilbilimi');

    if (definiteEng.length === 0 && confirmEng.length === 0) {
      issues.push({
        id: `${grade.toLowerCase()}_missing_mandatory_eng`,
        severity: 'error',
        grade,
        title: `${grade} Zorunlu Seçmeli İngilizce Dersi Eksik!`,
        detail: dilbilimi
          ? 'Seçilen "Dilbilimi" dersi Katalog s. 17 uyarınca zorunlu İngilizce yerine SAYILAMAZ. En az 1 geçerli seçmeli İngilizce dersi eklenmelidir.'
          : `Standart çizelgeye göre ${grade}’de en az 1 adet 5 saatlik seçmeli İngilizce dersi zorunludur; İngilizce dışı en fazla ${grade === 'L11' ? 3 : 4} ders seçilebilir.`,
        actionHint: 'Edebiyat ve Teknoloji, AP İngiliz Dili veya (T2 teyidiyle) AP Araştırma ekleyin ve 1 diğer dersi kaydırın.',
      });
    } else if (definiteEng.length === 0 && confirmEng.length > 0) {
      issues.push({
        id: `${grade.toLowerCase()}_eng_research_confirm`,
        severity: 'warning',
        grade,
        code: 'T2',
        title: `${grade} Tek İngilizce Olarak "AP Araştırma" Seçildi (Bölüm Teyidi Gerekir — T2)`,
        detail: 'AP Araştırma tabloda English Lang. and Lit. altında yer alsa da (sadece Dilbilimi hariç tutulmuş), tek başına zorunlu İngilizce yerine sayıldığı okul yönetimi / İngilizce bölüm başkanlığı ile teyit edilmelidir.',
        actionHint: 'Teknik Teyit Listesi madde T2’yi doğrulayın.',
      });
    }
  };
  checkMandatoryEnglish(l11Courses, 'L11');
  checkMandatoryEnglish(l12Courses, 'L12');

  // 3. Tekrar Ders Kontrolü (L10 + L11 + L12)
  const l10Id = profile.l10MainElectiveId;
  for (const id of plan.l11MainIds) {
    if (id === l10Id) {
      const c = COURSES_BY_ID[id];
      issues.push({
        id: `dup_l10_l11_${id}`,
        severity: 'error',
        grade: 'L11',
        title: `"${c?.name ?? id}" zaten L10’da alındı`,
        detail: 'L10’da alınan aynı 5 saatlik seçmeli ders L11’de tekrar seçilemez.',
      });
    }
    if (plan.l12MainIds.includes(id)) {
      const c = COURSES_BY_ID[id];
      issues.push({
        id: `dup_l11_l12_${id}`,
        severity: 'error',
        grade: 'L12',
        title: `"${c?.name ?? id}" hem L11 hem L12’de seçildi`,
        detail: 'Aynı ders iki farklı sınıfta tekrar alınamaz.',
      });
    }
  }
  for (const id of plan.l12MainIds) {
    if (id === l10Id) {
      const c = COURSES_BY_ID[id];
      issues.push({
        id: `dup_l10_l12_${id}`,
        severity: 'error',
        grade: 'L12',
        title: `"${c?.name ?? id}" zaten L10’da alındı`,
        detail: 'L10’da tamamlanan ders L12’de tekrar seçilemez.',
      });
    }
  }

  // 4. Zorunlu Eş-Koşul: AP Kalkülüs BC / M3 -> L11 Matematik Uygulamaları (1s)
  for (const c of l11Courses) {
    if (c.requiresCoReqGroupId && !plan.l11GroupIds.includes(c.requiresCoReqGroupId)) {
      const grp = MEB_GROUP_BY_ID[c.requiresCoReqGroupId];
      issues.push({
        id: `coreq_${c.id}`,
        severity: 'error',
        grade: 'L11',
        title: `Zorunlu Eş-Koşul Eksik: ${grp?.name ?? c.requiresCoReqGroupId}`,
        detail: `Katalog s. 38 ve 40 uyarınca L11’de "${c.name}" seçen öğrencilerin 1 saatlik "${grp?.name}" MEB grup dersini alması ZORUNLUDUR.`,
        actionHint: 'L11 MEB Grup Seçmelilerinden "Matematik Uygulamaları (1s)" dersini işaretleyin.',
      });
    }
  }

  // 5. Mezuniyet Sanat Zorunluluğu (L10 + L11 + L12)
  const l10Course = COURSES_BY_ID[l10Id];
  const artCompleted =
    profile.artCompletedInL10 ||
    Boolean(l10Course?.fulfillsArtReq) ||
    l11Courses.some((c) => c.fulfillsArtReq) ||
    l12Courses.some((c) => c.fulfillsArtReq);

  if (!artCompleted) {
    issues.push({
      id: 'missing_graduation_art',
      severity: 'error',
      grade: 'GENEL',
      title: 'Mezuniyet Sanat Zorunluluğu Karşılanmadı (L10–L12)',
      detail: 'Katalog s. 3, 5 ve 53 uyarınca her öğrenci mezun olmadan önce L10, L11 veya L12’de en az 1 adet 5 saatlik seçmeli sanat dersi (veya Modern Tiyatro / Güzel Konuşma / Türkçe Tiyatro) almak zorundadır.',
      actionHint: 'L11 veya L12’ye Resim Atölyesi, Seramik, Grafik Tasarım veya (T4 onayıyla) AP Çizim / AP 3D ekleyin.',
    });
  }

  // T3: Modern Tiyatro çift sayım uyarısı
  if ([...l11Courses, ...l12Courses].some((c) => c.id === 'eng_modern_tiyatro')) {
    const otherArt =
      profile.artCompletedInL10 ||
      [...l11Courses, ...l12Courses].some((c) => c.fulfillsArtReq && c.id !== 'eng_modern_tiyatro');
    if (!otherArt) {
      issues.push({
        id: 't3_modern_tiyatro',
        severity: 'warning',
        grade: 'GENEL',
        code: 'T3',
        title: 'Modern Tiyatro Çift Sayım Teyidi Gerekli (T3)',
        detail: 'Modern Tiyatro’nun aynı anda hem zorunlu İngilizce hem de mezuniyet sanat şartını tek başına kapatıp kapatmadığı okul yönetimi / ilgili bölüm başkanlığıyla teyit edilmelidir.',
      });
    }
  }

  // 6. Yıllık Proje Tasarımı & Fen Uygulamaları Kotaları (Maks. 1 / yıl)
  const checkQuotas = (courses: typeof l11Courses, grade: 'L11' | 'L12') => {
    const proj = courses.filter((c) => c.quotaGroup === 'project_design');
    if (proj.length > 1) {
      issues.push({
        id: `${grade}_project_quota`,
        severity: 'error',
        grade,
        title: `${grade} Proje Tasarımı Kotası Aşıldı (${proj.length}/1)`,
        detail: `Katalog s. 31 & 36 uyarınca bir yılda en fazla 1 adet "Proje Tasarımı ve Uygulamaları" dersi alınabilir. Çakışanlar: ${proj.map((c) => c.name).join(', ')}.`,
        actionHint: 'Derslerden birini diğer yıla kaydırın.',
      });
    }
    const sciApp = courses.filter((c) => c.quotaGroup === 'science_app');
    if (sciApp.length > 1) {
      issues.push({
        id: `${grade}_sciapp_quota`,
        severity: 'error',
        grade,
        title: `${grade} Fen Bilimleri Uygulamaları Kotası Aşıldı (${sciApp.length}/1)`,
        detail: `Katalog s. 32 & 36 uyarınca bir yılda en fazla 1 adet "Fen Bilimleri Uygulamaları" dersi alınabilir: ${sciApp.map((c) => c.name).join(', ')}.`,
      });
    }
  };
  checkQuotas(l11Courses, 'L11');
  checkQuotas(l12Courses, 'L12');

  // 7. Ön Koşul Zincirleri (AP Araştırma, LAMC, AP Calc BC L12, Sinema 2, Dil 3/4, AP Sanat T4)
  for (const c of l11Courses) {
    if (c.id === 'eng_ap_research' && !profile.tookApSeminarL10) {
      issues.push({
        id: 'prereq_l11_research',
        severity: 'error',
        grade: 'L11',
        title: 'AP Araştırma Ön Koşulu Eksik: L10 AP Seminer',
        detail: 'Katalog s. 13: AP Araştırma dersini alabilmek için L10’da AP Seminer alınmış olması zorunludur.',
      });
    }
    if (c.id === 'lang_de_fr_3' && (profile.secondLangLevel === 'beginner' || profile.secondLangLevel === 'A2')) {
      issues.push({
        id: 'prereq_l11_lang3',
        severity: 'error',
        grade: 'L11',
        title: `2. Yabancı Dil Seviyesi Yetersiz (${profile.secondLang} — ${profile.secondLangLevel})`,
        detail: 'Katalog s. 24: Almanca/Fransızca 3 için B1 yeterliği (L10 İleri Düzey veya bölüm seviye sınavı) gerekir.',
      });
    }
    if (c.id === 'lang_de_fr_4' && profile.secondLangLevel !== 'B2') {
      issues.push({
        id: 'prereq_l11_lang4',
        severity: 'error',
        grade: 'L11',
        title: 'Almanca/Fransızca 4 Ön Koşulu Eksik',
        detail: 'Önce Almanca/Fransızca 3 veya eşdeğer B2 seviye sınavı gerekir (s. 25).',
      });
    }
    if (c.needsArtPortfolioApprovalIfNoPrereq && !profile.hasTwoYearArtClub && !l10Course?.fulfillsArtReq) {
      issues.push({
        id: `t4_l11_${c.id}`,
        severity: 'warning',
        grade: 'L11',
        code: 'T4',
        title: `${c.name} İçin Sanat Bölümü Portfolyo Onayı Gerekir (T4)`,
        detail: 'Katalog s. 53–54 uyarınca önceki sanat dersi veya 2 yıllık sanat kulübü uygun profil sayılır. Kulüpsüz öğrenci için mevcut çizim/tasarım çalışmalarıyla Sanat Bölümünden onay alınmalıdır.',
      });
    }
    if ((c.id === 'sci_ap_fizik_c_mech' || c.id === 'sci_ap_fizik_c_em') && !profile.l10MathPhysicsAbove85) {
      issues.push({
        id: `rec_l11_${c.id}`,
        severity: 'warning',
        grade: 'L11',
        title: `${c.name} İçin L10 Matematik & Fizik %85+ Tavsiyesi`,
        detail: 'Katalog s. 34–35: Bu dersin L10 Fizik ve Matematik %85+ notla tamamlandıktan sonra ve Kalkülüs eşliğinde alınması tavsiye edilir.',
      });
    }
  }

  for (const c of l12Courses) {
    if (c.id === 'eng_ap_research' && !profile.tookApSeminarL10) {
      issues.push({
        id: 'prereq_l12_research',
        severity: 'error',
        grade: 'L12',
        title: 'L12 AP Araştırma Ön Koşulu Eksik (L10 AP Seminer)',
        detail: 'AP Araştırma için L10 AP Seminer zorunludur (s. 13).',
      });
    }
    if (c.id === 'math_lamc' && !plan.l11MainIds.includes('math_ap_calc_bc_l11')) {
      issues.push({
        id: 'prereq_l12_lamc',
        severity: 'error',
        grade: 'L12',
        title: 'L12 LAMC İçin L11 "AP Kalkülüs BC" Ön Koşulu Eksik',
        detail: 'Katalog s. 39: Doğrusal Cebir ve Çok Değişkenli Analiz (LAMC), AP Calculus BC üzerine kurulur.',
        actionHint: 'L11’de AP Kalkülüs BC seçin veya L12’de LAMC yerine M5 Ayrık Matematik / AP İstatistik tercih edin.',
      });
    }
    if (c.id === 'math_ap_calc_bc_l12' && !plan.l11MainIds.includes('math_ap_calc_ab')) {
      issues.push({
        id: 'prereq_l12_calcbc',
        severity: 'warning',
        grade: 'L12',
        title: 'L12 AP Kalkülüs BC, L11 AP Kalkülüs AB Alanlar İçin Tasarlanmıştır',
        detail: 'L11’de AP Kalkülüs AB almadan L12 AP Kalkülüs BC’ye geçiş için Matematik Bölümü onayı gerekir (s. 38).',
      });
    }
    if (c.id === 'eng_sinema2' && !plan.l11MainIds.includes('eng_sinema1')) {
      issues.push({
        id: 'prereq_l12_sinema2',
        severity: 'error',
        grade: 'L12',
        title: 'Sinema ve Edebiyat 2 Ön Koşulu Eksik',
        detail: 'L11’de Sinema ve Edebiyat 1 alınmalıdır (s. 15).',
      });
    }
    if (c.id === 'lang_de_fr_4' && !plan.l11MainIds.includes('lang_de_fr_3')) {
      issues.push({
        id: 'prereq_l12_lang4',
        severity: 'error',
        grade: 'L12',
        title: 'Almanca/Fransızca 4 İçin Önce 3. Seviye Gerekir',
        detail: 'Katalog s. 25–26: Önce Almanca/Fransızca 3 veya eşdeğer seviye sınavı gerekir.',
      });
    }
    if (c.id === 'sci_kimya3' && !plan.l11MainIds.includes('sci_kimya2') && l10Id === 'sci_ap_kimya') {
      issues.push({
        id: 't6_kimya3',
        severity: 'warning',
        grade: 'L12',
        code: 'T6',
        title: 'Kimya 3 (Organik) — L10 AP Kimya ile Kabul Teyidi (T6)',
        detail: 'Katalog s. 33 "Kimya 2’den 85+" tavsiye eder; L10 AP Kimya ile kabul edilip edilmeyeceği Fen Bölümünden teyit edilmelidir.',
      });
    }
    if (
      c.needsArtPortfolioApprovalIfNoPrereq &&
      !profile.hasTwoYearArtClub &&
      !l10Course?.fulfillsArtReq &&
      !l11Courses.some((x) => x.fulfillsArtReq)
    ) {
      issues.push({
        id: `t4_l12_${c.id}`,
        severity: 'warning',
        grade: 'L12',
        code: 'T4',
        title: `L12 ${c.name} İçin Sanat Bölümü Portfolyo Onayı Gerekir (T4)`,
        detail: 'L10/L11’de sanat dersi ve 2 yıllık kulüp olmadığından mevcut çizim/tasarım çalışmalarıyla Sanat Bölümünden ön onay alınmalıdır; alternatif: ön koşulsuz Resim Atölyesi / Seramik / Grafik Tasarım.',
      });
    }
  }

  // 8. MEB Grup Seçmelileri Tekrar Yasakları & T1 Belge Çelişkisi Notu
  for (const gid of [...plan.l11GroupIds, ...plan.l12GroupIds]) {
    const g = MEB_GROUP_BY_ID[gid];
    if (!g) continue;
    if (gid === 'grp_l11_programlama' && profile.tookProgrammingL9L10) {
      issues.push({
        id: 'repeat_grp_prog',
        severity: 'error',
        grade: 'L11',
        title: 'Programlama Grup Dersi Tekrar Alınamaz',
        detail: 'Katalog s. 42: L9 veya L10 Programlama aldıysanız L11/L12 Programlama dersini tekrar alamazsınız.',
      });
    }
    if (gid === 'grp_l11_klasik_ahlak' && profile.tookKlasikAhlakL9L10) {
      issues.push({
        id: 'repeat_grp_ahlak',
        severity: 'error',
        grade: 'L11',
        title: 'Klasik Ahlak Metinleri Tekrar Seçilemez (s. 49)',
        detail: 'L9 veya L10’da alınmışsa L11’de tekrar seçilemez.',
      });
    }
    if (gid === 'grp_l11_kuran' && profile.tookKuranL9L10) {
      issues.push({
        id: 'repeat_grp_kuran',
        severity: 'error',
        grade: 'L11',
        title: "Kur'an-ı Kerim Tekrar Seçilemez (s. 51)",
        detail: 'L9 veya L10’da alınmışsa L11’de tekrar seçilemez.',
      });
    }
    if (gid === 'grp_l11_girisimcilik' && profile.tookGirisimcilikL9L10) {
      issues.push({
        id: 'repeat_grp_girisim',
        severity: 'error',
        grade: 'L11',
        title: 'Girişimcilik Tekrar Seçilemez (s. 47)',
        detail: 'L9 veya L10’da alınmışsa L11’de tekrar seçilemez.',
      });
    }
  }

  // T1: MEB Grup Seçmeli Çelişkisi Bilgilendirmesi
  issues.push({
    id: 't1_meb_group_conflict',
    severity: 'info',
    grade: 'L11',
    code: 'T1',
    title: 'Belge Çelişkisi Notu — L11 MEB Grup Ders Sayısı (T1)',
    detail: 'Seçmeli Tablosu s. 1 "sadece 1 grup dersi" derken, Katalog s. 4 "iki gruptan 2–3 saat" belirtiyor. AP Calc BC ile gelen Matematik Uygulamaları’nın yanına 2. grup dersi gerekip gerekmediği okuldan teyit edilmelidir.',
  });

  // 9. Regenerative Fellows 8 Kredi Kontrolü
  if (profile.inRegenerativeFellows) {
    const parseMaxRf = (val: string) => {
      if (!val || val === '0') return 0;
      const parts = val.split('-').map((n) => Number(n));
      return Math.max(...parts.filter((n) => !Number.isNaN(n)), 0);
    };
    const l11Rf =
      l11Courses.reduce((sum, c) => sum + parseMaxRf(c.rfCredits), 0) +
      1 + // Zorunlu L11 Felsefe: 1 RF kredi (s. 48)
      plan.l11GroupIds.reduce((sum, gid) => sum + (MEB_GROUP_BY_ID[gid]?.rfCredits ?? 0), 0);
    const totalByL11 = profile.rfCurrentCredits + l11Rf;
    if (totalByL11 < 8) {
      issues.push({
        id: 'rf_credit_shortfall',
        severity: 'warning',
        grade: 'L11',
        title: `Regenerative Fellows Kredi Uyarısı (${totalByL11}/8 kredi)`,
        detail: 'Katalog s. 6: Fellows öğrencilerinin L11 sonuna kadar akademik derslerden en az 8 Rejeneratif Kredi kazanması gerekir (L11 zorunlu Felsefe = 1 kredi dahildir).',
        actionHint: 'BiyoTasarım (3), AP Çevre (3), AP Biyo/Biyo 2 (2), AP Araştırma (1–2) veya Girişimcilik (2) ile krediyi tamamlayabilirsiniz.',
      });
    }
  }

  return issues;
}
