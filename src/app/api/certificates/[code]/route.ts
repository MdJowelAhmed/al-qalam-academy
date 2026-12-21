import { NextResponse } from "next/server";
import { normalizeCertCode } from "@/lib/certificates/certificate-service";
import {
  deleteStoredCertificate,
  findStoredCertificateByCode,
  updateStoredCertificateStatus,
} from "@/lib/certificates/certificate-store";
import { generateVerificationQrSvg } from "@/lib/certificates/qr";
import { updateCertificateStatusSchema } from "@/lib/certificates/validation";

export const dynamic = "force-dynamic";

interface RouteContext {
  params: Promise<{ code: string }>;
}

export async function GET(_request: Request, { params }: RouteContext) {
  const { code: rawCode } = await params;
  const code = normalizeCertCode(rawCode);
  const found = findStoredCertificateByCode(code);

  if (!found) {
    return NextResponse.json(
      { error: "Certificate not found." },
      { status: 404 }
    );
  }

  const qrSvg = await generateVerificationQrSvg(found.certificate.certCode);
  return NextResponse.json({
    certificate: found.certificate,
    isSignatureValid: found.isSignatureValid,
    qrSvg,
  });
}

export async function PATCH(request: Request, { params }: RouteContext) {
  try {
    const { code: rawCode } = await params;
    const code = normalizeCertCode(rawCode);
    const body: unknown = await request.json();
    const parsed = updateCertificateStatusSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid status update payload." },
        { status: 400 }
      );
    }

    const updated = updateStoredCertificateStatus(
      code,
      parsed.data.status,
      parsed.data.revokedReason
    );

    if (!updated) {
      return NextResponse.json(
        { error: "Certificate not found." },
        { status: 404 }
      );
    }

    return NextResponse.json({ certificate: updated });
  } catch (error) {
    console.error("Failed to update certificate:", error);
    return NextResponse.json(
      { error: "Could not update certificate." },
      { status: 500 }
    );
  }
}

export async function DELETE(_request: Request, { params }: RouteContext) {
  const { code: rawCode } = await params;
  const code = normalizeCertCode(rawCode);
  const removed = deleteStoredCertificate(code);

  if (!removed) {
    return NextResponse.json(
      { error: "Certificate not found." },
      { status: 404 }
    );
  }

  return NextResponse.json({ deleted: true, certCode: code });
}
