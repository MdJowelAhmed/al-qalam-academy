import { BookOpenCheck, QrCode } from "lucide-react";
import { certificateConfig } from "@/config/certificate.config";
import { formatScore } from "@/lib/certificates/grading";
import { cn, formatDisplayDate } from "@/lib/utils";
import type {
  CertificateExamScore,
  CertificateResult,
  CertificateStatus,
} from "@/types/content";

/**
 * Print-ready A4 Portrait Al Qalam English Academy Report Form Certificate.
 * Uses centralized CSS custom properties in `src/app/globals.css` (`--cert-*`).
 */

export type CertificateDisplayStatus = CertificateStatus | "PREVIEW";

export interface CertificateDocumentData {
  certCode: string;
  studentName: string;
  fatherName: string;
  dateOfBirth: string;
  issueDate: string;
  examinerRemarks: string;
  status: CertificateDisplayStatus;
  exams: Pick<CertificateExamScore, "examKey" | "examLabel" | "score" | "maxScore">[];
  result: CertificateResult;
}

interface SheetProps {
  data: CertificateDocumentData;
  qrSvg?: string;
  className?: string;
}

function StatusWatermark({ status }: { status: CertificateDisplayStatus }) {
  if (status === "ACTIVE") return null;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
    >
      <span
        className={cn(
          "certificate-watermark -rotate-12 uppercase",
          status === "REVOKED" ? "text-destructive/15" : "text-muted-foreground/10"
        )}
      >
        {status === "REVOKED" ? "Revoked" : "Preview"}
      </span>
    </div>
  );
}

function QrBlock({ qrSvg, certCode }: { qrSvg?: string; certCode: string }) {
  return (
    <div className="flex items-end">
      {qrSvg ? (
        <div
          className="certificate-qr shrink-0 rounded-xs border certificate-border-color bg-card p-1 text-foreground"
          role="img"
          aria-label={`QR code for certificate ${certCode}`}
          dangerouslySetInnerHTML={{ __html: qrSvg }}
        />
      ) : (
        <div className="certificate-qr flex shrink-0 flex-col items-center justify-center gap-1 rounded-xs border border-dashed certificate-border-color text-muted-foreground">
          <QrCode className="size-8" aria-hidden="true" />
          <span className="certificate-small">On issue</span>
        </div>
      )}
    </div>
  );
}

