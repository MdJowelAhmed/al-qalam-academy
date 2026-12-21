"use client";

import * as React from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Ban,
  CheckCircle2,
  Download,
  ExternalLink,
  Loader2,
  PlusCircle,
  Printer,
  RotateCcw,
  Search,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import {
  CertificateFront,
  type CertificateDocumentData,
} from "@/components/certificates/certificate-document";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  certificateConfig,
  certificateExams,
  SCORE_STEP,
  type ExamKey,
} from "@/config/certificate.config";
import { calculateCertificateResult, formatScore } from "@/lib/certificates/grading";
import {
  createCertificateSchema,
  type CreateCertificateFormValues,
} from "@/lib/certificates/validation";
import { cn, formatDisplayDate } from "@/lib/utils";
import type { Certificate } from "@/types/content";

interface IssuedBundle {
  certificate: Certificate;
  qrSvg: string;
}

interface CertificateManagerProps {
  initialCertificates: Certificate[];
  defaultIssueDate: string;
}

function emptyScores(): Record<ExamKey, number> {
  return Object.fromEntries(
    certificateExams.map((exam) => [exam.key, Number.NaN])
  ) as Record<ExamKey, number>;
}

function downloadSvgFile(svgMarkup: string, filename: string): void {
  const blob = new Blob([svgMarkup], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function CertificateManager({
  initialCertificates,
  defaultIssueDate,
}: CertificateManagerProps) {
  const [certificates, setCertificates] =
    React.useState<Certificate[]>(initialCertificates);
  const [issuedBundle, setIssuedBundle] = React.useState<IssuedBundle | null>(
    null
  );
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [busyCode, setBusyCode] = React.useState<string | null>(null);

  // Table filters
  const [searchQuery, setSearchQuery] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("all");

  const form = useForm<CreateCertificateFormValues>({
    resolver: zodResolver(createCertificateSchema),
    mode: "onChange",
    defaultValues: {
      studentName: "",
      fatherName: "",
      dateOfBirth: "",
      issueDate: defaultIssueDate,
      examinerRemarks: "",
      scores: emptyScores(),
    },
  });

  const values = form.watch();

  const liveExams = certificateExams.map((exam) => ({
    examKey: exam.key,
    examLabel: exam.label,
    score: values.scores?.[exam.key] ?? Number.NaN,
    maxScore: exam.maxScore,
  }));
  const liveResult = calculateCertificateResult(liveExams);
  const enteredCount = liveExams.filter((exam) =>
    Number.isFinite(exam.score)
  ).length;

  const filteredCertificates = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return certificates.filter((cert) => {
      if (statusFilter !== "all" && cert.status !== statusFilter) return false;
      if (!q) return true;
      return (
        cert.studentName.toLowerCase().includes(q) ||
        cert.fatherName.toLowerCase().includes(q) ||
        cert.certCode.toLowerCase().includes(q)
      );
    });
  }, [certificates, searchQuery, statusFilter]);

  async function onSubmit(data: CreateCertificateFormValues) {
    setIsSubmitting(true);
    try {
      const response = await fetch("/api/certificates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const payload = (await response.json()) as {
        certificate?: Certificate;
        qrSvg?: string;
        error?: string;
      };

      if (!response.ok || !payload.certificate || !payload.qrSvg) {
        toast.error(payload.error ?? "Failed to issue certificate.");
        return;
      }

      const created = payload.certificate;
      setCertificates((prev) => [created, ...prev]);
      setIssuedBundle({ certificate: created, qrSvg: payload.qrSvg });

      toast.success(`Certificate ${created.certCode} issued`, {
        description: `Unique QR code created for ${created.studentName}.`,
      });

      form.reset({
        studentName: "",
        fatherName: "",
        dateOfBirth: "",
        issueDate: data.issueDate,
        examinerRemarks: "",
        scores: emptyScores(),
      });
    } catch {
      toast.error("Network error while creating certificate.");
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleToggleStatus(cert: Certificate) {
    const nextStatus = cert.status === "ACTIVE" ? "REVOKED" : "ACTIVE";
    setBusyCode(cert.certCode);
    try {
      const response = await fetch(
        `/api/certificates/${encodeURIComponent(cert.certCode)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            status: nextStatus,
            revokedReason:
              nextStatus === "REVOKED"
                ? "Revoked by Al Qalam English Academy administration."
                : undefined,
          }),
        }
      );

      const payload = (await response.json()) as {
        certificate?: Certificate;
        error?: string;
      };

      if (!response.ok || !payload.certificate) {
        toast.error(payload.error ?? "Could not update status.");
        return;
      }

      const updated = payload.certificate;
      setCertificates((prev) =>
        prev.map((item) => (item.certCode === updated.certCode ? updated : item))
      );
      if (issuedBundle?.certificate.certCode === updated.certCode) {
        setIssuedBundle((prev) =>
          prev ? { ...prev, certificate: updated } : null
        );
      }

      toast.success(
        nextStatus === "REVOKED"
          ? `Certificate ${updated.certCode} revoked`
          : `Certificate ${updated.certCode} reactivated`
      );
    } catch {
      toast.error("Could not update certificate status.");
    } finally {
      setBusyCode(null);
    }
  }

  async function handleDelete(cert: Certificate) {
    setBusyCode(cert.certCode);
    try {
      const response = await fetch(
        `/api/certificates/${encodeURIComponent(cert.certCode)}`,
        { method: "DELETE" }
      );
      if (!response.ok) {
        toast.error("Could not delete certificate.");
        return;
      }
      setCertificates((prev) =>
        prev.filter((item) => item.certCode !== cert.certCode)
      );
      if (issuedBundle?.certificate.certCode === cert.certCode) {
        setIssuedBundle(null);
      }
      toast.success(`Removed certificate ${cert.certCode}`);
    } catch {
      toast.error("Could not delete certificate.");
    } finally {
      setBusyCode(null);
    }
  }

  const activePreviewData: CertificateDocumentData = issuedBundle
    ? {
        certCode: issuedBundle.certificate.certCode,
        studentName: issuedBundle.certificate.studentName,
        fatherName: issuedBundle.certificate.fatherName,
        dateOfBirth: issuedBundle.certificate.dateOfBirth,
        issueDate: issuedBundle.certificate.issueDate,
        examinerRemarks: issuedBundle.certificate.examinerRemarks,
        status: issuedBundle.certificate.status,
        exams: issuedBundle.certificate.exams,
        result: issuedBundle.certificate,
      }
    : {
        certCode: `${certificateConfig.codePrefix}-26-NEW`,
        studentName: values.studentName || "Candidate Name",
        fatherName: values.fatherName || "Father's Name",
        dateOfBirth: values.dateOfBirth || "",
        issueDate: values.issueDate || defaultIssueDate,
        examinerRemarks:
          values.examinerRemarks?.trim() || certificateConfig.defaultRemarks,
        status: "PREVIEW",
        exams: liveExams,
        result: liveResult,
      };

  return (
    <div className="space-y-10">
      {/* 1. Create & Issue New Student Certificate */}
      <Card>
        <CardHeader>
          <CardTitle>Issue New Student Certificate</CardTitle>
          <CardDescription>
            Enter the candidate&apos;s name, father&apos;s name, date of birth,
            and 5 exam scores (out of {formatScore(certificateExams[0].maxScore)}{" "}
            each). Submitting generates a unique certificate number and scannable
            QR code immediately.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-6"
              noValidate
            >
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="studentName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Candidate Name *</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Ismail" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="fatherName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Father&apos;s Name *</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Md. Abdul Karim" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="dateOfBirth"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Date of Birth *</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="issueDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Date of Test / Issue *</FormLabel>
                      <FormControl>
                        <Input type="date" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <fieldset className="space-y-3">
                <legend className="typography-h4 text-foreground">
                  5 Exam Band Scores (out of{" "}
                  {formatScore(certificateExams[0].maxScore)} each)
                </legend>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                  {certificateExams.map((exam) => (
                    <FormField
                      key={exam.key}
                      control={form.control}
                      name={`scores.${exam.key}`}
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{exam.label}</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              inputMode="decimal"
                              min={0}
                              max={exam.maxScore}
                              step={SCORE_STEP}
                              placeholder={`0 – ${exam.maxScore}`}
                              name={field.name}
                              ref={field.ref}
                              onBlur={field.onBlur}
                              value={
                                Number.isFinite(field.value) ? field.value : ""
                              }
                              onChange={(event) =>
                                field.onChange(
                                  event.target.value === ""
                                    ? Number.NaN
                                    : event.target.valueAsNumber
                                )
                              }
                              className="tabular-nums"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  ))}
                </div>
              </fieldset>

              <FormField
                control={form.control}
                name="examinerRemarks"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Examiner&apos;s Remarks (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Leave blank to use the standard academic remarks..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Live Auto-Calculated Overall Band Score */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-primary/25 bg-primary/5 p-4">
                <div>
                  <div className="typography-caption text-muted-foreground">
                    Overall Band Score (5-exam average, nearest 0.5)
                  </div>
                  <div
                    className={cn(
                      "typography-h2",
                      !liveResult.isPass && enteredCount === liveExams.length
                        ? "text-destructive"
                        : "text-primary"
                    )}
                  >
                    {enteredCount > 0 ? liveResult.grade : "—"}
                  </div>
                </div>
                <div className="typography-caption text-muted-foreground">
                  {enteredCount} of {liveExams.length} exam scores entered
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Button type="submit" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <PlusCircle className="size-4" />
                  )}
                  Issue &amp; Generate Unique Certificate
                </Button>
                {issuedBundle && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setIssuedBundle(null)}
                  >
                    Switch back to live draft preview
                  </Button>
                )}
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>

      {/* 2. Issued Certificate Ready Banner OR Live Draft Preview */}
      <section aria-label="Certificate preview" className="space-y-4">
        {issuedBundle ? (
          <div className="flex flex-col justify-between gap-4 rounded-lg border border-success/30 bg-success/10 p-5 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <CheckCircle2 className="size-5 text-success" />
                <span className="typography-h4 text-foreground">
                  Unique Certificate Issued: {issuedBundle.certificate.certCode}
                </span>
                <Badge variant="success">QR Active</Badge>
              </div>
              <p className="typography-caption text-muted-foreground">
                Ready to print as A4 Portrait PDF or scan with any phone camera.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button asChild size="sm">
                <Link
                  href={`/certificate-print/${issuedBundle.certificate.certCode}`}
                >
                  <Printer className="size-4" />
                  Print / Save PDF
                </Link>
              </Button>
              <Button asChild size="sm" variant="outline">
                <Link
                  href={`/verify/${issuedBundle.certificate.certCode}`}
                  target="_blank"
                >
                  <ExternalLink className="size-4" />
                  Open Details Page
                </Link>
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() =>
                  downloadSvgFile(
                    issuedBundle.qrSvg,
                    `${issuedBundle.certificate.certCode}-qr.svg`
                  )
                }
              >
                <Download className="size-4" />
                Download QR
              </Button>
            </div>
          </div>
        ) : (
          <h2 className="typography-h3 text-foreground">
            Live Certificate Preview
          </h2>
        )}

        <div className="overflow-x-auto rounded-lg border border-border bg-muted p-4">
          <div className="certificate-preview-scale mx-auto w-max">
            <CertificateFront
              data={activePreviewData}
              qrSvg={issuedBundle?.qrSvg}
            />
          </div>
        </div>
      </section>

      {/* 3. All Issued Certificates Table */}
      <section aria-label="Issued certificates list" className="space-y-4">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 className="typography-h2 text-foreground">
              Issued Certificates ({filteredCertificates.length})
            </h2>
            <p className="typography-small text-muted-foreground">
              Every certificate has a unique code and QR verification link.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:flex-row">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, father, or code..."
                className="pl-9 sm:w-64"
              />
            </div>

            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="sm:w-36">
                <SelectValue placeholder="All status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All status</SelectItem>
                <SelectItem value="ACTIVE">Active</SelectItem>
                <SelectItem value="REVOKED">Revoked</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <Card className="overflow-hidden">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full typography-small">
                <thead className="bg-muted/60 text-left">
                  <tr>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Certificate No.
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Candidate
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Father&apos;s Name
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Date of Birth
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Date of Test
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Overall Grade
                    </th>
                    <th scope="col" className="px-4 py-3 font-semibold">
                      Status
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 text-right font-semibold"
                    >
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCertificates.length === 0 ? (
                    <tr>
                      <td
                        colSpan={8}
                        className="px-4 py-10 text-center text-muted-foreground"
                      >
                        No certificates match your search filter.
                      </td>
                    </tr>
                  ) : (
                    filteredCertificates.map((cert) => {
                      const isBusy = busyCode === cert.certCode;
                      return (
                        <tr key={cert.id} className="border-t border-border">
                          <td className="px-4 py-3 font-mono text-foreground">
                            {cert.certCode}
                          </td>
                          <td className="px-4 py-3 font-medium text-foreground">
                            {cert.studentName}
                          </td>
                          <td className="px-4 py-3 text-muted-foreground">
                            {cert.fatherName}
                          </td>
                          <td className="px-4 py-3 text-muted-foreground">
                            {formatDisplayDate(cert.dateOfBirth)}
                          </td>
                          <td className="px-4 py-3 text-muted-foreground">
                            {formatDisplayDate(cert.issueDate)}
                          </td>
                          <td className="px-4 py-3 font-semibold text-primary tabular-nums">
                            {cert.grade}
                          </td>
                          <td className="px-4 py-3">
                            <Badge
                              variant={
                                cert.status === "ACTIVE" ? "success" : "warning"
                              }
                            >
                              {cert.status}
                            </Badge>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex justify-end gap-1.5">
                              <Button asChild size="sm" variant="outline">
                                <Link href={`/verify/${cert.certCode}`}>
                                  <ShieldCheck className="size-4" />
                                  Details
                                </Link>
                              </Button>
                              <Button asChild size="sm">
                                <Link href={`/certificate-print/${cert.certCode}`}>
                                  <Printer className="size-4" />
                                  Print
                                </Link>
                              </Button>
                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                disabled={isBusy}
                                onClick={() => handleToggleStatus(cert)}
                                title={
                                  cert.status === "ACTIVE"
                                    ? "Revoke certificate"
                                    : "Reactivate certificate"
                                }
                              >
                                {cert.status === "ACTIVE" ? (
                                  <Ban className="size-4 text-destructive" />
                                ) : (
                                  <RotateCcw className="size-4 text-success" />
                                )}
                              </Button>
                              <Button
                                type="button"
                                size="sm"
                                variant="ghost"
                                disabled={isBusy}
                                onClick={() => handleDelete(cert)}
                                title="Delete certificate"
                              >
                                <Trash2 className="size-4 text-muted-foreground hover:text-destructive" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
