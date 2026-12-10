"use client";

import * as React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { Info, Mail, MessageCircle, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { AcademyContactDetails } from "@/types/content";

const inquirySchema = z.object({
  fullName: z.string().min(2, "Please enter your full name."),
  phone: z
    .string()
    .min(8, "Please provide a valid phone or WhatsApp number.")
    .max(20, "Phone number is too long."),
  email: z
    .string()
    .email("Please enter a valid email address.")
    .optional()
    .or(z.literal("")),
  academyId: z.enum(["english-academy", "madrasatul-qalam"], {
    required_error: "Please select an academy.",
  }),
  topic: z.string().min(2, "Please choose an inquiry topic."),
  message: z
    .string()
    .min(10, "Please share at least 10 characters about your inquiry.")
    .max(1000, "Message must be 1000 characters or fewer."),
});

type InquiryFormValues = z.infer<typeof inquirySchema>;

interface ContactFormProps {
  contacts: AcademyContactDetails[];
  defaultAcademy?: "english-academy" | "madrasatul-qalam";
  defaultProgramSlug?: string;
}

export function ContactForm({
  contacts,
  defaultAcademy = "english-academy",
  defaultProgramSlug,
}: ContactFormProps) {
  const [preparedInquiry, setPreparedInquiry] =
    React.useState<InquiryFormValues | null>(null);

  const form = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      academyId: defaultAcademy,
      topic: defaultProgramSlug
        ? `Program Inquiry (${defaultProgramSlug})`
        : "Admissions Information",
      message: "",
    },
  });

  function onSubmit(values: InquiryFormValues) {
    setPreparedInquiry(values);
    toast.info("Demo Preview Mode — Inquiry Ready to Send", {
      description:
        "No backend server is connected in this phase. Use the WhatsApp or Email button below to send your formatted inquiry directly.",
    });
  }

  const selectedContact = React.useMemo(() => {
    const id = preparedInquiry?.academyId ?? form.watch("academyId");
    return contacts.find((c) => c.academyId === id) ?? contacts[0];
  }, [contacts, preparedInquiry, form]);

  const preparedText = preparedInquiry
    ? `Assalamu Alaikum,\n\nInquiry for: ${selectedContact.academyName}\nName: ${preparedInquiry.fullName}\nPhone: ${preparedInquiry.phone}${preparedInquiry.email ? `\nEmail: ${preparedInquiry.email}` : ""}\nTopic: ${preparedInquiry.topic}\n\nMessage:\n${preparedInquiry.message}`
    : "";

  const whatsappHref = preparedInquiry
    ? buildWhatsAppUrl(selectedContact.whatsappNumber, preparedText)
    : "#";

  const mailtoHref = preparedInquiry
    ? `mailto:${selectedContact.email}?subject=${encodeURIComponent(
        `[${selectedContact.academyName}] ${preparedInquiry.topic}`
      )}&body=${encodeURIComponent(preparedText)}`
    : "#";

  return (
    <Card>
      <CardHeader>
        <CardTitle>Send an Inquiry</CardTitle>
        <CardDescription>
          Validate your inquiry details and connect directly with either Al
          Qalam English Academy or Madrasatul Qalam.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-start gap-2.5 rounded-md border border-warning/35 bg-warning/15 p-3.5 typography-caption text-foreground">
          <Info className="mt-0.5 size-4 shrink-0 text-warning-foreground" />
          <span>
            <strong>Demo Form Notice:</strong> Online database submission is
            planned for Phase 2. Completing this form validates your details and
            generates a ready-to-send WhatsApp or Email message for the chosen
            academy office.
          </span>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Parent / Guardian Name *</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter your full name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone / WhatsApp Number *</FormLabel>
                    <FormControl>
                      <Input placeholder="+880 1XXX-XXXXXX" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address (Optional)</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="you@example.com"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="academyId"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Select Academy *</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Choose an academy" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="english-academy">
                          Al Qalam English Academy
                        </SelectItem>
                        <SelectItem value="madrasatul-qalam">
                          Madrasatul Qalam
                        </SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="topic"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Inquiry Subject *</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="e.g., Admissions, Campus Visit, Curriculum"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Message *</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Share your child's age/grade level and any questions you have..."
                      {...field}
                    />
                  </FormControl>
                  <FormDescription>
                    Your message will be formatted for direct delivery via
                    WhatsApp or Email.
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <Button type="submit" size="lg" className="w-full sm:w-auto">
              <Send className="size-4" />
              Prepare Inquiry Message
            </Button>
          </form>
        </Form>

        {preparedInquiry && (
          <div className="space-y-4 rounded-lg border border-primary/25 bg-primary/5 p-5">
            <div className="space-y-1">
              <h3 className="typography-h4 text-foreground">
                Inquiry Validated — Choose How to Send
              </h3>
              <p className="typography-small text-muted-foreground">
                Because this site is currently running in mock-data preview
                mode, nothing was stored on a server. Send your validated
                message directly to{" "}
                <strong>{selectedContact.academyName}</strong>:
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button asChild variant="default">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="size-4" />
                  Send via WhatsApp
                </a>
              </Button>
              <Button asChild variant="outline">
                <a href={mailtoHref}>
                  <Mail className="size-4" />
                  Send via Email
                </a>
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
