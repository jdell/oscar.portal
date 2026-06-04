"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Manual data refresh for the report pages. `router.refresh()` re-runs the
 * server components for the current route (re-fetching the report endpoints)
 * while keeping the transition pending until the refetch resolves.
 */
export function ReportsRefreshButton() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [lastRefreshed, setLastRefreshed] = useState<Date | null>(null);

  const refresh = () => {
    startTransition(() => {
      router.refresh();
      setLastRefreshed(new Date());
    });
  };

  return (
    <div className="flex items-center gap-2">
      {lastRefreshed && !pending && (
        <span className="hidden text-xs text-muted-foreground sm:inline">
          Updated{" "}
          {lastRefreshed.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
      )}
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={refresh}
        disabled={pending}
        aria-label="Refresh data"
      >
        <RefreshCw className={cn("h-4 w-4", pending && "animate-spin")} />
        <span className="ml-2 hidden sm:inline">
          {pending ? "Refreshing…" : "Refresh"}
        </span>
      </Button>
    </div>
  );
}
