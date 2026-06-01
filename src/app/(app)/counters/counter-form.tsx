"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { Counter } from "@/lib/types";

const schema = z.object({
  name: z.string().min(1, "Type is required"),
  key: z.string().min(1, "Key is required"),
  nextNumber: z.number().int().min(0, "Must be 0 or greater"),
  maxNumber: z.number().int().min(0, "Must be 0 or greater"),
});

type FormValues = z.infer<typeof schema>;

interface CounterFormProps {
  initial?: Partial<Counter>;
}

export function CounterForm({ initial }: CounterFormProps) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const isEdit = Boolean(initial?.id);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: initial?.name ?? "",
      key: initial?.key ?? "",
      nextNumber: initial?.nextNumber ?? 1,
      maxNumber: initial?.maxNumber ?? 0,
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setSubmitting(true);
    try {
      const url = isEdit ? `/api/counters/${initial?.id}` : "/api/counters";
      const method = isEdit ? "PUT" : "POST";
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        toast.error(body.message ?? "Save failed");
        return;
      }
      const data = (await response.json()) as Counter;
      toast.success(isEdit ? "Counter updated" : "Counter created");
      router.push(`/counters/${data.id ?? initial?.id}`);
      router.refresh();
    } catch {
      toast.error("Network error — try again");
    } finally {
      setSubmitting(false);
    }
  });

  return (
    <Card>
      <CardContent className="pt-6">
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="name">Type *</Label>
              <Input
                id="name"
                disabled={isEdit}
                {...form.register("name")}
              />
              {form.formState.errors.name && (
                <p className="text-xs text-destructive">
                  {form.formState.errors.name.message}
                </p>
              )}
            </div>
            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="key">Key *</Label>
              <Input
                id="key"
                disabled={isEdit}
                {...form.register("key")}
              />
              {form.formState.errors.key && (
                <p className="text-xs text-destructive">
                  {form.formState.errors.key.message}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="nextNumber">Next number *</Label>
              <Input
                id="nextNumber"
                type="number"
                min={0}
                {...form.register("nextNumber", { valueAsNumber: true })}
              />
              {form.formState.errors.nextNumber && (
                <p className="text-xs text-destructive">
                  {form.formState.errors.nextNumber.message}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="maxNumber">Max number</Label>
              <Input
                id="maxNumber"
                type="number"
                min={0}
                {...form.register("maxNumber", { valueAsNumber: true })}
              />
              {form.formState.errors.maxNumber && (
                <p className="text-xs text-destructive">
                  {form.formState.errors.maxNumber.message}
                </p>
              )}
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => router.back()}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={submitting}
              className="bg-sky-600 hover:bg-sky-700"
            >
              {submitting ? "Saving…" : isEdit ? "Save changes" : "Create counter"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
