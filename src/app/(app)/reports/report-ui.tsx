import type { ReactNode } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

/**
 * Shared shell for a single report panel — a card with a title, optional
 * subtitle, and an action slot (typically the CSV export button).
 */
export function ReportPanel({
  title,
  subtitle,
  action,
  children,
  className,
}: {
  title: string;
  subtitle?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Card className={className}>
      <CardHeader className="flex flex-row items-start justify-between gap-3 space-y-0">
        <div className="space-y-1">
          <CardTitle className="text-sm">{title}</CardTitle>
          {subtitle && (
            <p className="text-xs text-muted-foreground">{subtitle}</p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </CardHeader>
      <CardContent className="space-y-4">{children}</CardContent>
    </Card>
  );
}

/** Compact KPI tile used in panel headers (follow-up aging, closure, parity). */
export function StatTile({
  label,
  value,
  accentClass = "text-sky-600",
}: {
  label: string;
  value: number | string | null | undefined;
  accentClass?: string;
}) {
  return (
    <div className="rounded-lg border bg-background p-3">
      <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
        {label}
      </p>
      <p className={cn("mt-1 text-2xl font-semibold tabular-nums", accentClass)}>
        {value == null ? "—" : typeof value === "number" ? value.toLocaleString() : value}
      </p>
    </div>
  );
}

export interface ReportColumn<T> {
  header: string;
  align?: "left" | "right";
  cell: (row: T) => ReactNode;
  className?: string;
}

/** Lightweight presentational table for report rows. */
export function ReportTable<T>({
  columns,
  rows,
  rowKey,
  empty = "No data for this range.",
}: {
  columns: ReportColumn<T>[];
  rows: T[];
  rowKey: (row: T, index: number) => string | number;
  empty?: string;
}) {
  return (
    <div className="overflow-x-auto rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            {columns.map((c) => (
              <TableHead
                key={c.header}
                className={cn(c.align === "right" && "text-right")}
              >
                {c.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.length === 0 ? (
            <TableRow>
              <TableCell
                colSpan={columns.length}
                className="h-20 text-center text-muted-foreground"
              >
                {empty}
              </TableCell>
            </TableRow>
          ) : (
            rows.map((row, i) => (
              <TableRow key={rowKey(row, i)}>
                {columns.map((c) => (
                  <TableCell
                    key={c.header}
                    className={cn(
                      c.align === "right" && "text-right tabular-nums",
                      c.className,
                    )}
                  >
                    {c.cell(row)}
                  </TableCell>
                ))}
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}

export interface BarItem {
  label: string;
  value: number;
  display?: string;
  colorClass?: string;
}

/** Horizontal bar list — the portal's lightweight stand-in for a bar chart. */
export function BarList({ items }: { items: BarItem[] }) {
  const max = Math.max(1, ...items.map((i) => i.value));
  return (
    <ul className="space-y-2.5">
      {items.map((it) => {
        const w = (it.value / max) * 100;
        return (
          <li key={it.label} className="space-y-1">
            <div className="flex items-baseline justify-between gap-2 text-xs">
              <span className="truncate font-medium">{it.label}</span>
              <span className="shrink-0 tabular-nums text-muted-foreground">
                {it.display ?? it.value.toLocaleString()}
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div
                className={cn("h-full rounded-full", it.colorClass ?? "bg-sky-600")}
                style={{ width: `${w}%` }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/** Section sub-heading used inside a panel (e.g. "By reason", "Top resources"). */
export function PanelSubheading({ children }: { children: ReactNode }) {
  return (
    <h3 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
      {children}
    </h3>
  );
}
