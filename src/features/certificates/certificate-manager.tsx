"use client";

import * as React from "react";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Award,
  Ban,
  CheckCircle2,
  ClipboardList,
  Download,
  ExternalLink,
  Eye,
  FileBadge2,
  Loader2,
  PlusCircle,
  Printer,
  QrCode,
  RotateCcw,
  Search,
  ShieldCheck,
  Trash2,
  UserRound,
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
import { layoutConfig } from "@/config/layout.config";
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

  // Quick dashboard stats
  const totalCount = certificates.length;
  const activeCount = certificates.filter((c) => c.status === "ACTIVE").length;
  const revokedCount = totalCount - activeCount;
  const latestCode = certificates[0]?.certCode ?? "—";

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

  const statCards = [
    {
      label: "মোট সার্টিফিকেট",
      sub: "Total Issued",
      value: String(totalCount),
      icon: FileBadge2,
      tone: "text-primary bg-primary/10",
    },
    {
      label: "সক্রিয় QR সার্টিফিকেট",
      sub: "Active & Verifiable",
      value: String(activeCount),
      icon: ShieldCheck,
      tone: "text-success bg-success/10",
    },
    {
      label: "বাতিলকৃত সার্টিফিকেট",
      sub: "Revoked Records",
      value: String(revokedCount),
      icon: Ban,
      tone: "text-warning-foreground bg-warning/20",
    },
    {
      label: "সর্বশেষ সার্টিফিকেট নং",
      sub: "Latest Issued Code",
      value: latestCode,
      icon: QrCode,
      tone: "text-secondary bg-secondary/10",
      isMono: true,
    },
  ];

  return (
    <div className="space-y-8">
      {/* 0. Quick Institutional Certificate Stats */}
      <div className={layoutConfig.grid.fourCol}>
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="flex items-center gap-3.5 rounded-xl border border-border/85 bg-card p-4 shadow-xs transition-standard hover:border-primary/30 hover:shadow-sm"
            >
              <div
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-lg",
                  stat.tone
                )}
              >
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="font-bengali typography-caption font-medium text-muted-foreground">
                  {stat.label}
                </div>
                <div
                  className={cn(
                    "truncate font-bold text-foreground",
                    stat.isMono ? "font-mono text-sm mt-0.5" : "text-2xl leading-tight"
                  )}
                >
                  {stat.value}
                </div>
                <div className="typography-caption text-muted-foreground/80">
                  {stat.sub}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* 1. Create & Issue New Student Certificate */}
      <Card className="overflow-hidden border-2 border-primary/25 bg-card shadow-card">
        <div className="h-1.5 w-full bg-gradient-to-r from-primary via-accent to-primary" />
        <CardHeader className="border-b border-border/60 bg-surface-subtle/50 pb-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Badge variant="accent" className="font-bengali">
                  নতুন সার্টিফিকেট ইস্যু
                </Badge>
                <span className="typography-caption text-muted-foreground">
                  A4 Portrait &bull; QR Verified
                </span>
              </div>
              <CardTitle className="font-bengali text-2xl">
                নতুন শিক্ষার্থীর সার্টিফিকেট তৈরি করুন
              </CardTitle>
              <CardDescription className="font-bengali">
                শিক্ষার্থীর নাম, পিতার নাম, জন্ম তারিখ এবং ৫টি এক্সামের স্কোর (প্রতিটি{" "}
                {formatScore(certificateExams[0].maxScore)}-এর মধ্যে) দিয়ে সাবমিট করলেই ইউনিক
                সার্টিফিকেট নম্বর ও স্ক্যানযোগ্য QR কোড তৈরি হয়ে যাবে।
              </CardDescription>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-6">
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="space-y-7"
              noValidate
            >
              {/* Step 1: Candidate Information */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-border/60 pb-2">
                  <div className="flex size-7 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <UserRound className="size-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-bengali typography-h4 text-foreground">
                    ১. শিক্ষার্থীর তথ্য (Candidate Details)
                  </h3>
                </div>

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
              </div>

              {/* Step 2: 5 Exam Band Scores */}
              <fieldset className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 pb-2">
                  <div className="flex items-center gap-2">
                    <div className="flex size-7 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <ClipboardList className="size-4" aria-hidden="true" />
                    </div>
                    <legend className="font-bengali typography-h4 text-foreground">
                      ২. ৫টি এক্সামের ব্যান্ড স্কোর (প্রতিটি সর্বোচ্চ{" "}
                      {formatScore(certificateExams[0].maxScore)})
                    </legend>
                  </div>
                  <Badge variant="outline" className="font-bengali">
                    {enteredCount} / {liveExams.length}টি স্কোর দেওয়া হয়েছে
                  </Badge>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                  {certificateExams.map((exam) => (
                    <FormField
                      key={exam.key}
                      control={form.control}
                      name={`scores.${exam.key}`}
                      render={({ field }) => (
                        <FormItem className="rounded-lg border border-border/80 bg-surface-subtle/50 p-3">
                          <FormLabel className="text-xs font-semibold text-foreground">
                            {exam.label}
                          </FormLabel>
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
                              className="bg-card font-semibold tabular-nums"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  ))}
                </div>
              </fieldset>

              {/* Step 3: Remarks & Auto-Calculated Overall Band Score */}
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
                <div className="lg:col-span-7">
                  <FormField
                    control={form.control}
                    name="examinerRemarks"
                    render={({ field }) => (
                      <FormItem className="h-full">
                        <FormLabel className="font-bengali">
                          ৩. এক্সামিনারের মন্তব্য — Examiner&apos;s Remarks (ঐচ্ছিক)
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            rows={3}
                            placeholder="ফাঁকা রাখলে একাডেমির স্ট্যান্ডার্ড মন্তব্য স্বয়ংক্রিয়ভাবে বসবে..."
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <div className="lg:col-span-5">
                  <div className="flex h-full flex-col justify-between rounded-xl border border-primary/30 bg-primary/5 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-bengali typography-caption font-semibold text-primary">
                        অটো-ক্যালকুলেটেড Overall Band Score
                      </span>
                      <Award className="size-4 text-primary" aria-hidden="true" />
                    </div>
                    <div className="my-2 flex items-baseline gap-2.5">
                      <span
                        className={cn(
                          "font-heading text-4xl font-bold leading-none tabular-nums",
                          !liveResult.isPass && enteredCount === liveExams.length
                            ? "text-destructive"
                            : "text-primary"
                        )}
                      >
                        {enteredCount > 0 ? liveResult.grade : "—"}
                      </span>
                      <span className="typography-caption text-muted-foreground">
                        / 9.0 (5-exam average, nearest 0.5)
                      </span>
                    </div>
                    <div className="font-bengali typography-caption text-muted-foreground">
                      সাবমিট করার সাথে সাথেই নিচে প্রিভিউ ও QR কোড আপডেট হবে।
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 border-t border-border/60 pt-5">
                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="font-bengali"
                >
                  {isSubmitting ? (
                    <Loader2 className="size-4 animate-spin" />
                  ) : (
                    <PlusCircle className="size-4" />
                  )}
                  ইউনিক সার্টিফিকেট তৈরি করুন
                </Button>
                {issuedBundle && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="font-bengali"
                    onClick={() => setIssuedBundle(null)}
                  >
                    লাইভ ড্রাফট প্রিভিউতে ফিরে যান
                  </Button>
                )}
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>

      {/* 2. Issued Certificate Ready Banner OR Live Draft Preview */}
      <Card className="overflow-hidden border-border/90 bg-card shadow-card">
        <div className="flex flex-col justify-between gap-4 border-b border-border/70 bg-surface-subtle/60 px-6 py-4 sm:flex-row sm:items-center">
          {issuedBundle ? (
            <>
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <CheckCircle2 className="size-5 text-success" />
                  <span className="typography-h4 text-foreground">
                    Certificate Ready: {issuedBundle.certificate.certCode}
                  </span>
                  <Badge variant="success">QR Active</Badge>
                </div>
                <p className="font-bengali typography-caption text-muted-foreground">
                  সার্টিফিকেটটি A4 পোর্ট্রেট প্রিন্ট, PDF ডাউনলোড এবং QR স্ক্যানের জন্য প্রস্তুত।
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
                    Details Page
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
                  QR SVG
                </Button>
              </div>
            </>
          ) : (
            <>
              <div className="flex items-center gap-2.5">
                <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Eye className="size-4" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-bengali typography-h4 text-foreground">
                    লাইভ A4 সার্টিফিকেট প্রিভিউ
                  </h2>
                  <p className="font-bengali typography-caption text-muted-foreground">
                    ফর্মে তথ্য লিখলে এখানে সাথে সাথে প্রিভিউ দেখাবে
                  </p>
                </div>
              </div>
              <Badge variant="outline" className="font-bengali w-fit">
                ড্রাফট প্রিভিউ মোড
              </Badge>
            </>
          )}
        </div>

        <CardContent className="bg-muted/60 p-4 sm:p-6">
          <div className="overflow-x-auto">
            <div className="certificate-preview-scale mx-auto w-max">
              <CertificateFront
                data={activePreviewData}
                qrSvg={issuedBundle?.qrSvg}
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 3. All Issued Certificates Table */}
      <Card className="overflow-hidden border-border/90 bg-card shadow-card">
        <div className="h-1 w-full bg-gradient-to-r from-primary via-accent to-primary" />
        <CardHeader className="border-b border-border/70 bg-surface-subtle/40 pb-5">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="space-y-1">
              <div className="font-bengali typography-caption font-semibold text-primary">
                সার্টিফিকেট রেজিস্ট্রি
              </div>
              <CardTitle className="font-bengali text-2xl">
                ইস্যুকৃত সকল সার্টিফিকেট ({filteredCertificates.length})
              </CardTitle>
              <CardDescription className="font-bengali">
                প্রতিটি সার্টিফিকেটের জন্য আলাদা ইউনিক কোড, প্রিন্ট/PDF ও QR ভেরিফিকেশন পেজ রয়েছে।
              </CardDescription>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search name, father, or code..."
                  className="bg-card pl-9 sm:w-64"
                />
              </div>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="bg-card sm:w-36">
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
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full typography-small">
              <thead className="bg-muted/60 text-left">
                <tr>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Certificate No.
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Candidate
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Father&apos;s Name
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Date of Birth
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Date of Test
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Overall Band
                  </th>
                  <th scope="col" className="px-4 py-3.5 font-semibold">
                    Status
                  </th>
                  <th
                    scope="col"
                    className="px-4 py-3.5 text-right font-semibold"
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
                      className="px-4 py-12 text-center font-bengali text-muted-foreground"
                    >
                      আপনার সার্চ ফিল্টার অনুযায়ী কোনো সার্টিফিকেট পাওয়া যায়নি।
                    </td>
                  </tr>
                ) : (
                  filteredCertificates.map((cert) => {
                    const isBusy = busyCode === cert.certCode;
                    return (
                      <tr
                        key={cert.id}
                        className="border-t border-border/70 transition-colors hover:bg-surface-subtle/50"
                      >
                        <td className="px-4 py-3.5 font-mono text-xs font-semibold text-primary">
                          {cert.certCode}
                        </td>
                        <td className="px-4 py-3.5 font-semibold text-foreground">
                          {cert.studentName}
                        </td>
                        <td className="px-4 py-3.5 text-muted-foreground">
                          {cert.fatherName}
                        </td>
                        <td className="px-4 py-3.5 text-muted-foreground whitespace-nowrap">
                          {formatDisplayDate(cert.dateOfBirth)}
                        </td>
                        <td className="px-4 py-3.5 text-muted-foreground whitespace-nowrap">
                          {formatDisplayDate(cert.issueDate)}
                        </td>
                        <td className="px-4 py-3.5">
                          <span className="inline-flex min-w-10 items-center justify-center rounded-md bg-primary/10 px-2.5 py-0.5 font-bold text-primary tabular-nums">
                            {cert.grade}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <Badge
                            variant={
                              cert.status === "ACTIVE" ? "success" : "warning"
                            }
                          >
                            {cert.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3.5">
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
                                Print / PDF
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
    </div>
  );
}
