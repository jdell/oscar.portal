"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { KeyRound, Search } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn, formatDate } from "@/lib/utils";
import {
  API_KEY_SCOPES,
  API_KEY_SCOPE_LABELS,
  apiKeyStatus,
  type ApiKey,
  type ApiKeyScope,
} from "./api-key-types";

const STATUS_BADGE: Record<
  ReturnType<typeof apiKeyStatus>,
  { variant: "default" | "secondary" | "destructive"; label: string }
> = {
  active: { variant: "default", label: "Active" },
  expired: { variant: "secondary", label: "Expired" },
  revoked: { variant: "destructive", label: "Revoked" },
};

export function ApiKeysTable({ keys }: { keys: ApiKey[] }) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [scope, setScope] = useState<ApiKeyScope | "all">("all");
  const [showRevoked, setShowRevoked] = useState(false);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return keys.filter((k) => {
      if (!showRevoked && k.revokedAt) return false;
      if (scope !== "all" && !k.scopes.includes(scope)) return false;
      if (q) {
        const hay = `${k.name} ${k.prefix}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [keys, search, scope, showRevoked]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative max-w-sm flex-1">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            placeholder="Search by name or prefix…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9"
          />
        </div>
        <Select
          value={scope}
          onValueChange={(v) => setScope((v as ApiKeyScope | "all") ?? "all")}
        >
          <SelectTrigger className="w-48">
            <SelectValue placeholder="All scopes">
              {(v: string) =>
                v && v !== "all"
                  ? API_KEY_SCOPE_LABELS[v as ApiKeyScope]
                  : "All scopes"
              }
            </SelectValue>
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All scopes</SelectItem>
            {API_KEY_SCOPES.map((s) => (
              <SelectItem key={s} value={s}>
                {API_KEY_SCOPE_LABELS[s]}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <div className="flex items-center gap-2">
          <Switch
            id="show-revoked"
            checked={showRevoked}
            onCheckedChange={(c) => setShowRevoked(Boolean(c))}
          />
          <Label htmlFor="show-revoked" className="whitespace-nowrap text-sm">
            Show revoked
          </Label>
        </div>
      </div>

      <div className="rounded-md border bg-background">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Prefix</TableHead>
              <TableHead>Scopes</TableHead>
              <TableHead>Last used</TableHead>
              <TableHead>Expires</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-28 text-center">
                  <div className="flex flex-col items-center justify-center gap-2 text-muted-foreground">
                    <KeyRound className="h-7 w-7" />
                    <span className="font-medium">
                      {keys.length === 0 ? "No API keys yet" : "No matching keys"}
                    </span>
                    <span className="text-sm">
                      {keys.length === 0
                        ? "Create a key to grant programmatic access."
                        : "Try a different filter."}
                    </span>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filtered.map((k) => {
                const status = STATUS_BADGE[apiKeyStatus(k)];
                return (
                  <TableRow
                    key={k.id}
                    className={cn(
                      "cursor-pointer",
                      k.revokedAt && "text-muted-foreground",
                    )}
                    onClick={() => router.push(`/api-keys/${k.id}`)}
                  >
                    <TableCell className="font-medium">{k.name}</TableCell>
                    <TableCell>
                      <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                        {k.prefix}
                      </code>
                    </TableCell>
                    <TableCell>
                      <div className="flex flex-wrap gap-1">
                        {k.scopes.map((s) => (
                          <Badge key={s} variant="outline">
                            {API_KEY_SCOPE_LABELS[s]}
                          </Badge>
                        ))}
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {k.lastUsedAt ? formatDate(k.lastUsedAt) : "—"}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {k.expiresAt ? formatDate(k.expiresAt) : "—"}
                    </TableCell>
                    <TableCell>
                      <Badge variant={status.variant}>{status.label}</Badge>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
