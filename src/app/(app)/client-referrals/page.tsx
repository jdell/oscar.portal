import Link from "next/link";
import { Plus, Send, CheckCircle2, Users, TrendingUp, Trophy } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { KpiCard } from "@/components/kpi-card";
import { api, ApiError } from "@/lib/api";
import type {
  ClientReferral,
  ClientReferralParticipantCount,
} from "@/lib/types";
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

async function loadParticipantCounts(): Promise<
  ClientReferralParticipantCount[]
> {
  try {
    return await api.get<ClientReferralParticipantCount[]>(
      "/client-referrals/participant-counts",
    );
  } catch (error) {
    if (error instanceof ApiError) {
      console.error("participant-counts fetch failed", error.status);
    }
    return [];
  }
}

export default async function ClientReferralsPage() {
  const [referrals, participantCounts] = await Promise.all([
    loadClientReferrals(),
    loadParticipantCounts(),
  ]);

  const counts: Record<number, number> = {};
  for (const row of participantCounts) {
    counts[row.clientReferralId] = row.participantCount;
  }

  const total = referrals.length;
  const active = referrals.filter((r) => r.active).length;
  const participantsReferred = participantCounts.reduce(
    (sum, r) => sum + r.participantCount,
    0,
  );
  const avgPerReferral = total
    ? Math.round((participantsReferred / total) * 10) / 10
    : 0;

  const topReferrals = referrals
    .map((referral) => ({
      referral,
      count: counts[referral.id] ?? 0,
      share: participantsReferred
        ? (counts[referral.id] ?? 0) / participantsReferred
        : 0,
    }))
    .filter((row) => row.count > 0)
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);

  return (
    <div className="space-y-6">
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

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Sources"
          value={total}
          icon={<Send size={16} />}
          accent="#0284c7"
        />
        <KpiCard
          title="Active"
          value={active}
          icon={<CheckCircle2 size={16} />}
          accent="#22c55e"
        />
        <KpiCard
          title="Participants referred"
          value={participantsReferred}
          icon={<Users size={16} />}
          accent="#6366f1"
        />
        <KpiCard
          title="Avg per source"
          value={avgPerReferral}
          icon={<TrendingUp size={16} />}
          accent="#f59e0b"
        />
      </div>

      {topReferrals.length > 0 && (
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Trophy size={14} className="text-amber-500" />
              Top referral sources
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ol className="space-y-3">
              {topReferrals.map((row, i) => (
                <li
                  key={row.referral.id}
                  className="flex items-center gap-3"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold">
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-sm font-medium">
                        {row.referral.name}
                      </span>
                      <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                        {row.count.toLocaleString()} ·{" "}
                        {Math.round(row.share * 100)}%
                      </span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-sky-600"
                        style={{ width: `${Math.round(row.share * 100)}%` }}
                      />
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      )}

      <ClientReferralsTable data={referrals} counts={counts} />
    </div>
  );
}
