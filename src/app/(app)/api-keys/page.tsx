import Link from "next/link";
import { AlertCircle, Ban, CheckCircle2, Clock, KeyRound, Plus } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { KpiCard } from "@/components/kpi-card";
import { api, ApiError } from "@/lib/api";
import { requireSession } from "@/lib/auth";
import { ApiKeysTable } from "./api-keys-table";
import type { ApiKey } from "./api-key-types";

const EXPIRING_SOON_DAYS = 30;

async function loadKeys(
  organizationId: string,
): Promise<{ keys: ApiKey[]; rateLimited: boolean }> {
  try {
    const result = await api.get<ApiKey[] | { items: ApiKey[] }>(
      "/admin/api-keys",
      { searchParams: { organizationId, includeRevoked: true } },
    );
    const keys = Array.isArray(result) ? result : (result.items ?? []);
    return { keys, rateLimited: false };
  } catch (error) {
    if (error instanceof ApiError) {
      if (error.status === 429) return { keys: [], rateLimited: true };
      console.error("api-keys fetch failed", error.status);
    }
    return { keys: [], rateLimited: false };
  }
}

function countKeys(keys: ApiKey[]) {
  const horizon = Date.now() + EXPIRING_SOON_DAYS * 24 * 60 * 60 * 1000;
  return keys.reduce(
    (acc, k) => {
      acc.total += 1;
      if (k.revokedAt) acc.revoked += 1;
      else if (k.isActive) acc.active += 1;
      if (
        !k.revokedAt &&
        k.expiresAt &&
        new Date(k.expiresAt).getTime() <= horizon
      ) {
        acc.expiring += 1;
      }
      return acc;
    },
    { total: 0, active: 0, revoked: 0, expiring: 0 },
  );
}

export default async function ApiKeysPage() {
  const session = await requireSession();
  const { keys, rateLimited } = await loadKeys(session.user.organizationId);
  const counts = countKeys(keys);

  return (
    <div className="space-y-6">
      {rateLimited && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Too many requests</AlertTitle>
          <AlertDescription>
            The server is rate-limiting requests. Please wait a moment and
            refresh the page.
          </AlertDescription>
        </Alert>
      )}

      <PageHeader
        title="API keys"
        description="Issue and manage programmatic access to your organization's data."
        action={
          <Button asChild className="bg-sky-600 hover:bg-sky-700">
            <Link href="/api-keys/new">
              <Plus className="mr-2 h-4 w-4" /> New key
            </Link>
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Total"
          value={counts.total}
          icon={<KeyRound size={16} />}
          accent="#6366f1"
        />
        <KpiCard
          title="Active"
          value={counts.active}
          icon={<CheckCircle2 size={16} />}
          accent="#22c55e"
        />
        <KpiCard
          title="Revoked"
          value={counts.revoked}
          icon={<Ban size={16} />}
          accent="#ef4444"
        />
        <KpiCard
          title="Expiring soon"
          value={counts.expiring}
          icon={<Clock size={16} />}
          accent="#f59e0b"
        />
      </div>

      <ApiKeysTable keys={keys} />
    </div>
  );
}
