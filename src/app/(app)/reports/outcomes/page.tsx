import { api } from "@/lib/api";
import { oneOf, safe, PERIOD_VALUES } from "../report-fetch";
import { GroupIntro, RateLimitAlert } from "../report-shared";
import type {
  FollowUpClosure,
  ReferralFunnel,
  ReportPeriod,
  ResourceResponsiveness,
  ScreeningCompletion,
} from "../report-types";
import { ReferralFunnelPanel } from "../panels/referral-funnel-panel";
import { ScreeningCompletionPanel } from "../panels/screening-completion-panel";
import { FollowUpClosurePanel } from "../panels/follow-up-closure-panel";
import { ResourceResponsivenessPanel } from "../panels/resource-responsiveness-panel";

/**
 * Outcomes & funder-reporting reports. All four panels are period-driven, so
 * the shell shows the period selector on this route.
 */
export default async function OutcomesReportsPage({
  searchParams,
}: {
  searchParams: Promise<{ period?: string }>;
}) {
  const sp = await searchParams;
  const period = oneOf<ReportPeriod>(sp.period, PERIOD_VALUES, "7d");

  const [funnel, screening, closure, resource] = await Promise.all([
    safe(
      api.get<ReferralFunnel>("/admin/reports/referral-funnel", {
        searchParams: { period },
      }),
    ),
    safe(
      api.get<ScreeningCompletion>("/admin/reports/screening-completion", {
        searchParams: { period },
      }),
    ),
    safe(
      api.get<FollowUpClosure>("/admin/reports/follow-up-closure", {
        searchParams: { period },
      }),
    ),
    safe(
      api.get<ResourceResponsiveness>("/admin/reports/resource-responsiveness", {
        searchParams: { period },
      }),
    ),
  ]);

  const rateLimited = [funnel, screening, closure, resource].some(
    (r) => r.rateLimited,
  );

  return (
    <div className="space-y-6">
      {rateLimited && <RateLimitAlert />}
      <GroupIntro>
        Program results and funder reporting for the selected period.
      </GroupIntro>
      <div className="grid gap-6">
        <ReferralFunnelPanel funnel={funnel.data} />
        <ScreeningCompletionPanel report={screening.data} />
        <FollowUpClosurePanel report={closure.data} />
        <ResourceResponsivenessPanel report={resource.data} />
      </div>
    </div>
  );
}
