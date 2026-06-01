import Link from "next/link";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { api, ApiError } from "@/lib/api";
import type { County } from "@/lib/types";
import { CountiesTable } from "./counties-table";

async function loadCounties(): Promise<County[]> {
  try {
    const result = await api.get<County[] | { items: County[] }>("/counties");
    return Array.isArray(result) ? result : (result.items ?? []);
  } catch (error) {
    if (error instanceof ApiError) {
      console.error("counties fetch failed", error.status);
    }
    return [];
  }
}

export default async function CountiesPage() {
  const counties = await loadCounties();
  return (
    <div>
      <PageHeader
        title="Counties"
        description="Geographic counties used across agencies and referrals."
        action={
          <Button asChild className="bg-sky-600 hover:bg-sky-700">
            <Link href="/counties/new">
              <Plus className="mr-2 h-4 w-4" /> New county
            </Link>
          </Button>
        }
      />
      <CountiesTable data={counties} />
    </div>
  );
}
