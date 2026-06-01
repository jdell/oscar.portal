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
import type { ReferralReasonAdmin } from "@/lib/types";

async function loadReason(id: string): Promise<ReferralReasonAdmin | null> {
  try {
    return await api.get<ReferralReasonAdmin>(`/referral-reasons/${id}`);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export default async function ReferralReasonDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const reason = await loadReason(id);
  if (!reason) notFound();

  return (
    <div className="space-y-6">
      <div>
        <Button asChild variant="ghost" size="sm" className="mb-2">
          <Link href="/referral-reasons">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to referral reasons
          </Link>
        </Button>
        <PageHeader
          title={reason.name}
          action={
            <div className="flex items-center gap-2">
              <Badge variant={reason.isActive ? "default" : "secondary"}>
                {reason.isActive ? "Active" : "Inactive"}
              </Badge>
              <Button asChild variant="outline">
                <Link href={`/referral-reasons/${reason.id}/edit`}>Edit</Link>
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
          <Row label="Reason ID">{reason.id}</Row>
          <Row label="Name">{reason.name}</Row>
          <Row label="Status">{reason.isActive ? "Active" : "Inactive"}</Row>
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
