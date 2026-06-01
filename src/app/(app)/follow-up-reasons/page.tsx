import Link from "next/link";
import { Plus } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { api, ApiError } from "@/lib/api";
import type { FollowUpReason } from "@/lib/types";
import { FollowUpReasonsTable } from "./follow-up-reasons-table";

async function loadReasons(): Promise<FollowUpReason[]> {
  try {
    const result = await api.get<
      FollowUpReason[] | { items: FollowUpReason[] }
    >("/follow-up-reasons");
    return Array.isArray(result) ? result : (result.items ?? []);
  } catch (error) {
    if (error instanceof ApiError) {
      console.error("follow-up-reasons fetch failed", error.status);
    }
    return [];
  }
}

export default async function FollowUpReasonsPage() {
  const reasons = await loadReasons();
  return (
    <div>
      <PageHeader
        title="Follow-up reasons"
        description="Reasons used to schedule follow-up actions with clients."
        action={
          <Button asChild className="bg-sky-600 hover:bg-sky-700">
            <Link href="/follow-up-reasons/new">
              <Plus className="mr-2 h-4 w-4" /> New reason
            </Link>
          </Button>
        }
      />
      <FollowUpReasonsTable data={reasons} />
    </div>
  );
}
