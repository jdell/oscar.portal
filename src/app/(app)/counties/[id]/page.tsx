import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { api, ApiError } from "@/lib/api";
import type { County } from "@/lib/types";

async function loadCounty(id: string): Promise<County | null> {
  try {
    return await api.get<County>(`/counties/${id}`);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export default async function CountyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const county = await loadCounty(id);
  if (!county) notFound();

  return (
    <div className="space-y-6">
      <div>
        <Button asChild variant="ghost" size="sm" className="mb-2">
          <Link href="/counties">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to counties
          </Link>
        </Button>
        <PageHeader
          title={county.name}
          action={
            <Button asChild variant="outline">
              <Link href={`/counties/${county.id}/edit`}>Edit</Link>
            </Button>
          }
        />
      </div>

      <Card className="max-w-xl">
        <CardHeader>
          <CardTitle className="text-sm">Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <div className="flex justify-between gap-3 border-b py-1.5 last:border-b-0">
            <span className="text-muted-foreground">County ID</span>
            <span>{county.id}</span>
          </div>
          <div className="flex justify-between gap-3 py-1.5">
            <span className="text-muted-foreground">Name</span>
            <span>{county.name}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
