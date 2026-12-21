import {
  CourseMatchPill,
  EvaluationContext,
  PathwayDefinition,
  RegionId,
  StudentProfile,
} from '../types/domain';

export interface DeclarativeRuleConfig {
  minCoreAp?: number;
  requiresCalcBc?: boolean;
  requiresCalcAny?: boolean;
  requiresBioAndChem?: boolean;
  requiresEconOrStats?: boolean;
  requiresHumanitiesOrWriting?: boolean;
  requiresYks?: boolean;
  minGpa?: number;
  budgetGate?: 'free_or_low' | 'moderate' | 'flexible_top';
}

export interface DeclarativePathwayEntry {
  id: string;
  dossierId?: string;
  region: RegionId;
  country: string;
  university: string;
  program: string;
  qsRankLabel: string;
  qsRankNumeric: number;
  title: string;
  degreeDuration: string;
  tuitionBand: PathwayDefinition['tuitionBand'];
  tuitionLabel: string;
  instructionLanguage: PathwayDefinition['instructionLanguage'];
  relevantTrackIds: string[];
  examplePrograms: string[];
  requiredExams: string[];
  deadlineNote: string;
  sourceNote: string;
  rules: DeclarativeRuleConfig;
  advantages: string[];
  risks: string[];
  bridgeActions: string[];
}

const BUDGET_ORDER: Record<StudentProfile['budget'], number> = {
  tr_only: 0,
  free_or_low: 1,
  moderate: 2,
  flexible_top: 3,
};

/**
 * Tek satır TypeScript kodu yazmadan data/community_pathways.json içindeki
 * bildirimsel kuralları canlı PathwayDefinition nesnelerine dönüştüren saf motor.
 */
