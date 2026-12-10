import type { Metadata } from "next";
import { SectionWrapper } from "@/components/layout/section-wrapper";
import { ContactCard } from "@/components/shared/contact-card";
import { DemoDataBanner } from "@/components/shared/demo-data-banner";
import { PageHeader } from "@/components/shared/page-header";
import { SectionHeading } from "@/components/shared/section-heading";
import { layoutConfig } from "@/config/layout.config";
import { ContactForm } from "@/features/contact/contact-form";
import { getAcademyContacts } from "@/lib/data-service";

export const metadata: Metadata = {
  title: "Contact & Admissions Inquiry",
  description:
    "Contact Al Qalam English Academy or Madrasatul Qalam directly by phone, email, WhatsApp, or our validated inquiry form.",
};

interface ContactPageProps {
  searchParams: Promise<{ academy?: string; program?: string }>;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const contacts = getAcademyContacts();
  const defaultAcademy =
    params.academy === "madrasatul-qalam"
      ? "madrasatul-qalam"
      : "english-academy";

  return (
    <>
      <PageHeader
        eyebrow="Admissions & General Inquiries"
        title="Contact Our Academies"
        titleBn="যোগাযোগ ও ভর্তি তথ্য"
        description="Al Qalam English Academy and Madrasatul Qalam maintain dedicated offices so your questions reach the right academic team immediately."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <SectionWrapper>
        <div className="space-y-10">
          <DemoDataBanner message="Sample Contact Details: Phone numbers, WhatsApp numbers, email addresses, and street addresses shown below are placeholder mock records pending official confirmation." />

          <div className="space-y-4">
            <SectionHeading
              eyebrow="Dedicated Office Desks"
              title="Direct Academy Contacts"
              description="Please reach out directly to the institution you are inquiring about."
            />
            <div className={layoutConfig.grid.twoCol}>
              {contacts.map((contact) => (
                <ContactCard key={contact.id} contact={contact} />
              ))}
            </div>
          </div>

          <div className="pt-4">
            <ContactForm
              contacts={contacts}
              defaultAcademy={defaultAcademy}
              defaultProgramSlug={params.program}
            />
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
