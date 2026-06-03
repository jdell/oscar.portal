import { PageHeader } from "@/components/layout/page-header";
import { requireSession } from "@/lib/auth";
import { ApiKeyForm } from "../api-key-form";

export default async function NewApiKeyPage() {
  await requireSession();
  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader
        title="New API key"
        description="Grant a scoped, optionally expiring key for programmatic access."
      />
      <ApiKeyForm />
    </div>
  );
}
