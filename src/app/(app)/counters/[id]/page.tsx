import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Hash } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { api, ApiError } from "@/lib/api";
import type { Counter } from "@/lib/types";

async function loadCounter(id: string): Promise<Counter | null> {
  try {
    return await api.get<Counter>(`/counters/${id}`);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export default async function CounterDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const counter = await loadCounter(id);
  if (!counter) notFound();

  return (
    <div className="space-y-6">
      <div>
        <Button asChild variant="ghost" size="sm" className="mb-2">
          <Link href="/counters">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to counters
          </Link>
        </Button>
        <PageHeader
          title={counter.name}
          description={`Key: ${counter.key}`}
          action={
            <Button asChild variant="outline">
              <Link href={`/counters/${counter.id}/edit`}>Edit</Link>
            </Button>
          }
        />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-sm">
            <Hash size={14} className="text-sky-600" /> Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <Row label="Counter ID">{counter.id}</Row>
          <Row label="Type">{counter.name}</Row>
          <Row label="Key">
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
              {counter.key}
            </code>
          </Row>
          <Row label="Next number">
            <span className="tabular-nums">
              {counter.nextNumber?.toLocaleString() ?? "—"}
            </span>
          </Row>
          <Row label="Max number">
            <span className="tabular-nums">
              {counter.maxNumber
                ? counter.maxNumber.toLocaleString()
                : "—"}
            </span>
          </Row>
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
