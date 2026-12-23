import { MessageCircle } from "lucide-react";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { buildWhatsAppUrl } from "@/lib/utils";
import type { AcademyFaqItem } from "@/types/content";

interface AcademyFaqSectionProps {
  faqs: AcademyFaqItem[];
  whatsappNumber: string;
  academyName: string;
}

export function AcademyFaqSection({
  faqs,
  whatsappNumber,
  academyName,
}: AcademyFaqSectionProps) {
  if (faqs.length === 0) return null;

  const whatsappHref = buildWhatsAppUrl(
    whatsappNumber,
    `Assalamu Alaikum, I have a question about admissions and the upcoming batch at ${academyName}.`
  );

  return (
    <SectionWrapper surface="default" containerSize="narrow">
      <SectionHeading
        eyebrow="Frequently Asked Questions"
        title="সচরাচর জিজ্ঞাসিত প্রশ্ন (FAQ)"
        description="ভর্তি, কোর্সের সময়সূচি, আবাসিক সুবিধা এবং সার্টিফিকেট সম্পর্কে শিক্ষার্থীদের সবচেয়ে সাধারণ প্রশ্নগুলোর উত্তর।"
        align="center"
      />

      <Card className="border-border/80 shadow-card">
        <CardContent className="p-6 sm:p-8">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger className="font-bengali text-base font-semibold sm:text-lg">
                  {faq.questionBn}
                </AccordionTrigger>
                <AccordionContent className="font-bengali typography-small text-muted-foreground leading-relaxed">
                  {faq.answerBn}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
           

          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-primary/20 bg-primary/5 p-4 sm:flex-row sm:items-center">
            <p className="font-bengali typography-small text-foreground/90">
              আরও কোনো প্রশ্ন আছে? সরাসরি আমাদের অফিসে হোয়াটসঅ্যাপে জিজ্ঞেস করুন।
            </p>
            <Button asChild size="sm" className="shrink-0 font-bengali">
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="size-4" />
                WhatsApp-এ প্রশ্ন করুন
              </a>
            </Button>
          </div>
        </CardContent>
      </Card>
    </SectionWrapper>
  );
}
