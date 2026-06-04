import { redirect } from "next/navigation";

/** /reports has no content of its own — send to the first group, keeping period. */
export default async function ReportsIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ period?: string }>;
}) {
  const sp = await searchParams;
  const period = typeof sp.period === "string" ? sp.period : undefined;
  redirect(
    period
      ? `/reports/outcomes?period=${encodeURIComponent(period)}`
      : "/reports/outcomes",
  );
}
