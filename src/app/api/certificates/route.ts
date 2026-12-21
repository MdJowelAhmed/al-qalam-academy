import { NextResponse } from "next/server";
import {
  createStoredCertificate,
  listStoredCertificates,
} from "@/lib/certificates/certificate-store";
import { generateVerificationQrSvg } from "@/lib/certificates/qr";
import { createCertificateSchema } from "@/lib/certificates/validation";

export const dynamic = "force-dynamic";

export async function GET() {
  const certificates = listStoredCertificates();
  return NextResponse.json({ certificates });
}

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const parsed = createCertificateSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: "Invalid certificate details.",
          details: parsed.error.flatten(),
        },
        { status: 400 }
      );
    }

    const certificate = createStoredCertificate(parsed.data);
    const qrSvg = await generateVerificationQrSvg(certificate.certCode);

    return NextResponse.json(
      { certificate, qrSvg },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to create certificate:", error);
    return NextResponse.json(
      { error: "Could not create certificate. Please try again." },
      { status: 500 }
    );
  }
}
