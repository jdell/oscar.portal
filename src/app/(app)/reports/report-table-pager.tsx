"use client";

import { useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

/**
 * Client paginator for the report tables. Rows are pre-rendered server-side in
 * `ReportTable` and handed over as `ReactNode[]`, so the panels' `cell` render
 * functions never have to cross the server→client boundary. Pagination,
 * page-size selection, and navigation are all handled here on the client.
 *
 * Matches oscar.cloud: the pager only appears once the data exceeds the base
 * page size (10 for most reports, 12 for the agency/staff scorecards).
 */
export function ReportTablePager({
  headerRow,
  bodyRows,
  columnCount,
  empty,
  pageSize: basePageSize,
}: {
  headerRow: ReactNode;
  bodyRows: ReactNode[];
  columnCount: number;
  empty: ReactNode;
  pageSize: number;
}) {
  const total = bodyRows.length;
  const paginated = total > basePageSize;

  const [pageSize, setPageSize] = useState(basePageSize);
  const [page, setPage] = useState(0);

  const effectivePageSize = paginated ? pageSize : Math.max(total, 1);
  const pageCount = Math.max(1, Math.ceil(total / effectivePageSize));
  const safePage = Math.min(page, pageCount - 1);
  const start = safePage * effectivePageSize;
  const visible = paginated
    ? bodyRows.slice(start, start + effectivePageSize)
    : bodyRows;

  const sizeOptions = Array.from(
    new Set([basePageSize, ...PAGE_SIZE_OPTIONS]),
  ).sort((a, b) => a - b);

  const changePageSize = (next: number) => {
    setPageSize(next);
    setPage(0);
  };

  return (
    <div className="rounded-md border">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>{headerRow}</TableHeader>
          <TableBody>
            {total === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={columnCount}
                  className="h-20 text-center text-muted-foreground"
                >
                  {empty}
                </TableCell>
              </TableRow>
            ) : (
              visible
            )}
          </TableBody>
        </Table>
      </div>

      {paginated && (
        <div className="flex flex-col gap-2 border-t px-3 py-2 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <span className="tabular-nums">
            Showing {start + 1}–{Math.min(start + effectivePageSize, total)} of{" "}
            {total}
          </span>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="hidden sm:inline">Rows per page</span>
              <Select
                value={String(pageSize)}
                onValueChange={(v) => changePageSize(Number(v))}
              >
                <SelectTrigger className="h-7 w-[4.5rem]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {sizeOptions.map((s) => (
                    <SelectItem key={s} value={String(s)}>
                      {s}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-1">
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="h-7 w-7"
                disabled={safePage === 0}
                onClick={() => setPage(safePage - 1)}
                aria-label="Previous page"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="tabular-nums">
                Page {safePage + 1} of {pageCount}
              </span>
              <Button
                type="button"
                variant="outline"
                size="icon"
                className="h-7 w-7"
                disabled={safePage >= pageCount - 1}
                onClick={() => setPage(safePage + 1)}
                aria-label="Next page"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
