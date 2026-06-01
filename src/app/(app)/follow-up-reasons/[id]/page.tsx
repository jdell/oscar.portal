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
import type { FollowUpReason } from "@/lib/types";

async function loadReason(id: string): Promise<FollowUpReason | null> {
  try {
    return await api.get<FollowUpReason>(`/follow-up-reasons/${id}`);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export default async function FollowUpReasonDetailPage({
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
          <Link href="/follow-up-reasons">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to follow-up reasons
          </Link>
        </Button>
        <PageHeader
          title={reason.description}
          action={
            <div className="flex items-center gap-2">
              <Badge variant={reason.isArchived ? "secondary" : "default"}>
                {reason.isArchived ? "Archived" : "Active"}
              </Badge>
              <Button asChild variant="outline">
                <Link href={`/follow-up-reasons/${reason.id}/edit`}>Edit</Link>
              </Button>
            </div>
          }
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <Row label="Reason ID">{reason.id}</Row>
            <Row label="Description">{reason.description}</Row>
            <Row label="Resource key">{reason.textResourceId ?? "—"}</Row>
            <Row label="Position">{reason.position ?? 0}</Row>
            <Row label="Editable">{reason.isEditable ? "Yes" : "No"}</Row>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm">Scheduling</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <Row label="Scheduled time">{reason.scheduledTime ?? "—"}</Row>
            <Row label="Default answer type ID">
              {reason.followUpAnswerTypeId ?? "—"}
            </Row>
            <Row label="Interaction types">
              {reason.interactionTypes && reason.interactionTypes.length > 0
                ? reason.interactionTypes.join(", ")
                : "—"}
            </Row>
            <Row label="Expression">
              <span className="font-mono text-xs">
                {reason.expression ?? "—"}
              </span>
            </Row>
          </CardContent>
        </Card>
      </div>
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
