import { redirect } from "next/navigation";

export default function IssuePreviewRedirectPage() {
  redirect("/admin/certificates");
}
