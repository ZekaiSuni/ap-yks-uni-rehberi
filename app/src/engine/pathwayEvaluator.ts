import {
  CoursePlan,
  EvaluationContext,
  PathwayEvaluation,
  StudentProfile,
} from '../types/domain';
import { RK_COURSES_BY_ID } from '../data/courseCatalog';
import { PATHWAYS } from '../data/pathways';
import { COMMUNITY_PATHWAYS } from '../data/communityPathways.generated';

export const ALL_PATHWAYS = [...PATHWAYS, ...COMMUNITY_PATHWAYS];

export function buildEvaluationContext(
  profile: StudentProfile,
  plan: CoursePlan
): EvaluationContext {
  const l10Course = RK_COURSES_BY_ID[profile.l10MainElectiveId];
  const l11Courses = plan.l11MainIds.map((id) => RK_COURSES_BY_ID[id]).filter(Boolean);
  const l12Courses = plan.l12MainIds.map((id) => RK_COURSES_BY_ID[id]).filter(Boolean);

  // L10 çekirdek AP sınavları (AP Seminer kesinlikle çekirdek AP sayılmaz!)
  const l10CoreApIds: string[] = [];
  if (l10Course && l10Course.countsAsCoreApUkNl) {
    l10CoreApIds.push(...l10Course.apExams);
  }

  const l11CoreApExams = Array.from(
    new Set(
      l11Courses
        .filter((c) => c.countsAsCoreApUkNl)
        .flatMap((c) => c.apExams)
    )
  );

  const l12CoreApExams = Array.from(
    new Set(
      l12Courses
        .filter((c) => c.countsAsCoreApUkNl)
        .flatMap((c) => c.apExams)
    )
  );

  const coreByL11 = new Set([...l10CoreApIds, ...l11CoreApExams]);
  const coreByL12 = new Set([...coreByL11, ...l12CoreApExams]);

  const allL11L12Ids = new Set([...plan.l11MainIds, ...plan.l12MainIds]);
  const allL10L11L12Ids = new Set([profile.l10MainElectiveId, ...allL11L12Ids]);

  const hasApCalcBcByL11 = plan.l11MainIds.includes('math_ap_calc_bc_l11');
  const hasApCalcBcByL12 =
    hasApCalcBcByL11 || plan.l12MainIds.includes('math_ap_calc_bc_l12');
  const hasApCalcAbOrBcByL11 =
    hasApCalcBcByL11 || plan.l11MainIds.includes('math_ap_calc_ab');

  const hasApPhysicsCByL11 =
    plan.l11MainIds.includes('sci_ap_fizik_c_mech') ||
    plan.l11MainIds.includes('sci_ap_fizik_c_em');
  const hasApPhysicsCByL12 =
    hasApPhysicsCByL11 ||
    plan.l12MainIds.includes('sci_ap_fizik_c_mech') ||
    plan.l12MainIds.includes('sci_ap_fizik_c_em');

  const hasAnyPhysicsL11L12 =
    hasApPhysicsCByL12 ||
    allL11L12Ids.has('sci_fizik2') ||
    allL11L12Ids.has('sci_fizik_yks') ||
    allL11L12Ids.has('sci_fizik3');

  const hasApChemistry = allL10L11L12Ids.has('sci_ap_kimya');

  const hasApBiologyByL11 =
    profile.l10MainElectiveId === 'sci_ap_bio' || plan.l11MainIds.includes('sci_ap_bio');
  const hasApBiologyByL12 = hasApBiologyByL11 || plan.l12MainIds.includes('sci_ap_bio');

  const hasApCsAByL11 = plan.l11MainIds.includes('cs_ap_csa');
  const hasApCsAByL12 = hasApCsAByL11 || plan.l12MainIds.includes('cs_ap_csa');

  const hasLamcL12 = plan.l12MainIds.includes('math_lamc');
  const hasApCapstone = profile.tookApSeminarL10 && allL11L12Ids.has('eng_ap_research');

  const hasProjectOrDesignL11L12 =
    allL11L12Ids.has('sci_biyotasarim') ||
    allL11L12Ids.has('sci_mol_bio') ||
    allL11L12Ids.has('sci_elektronik');

  const hasArtPortfolioL11L12 =
    allL11L12Ids.has('art_ap_cizim') ||
    allL11L12Ids.has('art_ap_3d') ||
    allL11L12Ids.has('art_ap_2d') ||
    allL11L12Ids.has('art_resim') ||
    allL11L12Ids.has('art_seramik');

  // EA / SÖZ / Tıp genişletilmiş bayraklar
  const hasApEcon = allL10L11L12Ids.has('soc_ap_econ');
  const hasApStats = allL11L12Ids.has('math_ap_stats');
  const hasApPsych = allL10L11L12Ids.has('soc_ap_psych');
  const hasApHistory =
    allL10L11L12Ids.has('soc_ap_euro') ||
    allL10L11L12Ids.has('soc_ap_world') ||
    allL10L11L12Ids.has('soc_ap_comp_gov');
  const hasApEngLangOrLit =
    allL11L12Ids.has('eng_ap_lang') || allL11L12Ids.has('eng_ap_lit');
  const hasFullYksLit = allL11L12Ids.has('tde_yks');
  const hasFullYksSocial =
    allL11L12Ids.has('soc_cagdas_tarih') || allL11L12Ids.has('soc_cbs');

  // YKS Konu Açıkları
  const hasFullYksPhysics = allL11L12Ids.has('sci_fizik2') || allL11L12Ids.has('sci_fizik_yks');
  const hasFullYksChem =
    profile.l10MainElectiveId === 'sci_kimya2' ||
    allL11L12Ids.has('sci_kimya2') ||
    allL11L12Ids.has('sci_kimya_yks');
  const hasFullYksBio =
    profile.l10MainElectiveId === 'sci_bio2' ||
    allL11L12Ids.has('sci_bio2') ||
    allL11L12Ids.has('sci_bio_yks');
  const hasFullYksGeo = plan.l11MainIds.includes('math_m3') || plan.l12MainIds.includes('math_m4');

  const hasL12YksBridge =
    plan.l12MainIds.includes('sci_fizik_yks') ||
    plan.l12MainIds.includes('sci_kimya_yks') ||
    plan.l12MainIds.includes('sci_bio_yks') ||
    plan.l12MainIds.includes('math_m4') ||
    plan.l12MainIds.includes('math_m7') ||
    plan.l12MainIds.includes('tde_yks');

  return {
    l10CoreApIds,
    l11CoreApExams,
    l12CoreApExams,
    totalCoreApByL11: coreByL11.size,
    totalCoreApByL12: coreByL12.size,
    hasApCalcBcByL11,
    hasApCalcBcByL12,
    hasApCalcAbOrBcByL11,
    hasApPhysicsCByL11,
    hasApPhysicsCByL12,
    hasAnyPhysicsL11L12,
    hasApChemistry,
    hasApBiologyByL11,
    hasApBiologyByL12,
    hasApCsAByL11,
    hasApCsAByL12,
    hasLamcL12,
    hasApCapstone,
    hasProjectOrDesignL11L12,
    hasArtPortfolioL11L12,
    hasApEcon,
    hasApStats,
    hasApPsych,
    hasApHistory,
    hasApEngLangOrLit,
    hasFullYksLit,
    hasFullYksSocial,
    yksPhysicsGap: !hasFullYksPhysics,
    yksChemGap: !hasFullYksChem,
    yksBioGap: !hasFullYksBio,
    yksGeoGap: !hasFullYksGeo,
    hasL12YksBridge,
  };
}

