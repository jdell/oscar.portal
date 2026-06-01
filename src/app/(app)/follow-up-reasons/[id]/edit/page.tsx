import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/layout/page-header";
import { api, ApiError } from "@/lib/api";
import type { FollowUpReason } from "@/lib/types";
import { FollowUpReasonForm } from "../../follow-up-reason-form";

async function loadReason(id: string): Promise<FollowUpReason | null> {
  try {
    return await api.get<FollowUpReason>(`/follow-up-reasons/${id}`);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export default async function EditFollowUpReasonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const reason = await loadReason(id);
  if (!reason) notFound();
  return (
    <div className="max-w-2xl">
      <Button asChild variant="ghost" size="sm" className="mb-2">
        <Link href={`/follow-up-reasons/${id}`}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to follow-up reason
        </Link>
      </Button>
      <PageHeader title={`Edit ${reason.description}`} />
      <FollowUpReasonForm initial={reason} />
    </div>
  );
}
