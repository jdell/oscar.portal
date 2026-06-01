import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/layout/page-header";
import { api, ApiError } from "@/lib/api";
import type { ReferralReasonAdmin } from "@/lib/types";
import { ReferralReasonForm } from "../../referral-reason-form";

async function loadReason(id: string): Promise<ReferralReasonAdmin | null> {
  try {
    return await api.get<ReferralReasonAdmin>(`/referral-reasons/${id}`);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export default async function EditReferralReasonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const reason = await loadReason(id);
  if (!reason) notFound();
  return (
    <div className="max-w-xl">
      <Button asChild variant="ghost" size="sm" className="mb-2">
        <Link href={`/referral-reasons/${id}`}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to referral reason
        </Link>
      </Button>
      <PageHeader title={`Edit ${reason.name}`} />
      <ReferralReasonForm initial={reason} />
    </div>
  );
}
