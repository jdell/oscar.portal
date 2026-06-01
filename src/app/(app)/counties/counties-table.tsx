"use client";

import { useMemo } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/data-table";
import type { County } from "@/lib/types";

export function CountiesTable({ data }: { data: County[] }) {
  const columns = useMemo<ColumnDef<County>[]>(
    () => [
      {
        accessorKey: "name",
        header: "Name",
        cell: ({ row }) => (
          <span className="font-medium">{row.original.name}</span>
        ),
      },
      {
        id: "count",
        header: "",
        cell: () => null,
      },
    ],
    [],
  );

  return (
    <div className="space-y-3">
      <div className="text-sm text-muted-foreground">
        {data.length.toLocaleString()} {data.length === 1 ? "county" : "counties"}
      </div>
      <DataTable
        columns={columns.slice(0, 1)}
        data={data}
        searchKey="name"
        searchPlaceholder="Search by name…"
        rowHref={(c) => `/counties/${c.id}`}
        emptyMessage="No counties found."
      />
    </div>
  );
}
