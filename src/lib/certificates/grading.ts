import { gradeBands, type GradeBand } from "@/config/certificate.config";
import type { CertificateResult } from "@/types/content";

/**
 * Pure grading utilities — safe for both server and client (live preview).
 */

interface ScoreLike {
  score: number;
  maxScore: number;
}

function roundTo(value: number, decimals: number): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

export function getGradeBand(percentage: number): GradeBand {
  return (
    gradeBands.find((band) => percentage >= band.minPercentage) ??
    gradeBands[gradeBands.length - 1]
  );
}

export function calculateCertificateResult(
  exams: ScoreLike[]
): CertificateResult {
  const totalObtained = roundTo(
    exams.reduce((sum, exam) => sum + (Number.isFinite(exam.score) ? exam.score : 0), 0),
    2
  );
  const totalMax = roundTo(
    exams.reduce((sum, exam) => sum + exam.maxScore, 0),
    2
  );
  const percentage =
    totalMax > 0 ? roundTo((totalObtained / totalMax) * 100, 2) : 0;
  const band = getGradeBand(percentage);

  return {
    totalObtained,
    totalMax,
    percentage,
    grade: band.grade,
    gradeLabel: band.label,
    isPass: band.isPass,
  };
}

export function formatScore(value: number): string {
  return Number.isInteger(value) ? value.toFixed(0) : value.toFixed(1);
}
