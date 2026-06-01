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
import { Switch } from "@/components/ui/switch";
import type { FollowUpReason } from "@/lib/types";

const schema = z.object({
  description: z.string().min(1, "Description is required"),
  textResourceId: z.string().optional(),
  scheduledTime: z.string().optional(),
  followUpAnswerTypeId: z.number().int().nonnegative().nullable().optional(),
  position: z.number().int().nonnegative().optional(),
  isEditable: z.boolean(),
  isArchived: z.boolean(),
});

type FormValues = z.infer<typeof schema>;

interface FollowUpReasonFormProps {
  initial?: Partial<FollowUpReason>;
}

export function FollowUpReasonForm({ initial }: FollowUpReasonFormProps) {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const isEdit = Boolean(initial?.id);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      description: initial?.description ?? "",
      textResourceId: initial?.textResourceId ?? "",
      scheduledTime: initial?.scheduledTime ?? "",
      followUpAnswerTypeId: initial?.followUpAnswerTypeId ?? null,
      position: initial?.position ?? 0,
      isEditable: initial?.isEditable ?? true,
      isArchived: initial?.isArchived ?? false,
    },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    setSubmitting(true);
    try {
      const payload = {
        ...values,
        followUpAnswerTypeId:
          values.followUpAnswerTypeId == null
            ? null
            : Number(values.followUpAnswerTypeId),
        position: values.position == null ? 0 : Number(values.position),
        textResourceId: values.textResourceId || null,
        scheduledTime: values.scheduledTime || null,
      };
      const url = isEdit
        ? `/api/follow-up-reasons/${initial?.id}`
        : "/api/follow-up-reasons";
      const method = isEdit ? "PUT" : "POST";
      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        toast.error(body.message ?? "Save failed");
        return;
      }
      const data = (await response.json().catch(() => ({}))) as FollowUpReason;
      toast.success(isEdit ? "Reason updated" : "Reason created");
      router.push(`/follow-up-reasons/${data.id ?? initial?.id}`);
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
              <Label htmlFor="description">Description *</Label>
              <Input id="description" {...form.register("description")} />
              {form.formState.errors.description && (
                <p className="text-xs text-destructive">
                  {form.formState.errors.description.message}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="textResourceId">Resource key</Label>
              <Input
                id="textResourceId"
                placeholder="e.g. FollowUp.NoShow"
                {...form.register("textResourceId")}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="scheduledTime">Scheduled time</Label>
              <Input
                id="scheduledTime"
                placeholder="e.g. 1.00:00:00"
                {...form.register("scheduledTime")}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="followUpAnswerTypeId">Default answer type ID</Label>
              <Input
                id="followUpAnswerTypeId"
                type="number"
                min={0}
                {...form.register("followUpAnswerTypeId", {
                  setValueAs: (v) =>
                    v === "" || v === null || v === undefined
                      ? null
                      : Number(v),
                })}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="position">Position</Label>
              <Input
                id="position"
                type="number"
                min={0}
                {...form.register("position", { valueAsNumber: true })}
              />
            </div>
            <div className="flex items-center justify-between rounded-md border px-3 py-2">
              <Label htmlFor="isEditable" className="cursor-pointer">
                Editable
              </Label>
              <Switch
                id="isEditable"
                checked={form.watch("isEditable")}
                onCheckedChange={(v) => form.setValue("isEditable", v)}
              />
            </div>
            <div className="flex items-center justify-between rounded-md border px-3 py-2">
              <Label htmlFor="isArchived" className="cursor-pointer">
                Archived
              </Label>
              <Switch
                id="isArchived"
                checked={form.watch("isArchived")}
                onCheckedChange={(v) => form.setValue("isArchived", v)}
              />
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
              {submitting ? "Saving…" : isEdit ? "Save changes" : "Create reason"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
