import { BookOpenCheck, QrCode } from "lucide-react";
import {
  buildVerificationUrl,
  certificateConfig,
} from "@/config/certificate.config";
import { formatScore } from "@/lib/certificates/grading";
import { cn, formatDisplayDate } from "@/lib/utils";
import type {
  CertificateExamScore,
  CertificateResult,
  CertificateStatus,
} from "@/types/content";
import { GradeScaleLegend, TranscriptTable } from "./transcript-table";

/**
 * Print-ready A4 landscape certificate + transcript.
 * Server-safe and client-safe: no data fetching, no secrets. The QR SVG is
 * generated on the server and passed in; without it a placeholder is shown.
 */

export type CertificateDisplayStatus = CertificateStatus | "PREVIEW";

export interface CertificateDocumentData {
  certCode: string;
  studentName: string;
  studentRef?: string;
  courseTitle: string;
  batchName: string;
  issueDate: string;
  status: CertificateDisplayStatus;
  exams: Pick<CertificateExamScore, "examKey" | "examLabel" | "score" | "maxScore">[];
  result: CertificateResult;
  fingerprint?: string;
}

interface SheetProps {
  data: CertificateDocumentData;
  qrSvg?: string;
  institutionName: string;
  className?: string;
}

const statusLabel: Record<CertificateDisplayStatus, string> = {
  ACTIVE: "Verified",
  REVOKED: "Revoked",
  PREVIEW: "Preview",
};

function StatusWatermark({ status }: { status: CertificateDisplayStatus }) {
  if (status === "ACTIVE") return null;
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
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
    <div className="flex items-end gap-3">
      {qrSvg ? (
        <div
          className="certificate-qr shrink-0 bg-card text-foreground"
          role="img"
          aria-label={`QR code linking to verification page for ${certCode}`}
          dangerouslySetInnerHTML={{ __html: qrSvg }}
        />
      ) : (
        <div className="certificate-qr flex shrink-0 flex-col items-center justify-center gap-1 rounded-sm border border-dashed border-border text-muted-foreground">
          <QrCode className="size-8" aria-hidden="true" />
          <span className="certificate-small">On issue</span>
        </div>
      )}
      <div className="certificate-small max-w-48 text-muted-foreground">
        <div className="font-semibold text-foreground">Scan to verify</div>
        <div className="break-all">{buildVerificationUrl(certCode)}</div>
      </div>
    </div>
  );
}

function SheetHeader({
  data,
  institutionName,
}: {
  data: CertificateDocumentData;
  institutionName: string;
}) {
  return (
    <div className="flex items-start justify-between gap-6">
      <div className="flex items-center gap-3">
        <div className="flex size-12 items-center justify-center rounded-md bg-primary text-primary-foreground">
          <BookOpenCheck className="size-7" aria-hidden="true" />
        </div>
        <div>
          <div className="certificate-subtitle text-foreground">Al Qalam English Academy</div>
          <div className="certificate-small text-muted-foreground">{institutionName}</div>
        </div>
      </div>
      <dl className="certificate-small grid grid-cols-2 gap-x-3 gap-y-0.5 text-right">
        <dt className="text-muted-foreground">Certificate No.</dt>
        <dd className="font-mono font-semibold text-foreground">{data.certCode}</dd>
        <dt className="text-muted-foreground">Issue Date</dt>
        <dd className="font-semibold text-foreground">{formatDisplayDate(data.issueDate)}</dd>
      </dl>
    </div>
  );
}

