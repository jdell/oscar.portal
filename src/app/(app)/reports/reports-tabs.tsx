"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { LineChart, Users, Wrench, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ReportTab {
  href: string;
  label: string;
  icon: LucideIcon;
}

const TABS: ReportTab[] = [
  { href: "/reports/outcomes", label: "Outcomes", icon: LineChart },
  { href: "/reports/equity-reach", label: "Equity & Reach", icon: Users },
  { href: "/reports/operations", label: "Operations & Quality", icon: Wrench },
];

/**
 * Tab strip for the three report groups. Mirrors oscar.cloud's reports shell:
 * the active tab follows the route so deep links highlight correctly, and the
 * shared period is preserved across the period-driven tabs.
 */
export function ReportsTabs() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const period = searchParams.get("period");
  const suffix = period ? `?period=${encodeURIComponent(period)}` : "";

  return (
    <div className="border-b">
      <nav className="-mb-px flex flex-wrap gap-1" aria-label="Report groups">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active =
            pathname === tab.href || pathname.startsWith(`${tab.href}/`);
          return (
            <Link
              key={tab.href}
              href={`${tab.href}${suffix}`}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex items-center gap-2 border-b-2 px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "border-sky-600 text-sky-700"
                  : "border-transparent text-muted-foreground hover:border-muted-foreground/30 hover:text-foreground",
              )}
            >
              <Icon size={16} className="shrink-0" />
              {tab.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
