import type { Metadata } from "next";
import { Toaster } from "@/components/ui/sonner";
import { fontVariablesClassName } from "@/config/typography.config";
import { getSiteConfig } from "@/lib/data-service";
import "./globals.css";

const site = getSiteConfig();

export const metadata: Metadata = {
  title: {
    default: `${site.institutionName} | Modern & Islamic Education`,
    template: `%s | ${site.institutionName}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: site.institutionName,
    title: `${site.institutionName} | ${site.tagline}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: site.institutionName,
  description: site.description,
  email: site.primaryEmail,
  telephone: site.primaryPhone,
  department: [
    {
      "@type": "EducationalOrganization",
      name: "Al Qalam English Academy",
    },
    {
      "@type": "EducationalOrganization",
      name: "Madrasatul Qalam",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={fontVariablesClassName}>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