export function evaluateAllPathways(
  profile: StudentProfile,
  plan: CoursePlan
): { ctx: EvaluationContext; evaluations: PathwayEvaluation[] } {
  const ctx = buildEvaluationContext(profile, plan);
  const evaluations: PathwayEvaluation[] = ALL_PATHWAYS.map((pathway) => {
    const base = pathway.evaluate(profile, plan, ctx);
    if (profile.budget === 'tr_only' && pathway.region !== 'TR') {
      return {
        pathway,
        ...base,
        status: 'eliminated',
        eliminatedAtStep: 1,
        headline: 'Yalnızca Türkiye (YKS) Tercihi — Yurtdışı Kapsam Dışı',
        reasons: [
          'Adım 1’de "Yalnızca Türkiye / YKS Odaklı" tercihi seçildiği için yurtdışı programlar kapsam dışı bırakıldı.',
        ],
        bridgeActions: [
          'Yurtdışı seçeneklerini de değerlendirmek isterseniz Adım 1’de eğitim kapsamını güncelleyebilirsiniz.',
        ],
      };
    }
    return {
      pathway,
      ...base,
    };
  });

  // Öğrencinin seçtiği alanlarla (selectedTrackIds) örtüşen yolları her durum grubunda öne al
  const selectedSet = new Set(profile.selectedTrackIds);
  const trackOverlap = (ev: PathwayEvaluation) =>
    ev.pathway.relevantTrackIds.reduce((acc, tid) => acc + (selectedSet.has(tid) ? 1 : 0), 0);
  const statusRank: Record<PathwayEvaluation['status'], number> = {
    open: 0,
    conditional: 1,
    eliminated: 2,
  };
  evaluations.sort((a, b) => {
    const sDiff = statusRank[a.status] - statusRank[b.status];
    if (sDiff !== 0) return sDiff;
    const oDiff = trackOverlap(b) - trackOverlap(a);
    if (oDiff !== 0) return oDiff;
    return a.pathway.qsRankNumeric - b.pathway.qsRankNumeric;
  });

  return { ctx, evaluations };
}
