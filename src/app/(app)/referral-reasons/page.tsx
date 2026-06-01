import Link from "next/link";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { api, ApiError } from "@/lib/api";
import type { ReferralReasonAdmin } from "@/lib/types";
import { ReferralReasonsTable } from "./referral-reasons-table";

async function loadReferralReasons(): Promise<ReferralReasonAdmin[]> {
  try {
    const result = await api.get<
      ReferralReasonAdmin[] | { items: ReferralReasonAdmin[] }
    >("/referral-reasons");
    return Array.isArray(result) ? result : (result.items ?? []);
  } catch (error) {
    if (error instanceof ApiError) {
      console.error("referral-reasons fetch failed", error.status);
    }
    return [];
  }
}

export default async function ReferralReasonsPage() {
  const reasons = await loadReferralReasons();
  return (
    <div>
      <PageHeader
        title="Referral reasons"
        description="Reasons clients can be referred to a program."
        action={
          <Button asChild className="bg-sky-600 hover:bg-sky-700">
            <Link href="/referral-reasons/new">
              <Plus className="mr-2 h-4 w-4" /> New reason
            </Link>
          </Button>
        }
      />
      <ReferralReasonsTable data={reasons} />
    </div>
  );
}
