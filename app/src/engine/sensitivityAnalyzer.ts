import {
  CoursePlan,
  PathwayEvaluation,
  PathwayStatus,
  RegionId,
  StudentProfile,
  ValidationIssue,
} from '../types/domain';
import { RK_COURSES_BY_ID } from '../data/courseCatalog';
import { evaluateAllPathways } from './pathwayEvaluator';
import { validateCoursePlan } from './ruleValidator';

export interface PathwayDelta {
  pathwayId: string;
  university: string;
  region: RegionId;
  country: string;
  fromStatus: PathwayStatus;
  toStatus: PathwayStatus;
  toHeadline: string;
}

export interface SwapImpact {
  toCourseId: string;
  toCourseName: string;
  degraded: PathwayDelta[];
  improved: PathwayDelta[];
  newRuleErrors: string[];
  resolvedRuleErrors: string[];
}

export interface CourseRemovalImpact {
  grade: 'L11' | 'L12';
  courseId: string;
  courseName: string;
  degraded: PathwayDelta[];
  improved: PathwayDelta[];
  newRuleErrors: string[];
  swaps: SwapImpact[];
}

const STATUS_WEIGHT: Record<PathwayStatus, number> = {
  eliminated: 0,
  conditional: 1,
  open: 2,
};

/**
 * Baz değerlendirme listesi ile simülasyon listesi arasındaki statü değişimlerini hesaplar.
 */
export function diffEvaluations(
  base: PathwayEvaluation[],
  next: PathwayEvaluation[]
): { degraded: PathwayDelta[]; improved: PathwayDelta[] } {
  const nextById = new Map<string, PathwayEvaluation>(
    next.map((e) => [e.pathway.id, e])
  );
  const degraded: PathwayDelta[] = [];
  const improved: PathwayDelta[] = [];

  for (const b of base) {
    const n = nextById.get(b.pathway.id);
    if (!n) continue;
    const bw = STATUS_WEIGHT[b.status];
    const nw = STATUS_WEIGHT[n.status];
    if (nw === bw) continue;

    const delta: PathwayDelta = {
      pathwayId: b.pathway.id,
      university: b.pathway.university,
      region: b.pathway.region,
      country: b.pathway.country,
      fromStatus: b.status,
      toStatus: n.status,
      toHeadline: n.headline,
    };
    if (nw < bw) {
      degraded.push(delta);
    } else {
      improved.push(delta);
    }
  }

  return { degraded, improved };
}

function diffErrorIds(
  baseIssues: ValidationIssue[],
  nextIssues: ValidationIssue[]
): { newRuleErrors: string[]; resolvedRuleErrors: string[] } {
  const baseErrors = baseIssues.filter((i) => i.severity === 'error');
  const nextErrors = nextIssues.filter((i) => i.severity === 'error');
  const baseIds = new Set(baseErrors.map((i) => i.id));
  const nextIds = new Set(nextErrors.map((i) => i.id));

  return {
    newRuleErrors: nextErrors.filter((i) => !baseIds.has(i.id)).map((i) => i.title),
    resolvedRuleErrors: baseErrors.filter((i) => !nextIds.has(i.id)).map((i) => i.title),
  };
}

/**
 * Verilen plan üzerinde bir dersi çıkarır veya başka bir dersle tek-ders takası yapar.
 * L11'de AP Calc BC / M3 gibi zorunlu eş-koşullu ders eklenirse 1s Matematik Uygulamaları korunur.
 */
export function applySingleCourseSwap(
  plan: CoursePlan,
  grade: 'L11' | 'L12',
  fromCourseId: string,
  toCourseId?: string
): CoursePlan {
  if (grade === 'L11') {
    const l11MainIds = toCourseId
      ? plan.l11MainIds.map((id) => (id === fromCourseId ? toCourseId : id))
      : plan.l11MainIds.filter((id) => id !== fromCourseId);
    const l11GroupIds = [...plan.l11GroupIds];
    const targetCourse = toCourseId ? RK_COURSES_BY_ID[toCourseId] : undefined;
    if (targetCourse?.requiresCoReqGroupId && !l11GroupIds.includes(targetCourse.requiresCoReqGroupId)) {
      l11GroupIds.push(targetCourse.requiresCoReqGroupId);
    }
    return { ...plan, l11MainIds, l11GroupIds };
  }

  const l12MainIds = toCourseId
    ? plan.l12MainIds.map((id) => (id === fromCourseId ? toCourseId : id))
    : plan.l12MainIds.filter((id) => id !== fromCourseId);
  return { ...plan, l12MainIds };
}

/**
 * Aktif plandaki her L11 ve L12 seçmeli dersi için
 * (1) ders çıkarıldığında, (2) katalogdaki yedek derslerle takas edildiğinde
 * hangi üniversite ve kural durumlarının değiştiğini hesaplar.
 */
export function buildPlanSensitivityReport(
  profile: StudentProfile,
  plan: CoursePlan
): CourseRemovalImpact[] {
  const baseEval = evaluateAllPathways(profile, plan).evaluations;
  const baseIssues = validateCoursePlan(profile, plan);
  const report: CourseRemovalImpact[] = [];

  const processGrade = (grade: 'L11' | 'L12', ids: string[]) => {
    const otherIds = new Set(grade === 'L11' ? plan.l12MainIds : plan.l11MainIds);

    for (const cid of ids) {
      const course = RK_COURSES_BY_ID[cid];
      if (!course) continue;

      // 1. Ders çıkarılırsa
      const removedPlan = applySingleCourseSwap(plan, grade, cid);
      const removedEval = evaluateAllPathways(profile, removedPlan).evaluations;
      const removedIssues = validateCoursePlan(profile, removedPlan);
      const removalDiff = diffEvaluations(baseEval, removedEval);
      const { newRuleErrors } = diffErrorIds(baseIssues, removedIssues);

      // 2. En fazla 2 uygun fallback dersiyle tek-ders takası
      const currentSameGrade = new Set(ids);
      const candidateFallbacks = course.fallbackIds
        .map((fid) => RK_COURSES_BY_ID[fid])
        .filter(
          (fb): fb is NonNullable<typeof fb> =>
            Boolean(fb) &&
            fb.grades.includes(grade) &&
            !currentSameGrade.has(fb.id) &&
            !otherIds.has(fb.id) &&
            profile.l10MainElectiveId !== fb.id
        )
        .slice(0, 2);

      const swaps: SwapImpact[] = candidateFallbacks.map((fb) => {
        const swapPlan = applySingleCourseSwap(plan, grade, cid, fb.id);
        const swapEval = evaluateAllPathways(profile, swapPlan).evaluations;
        const swapIssues = validateCoursePlan(profile, swapPlan);
        const swapDiff = diffEvaluations(baseEval, swapEval);
        const errDiff = diffErrorIds(baseIssues, swapIssues);
        return {
          toCourseId: fb.id,
          toCourseName: fb.name,
          degraded: swapDiff.degraded,
          improved: swapDiff.improved,
          newRuleErrors: errDiff.newRuleErrors,
          resolvedRuleErrors: errDiff.resolvedRuleErrors,
        };
      });

      report.push({
        grade,
        courseId: cid,
        courseName: course.name,
        degraded: removalDiff.degraded,
        improved: removalDiff.improved,
        newRuleErrors,
        swaps,
      });
    }
  };

  processGrade('L11', plan.l11MainIds);
  processGrade('L12', plan.l12MainIds);

  return report;
}
