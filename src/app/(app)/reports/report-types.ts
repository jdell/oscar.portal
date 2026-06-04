// Response shapes for the Admin → Reports endpoints (oscar.apii AdminReportsController).
// Mirrors the C# DTOs in oscar.apii (camelCase over the wire) and the Angular
// report.model.ts in oscar.cloud.

// ===== Referral conversion (period-windowed by DateOfReferral) =====
export interface ReferralFunnelType {
  type: string; // 'medical' | 'healthy-living'
  total: number;
  completed: number;
  completionRate: number; // 0..1
  avgDaysToCompletion: number | null;
  completedWithin30Days: number;
}

export interface ReferralReasonFunnel {
  reasonId: number;
  reasonLabel: string;
  total: number;
  completed: number;
}

export interface ReferralVelocityPoint {
  date: string;
  avgDaysToCompletion: number | null;
  completed: number;
}

export interface ReferralFunnel {
  period: string;
  byType: ReferralFunnelType[];
  byReason: ReferralReasonFunnel[]; // medical only
  velocityTrend: ReferralVelocityPoint[];
}

// ===== Cancer-screening completion (period-windowed) =====
export interface ScreeningTypeCompletion {
  cancerTypeId: number; // 1 cervical, 2 breast, 3 colorectal
  total: number;
  completed: number;
  completionRate: number;
}

export interface ScreeningTrendPoint {
  date: string;
  total: number;
  completed: number;
}

export interface ScreeningCompletion {
  period: string;
  byType: ScreeningTypeCompletion[];
  trend: ScreeningTrendPoint[];
}

// ===== Follow-up closure (period-windowed) =====
export interface FollowUpReasonClosure {
  reasonId: number | null;
  reasonLabel: string | null;
  total: number;
  completed: number;
  overdue: number;
}

export interface FollowUpClosure {
  period: string;
  total: number;
  completed: number;
  overdue: number;
  closureRate: number;
  avgDaysToCompletion: number | null;
  completedWithin7Days: number;
  byReason: FollowUpReasonClosure[];
}

// ===== Equity / demographic disparity =====
export type EquityDimension =
  | "race"
  | "gender"
  | "language"
  | "family-income"
  | "years-in-us"
  | "education";

export type EquityMetric =
  | "screening-completion"
  | "referral-completion"
  | "followup-closure";

export interface EquityGroup {
  key: number | null;
  label: string;
  participants: number;
  numerator: number;
  denominator: number;
  rate: number; // 0..1
}

export interface EquityReport {
  dimension: string;
  metric: string;
  groups: EquityGroup[];
  parityIndex: number | null; // max(rate)/min(rate) across groups with a denominator
}

// ===== Cohort engagement & retention =====
export interface CohortRetentionRow {
  agencyId: number;
  agencyName: string;
  cohortId: string;
  pid: number;
  startDate: string;
  endDate: string;
  enrolled: number;
  plannedSessions: number;
  sessionsHeld: number;
  attendanceRate: number; // 0..1
  completed: number;
  completionRate: number; // 0..1
}

export interface CohortRetention {
  cohorts: CohortRetentionRow[];
}

// ===== Geographic reach (by participant address city or zip) =====
export type GeographicGroupBy = "city" | "zip";

export interface GeographicReachRow {
  area: string; // city name or zip code
  state: string;
  participants: number;
  atRisk: number;
  atRiskRate: number; // 0..1
}

export interface GeographicReach {
  groupBy: string;
  rows: GeographicReachRow[];
  unspecified: number;
}

// ===== Follow-up operations (open-work worklist) =====
export interface FollowUpAging {
  dueNext7: number;
  overdue0to7: number;
  overdue8to30: number;
  overdue30Plus: number;
}

export interface StaffWorkload {
  staffMemberId: number;
  staffName: string;
  open: number;
  overdue: number;
  dueNext7: number;
  oldestOverdueDays: number;
}

export interface FollowUpOperations {
  aging: FollowUpAging;
  byStaff: StaffWorkload[];
}

// ===== Resource responsiveness (medical referral targets) =====
export interface ResourceResponsivenessRow {
  resourceId: number;
  resourceName: string;
  referrals: number;
  completed: number;
  completionRate: number; // 0..1
  avgDaysToCompletion: number | null;
}

export interface ResourceResponsiveness {
  period: string;
  rows: ResourceResponsivenessRow[];
}

// ===== Participant data completeness =====
export interface FieldCompleteness {
  field: string; // firstName, lastName, dob, email, phone, address, agency, staff
  populated: number;
  rate: number; // 0..1
}

export interface DataCompleteness {
  totalParticipants: number;
  fields: FieldCompleteness[];
}

// ===== Agency scorecard =====
export interface AgencyScorecardRow {
  agencyId: number;
  agencyName: string;
  participants: number;
  newInPeriod: number;
  atRisk: number;
  referrals: number;
  openFollowUps: number;
  followUpClosureRate: number; // 0..1
}

export interface AgencyScorecard {
  period: string;
  rows: AgencyScorecardRow[];
}

// ===== Staff productivity =====
export interface StaffProductivityRow {
  staffMemberId: number;
  staffName: string;
  interactions: number;
  followUpsCompleted: number;
}

export interface StaffProductivity {
  period: string;
  rows: StaffProductivityRow[];
}

// ===== Shared control vocab =====
export type ReportPeriod = "7d" | "30d" | "90d" | "365d";

export const REPORT_PERIODS: { value: ReportPeriod; label: string }[] = [
  { value: "7d", label: "Last 7 days" },
  { value: "30d", label: "Last 30 days" },
  { value: "90d", label: "Last 90 days" },
  { value: "365d", label: "Last year" },
];

export const EQUITY_DIMENSIONS: { value: EquityDimension; label: string }[] = [
  { value: "race", label: "Race" },
  { value: "gender", label: "Gender" },
  { value: "language", label: "Language" },
  { value: "family-income", label: "Family income" },
  { value: "years-in-us", label: "Years in US" },
  { value: "education", label: "Education" },
];

export const EQUITY_METRICS: { value: EquityMetric; label: string }[] = [
  { value: "screening-completion", label: "Screening completion" },
  { value: "referral-completion", label: "Referral completion" },
  { value: "followup-closure", label: "Follow-up closure" },
];

export const GEOGRAPHIC_GROUP_BY: { value: GeographicGroupBy; label: string }[] =
  [
    { value: "city", label: "City" },
    { value: "zip", label: "ZIP" },
  ];

export const CANCER_TYPE_LABELS: Record<number, string> = {
  1: "Cervical",
  2: "Breast",
  3: "Colorectal",
};

export const DATA_COMPLETENESS_FIELD_LABELS: Record<string, string> = {
  firstName: "First name",
  lastName: "Last name",
  dob: "Date of birth",
  email: "Email",
  phone: "Phone",
  address: "Address",
  agency: "Agency",
  staff: "Staff",
};
