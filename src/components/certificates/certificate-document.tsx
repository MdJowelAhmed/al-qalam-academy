import { QrCode } from "lucide-react";
import { certificateConfig } from "@/config/certificate.config";
import { certFontVariablesClassName } from "@/config/typography.config";
import { formatScore } from "@/lib/certificates/grading";
import { cn, formatDisplayDate } from "@/lib/utils";
import type {
  CertificateExamScore,
  CertificateResult,
  CertificateStatus,
} from "@/types/content";
import {
  AuthorizedSignatureFlourish,
  CertificateGuillocheBackground,
  CertificateOrnateBorder,
} from "./certificate-ornaments";

/**
 * Print-ready A4 Portrait Al Qalam English Academy Report Form Certificate.
 * Matches the reference parchment, braided border, typography, and section rhythm.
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
  exams: Pick<
    CertificateExamScore,
    "examKey" | "examLabel" | "score" | "maxScore"
  >[];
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
      className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
    >
      <span
        className={cn(
          "certificate-watermark -rotate-12 uppercase",
          status === "REVOKED"
            ? "text-destructive/15"
            : "text-muted-foreground/10"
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
          className="certificate-qr shrink-0 border certificate-border-color bg-card p-1 text-foreground"
          role="img"
          aria-label={`QR code for certificate ${certCode}`}
          dangerouslySetInnerHTML={{ __html: qrSvg }}
        />
      ) : (
        <div className="certificate-qr flex shrink-0 flex-col items-center justify-center gap-1 border border-dashed certificate-border-color text-muted-foreground">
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
      className={cn("certificate-sheet", certFontVariablesClassName, className)}
      aria-label="Al Qalam English Academy Certificate"
    >
      {/* Full-sheet Guilloché Texture + Braided Ornamental Border */}
      <CertificateGuillocheBackground />
      <CertificateOrnateBorder />
      <StatusWatermark status={data.status} />

      {/* Main Content Area inside the Ornate Frame */}
      <div className="certificate-frame relative z-10 flex flex-col justify-between">
        <div className="space-y-3">
          {/* Header: Al Qalam Open-Book Emblem + Academy Identity + Dark Olive Report Box */}
          <header className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <div className="pt-0.5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/al-qalam-logo.png"
                  alt="Al Qalam English Academy Logo"
                  className="h-16 w-20 shrink-0 object-contain"
                />
              </div>
              <div className="space-y-0.5">
                <div className="certificate-title certificate-olive-text">
                  {certificateConfig.academyBrandMain}
                </div>
                <div className="certificate-subtitle certificate-olive-text">
                  {certificateConfig.academyBrandSub}
                </div>
                <div className="certificate-serif whitespace-nowrap italic text-foreground/90 pt-0.5">
                  {certificateConfig.academyTagline}
                </div>
                <div className="certificate-serif-sm italic text-foreground/75 leading-snug pt-0.5">
                  {certificateConfig.academyAddressLines.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                  <div>Phone: {certificateConfig.academyPhone}</div>
                </div>
              </div>
            </div>

            <div className="certificate-olive-bg certificate-report-box mt-1 shrink-0 px-5 py-3 text-right">
              <div className="whitespace-nowrap">
                {certificateConfig.reportBoxLine1}
              </div>
              <div className="whitespace-nowrap">
                {certificateConfig.reportBoxLine2}
              </div>
            </div>
          </header>

          {/* Meta Bar: Certificate No & Date of Test */}
          <div className="flex items-center justify-between gap-4 border-y certificate-border-color certificate-tint-bg px-3 py-1.5 certificate-serif italic text-foreground">
            <div className="whitespace-nowrap">
              Certificate No:{" "}
              <span className="font-normal">{data.certCode}</span>
            </div>
            <div className="whitespace-nowrap">
              Date of Test:{" "}
              <span className="font-normal">
                {formatDisplayDate(data.issueDate)}
              </span>
            </div>
          </div>

          {/* Section 1: CANDIDATE DETAILS */}
          <section className="space-y-2">
            <div className="certificate-section-bar">Candidate Details</div>
            <dl className="grid grid-cols-12 gap-y-1.5 px-4 certificate-serif">
              <dt className="col-span-4 italic text-foreground/90">
                Candidate Name:
              </dt>
              <dd className="col-span-8 font-bold text-foreground">
                {data.studentName || "Candidate Name"}
              </dd>

              <dt className="col-span-4 italic text-foreground/90">
                Father&apos;s Name:
              </dt>
              <dd className="col-span-8 font-bold text-foreground">
                {data.fatherName || "Father's Name"}
              </dd>

              <dt className="col-span-4 italic text-foreground/90">
                Date of Birth:
              </dt>
              <dd className="col-span-8 font-bold text-foreground">
                {data.dateOfBirth ? formatDisplayDate(data.dateOfBirth) : "—"}
              </dd>
            </dl>
          </section>

          {/* Section 2: ASSESSMENT CRITERIA BREAKDOWN */}
          <section className="space-y-2">
            <div className="certificate-section-bar">
              Assessment Criteria Breakdown
            </div>

            <div className="overflow-hidden border certificate-border-color">
              <table className="w-full border-collapse certificate-serif">
                <thead>
                  <tr className="certificate-olive-bg">
                    <th
                      scope="col"
                      className="px-4 py-1.5 text-left font-normal italic"
                    >
                      Assessment Criteria
                    </th>
                    <th
                      scope="col"
                      className="w-56 whitespace-nowrap px-4 py-1.5 text-center font-normal italic"
                    >
                      Band Score (Out of 9.0)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {data.exams.map((exam) => (
                    <tr
                      key={exam.examKey}
                      className="border-t certificate-border-color"
                    >
                      <td className="px-4 py-1.5 italic text-foreground">
                        {exam.examLabel}
                      </td>
                      <td className="px-4 py-1.5 text-center font-bold text-foreground tabular-nums">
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
            <div className="flex items-center justify-between border certificate-border-color px-4 py-2">
              <div className="certificate-overall-label text-foreground">
                Overall Band Score
              </div>
              <div className="certificate-olive-bg min-w-36 px-7 py-1.5 text-center">
                <span className="certificate-stat tabular-nums">
                  {formatScore(result.overallBand)}
                </span>
              </div>
            </div>
          </section>

          {/* Section 3: EXAMINER'S REMARKS */}
          <section className="space-y-2">
            <div className="certificate-section-bar">Examiner&apos;s Remarks</div>
            <div className="border certificate-border-color certificate-tint-bg px-4 py-2.5 certificate-serif italic text-foreground/90">
              &ldquo;
              {data.examinerRemarks?.trim() || certificateConfig.defaultRemarks}
              &rdquo;
            </div>
          </section>
        </div>

        {/* Footer: Clean Scannable QR Code + Signature Block + Fine Bottom Note */}
        <footer className="space-y-2 pt-2">
          <div className="flex items-end justify-between gap-6">
            <QrBlock qrSvg={qrSvg} certCode={data.certCode} />

            <div className="w-60 text-center">
              <AuthorizedSignatureFlourish />
              <div className="border-t certificate-border-color pt-1">
                <div className="certificate-body font-bold text-foreground">
                  Authorized by:
                </div>
                <div className="certificate-small text-foreground/85">
                  {certificateConfig.authorizedByTitle}
                </div>
              </div>
            </div>
          </div>

          <p className="text-center certificate-note italic text-foreground/75">
            {certificateConfig.footerNote}
          </p>
        </footer>
      </div>
    </article>
  );
}
