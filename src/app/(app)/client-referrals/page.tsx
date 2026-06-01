import Link from "next/link";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { api, ApiError } from "@/lib/api";
import type { ClientReferral } from "@/lib/types";
import { ClientReferralsTable } from "./client-referrals-table";

async function loadClientReferrals(): Promise<ClientReferral[]> {
  try {
    const result = await api.get<
      ClientReferral[] | { items: ClientReferral[] }
    >("/client-referrals");
    return Array.isArray(result) ? result : (result.items ?? []);
  } catch (error) {
    if (error instanceof ApiError) {
      console.error("client-referrals fetch failed", error.status);
    }
    return [];
  }
}

export default async function ClientReferralsPage() {
  const referrals = await loadClientReferrals();
  return (
    <div>
      <PageHeader
        title="Client referrals"
        description="Sources used to record where a client was referred from."
        action={
          <Button asChild className="bg-sky-600 hover:bg-sky-700">
            <Link href="/client-referrals/new">
              <Plus className="mr-2 h-4 w-4" /> New source
            </Link>
          </Button>
        }
      />
      <ClientReferralsTable data={referrals} />
    </div>
  );
}
