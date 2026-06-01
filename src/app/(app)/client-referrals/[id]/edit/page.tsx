import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/layout/page-header";
import { api, ApiError } from "@/lib/api";
import type { ClientReferral } from "@/lib/types";
import { ClientReferralForm } from "../../client-referral-form";

async function loadReferral(id: string): Promise<ClientReferral | null> {
  try {
    return await api.get<ClientReferral>(`/client-referrals/${id}`);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export default async function EditClientReferralPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const referral = await loadReferral(id);
  if (!referral) notFound();
  return (
    <div className="max-w-xl">
      <Button asChild variant="ghost" size="sm" className="mb-2">
        <Link href={`/client-referrals/${id}`}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to source
        </Link>
      </Button>
      <PageHeader title={`Edit ${referral.name}`} />
      <ClientReferralForm initial={referral} />
    </div>
  );
}