export function compileDeclarativePathway(
  entry: DeclarativePathwayEntry
): PathwayDefinition {
  return {
    id: entry.id,
    dossierId: entry.dossierId,
    region: entry.region,
    country: entry.country,
    university: entry.university,
    program: entry.program,
    qsRankLabel: entry.qsRankLabel,
    qsRankNumeric: entry.qsRankNumeric,
    title: entry.title,
    degreeDuration: entry.degreeDuration,
    tuitionBand: entry.tuitionBand,
    tuitionLabel: entry.tuitionLabel,
    instructionLanguage: entry.instructionLanguage,
    relevantTrackIds: entry.relevantTrackIds,
    examplePrograms: entry.examplePrograms,
    requiredExams: entry.requiredExams,
    deadlineNote: entry.deadlineNote,
    sourceNote: entry.sourceNote,
    verificationStatus: entry.dossierId ? 'verified_dossier' : 'community_starter',
    evaluate: (profile, plan, ctx: EvaluationContext) => {
      const r = entry.rules || {};
      const courseMatches: CourseMatchPill[] = [];
      const missingReasons: string[] = [];

      if (r.minCoreAp !== undefined) {
        const met = ctx.totalCoreApByL12 >= r.minCoreAp;
        courseMatches.push({
          label: `En Az ${r.minCoreAp} Çekirdek AP (Sem./Res. hariç)`,
          met,
          required: true,
        });
        if (!met) {
          missingReasons.push(
            `Çekirdek AP sayısı ${ctx.totalCoreApByL12}/${r.minCoreAp} (L12 sonu).`
          );
        }
      }

      if (r.requiresCalcBc) {
        const met = ctx.hasApCalcBcByL12;
        courseMatches.push({ label: 'AP Kalkülüs BC', met, required: true });
        if (!met) missingReasons.push('AP Kalkülüs BC eksik.');
      } else if (r.requiresCalcAny) {
        const met =
          ctx.hasApCalcAbOrBcByL11 ||
          ctx.hasApCalcBcByL12 ||
          plan.l11MainIds.includes('math_m3') ||
          plan.l12MainIds.includes('math_m7');
        courseMatches.push({
          label: 'L11/L12 Matematik (AP Calc / M3 / M7)',
          met,
          required: true,
        });
        if (!met) missingReasons.push('L11/L12 düzenli matematik dersi seçilmedi.');
      }

      if (r.requiresBioAndChem) {
        const hasBio = ctx.hasApBiologyByL12 || !ctx.yksBioGap;
        const hasChem = ctx.hasApChemistry || !ctx.yksChemGap;
        courseMatches.push({ label: 'Biyoloji (AP / Biyo 2)', met: hasBio, required: true });
        courseMatches.push({ label: 'Kimya (AP / Kimya 2)', met: hasChem, required: true });
        if (!hasBio) missingReasons.push('Biyoloji (AP Biyoloji veya Biyoloji 2/YKS) eksik.');
        if (!hasChem) missingReasons.push('Kimya (AP Kimya veya Kimya 2/YKS) eksik.');
      }

      if (r.requiresEconOrStats) {
        const met =
          ctx.hasApEcon ||
          ctx.hasApStats ||
          plan.l11MainIds.includes('soc_ekonomi') ||
          plan.l12MainIds.includes('soc_ekonomi') ||
          plan.l11MainIds.includes('soc_ap_biz_fin') ||
          plan.l12MainIds.includes('soc_ap_biz_fin');
        courseMatches.push({
          label: 'Ekonomi / İstatistik / Finans Dersi',
          met,
          required: false,
        });
        if (!met) {
          missingReasons.push('Ekonomi veya İstatistik dersi eklenmesi profili güçlendirir.');
        }
      }

      if (r.requiresHumanitiesOrWriting) {
        const met =
          ctx.hasApEngLangOrLit ||
          ctx.hasApHistory ||
          ctx.hasApCapstone ||
          plan.l11MainIds.includes('soc_cagdas_tarih') ||
          plan.l12MainIds.includes('soc_cagdas_tarih') ||
          plan.l11MainIds.includes('soc_sosyoloji') ||
          plan.l12MainIds.includes('soc_sosyoloji');
        courseMatches.push({
          label: 'Analitik Yazma / Tarih / Sosyal AP',
          met,
          required: false,
        });
        if (!met) {
          missingReasons.push('Analitik yazma veya sosyal bilimler AP dersi eklenmesi önerilir.');
        }
      }

      if (r.requiresYks) {
        const met = profile.regionPriorities.TR !== 'excluded';
        courseMatches.push({ label: 'YKS Katılımı (TR/İtalya)', met, required: true });
        if (!met) missingReasons.push('Adım 2’de Türkiye kapsam dışı; ancak bu yol YKS ister.');
      }

      if (r.minGpa !== undefined) {
        const met = profile.gpa >= r.minGpa;
        courseMatches.push({ label: `GPA ≥ ${r.minGpa}`, met, required: false });
        if (!met) missingReasons.push(`Mevcut GPA (${profile.gpa}) önerilen eşik (${r.minGpa}) altında.`);
      }

      // 1. Bölge elemesi
      if (profile.regionPriorities[entry.region] === 'excluded') {
        return {
          status: 'eliminated',
          headline: `${entry.region} bölgesi kapsam dışı bırakıldı`,
          courseMatches,
          reasons: [`Adım 2’de ${entry.region} bölgesi kapsam dışı seçildi.`],
          advantages: [],
          risks: [],
          bridgeActions: [],
          eliminatedAtStep: 2,
        };
      }

      // 2. Bütçe / kapsam uyarısı (elendi yerine bilgilendirici şartlı, US Need-Blind hariç)
      if (
        r.budgetGate &&
        profile.citizenship !== 'TR_EU' &&
        BUDGET_ORDER[profile.budget] < BUDGET_ORDER[r.budgetGate] &&
        entry.tuitionBand !== 'high_need_blind'
      ) {
        return {
          status: 'eliminated',
          headline: 'Seçili harç / kapsam bandının üzerinde',
          courseMatches,
          reasons: [
            `Bu yol için Adım 1'de en az "${r.budgetGate}" düzeyi gerekir; ancak burs imkânlarını resmi sayfadan kontrol edebilirsiniz.`,
          ],
          advantages: entry.advantages,
          risks: entry.risks,
          bridgeActions: entry.bridgeActions,
          eliminatedAtStep: 1,
        };
      }

      const requiredUnmet = courseMatches.some((m) => m.required && !m.met);
      if (requiredUnmet || missingReasons.length > 0) {
        return {
          status: 'conditional',
          headline: requiredUnmet
            ? `Şartlı — Zorunlu Önkoşul Eksik (${missingReasons[0] ?? 'kontrol ediniz'})`
            : `Açık / Geliştirilebilir — ${missingReasons[0] ?? 'Ek ders önerilir'}`,
          courseMatches,
          reasons: missingReasons,
          advantages: entry.advantages,
          risks: entry.risks,
          bridgeActions: entry.bridgeActions,
        };
      }

      return {
        status: 'open',
        headline: 'Açık — Topluluk Başlangıç Kartı (Güncel Resmi Şartları Teyit Ediniz)',
        courseMatches,
        reasons: ['Seçili dersler ve profil bu alanın temel giriş koşullarını karşılıyor.'],
        advantages: entry.advantages,
        risks: entry.risks,
        bridgeActions: entry.bridgeActions,
      };
    },
  };
}
