"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { certificateConfig } from "@/config/certificate.config";

interface VerifyLookupFormProps {
  defaultCode?: string;
}

export function VerifyLookupForm({ defaultCode = "" }: VerifyLookupFormProps) {
  const router = useRouter();
  const [code, setCode] = React.useState(defaultCode);
  const [error, setError] = React.useState<string | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const normalized = code.trim().toUpperCase();
    if (normalized.length < 6) {
      setError("Enter the certificate number printed on the certificate.");
      return;
    }
    setError(null);
    router.push(`${certificateConfig.verifyPath}/${encodeURIComponent(normalized)}`);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-2" noValidate>
      <Label htmlFor="cert-code">Certificate number</Label>
      <div className="flex flex-col gap-2.5 sm:flex-row">
        <Input
          id="cert-code"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          placeholder={`e.g. ${certificateConfig.codePrefix}-26-9F3A1C`}
          autoComplete="off"
          spellCheck={false}
          className="font-mono uppercase"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? "cert-code-error" : undefined}
        />
        <Button type="submit" className="shrink-0">
          <Search className="size-4" />
          Verify
        </Button>
      </div>
      {error && (
        <p id="cert-code-error" className="typography-caption font-medium text-destructive">
          {error}
        </p>
      )}
    </form>
  );
}
