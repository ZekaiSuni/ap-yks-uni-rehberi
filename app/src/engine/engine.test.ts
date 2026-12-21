import { describe, expect, it } from 'vitest';
import {
  DEFAULT_NEUTRAL_PROFILE,
  PRESET_SCENARIOS,
  TEMPLATE_EA_PROFILE,
  TEMPLATE_MED_PROFILE,
  TEMPLATE_SOZ_ARTS_PROFILE,
  TEMPLATE_STEM_PROFILE,
} from '../data/presets';
import { TRACKS } from '../data/tracks';
import { validateCoursePlan } from './ruleValidator';
import { ALL_PATHWAYS, evaluateAllPathways } from './pathwayEvaluator';
import { analyzeYksGaps, buildTwoYearTimeline } from './riskAndYksAnalyzer';
import { buildPlanSensitivityReport } from './sensitivityAnalyzer';
import { getFieldQuickGuide, lookupUniversityField } from './reverseLookup';
import { COMMUNITY_PATHWAYS } from '../data/communityPathways.generated';
import { DOSSIER_PROGRESS, VERIFIED_DOSSIERS, VERIFIED_DOSSIERS_BY_ID } from '../data/verifiedDossiers.generated';

describe('AP–YKS Üniversite Rehberi — Genel Kural & Topluluk Motoru', () => {
  it('L11’de zorunlu İngilizce eksikse HATA yakalar', () => {
    const issues = validateCoursePlan(TEMPLATE_STEM_PROFILE, {
      l11MainIds: ['math_ap_calc_bc_l11', 'sci_ap_fizik_c_mech', 'cs_ap_csa', 'sci_ap_bio'],
      l11GroupIds: ['grp_l11_mat_uyg'],
      l12MainIds: ['eng_edebiyat_tek', 'art_resim', 'math_lamc', 'sci_fizik_yks', 'sci_kimya_yks'],
      l12GroupIds: [],
    });
    expect(issues.some((i) => i.id === 'l11_missing_mandatory_eng' && i.severity === 'error')).toBe(true);
  });

  it('AP Kalkülüs BC seçilip L11 Matematik Uygulamaları seçilmezse zorunlu eş-koşul hatası verir', () => {
    const issues = validateCoursePlan(TEMPLATE_STEM_PROFILE, {
      l11MainIds: ['eng_edebiyat_tek', 'math_ap_calc_bc_l11', 'sci_ap_fizik_c_mech', 'cs_ap_csa'],
      l11GroupIds: [],
      l12MainIds: ['eng_modern_roman', 'art_resim', 'math_lamc', 'sci_ap_bio', 'sci_fizik_yks'],
      l12GroupIds: [],
    });
    expect(issues.some((i) => i.id === 'coreq_math_ap_calc_bc_l11' && i.severity === 'error')).toBe(true);
  });

  it('Dilbilimi tek İngilizce olarak seçildiğinde Katalog s.17 uyarınca HATA verir', () => {
    const issues = validateCoursePlan(TEMPLATE_STEM_PROFILE, {
      l11MainIds: ['eng_dilbilimi', 'math_ap_calc_bc_l11', 'sci_ap_fizik_c_mech', 'cs_ap_csa'],
      l11GroupIds: ['grp_l11_mat_uyg'],
      l12MainIds: ['eng_edebiyat_tek', 'art_resim', 'math_lamc', 'sci_ap_bio', 'sci_fizik_yks'],
      l12GroupIds: [],
    });
    expect(issues.some((i) => i.id === 'l11_missing_mandatory_eng' && i.severity === 'error')).toBe(true);
  });

  it('Aynı yılda 2 Proje Tasarımı dersi kota hatası verir', () => {
    const issues = validateCoursePlan(TEMPLATE_STEM_PROFILE, {
      l11MainIds: ['eng_edebiyat_tek', 'math_ap_calc_bc_l11', 'sci_biyotasarim', 'sci_mol_bio'],
      l11GroupIds: ['grp_l11_mat_uyg'],
      l12MainIds: ['eng_modern_roman', 'art_resim', 'math_lamc', 'sci_fizik2', 'cs_ap_csa'],
      l12GroupIds: [],
    });
    expect(issues.some((i) => i.id === 'L11_project_quota' && i.severity === 'error')).toBe(true);
  });

  it('AP Seminar ve AP Research çekirdek AP sayacına EKLEMEZ', () => {
    const { ctx } = evaluateAllPathways(TEMPLATE_STEM_PROFILE, {
      l11MainIds: ['eng_ap_research', 'math_ap_calc_bc_l11', 'sci_ap_fizik_c_mech', 'cs_ap_csa'],
      l11GroupIds: ['grp_l11_mat_uyg'],
      l12MainIds: ['eng_edebiyat_tek', 'art_resim', 'math_lamc', 'sci_fizik_yks', 'sci_kimya_yks'],
      l12GroupIds: [],
    });
    expect(ctx.totalCoreApByL11).toBe(4);
    expect(ctx.totalCoreApByL12).toBe(4);
    expect(ctx.hasApCapstone).toBe(true);
  });

  it('95 doğrulanmış dosya + 61 bildirimsel topluluk kartı = 107 yolun tamamı geçerli alanlara bağlıdır', () => {
    expect(VERIFIED_DOSSIERS.length).toBe(95);
    expect(DOSSIER_PROGRESS.totalPlanned).toBe(95);
    expect(COMMUNITY_PATHWAYS.length).toBe(61);
    expect(ALL_PATHWAYS.length).toBe(107);
    expect(TRACKS.length).toBe(10);

    const validTracks = new Set(TRACKS.map((t) => t.id));
    for (const p of ALL_PATHWAYS) {
      for (const tid of p.relevantTrackIds) {
        expect(validTracks.has(tid)).toBe(true);
      }
    }
    const linked = new Set(ALL_PATHWAYS.map((p) => p.dossierId).filter(Boolean));
    for (const d of VERIFIED_DOSSIERS) {
      expect(linked.has(d.id)).toBe(true);
      expect(VERIFIED_DOSSIERS_BY_ID[d.id]).toBeTruthy();
    }
  });

  it('Tıp (IMAT/UCAT/TR Tıp), EA (Bocconi/LSE/TR EA) ve SÖZ alanları doğru değerlendirilir', () => {
    const medPlan = PRESET_SCENARIOS.find((p) => p.id === 'preset_med_bio_chem')!.plan;
    const medEvals = evaluateAllPathways(
      { ...TEMPLATE_MED_PROFILE, budget: 'flexible_top' },
      medPlan
    ).evaluations;
    expect(medEvals.find((e) => e.pathway.id === 'comm_eu_italy_imat_med')?.status).toBe('open');
    expect(medEvals.find((e) => e.pathway.id === 'comm_tr_top_med')?.status).toBe('open');
    expect(medEvals.find((e) => e.pathway.id === 'comm_uk_ucat_med')?.status).toBe('conditional');

    const eaPlan = PRESET_SCENARIOS.find((p) => p.id === 'preset_ea_econ_law')!.plan;
    const eaEvals = evaluateAllPathways(
      { ...TEMPLATE_EA_PROFILE, budget: 'flexible_top' },
      eaPlan
    ).evaluations;
    expect(eaEvals.find((e) => e.pathway.id === 'comm_eu_bocconi_econ')?.status).toBe('open');
    expect(eaEvals.find((e) => e.pathway.id === 'comm_uk_lse_econ_law')?.status).toBe('open');
    expect(eaEvals.find((e) => e.pathway.id === 'comm_tr_top_ea')?.status).toBe('open');

    const eaGaps = analyzeYksGaps(TEMPLATE_EA_PROFILE, eaPlan);
    expect(eaGaps.some((g) => g.subject.includes('Edebiyat') && g.status === 'covered')).toBe(true);
    expect(eaGaps.some((g) => g.subject.includes('Geometri') && g.status === 'covered')).toBe(true);

    const sozPlan = PRESET_SCENARIOS.find((p) => p.id === 'preset_soz_arts_portfolio')!.plan;
    const sozGaps = analyzeYksGaps(TEMPLATE_SOZ_ARTS_PROFILE, sozPlan);
    expect(sozGaps.some((g) => g.subject.includes('Felsefe Grubu'))).toBe(true);
    expect(sozGaps.some((g) => g.subject.includes('Tarih-1 & Tarih-2'))).toBe(true);
  });

  it('Hazırlık / L9 profili erken yol haritası adımını zaman çizelgesine ekler', () => {
    const prepProfile = { ...DEFAULT_NEUTRAL_PROFILE, currentGrade: 'Prep' as const };
    const { evaluations } = evaluateAllPathways(prepProfile, PRESET_SCENARIOS[0].plan);
    const tl = buildTwoYearTimeline(prepProfile, PRESET_SCENARIOS[0].plan, evaluations);
    expect(tl[0].period).toContain('Hazırlık');
  });

  it('KU Leuven AP’siz YKS + M3/Fizik2/Kimya2 planında Açık kalır ve duyarlılık motoru çalışır', () => {
    const noApPlan = {
      l11MainIds: ['eng_edebiyat_tek', 'math_m3', 'sci_fizik2', 'sci_bio2'],
      l11GroupIds: ['grp_l11_mat_uyg'],
      l12MainIds: ['eng_modern_roman', 'art_resim', 'math_m4', 'sci_kimya2', 'sci_fizik_yks'],
      l12GroupIds: [],
    };
    const ku = evaluateAllPathways(
      { ...TEMPLATE_STEM_PROFILE, l10MainElectiveId: 'sci_kimya2' },
      noApPlan
    ).evaluations.find((e) => e.pathway.id === 'eu_kuleuven_engtech');
    expect(ku?.status).toBe('open');

    const stemPlan = PRESET_SCENARIOS[0].plan;
    const sens = buildPlanSensitivityReport(TEMPLATE_STEM_PROFILE, stemPlan);
    const calcBc = sens.find((r) => r.grade === 'L11' && r.courseId === 'math_ap_calc_bc_l11');
    expect(calcBc?.degraded.some((d) => d.pathwayId === 'eu_twente_eng_design')).toBe(true);
    expect(calcBc?.newRuleErrors.some((e) => e.includes('LAMC'))).toBe(true);
  });

  it('Tersine arama motoru (Alan & Üniversite+Alan) doğru sonuç üretir', () => {
    const medGuide = getFieldQuickGuide('medicine_health', 'ALL');
    expect(medGuide.totalMatchingUniversities).toBeGreaterThan(10);
    expect(medGuide.totalPrograms).toBeGreaterThan(50);

    const imperial = VERIFIED_DOSSIERS_BY_ID['uk_imperial'];
    const impCs = lookupUniversityField(imperial, 'cs_software');
    expect(impCs.matchingPrograms.length).toBeGreaterThan(0);

    const yale = VERIFIED_DOSSIERS_BY_ID['us_yale'];
    const yaleLaw = lookupUniversityField(yale, 'law_ir_politics');
    expect(yaleLaw.isFaz1UnverifiedField).toBe(true);
  });
});
