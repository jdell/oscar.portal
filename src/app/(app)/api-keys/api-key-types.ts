// Response shapes for the Admin → API Keys endpoints (oscar.apii
// AdminApiKeysController). Mirrors the Angular api-key.model.ts in oscar.cloud.

/**
 * Scopes an API key may be granted. Mirrors the fixed set enforced by the
 * oscar.apii `AdminApiKeysController`.
 */
export type ApiKeyScope = "UserExpiration" | "DataSync" | "Export";

export const API_KEY_SCOPES: ApiKeyScope[] = [
  "UserExpiration",
  "DataSync",
  "Export",
];

export const API_KEY_SCOPE_LABELS: Record<ApiKeyScope, string> = {
  UserExpiration: "User expiration",
  DataSync: "Data sync",
  Export: "Export",
};

/** A managed API key as returned by `GET /admin/api-keys` (no secret). */
export interface ApiKey {
  id: number;
  name: string;
  organizationId: string | number;
  organizationName?: string;
  prefix: string;
  scopes: ApiKeyScope[];
  createdAt: string;
  expiresAt?: string | null;
  lastUsedAt?: string | null;
  revokedAt?: string | null;
  isActive: boolean;
}

/** Payload for `POST /admin/api-keys`. */
export interface CreateApiKey {
  name: string;
  organizationId: string | number;
  scopes: ApiKeyScope[];
  expiresAt?: string | null;
}

/**
 * Response from `POST /admin/api-keys`. The raw `secret` is returned exactly
 * once and is never retrievable again.
 */
export interface CreatedApiKey {
  id: number;
  name: string;
  organizationId: string | number;
  prefix: string;
  secret: string;
  scopes: ApiKeyScope[];
  createdAt: string;
  expiresAt?: string | null;
}

/**
 * Response from `POST /admin/api-keys/{id}/rotate`. Like creation, the new
 * `secret` is shown only once.
 */
export interface RotatedApiKey {
  id: number;
  prefix: string;
  secret: string;
  rotatedAt: string;
}

/** A single usage-audit entry for an API key. */
export interface ApiKeyUsageLog {
  id: number;
  apiKeyId: number;
  usedAt: string;
  ipAddress?: string | null;
  endpoint?: string | null;
  success: boolean;
  failureReason?: string | null;
}

export type ApiKeyStatus = "active" | "expired" | "revoked";

export function apiKeyStatus(key: ApiKey): ApiKeyStatus {
  if (key.revokedAt) return "revoked";
  if (!key.isActive) return "expired";
  return "active";
}
