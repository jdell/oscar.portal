"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { MultiSelect } from "@/components/multi-select";
import {
  API_KEY_SCOPES,
  API_KEY_SCOPE_LABELS,
  type ApiKeyScope,
  type CreatedApiKey,
} from "./api-key-types";
import { SecretRevealDialog } from "./secret-reveal-dialog";

const schema = z.object({
  name: z.string().min(1, "Name is required"),
  scopes: z
    .array(z.enum(["UserExpiration", "DataSync", "Export"]))
    .min(1, "Select at least one scope"),
  expiresAt: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

const SCOPE_OPTIONS = API_KEY_SCOPES.map((s) => ({
  value: s,
  label: API_KEY_SCOPE_LABELS[s],
}));

export function ApiKeyForm() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [revealed, setRevealed] = useState<{
    secret: string;
    prefix: string;
  } | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: "", scopes: [], expiresAt: "" },
  });

  const scopes = form.watch("scopes");

  const onSubmit = form.handleSubmit(async (values) => {
    setSubmitting(true);
    try {
      const response = await fetch("/api/api-keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: values.name,
          scopes: values.scopes,
          expiresAt: values.expiresAt
            ? new Date(values.expiresAt).toISOString()
            : null,
        }),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        toast.error(body.message ?? "Could not create the API key");
        return;
      }
      const created = (await response.json()) as CreatedApiKey;
      setRevealed({ secret: created.secret, prefix: created.prefix });
    } catch {
      toast.error("Network error — try again");
    } finally {
      setSubmitting(false);
    }
  });

  const dismissSecret = () => {
    setRevealed(null);
    router.push("/api-keys");
    router.refresh();
  };

  return (
    <>
      <Card>
        <CardContent className="pt-6">
          <form onSubmit={onSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name *</Label>
              <Input
                id="name"
                placeholder="e.g. Nightly export job"
                {...form.register("name")}
              />
              {form.formState.errors.name && (
                <p className="text-xs text-destructive">
                  {form.formState.errors.name.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label>Scopes *</Label>
              <MultiSelect
                options={SCOPE_OPTIONS}
                value={scopes}
                onChange={(next) =>
                  form.setValue("scopes", next as ApiKeyScope[], {
                    shouldValidate: true,
                  })
                }
                placeholder="Select scopes…"
                className="max-w-md"
              />
              {form.formState.errors.scopes && (
                <p className="text-xs text-destructive">
                  {form.formState.errors.scopes.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="expiresAt">Expires (optional)</Label>
              <Input
                id="expiresAt"
                type="date"
                className="w-48"
                {...form.register("expiresAt")}
              />
            </div>

            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Building2 className="h-3.5 w-3.5" />
              The key is scoped to your current organization.
            </p>

            <div className="flex justify-end gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.push("/api-keys")}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={submitting}
                className="bg-sky-600 hover:bg-sky-700"
              >
                {submitting ? "Creating…" : "Create key"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <SecretRevealDialog
        open={revealed !== null}
        title="API key created"
        secret={revealed?.secret ?? ""}
        prefix={revealed?.prefix ?? ""}
        onDismiss={dismissSecret}
      />
    </>
  );
}
