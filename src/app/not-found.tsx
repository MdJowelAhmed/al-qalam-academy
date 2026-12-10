import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/container";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex flex-1 items-center justify-center section-spacing-lg">
        <Container size="narrow" className="text-center space-y-5">
          <div className="typography-eyebrow text-primary">404 — Page Not Found</div>
          <h1 className="typography-h1 text-foreground">
            The page you are looking for could not be found
          </h1>
          <p className="typography-lead">
            The link may have moved or the content is not yet published. You can
            return to the homepage or explore our academies.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Button asChild size="lg">
              <Link href="/">
                <ArrowLeft className="size-4" />
                Back to Home
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Contact Office</Link>
            </Button>
          </div>
        </Container>
      </main>
      <SiteFooter />
    </div>
  );
}
