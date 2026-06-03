import { AlertCircle } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { api, ApiError } from "@/lib/api";
import { requireSession } from "@/lib/auth";
import { SegmentedControl } from "./report-controls";
import {
  REPORT_PERIODS,
  type AgencyScorecard,
  type CohortRetention,
  type DataCompleteness,
  type EquityDimension,
  type EquityMetric,
  type EquityReport,
  type FollowUpClosure,
  type FollowUpOperations,
  type GeographicGroupBy,
  type GeographicReach,
  type ReferralFunnel,
  type ReportPeriod,
  type ResourceResponsiveness,
  type ScreeningCompletion,
  type StaffProductivity,
} from "./report-types";
import { FollowUpOperationsPanel } from "./panels/follow-up-operations-panel";
import { AgencyScorecardPanel } from "./panels/agency-scorecard-panel";
import { StaffProductivityPanel } from "./panels/staff-productivity-panel";
import { ScreeningCompletionPanel } from "./panels/screening-completion-panel";
import { FollowUpClosurePanel } from "./panels/follow-up-closure-panel";
import { ReferralFunnelPanel } from "./panels/referral-funnel-panel";
import { ResourceResponsivenessPanel } from "./panels/resource-responsiveness-panel";
import { EquityPanel } from "./panels/equity-panel";
import { CohortRetentionPanel } from "./panels/cohort-retention-panel";
import { GeographicReachPanel } from "./panels/geographic-reach-panel";
import { DataCompletenessPanel } from "./panels/data-completeness-panel";

interface ReportSearchParams {
  period?: string;
  equityDimension?: string;
  equityMetric?: string;
  geo?: string;
}

const PERIOD_VALUES: ReportPeriod[] = ["7d", "30d", "90d", "365d"];
const EQUITY_DIMENSION_VALUES: EquityDimension[] = [
  "race",
  "gender",
  "language",
  "family-income",
  "years-in-us",
  "education",
];
const EQUITY_METRIC_VALUES: EquityMetric[] = [
  "screening-completion",
  "referral-completion",
  "followup-closure",
];
const GEO_VALUES: GeographicGroupBy[] = ["city", "zip"];

function oneOf<T extends string>(value: string | undefined, allowed: T[], fallback: T): T {
  return allowed.includes(value as T) ? (value as T) : fallback;
}

interface SafeResult<T> {
  data: T | null;
  rateLimited: boolean;
}

async function safe<T>(promise: Promise<T>): Promise<SafeResult<T>> {
  try {
    return { data: await promise, rateLimited: false };
  } catch (error) {
    if (error instanceof ApiError) {
      if (error.status === 429) return { data: null, rateLimited: true };
      console.error("admin/reports failed", error.status);
    } else {
      console.error("admin/reports failed", error);
    }
    return { data: null, rateLimited: false };
  }
}

export default async function ReportsPage({
  searchParams,
}: {
  searchParams: Promise<ReportSearchParams>;
}) {
  const sp = await searchParams;
  const period = oneOf<ReportPeriod>(sp.period, PERIOD_VALUES, "7d");
  const equityDimension = oneOf<EquityDimension>(
    sp.equityDimension,
    EQUITY_DIMENSION_VALUES,
    "race",
  );
  const equityMetric = oneOf<EquityMetric>(
    sp.equityMetric,
    EQUITY_METRIC_VALUES,
    "screening-completion",
  );
  const geo = oneOf<GeographicGroupBy>(sp.geo, GEO_VALUES, "city");

  await requireSession();

  const results = await Promise.all([
    safe(api.get<FollowUpOperations>("/admin/reports/follow-up-operations")),
    safe(
      api.get<AgencyScorecard>("/admin/reports/agency-scorecard", {
        searchParams: { period },
      }),
    ),
    safe(
      api.get<StaffProductivity>("/admin/reports/staff-productivity", {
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
      api.get<ReferralFunnel>("/admin/reports/referral-funnel", {
        searchParams: { period },
      }),
    ),
    safe(
      api.get<ResourceResponsiveness>("/admin/reports/resource-responsiveness", {
        searchParams: { period },
      }),
    ),
    safe(
      api.get<EquityReport>("/admin/reports/equity", {
        searchParams: { dimension: equityDimension, metric: equityMetric },
      }),
    ),
    safe(api.get<CohortRetention>("/admin/reports/cohort-retention")),
    safe(
      api.get<GeographicReach>("/admin/reports/geographic-reach", {
        searchParams: { groupBy: geo },
      }),
    ),
    safe(api.get<DataCompleteness>("/admin/reports/data-completeness")),
  ]);

  const rateLimited = results.some((r) => r.rateLimited);
  const [
    operations,
    scorecard,
    productivity,
    screening,
    closure,
    funnel,
    resource,
    equity,
    cohort,
    geographic,
    completeness,
  ] = results;

  return (
    <div className="space-y-6">
      {rateLimited && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Too many requests</AlertTitle>
          <AlertDescription>
            The server is rate-limiting requests. Please wait a moment and
            refresh the page.
          </AlertDescription>
        </Alert>
      )}

      <PageHeader
        title="Reports"
        description="Outcomes, equity, and operational performance for your organization."
        action={
          <SegmentedControl
            paramKey="period"
            value={period}
            options={REPORT_PERIODS}
            ariaLabel="Reporting period"
          />
        }
      />

      <div className="grid gap-6">
        <FollowUpOperationsPanel report={operations.data} />
        <AgencyScorecardPanel report={scorecard.data} />
        <StaffProductivityPanel report={productivity.data} />
        <ScreeningCompletionPanel report={screening.data} />
        <FollowUpClosurePanel report={closure.data} />
        <ReferralFunnelPanel funnel={funnel.data} />
        <ResourceResponsivenessPanel report={resource.data} />
        <EquityPanel
          report={equity.data}
          dimension={equityDimension}
          metric={equityMetric}
        />
        <CohortRetentionPanel report={cohort.data} />
        <GeographicReachPanel report={geographic.data} groupBy={geo} />
        <DataCompletenessPanel report={completeness.data} />
      </div>
    </div>
  );
}
