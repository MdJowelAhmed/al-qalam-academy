import { gradeBands } from "@/config/certificate.config";
import { formatScore } from "@/lib/certificates/grading";
import { cn } from "@/lib/utils";
import type { CertificateExamScore, CertificateResult } from "@/types/content";

interface TranscriptTableProps {
  exams: Pick<CertificateExamScore, "examKey" | "examLabel" | "score" | "maxScore">[];
  result: CertificateResult;
  /** "print" uses the fixed pt type scale; "screen" uses the site typography. */
  variant?: "screen" | "print";
  className?: string;
}

export function TranscriptTable({
  exams,
  result,
  variant = "screen",
  className,
}: TranscriptTableProps) {
  const text = variant === "print" ? "certificate-body" : "typography-small";
  const small = variant === "print" ? "certificate-small" : "typography-caption";

  return (
    <div className={cn("overflow-hidden rounded-md border border-border", className)}>
      <table className={cn("w-full border-collapse", text)}>
        <caption className="sr-only">Five-exam score breakdown</caption>
        <thead className="bg-primary text-primary-foreground">
          <tr>
            <th scope="col" className={cn("px-3 py-2 text-left font-semibold", small)}>#</th>
            <th scope="col" className={cn("px-3 py-2 text-left font-semibold", small)}>Examination</th>
            <th scope="col" className={cn("px-3 py-2 text-right font-semibold", small)}>Score</th>
            <th scope="col" className={cn("px-3 py-2 text-right font-semibold", small)}>Out of</th>
            <th scope="col" className={cn("px-3 py-2 text-right font-semibold", small)}>%</th>
          </tr>
        </thead>
        <tbody>
          {exams.map((exam, index) => {
            const pct = exam.maxScore > 0 ? (exam.score / exam.maxScore) * 100 : 0;
            return (
              <tr key={exam.examKey} className="border-t border-border odd:bg-card even:bg-muted/40">
                <td className="px-3 py-2 text-muted-foreground">{index + 1}</td>
                <td className="px-3 py-2 font-medium text-foreground">{exam.examLabel}</td>
                <td className="px-3 py-2 text-right font-semibold text-foreground tabular-nums">
                  {Number.isFinite(exam.score) ? formatScore(exam.score) : "—"}
                </td>
                <td className="px-3 py-2 text-right text-muted-foreground tabular-nums">
                  {formatScore(exam.maxScore)}
                </td>
                <td className="px-3 py-2 text-right text-muted-foreground tabular-nums">
                  {Number.isFinite(pct) ? pct.toFixed(1) : "—"}
                </td>
              </tr>
            );
          })}
        </tbody>
        <tfoot>
          <tr className="border-t-2 border-primary bg-primary/5">
            <th scope="row" colSpan={2} className="px-3 py-2 text-left font-semibold text-foreground">
              Total — Grade {result.grade} ({result.gradeLabel})
            </th>
            <td className="px-3 py-2 text-right font-bold text-primary tabular-nums">
              {formatScore(result.totalObtained)}
            </td>
            <td className="px-3 py-2 text-right text-muted-foreground tabular-nums">
              {formatScore(result.totalMax)}
            </td>
            <td className="px-3 py-2 text-right font-bold text-primary tabular-nums">
              {result.percentage.toFixed(1)}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}

export function GradeScaleLegend({ variant = "screen" }: { variant?: "screen" | "print" }) {
  const small = variant === "print" ? "certificate-small" : "typography-caption";
  return (
    <ul className={cn("flex flex-wrap gap-x-4 gap-y-1 text-muted-foreground", small)}>
      {gradeBands.map((band, index) => {
        const upper = index === 0 ? null : gradeBands[index - 1].minPercentage;
        const range =
          upper === null
            ? `${band.minPercentage}%+`
            : band.minPercentage === 0
              ? `< ${upper}%`
              : `${band.minPercentage}–${(upper - 0.1).toFixed(1)}%`;
        return (
          <li key={band.grade}>
            <span className="font-semibold text-foreground">{band.grade}</span> {range} · {band.label}
          </li>
        );
      })}
    </ul>
  );
}
