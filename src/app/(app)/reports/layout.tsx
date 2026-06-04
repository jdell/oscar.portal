import type { ReactNode } from "react";
import { PageHeader } from "@/components/layout/page-header";
import { requireSession } from "@/lib/auth";
import { ReportsTabs } from "./reports-tabs";
import { ReportsToolbar } from "./reports-toolbar";

/**
 * Reports shell: header + period selector + refresh + tab strip, with the
 * active group rendered as {children}. Mirrors oscar.cloud's grouped Reports
 * layout (Outcomes / Equity & Reach / Operations & Quality).
 */
export default async function ReportsLayout({
  children,
}: {
  children: ReactNode;
}) {
  await requireSession();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Reports"
        description="Program outcomes, equity, and operational performance for your organization."
        action={<ReportsToolbar />}
      />
      <ReportsTabs />
      {children}
    </div>
  );
}
