import type { CertificateResult } from "@/types/content";

/**
 * Pure grading utilities — safe for both server and client (live preview).
 * Overall Grade is the average of the 5 exam scores rounded to the nearest 0.5
 * (e.g. 6, 6.5, 7, 7.5, 8 on the 9.0 scale).
 */

interface ScoreLike {
  score: number;
  maxScore: number;
}

function roundTo(value: number, decimals: number): number {
  const factor = 10 ** decimals;
  return Math.round(value * factor) / factor;
}

export function roundToHalfBand(value: number): number {
  if (!Number.isFinite(value) || value <= 0) return 0;
  return Math.round(value * 2) / 2;
}

export function formatScore(value: number): string {
  if (!Number.isFinite(value)) return "—";
  return Number.isInteger(value) ? value.toFixed(0) : value.toFixed(1);
}

export function calculateCertificateResult(
  exams: ScoreLike[]
): CertificateResult {
  const totalObtained = roundTo(
    exams.reduce(
      (sum, exam) => sum + (Number.isFinite(exam.score) ? exam.score : 0),
      0
    ),
    2
  );
  const totalMax = roundTo(
    exams.reduce((sum, exam) => sum + exam.maxScore, 0),
    2
  );
  const percentage =
    totalMax > 0 ? roundTo((totalObtained / totalMax) * 100, 2) : 0;

  const average = exams.length > 0 ? totalObtained / exams.length : 0;
  const overallBand = roundToHalfBand(average);
  const grade = formatScore(overallBand);
  const isPass = overallBand >= 4.5;

  return {
    overallBand,
    totalObtained,
    totalMax,
    percentage,
    grade,
    gradeLabel: isPass ? "Passed" : "Needs Review",
    isPass,
  };
}
