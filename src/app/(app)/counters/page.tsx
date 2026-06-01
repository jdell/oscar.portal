import Link from "next/link";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { api, ApiError } from "@/lib/api";
import type { Counter } from "@/lib/types";
import { CountersTable } from "./counters-table";

async function loadCounters(): Promise<Counter[]> {
  try {
    const result = await api.get<Counter[] | { items: Counter[] }>("/counters");
    return Array.isArray(result) ? result : (result.items ?? []);
  } catch (error) {
    if (error instanceof ApiError) {
      console.error("counters fetch failed", error.status);
    }
    return [];
  }
}

export default async function CountersPage() {
  const counters = await loadCounters();
  return (
    <div>
      <PageHeader
        title="Counters"
        description="Sequence counters used to generate identifiers in your organization."
        action={
          <Button asChild className="bg-sky-600 hover:bg-sky-700">
            <Link href="/counters/new">
              <Plus className="mr-2 h-4 w-4" /> New counter
            </Link>
          </Button>
        }
      />
      <CountersTable data={counters} />
    </div>
  );
}
