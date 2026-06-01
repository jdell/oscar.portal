"use client";

import { useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { X } from "lucide-react";
import { DataTable } from "@/components/data-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { FollowUpReason } from "@/lib/types";

type StatusFilter = "all" | "active" | "archived";

export function FollowUpReasonsTable({ data }: { data: FollowUpReason[] }) {
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("active");

  const filtered = useMemo(() => {
    return data.filter((r) => {
      if (statusFilter === "active" && r.isArchived) return false;
      if (statusFilter === "archived" && !r.isArchived) return false;
      return true;
    });
  }, [data, statusFilter]);

  const hasActiveFilters = statusFilter !== "all";

  const columns = useMemo<ColumnDef<FollowUpReason>[]>(
    () => [
      {
        accessorKey: "description",
        header: "Description",
        cell: ({ row }) => (
          <span className="font-medium">{row.original.description}</span>
        ),
      },
      {
        accessorKey: "textResourceId",
        header: "Resource key",
        cell: ({ row }) => (
          <span className="font-mono text-xs text-muted-foreground">
            {row.original.textResourceId ?? "—"}
          </span>
        ),
      },
      {
        accessorKey: "scheduledTime",
        header: "Scheduled time",
        cell: ({ row }) => row.original.scheduledTime ?? "—",
      },
      {
        accessorKey: "isEditable",
        header: "Editable",
        cell: ({ row }) =>
          row.original.isEditable ? (
            <Badge variant="outline">Yes</Badge>
          ) : (
            <span className="text-muted-foreground">No</span>
          ),
      },
      {
        accessorKey: "isArchived",
        header: "Status",
        cell: ({ row }) => (
          <Badge variant={row.original.isArchived ? "secondary" : "default"}>
            {row.original.isArchived ? "Archived" : "Active"}
          </Badge>
        ),
      },
    ],
    [],
  );

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-end gap-3">
        <div className="space-y-1">
          <Label className="text-xs">Status</Label>
          <Select
            value={statusFilter}
            onValueChange={(v) => setStatusFilter((v ?? "active") as StatusFilter)}
          >
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="archived">Archived</SelectItem>
              <SelectItem value="all">All</SelectItem>
            </SelectContent>
          </Select>
        </div>
        {hasActiveFilters && statusFilter !== "active" && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setStatusFilter("active")}
          >
            <X className="mr-1 h-3.5 w-3.5" /> Reset
          </Button>
        )}
      </div>
      <div className="text-sm text-muted-foreground">
        {filtered.length.toLocaleString()} of {data.length.toLocaleString()}{" "}
        {data.length === 1 ? "reason" : "reasons"}
      </div>
      <DataTable
        columns={columns}
        data={filtered}
        searchKey="description"
        searchPlaceholder="Search by description…"
        rowHref={(r) => `/follow-up-reasons/${r.id}`}
        emptyMessage="No follow-up reasons found."
      />
    </div>
  );
}
