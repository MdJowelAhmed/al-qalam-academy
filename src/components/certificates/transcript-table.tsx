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
          </tr>
        </thead>
        <tbody>
          {exams.map((exam, index) => (
            <tr key={exam.examKey} className="border-t border-border odd:bg-card even:bg-muted/40">
              <td className="px-3 py-2 text-muted-foreground">{index + 1}</td>
              <td className="px-3 py-2 font-medium text-foreground">{exam.examLabel}</td>
              <td className="px-3 py-2 text-right font-semibold text-foreground tabular-nums">
                {Number.isFinite(exam.score) ? formatScore(exam.score) : "—"}
              </td>
              <td className="px-3 py-2 text-right text-muted-foreground tabular-nums">
                {formatScore(exam.maxScore)}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="border-t-2 border-primary bg-primary/5">
            <th scope="row" colSpan={2} className="px-3 py-2.5 text-left font-semibold text-foreground">
              Overall Grade
            </th>
            <td colSpan={2} className="px-3 py-2.5 text-right font-bold text-primary tabular-nums">
              {result.grade}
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
    <p className={cn("text-muted-foreground", small)}>
      Overall Grade is calculated from the 5 examinations on a 9.0 scale (rounded to the nearest 0.5, e.g. 6, 6.5, 7, 7.5).
    </p>
  );
}
