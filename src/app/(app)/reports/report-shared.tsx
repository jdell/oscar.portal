import type { ReactNode } from "react";
import { AlertCircle } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

/** Shown at the top of a group page when any of its endpoints was rate-limited. */
export function RateLimitAlert() {
  return (
    <Alert variant="destructive">
      <AlertCircle className="h-4 w-4" />
      <AlertTitle>Too many requests</AlertTitle>
      <AlertDescription>
        The server is rate-limiting requests. Please wait a moment and refresh
        the page.
      </AlertDescription>
    </Alert>
  );
}

/** One-line intro describing what a report group covers. */
export function GroupIntro({ children }: { children: ReactNode }) {
  return <p className="text-sm text-muted-foreground">{children}</p>;
}
