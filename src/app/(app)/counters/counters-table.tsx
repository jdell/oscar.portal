"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import type { ColumnDef } from "@tanstack/react-table";
import { Eye, MoreHorizontal, Pencil, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { DataTable } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ConfirmDialog } from "@/components/confirm-dialog";
import type { Counter } from "@/lib/types";

export function CountersTable({ data }: { data: Counter[] }) {
  const router = useRouter();
  const [pendingDelete, setPendingDelete] = useState<Counter | null>(null);

  const handleDelete = async () => {
    if (!pendingDelete) return;
    const response = await fetch(`/api/counters/${pendingDelete.id}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      const body = await response.json().catch(() => ({}));
      toast.error(body.message ?? "Delete failed");
      return;
    }
    toast.success("Counter deleted");
    router.refresh();
  };

  const columns = useMemo<ColumnDef<Counter>[]>(
    () => [
      {
        accessorKey: "name",
        header: "Type",
        cell: ({ row }) => (
          <span className="font-medium">{row.original.name}</span>
        ),
      },
      {
        accessorKey: "key",
        header: "Key",
        cell: ({ row }) => (
          <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
            {row.original.key}
          </code>
        ),
      },
      {
        accessorKey: "nextNumber",
        header: "Next number",
        cell: ({ row }) => (
          <span className="tabular-nums">
            {row.original.nextNumber?.toLocaleString() ?? "—"}
          </span>
        ),
      },
      {
        accessorKey: "maxNumber",
        header: "Max number",
        cell: ({ row }) =>
          row.original.maxNumber ? (
            <span className="tabular-nums text-muted-foreground">
              {row.original.maxNumber.toLocaleString()}
            </span>
          ) : (
            <span className="text-muted-foreground">—</span>
          ),
      },
      {
        id: "actions",
        header: "",
        cell: ({ row }) => {
          const counter = row.original;
          return (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex justify-end"
            >
              <DropdownMenu>
                <DropdownMenuTrigger
                  render={
                    <Button variant="ghost" size="icon-sm" aria-label="Actions">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  }
                />
                <DropdownMenuContent align="end">
                  <DropdownMenuItem
                    onClick={() => router.push(`/counters/${counter.id}`)}
                  >
                    <Eye className="mr-2 h-4 w-4" /> View
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => router.push(`/counters/${counter.id}/edit`)}
                  >
                    <Pencil className="mr-2 h-4 w-4" /> Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    variant="destructive"
                    onClick={() => setPendingDelete(counter)}
                  >
                    <Trash2 className="mr-2 h-4 w-4" /> Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          );
        },
      },
    ],
    [router],
  );

  return (
    <div className="space-y-4">
      <DataTable
        columns={columns}
        data={data}
        searchKey="name"
        searchPlaceholder="Search by type…"
        rowHref={(c) => `/counters/${c.id}`}
        emptyMessage="No counters yet."
      />
      <ConfirmDialog
        open={pendingDelete !== null}
        onOpenChange={(open) => !open && setPendingDelete(null)}
        title="Delete counter?"
        description={
          pendingDelete
            ? `This will permanently delete "${pendingDelete.name}". This action cannot be undone.`
            : undefined
        }
        confirmLabel="Delete"
        destructive
        onConfirm={handleDelete}
      />
    </div>
  );
}