export function CertificateFront({ data, qrSvg, className }: SheetProps) {
  const { result } = data;

  return (
    <article
      className={cn("certificate-sheet", className)}
      aria-label="Al Qalam English Academy Certificate"
    >
      <div className="certificate-frame flex flex-col justify-between">
        <div className="certificate-ornate-inner" aria-hidden="true" />
        <StatusWatermark status={data.status} />

        {/* Top Content Block */}
        <div className="relative z-0 space-y-5">
          {/* Header Row: Emblem + Academy Identity + Right Olive Report Box */}
          <header className="flex items-start justify-between gap-4 pt-1">
            <div className="flex items-start gap-3.5">
              <div className="flex size-16 shrink-0 items-center justify-center rounded-xl border certificate-border-color certificate-olive-bg shadow-xs">
                <BookOpenCheck className="size-9" aria-hidden="true" />
              </div>
              <div className="space-y-0.5">
                <div className="certificate-title certificate-olive-text">
                  {certificateConfig.academyBrandMain}
                </div>
                <div className="certificate-subtitle certificate-olive-text">
                  {certificateConfig.academyBrandSub}
                </div>
                <div className="certificate-serif italic text-foreground/85 pt-0.5">
                  {certificateConfig.academyTagline}
                </div>
                <div className="certificate-small italic text-muted-foreground leading-tight pt-0.5">
                  {certificateConfig.academyAddressLines.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                  <div>Phone: {certificateConfig.academyPhone}</div>
                </div>
              </div>
            </div>

            <div className="certificate-olive-bg shrink-0 px-5 py-3.5 text-right shadow-xs">
              <div className="certificate-body font-semibold tracking-wide">
                {certificateConfig.reportBoxLine1}
              </div>
              <div className="certificate-body font-semibold tracking-wide">
                {certificateConfig.reportBoxLine2}
              </div>
            </div>
          </header>

          {/* Meta Bar: Certificate No & Date of Test */}
          <div className="flex items-center justify-between border-y certificate-border-color certificate-tint-bg px-3 py-2 certificate-serif italic">
            <div>
              Certificate No:{" "}
              <span className="font-semibold not-italic font-mono">
                {data.certCode}
              </span>
            </div>
            <div>
              Date of Test:{" "}
              <span className="font-semibold">
                {formatDisplayDate(data.issueDate)}
              </span>
            </div>
          </div>

          {/* Section 1: CANDIDATE DETAILS */}
          <section className="space-y-3">
            <div className="certificate-section-bar">Candidate Details</div>
            <dl className="grid grid-cols-12 gap-y-2 px-3 certificate-serif">
              <dt className="col-span-4 italic text-foreground/85">
                Candidate Name:
              </dt>
              <dd className="col-span-8 font-bold text-foreground">
                {data.studentName || "Candidate Name"}
              </dd>

              <dt className="col-span-4 italic text-foreground/85">
                Father&apos;s Name:
              </dt>
              <dd className="col-span-8 font-bold text-foreground">
                {data.fatherName || "Father's Name"}
              </dd>

              <dt className="col-span-4 italic text-foreground/85">
                Date of Birth:
              </dt>
              <dd className="col-span-8 font-bold text-foreground">
                {data.dateOfBirth ? formatDisplayDate(data.dateOfBirth) : "—"}
              </dd>
            </dl>
          </section>

          {/* Section 2: ASSESSMENT CRITERIA BREAKDOWN */}
          <section className="space-y-3">
            <div className="certificate-section-bar">
              Assessment Criteria Breakdown
            </div>

            <div className="overflow-hidden border certificate-border-color">
              <table className="w-full border-collapse certificate-serif">
                <thead>
                  <tr className="certificate-olive-bg">
                    <th
                      scope="col"
                      className="px-4 py-2 text-left font-normal italic"
                    >
                      Assessment Criteria
                    </th>
                    <th
                      scope="col"
                      className="w-48 px-4 py-2 text-center font-normal italic"
                    >
                      Band Score (Out of 9.0)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.exams.map((exam) => (
                    <tr
                      key={exam.examKey}
                      className="border-t certificate-border-color odd:bg-card/55 even:certificate-tint-bg"
                    >
                      <td className="px-4 py-2 italic text-foreground">
                        {exam.examLabel}
                      </td>
                      <td className="px-4 py-2 text-center font-semibold text-foreground tabular-nums">
                        {Number.isFinite(exam.score)
                          ? exam.score.toFixed(1)
                          : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* OVERALL BAND SCORE BOX */}
            <div className="flex items-center justify-between border certificate-border-color bg-card/50 px-4 py-2.5">
              <div className="certificate-subtitle uppercase tracking-wide text-foreground">
                Overall Band Score
              </div>
              <div className="certificate-olive-bg min-w-36 px-6 py-2 text-center">
                <span className="certificate-stat tabular-nums">
                  {formatScore(result.overallBand)}
                </span>
              </div>
            </div>
          </section>

          {/* Section 3: EXAMINER'S REMARKS */}
          <section className="space-y-2.5">
            <div className="certificate-section-bar">Examiner&apos;s Remarks</div>
            <div className="border certificate-border-color bg-card/45 px-4 py-3 certificate-serif italic text-foreground/90">
              &ldquo;
              {data.examinerRemarks?.trim() || certificateConfig.defaultRemarks}
              &rdquo;
            </div>
          </section>
        </div>

        {/* Footer: Clean QR Code (left) + Authorized Signature (right) + Fine Note */}
        <footer className="relative z-0 space-y-3 pt-4">
          <div className="flex items-end justify-between gap-6">
            <QrBlock qrSvg={qrSvg} certCode={data.certCode} />

            <div className="w-60 text-center">
              <div
                className="h-12 border-b certificate-border-color"
                aria-hidden="true"
              />
              <div className="certificate-body pt-1 font-bold text-foreground">
                Authorized by:
              </div>
              <div className="certificate-small text-foreground/85">
                {certificateConfig.authorizedByTitle}
              </div>
            </div>
          </div>

          <p className="border-t certificate-border-color pt-2 text-center certificate-small italic text-muted-foreground">
            {certificateConfig.footerNote}
          </p>
        </footer>
      </div>
    </article>
  );
}
