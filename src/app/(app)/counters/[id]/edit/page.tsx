import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/layout/page-header";
import { api, ApiError } from "@/lib/api";
import type { Counter } from "@/lib/types";
import { CounterForm } from "../../counter-form";

async function loadCounter(id: string): Promise<Counter | null> {
  try {
    return await api.get<Counter>(`/counters/${id}`);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export default async function EditCounterPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const counter = await loadCounter(id);
  if (!counter) notFound();
  return (
    <div className="max-w-2xl">
      <Button asChild variant="ghost" size="sm" className="mb-2">
        <Link href={`/counters/${id}`}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to counter
        </Link>
      </Button>
      <PageHeader title={`Edit ${counter.name}`} />
      <CounterForm initial={counter} />
    </div>
  );
}
