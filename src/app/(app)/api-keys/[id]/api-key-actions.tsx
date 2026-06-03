"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Ban, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/components/confirm-dialog";
import type { ApiKey, RotatedApiKey } from "../api-key-types";
import { SecretRevealDialog } from "../secret-reveal-dialog";

export function ApiKeyActions({ apiKey }: { apiKey: ApiKey }) {
  const router = useRouter();
  const [rotateOpen, setRotateOpen] = useState(false);
  const [revokeOpen, setRevokeOpen] = useState(false);
  const [revealed, setRevealed] = useState<{
    secret: string;
    prefix: string;
  } | null>(null);

  if (apiKey.revokedAt) {
    return null;
  }

  const rotate = async () => {
    try {
      const response = await fetch(`/api/api-keys/${apiKey.id}/rotate`, {
        method: "POST",
      });
      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        toast.error(body.message ?? "Could not rotate the key");
        return;
      }
      const rotated = (await response.json()) as RotatedApiKey;
      setRevealed({ secret: rotated.secret, prefix: rotated.prefix });
    } catch {
      toast.error("Network error — try again");
    }
  };

  const revoke = async () => {
    try {
      const response = await fetch(`/api/api-keys/${apiKey.id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        toast.error("Could not revoke the key");
        return;
      }
      toast.success("API key revoked");
      router.push("/api-keys");
      router.refresh();
    } catch {
      toast.error("Network error — try again");
    }
  };

  const dismissSecret = () => {
    setRevealed(null);
    router.refresh();
  };

  return (
    <>
      <div className="flex justify-end gap-2">
        <Button variant="outline" onClick={() => setRotateOpen(true)}>
          <RefreshCw className="mr-1.5 h-4 w-4" />
          Rotate
        </Button>
        <Button variant="destructive" onClick={() => setRevokeOpen(true)}>
          <Ban className="mr-1.5 h-4 w-4" />
          Revoke
        </Button>
      </div>

      <ConfirmDialog
        open={rotateOpen}
        onOpenChange={setRotateOpen}
        title={`Rotate “${apiKey.name}”?`}
        description="A new secret is generated and the current one stops working immediately."
        confirmLabel="Rotate"
        onConfirm={rotate}
      />

      <ConfirmDialog
        open={revokeOpen}
        onOpenChange={setRevokeOpen}
        title={`Revoke “${apiKey.name}”?`}
        description="The key is disabled permanently. This cannot be undone."
        confirmLabel="Revoke"
        destructive
        onConfirm={revoke}
      />

      <SecretRevealDialog
        open={revealed !== null}
        title="API key rotated"
        secret={revealed?.secret ?? ""}
        prefix={revealed?.prefix ?? ""}
        onDismiss={dismissSecret}
      />
    </>
  );
}
