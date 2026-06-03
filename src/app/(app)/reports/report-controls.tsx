"use client";

import { useTransition } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { cn } from "@/lib/utils";

interface Option {
  value: string;
  label: string;
}

/**
 * A segmented toggle that drives a single search-param. Changing the value
 * navigates (server re-fetch) while preserving the other params. Used for the
 * global period plus the per-panel equity/geographic toggles.
 */
export function SegmentedControl({
  paramKey,
  value,
  options,
  ariaLabel,
}: {
  paramKey: string;
  value: string;
  options: Option[];
  ariaLabel?: string;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [pending, startTransition] = useTransition();

  const select = (next: string) => {
    if (next === value) return;
    const params = new URLSearchParams(searchParams.toString());
    params.set(paramKey, next);
    startTransition(() => {
      router.push(`${pathname}?${params.toString()}`, { scroll: false });
    });
  };

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={cn(
        "inline-flex flex-wrap gap-0.5 rounded-md border bg-muted/40 p-0.5",
        pending && "opacity-70",
      )}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={active}
            onClick={() => select(opt.value)}
            className={cn(
              "rounded px-2.5 py-1 text-xs font-medium transition-colors",
              active
                ? "bg-sky-600 text-white shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