export function CertificateFront({ data, qrSvg, institutionName, className }: SheetProps) {
  const { result } = data;

  return (
    <article className={cn("certificate-sheet", className)} aria-label="Certificate front">
      <div className="certificate-frame flex flex-col bg-islamic-pattern">
        <StatusWatermark status={data.status} />

        <SheetHeader data={data} institutionName={institutionName} />

        {/* Main body */}
        <div className="flex flex-1 flex-col items-center justify-center gap-2 text-center">
          <div className="certificate-kicker text-accent-foreground">
            <span className="text-primary">✦</span> {certificateConfig.title} <span className="text-primary">✦</span>
          </div>
          <h1 className="certificate-title text-primary">{certificateConfig.title}</h1>
          <p className="certificate-body pt-2 text-muted-foreground">This is to certify that</p>
          <p className="certificate-name border-b-2 border-accent px-8 pb-1 text-foreground">
            {data.studentName || "Student Name"}
          </p>
          <p className="certificate-body max-w-xl pt-1 text-muted-foreground">
            has successfully completed the{" "}
            <strong className="text-foreground">{data.courseTitle}</strong>
            {data.batchName ? <> ({data.batchName})</> : null} and achieved the following result.
          </p>

          {/* Summary badges */}
          <div className="mt-3 flex items-stretch gap-3">
            {[
              { label: "Overall Grade", value: result.grade },
              {
                label: "Total Score",
                value: `${formatScore(result.totalObtained)} / ${formatScore(result.totalMax)}`,
              },
              { label: "Percentage", value: `${result.percentage.toFixed(1)}%` },
              { label: "Status", value: statusLabel[data.status] },
            ].map((item) => (
              <div
                key={item.label}
                className="min-w-32 rounded-md border border-primary/25 bg-primary/5 px-4 py-2"
              >
                <div className="certificate-small text-muted-foreground">{item.label}</div>
                <div
                  className={cn(
                    "certificate-stat",
                    item.label === "Status" && data.status === "REVOKED"
                      ? "text-destructive"
                      : "text-primary"
                  )}
                >
                  {item.value}
                </div>
              </div>
            ))}
          </div>

          {/* Compact 5-exam strip */}
          <div className="mt-3 grid w-full max-w-3xl grid-cols-5 gap-2">
            {data.exams.map((exam) => (
              <div key={exam.examKey} className="rounded-sm border border-border bg-card px-2 py-1.5">
                <div className="certificate-small truncate text-muted-foreground">{exam.examLabel}</div>
                <div className="certificate-body font-semibold text-foreground tabular-nums">
                  {Number.isFinite(exam.score) ? formatScore(exam.score) : "—"}
                  <span className="text-muted-foreground"> / {formatScore(exam.maxScore)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-end justify-between gap-6">
          <QrBlock qrSvg={qrSvg} certCode={data.certCode} />
          {data.fingerprint && (
            <div className="certificate-small text-center text-muted-foreground">
              <div>Integrity fingerprint</div>
              <div className="font-mono font-semibold text-foreground">{data.fingerprint}</div>
            </div>
          )}
          <div className="w-56 text-center">
            <div className="h-10 border-b border-foreground/60" aria-hidden="true" />
            <div className="certificate-small pt-1 font-semibold text-foreground">Authorized Signature</div>
            <div className="certificate-small text-muted-foreground">{certificateConfig.directorTitle}</div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function CertificateTranscriptSheet({ data, qrSvg, institutionName, className }: SheetProps) {
  return (
    <article className={cn("certificate-sheet", className)} aria-label="Academic transcript">
      <div className="certificate-frame flex flex-col gap-4">
        <StatusWatermark status={data.status} />

        <SheetHeader data={data} institutionName={institutionName} />

        <div className="space-y-1 border-y border-border py-3">
          <div className="certificate-kicker text-primary">Academic Transcript — 5 Exam Breakdown</div>
          <dl className="certificate-body grid grid-cols-4 gap-x-6 gap-y-1">
            <div>
              <dt className="certificate-small text-muted-foreground">Student</dt>
              <dd className="font-semibold text-foreground">{data.studentName || "—"}</dd>
            </div>
            <div>
              <dt className="certificate-small text-muted-foreground">Student Ref.</dt>
              <dd className="font-semibold text-foreground">{data.studentRef || "—"}</dd>
            </div>
            <div>
              <dt className="certificate-small text-muted-foreground">Course</dt>
              <dd className="font-semibold text-foreground">{data.courseTitle}</dd>
            </div>
            <div>
              <dt className="certificate-small text-muted-foreground">Batch</dt>
              <dd className="font-semibold text-foreground">{data.batchName || "—"}</dd>
            </div>
          </dl>
        </div>

        <TranscriptTable exams={data.exams} result={data.result} variant="print" />

        <div className="space-y-1">
          <div className="certificate-small font-semibold text-foreground">Grading Scale</div>
          <GradeScaleLegend variant="print" />
        </div>

        <div className="mt-auto flex items-end justify-between gap-6">
          <QrBlock qrSvg={qrSvg} certCode={data.certCode} />
          <p className="certificate-small max-w-sm text-muted-foreground">
            This transcript is valid only when the QR code resolves to an{" "}
            <strong className="text-foreground">ACTIVE</strong> record on the academy&apos;s official
            verification page. Altered, photocopied or revoked certificates will fail verification.
          </p>
          <div className="w-56 text-center">
            <div className="h-10 border-b border-foreground/60" aria-hidden="true" />
            <div className="certificate-small pt-1 font-semibold text-foreground">Controller of Examinations</div>
          </div>
        </div>
      </div>
    </article>
  );
}
