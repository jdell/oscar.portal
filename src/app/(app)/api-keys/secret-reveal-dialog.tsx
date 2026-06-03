"use client";

import { useState } from "react";
import { Check, Copy, TriangleAlert } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/**
 * One-time reveal of a freshly created or rotated key secret. The secret is
 * never retrievable again, so the dialog can only be dismissed deliberately.
 */
export function SecretRevealDialog({
  open,
  title,
  secret,
  prefix,
  onDismiss,
}: {
  open: boolean;
  title: string;
  secret: string;
  prefix: string;
  onDismiss: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(secret);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard may be unavailable; the secret stays visible to copy manually.
    }
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) onDismiss();
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription className="flex items-start gap-2 text-amber-600">
            <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
            Copy this secret now — for security it will never be shown again.
          </DialogDescription>
        </DialogHeader>
        <div className="flex items-center gap-2">
          <Input
            readOnly
            value={secret}
            className="font-mono text-xs"
            aria-label="API key secret"
            onFocus={(e) => e.currentTarget.select()}
          />
          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={copy}
            aria-label="Copy secret"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          Prefix: <code className="rounded bg-muted px-1 py-0.5">{prefix}</code>
        </p>
        <DialogFooter>
          <Button
            type="button"
            onClick={onDismiss}
            className="bg-sky-600 hover:bg-sky-700"
          >
            I&apos;ve saved it
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
