"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Info } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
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
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  certificateConfig,
  certificateExams,
  SCORE_STEP,
  type ExamKey,
} from "@/config/certificate.config";
import { calculateCertificateResult, formatScore } from "@/lib/certificates/grading";
import { cn } from "@/lib/utils";

const scoreField = (max: number) =>
  z
    .number({ invalid_type_error: "Enter a score" })
    .min(0, "Score can't be negative")
    .max(max, `Maximum is ${max}`)
    .refine((value) => Number.isInteger(value / SCORE_STEP), {
      message: `Use steps of ${SCORE_STEP} (e.g. 7 or 7.5)`,
    });

const scoresShape = Object.fromEntries(
  certificateExams.map((exam) => [exam.key, scoreField(exam.maxScore)])
) as Record<ExamKey, ReturnType<typeof scoreField>>;

const issueSchema = z.object({
  studentName: z.string().trim().min(2, "Enter the student's full name"),
  studentRef: z.string().trim().min(4, "Enter a student ID or phone number"),
  courseTitle: z.string().trim().min(3, "Enter the course title"),
  batchName: z.string().trim().min(1, "Enter the batch"),
  issueDate: z.string().min(1, "Choose the issue date"),
  scores: z.object(scoresShape),
});

type IssueFormValues = z.infer<typeof issueSchema>;

const PREVIEW_CODE = `${certificateConfig.codePrefix}-26-PREVIEW`;

interface IssuePreviewFormProps {
  institutionName: string;
  defaultIssueDate: string;
}

export function IssuePreviewForm({ institutionName, defaultIssueDate }: IssuePreviewFormProps) {
  const [validated, setValidated] = React.useState(false);

  const form = useForm<IssueFormValues>({
    resolver: zodResolver(issueSchema),
    mode: "onChange",
    defaultValues: {
      studentName: "",
      studentRef: "",
      courseTitle: certificateConfig.defaultCourseTitle,
      batchName: "",
      issueDate: defaultIssueDate,
      scores: Object.fromEntries(
        certificateExams.map((exam) => [exam.key, Number.NaN])
      ) as Record<ExamKey, number>,
    },
  });

  const values = form.watch();

  const exams = certificateExams.map((exam) => ({
    examKey: exam.key,
    examLabel: exam.label,
    score: values.scores?.[exam.key] ?? Number.NaN,
    maxScore: exam.maxScore,
  }));
  const result = calculateCertificateResult(exams);
  const enteredCount = exams.filter((exam) => Number.isFinite(exam.score)).length;

  const previewData: CertificateDocumentData = {
    certCode: PREVIEW_CODE,
    studentName: values.studentName ?? "",
    studentRef: values.studentRef,
    courseTitle: values.courseTitle || certificateConfig.defaultCourseTitle,
    batchName: values.batchName ?? "",
    issueDate: values.issueDate || defaultIssueDate,
    status: "PREVIEW",
    exams,
    result,
  };

  function onSubmit() {
    setValidated(true);
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Issue a certificate (demo)</CardTitle>
          <CardDescription>
            Enter each exam out of {formatScore(certificateExams[0].maxScore)}. Total, percentage and grade update as you type.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-start gap-2.5 rounded-md border border-warning/35 bg-warning/15 p-3.5 typography-caption text-foreground">
            <Info className="mt-0.5 size-4 shrink-0 text-warning-foreground" aria-hidden="true" />
            <span>
              <strong>Demo only:</strong> nothing is saved and no certificate number is issued. Saving, QR
              issuing, revoking and audit logs come with the Admin Dashboard in Phase 2.
            </span>
          </div>

          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit, () => setValidated(false))}
              className="space-y-6"
              noValidate
            >
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="studentName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Student name *</FormLabel>
                      <FormControl>
                        <Input placeholder="As it should appear on the certificate" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="studentRef"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Student ID / phone *</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. 01712-345-421" {...field} />
                      </FormControl>
                      <FormDescription>Shown masked on the public verification page.</FormDescription>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="courseTitle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Course *</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="batchName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Batch *</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g. Batch 09" {...field} />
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
                        <FormLabel>Issue date *</FormLabel>
                        <FormControl>
                          <Input type="date" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>

              <fieldset className="space-y-3">
                <legend className="typography-h4 text-foreground">Exam scores</legend>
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
                              value={Number.isFinite(field.value) ? field.value : ""}
                              onChange={(event) =>
                                field.onChange(
                                  event.target.value === "" ? Number.NaN : event.target.valueAsNumber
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

              {/* Live result */}
              <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
                {[
                  { label: "Total", value: `${formatScore(result.totalObtained)} / ${formatScore(result.totalMax)}` },
                  { label: "Percentage", value: `${result.percentage.toFixed(1)}%` },
                  { label: "Grade", value: result.grade },
                  { label: "Result", value: result.gradeLabel },
                ].map((item) => (
                  <div key={item.label} className="rounded-lg border border-border bg-muted/40 p-4">
                    <div className="typography-caption text-muted-foreground">{item.label}</div>
                    <div
                      className={cn(
                        "typography-h3",
                        !result.isPass && enteredCount === exams.length ? "text-destructive" : "text-primary"
                      )}
                    >
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
              {enteredCount < exams.length && (
                <p className="typography-caption text-muted-foreground">
                  {enteredCount} of {exams.length} scores entered. Empty scores count as 0 in the preview.
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3">
                <Button type="submit" size="lg">
                  Validate certificate
                </Button>
                {validated && (
                  <Badge variant="success">
                    <CheckCircle2 className="size-3.5" />
                    All fields valid. Issuing is disabled in the demo.
                  </Badge>
                )}
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>

      <section aria-label="Live certificate preview" className="space-y-3">
        <h2 className="typography-h3 text-foreground">Live preview</h2>
        <div className="overflow-x-auto rounded-lg border border-border bg-muted p-4">
          <div className="certificate-preview-scale mx-auto w-max">
            <CertificateFront data={previewData} institutionName={institutionName} />
          </div>
        </div>
      </section>
    </div>
  );
}
