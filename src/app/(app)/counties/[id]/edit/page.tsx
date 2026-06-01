import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/layout/page-header";
import { api, ApiError } from "@/lib/api";
import type { County } from "@/lib/types";
import { CountyForm } from "../../county-form";

async function loadCounty(id: string): Promise<County | null> {
  try {
    return await api.get<County>(`/counties/${id}`);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export default async function EditCountyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const county = await loadCounty(id);
  if (!county) notFound();
  return (
    <div className="max-w-xl">
      <Button asChild variant="ghost" size="sm" className="mb-2">
        <Link href={`/counties/${id}`}>
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to county
        </Link>
      </Button>
      <PageHeader title={`Edit ${county.name}`} />
      <CountyForm initial={county} />
    </div>
  );
}
