import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { api, ApiError } from "@/lib/api";
import { requireSession } from "@/lib/auth";
import { formatDate } from "@/lib/utils";
import { ApiKeyActions } from "./api-key-actions";
import {
  API_KEY_SCOPE_LABELS,
  apiKeyStatus,
  type ApiKey,
  type ApiKeyUsageLog,
} from "../api-key-types";

const STATUS_BADGE: Record<
  ReturnType<typeof apiKeyStatus>,
  { variant: "default" | "secondary" | "destructive"; label: string }
> = {
  active: { variant: "default", label: "Active" },
  expired: { variant: "secondary", label: "Expired" },
  revoked: { variant: "destructive", label: "Revoked" },
};

async function loadKey(
  organizationId: string,
  id: string,
): Promise<ApiKey | null> {
  try {
    const result = await api.get<ApiKey[] | { items: ApiKey[] }>(
      "/admin/api-keys",
      { searchParams: { organizationId, includeRevoked: true } },
    );
    const keys = Array.isArray(result) ? result : (result.items ?? []);
    return keys.find((k) => String(k.id) === id) ?? null;
  } catch (error) {
    if (error instanceof ApiError) console.error("api-key fetch failed", error.status);
    return null;
  }
}

async function loadUsage(id: string): Promise<ApiKeyUsageLog[]> {
  try {
    return await api.get<ApiKeyUsageLog[]>(`/admin/api-keys/${id}/usage`);
  } catch {
    // Usage endpoint may not be available yet; show an empty state.
    return [];
  }
}

function formatDateTime(value: string): string {
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <dt className="text-xs uppercase tracking-wide text-muted-foreground">
        {label}
      </dt>
      <dd className="text-sm">{children}</dd>
    </div>
  );
}

export default async function ApiKeyDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const session = await requireSession();
  const apiKey = await loadKey(session.user.organizationId, id);
  if (!apiKey) notFound();

  const usage = await loadUsage(id);
  const status = STATUS_BADGE[apiKeyStatus(apiKey)];

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/api-keys"
          className="mb-2 inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
        >
          <ChevronLeft className="mr-1 h-4 w-4" /> API keys
        </Link>
        <PageHeader title={apiKey.name} description={`Prefix ${apiKey.prefix}`} />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Details</CardTitle>
        </CardHeader>
        <CardContent>
          <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Fact label="Prefix">
              <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                {apiKey.prefix}
              </code>
            </Fact>
            <Fact label="Scopes">
              <div className="flex flex-wrap gap-1">
                {apiKey.scopes.map((s) => (
                  <Badge key={s} variant="outline">
                    {API_KEY_SCOPE_LABELS[s]}
                  </Badge>
                ))}
              </div>
            </Fact>
            <Fact label="Status">
              <Badge variant={status.variant}>{status.label}</Badge>
            </Fact>
            <Fact label="Created">{formatDate(apiKey.createdAt)}</Fact>
            <Fact label="Last used">
              {apiKey.lastUsedAt ? formatDate(apiKey.lastUsedAt) : "—"}
            </Fact>
            <Fact label="Expires">
              {apiKey.expiresAt ? formatDate(apiKey.expiresAt) : "—"}
            </Fact>
          </dl>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-sm">Recent usage</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>When</TableHead>
                  <TableHead>IP</TableHead>
                  <TableHead>Endpoint</TableHead>
                  <TableHead>Result</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {usage.length === 0 ? (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      className="h-20 text-center text-muted-foreground"
                    >
                      No usage recorded yet.
                    </TableCell>
                  </TableRow>
                ) : (
                  usage.map((log) => (
                    <TableRow key={log.id}>
                      <TableCell className="whitespace-nowrap">
                        {formatDateTime(log.usedAt)}
                      </TableCell>
                      <TableCell>{log.ipAddress || "—"}</TableCell>
                      <TableCell>
                        <code className="text-xs">{log.endpoint || "—"}</code>
                      </TableCell>
                      <TableCell>
                        {log.success ? (
                          <Badge variant="default">✓</Badge>
                        ) : (
                          <Badge variant="destructive">
                            {log.failureReason || "✗"}
                          </Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <ApiKeyActions apiKey={apiKey} />
    </div>
  );
}
