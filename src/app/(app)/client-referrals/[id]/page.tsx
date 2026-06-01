import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { api, ApiError } from "@/lib/api";
import type { ClientReferral } from "@/lib/types";

async function loadReferral(id: string): Promise<ClientReferral | null> {
  try {
    return await api.get<ClientReferral>(`/client-referrals/${id}`);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export default async function ClientReferralDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const referral = await loadReferral(id);
  if (!referral) notFound();

  return (
    <div className="space-y-6">
      <div>
        <Button asChild variant="ghost" size="sm" className="mb-2">
          <Link href="/client-referrals">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to client referrals
          </Link>
        </Button>
        <PageHeader
          title={referral.name}
          action={
            <div className="flex items-center gap-2">
              <Badge variant={referral.active ? "default" : "secondary"}>
                {referral.active ? "Active" : "Inactive"}
              </Badge>
              <Button asChild variant="outline">
                <Link href={`/client-referrals/${referral.id}/edit`}>Edit</Link>
              </Button>
            </div>
          }
        />
      </div>
      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle className="text-sm">Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <Row label="Source ID">{referral.id}</Row>
          <Row label="Name">{referral.name}</Row>
          <Row label="Status">{referral.active ? "Active" : "Inactive"}</Row>
        </CardContent>
      </Card>
    </div>
  );
}

function Row({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex justify-between gap-3 border-b py-1.5 last:border-b-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-foreground truncate">{children}</span>
    </div>
  );
}
