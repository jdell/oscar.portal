import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/layout/page-header";
import { CounterForm } from "../counter-form";

export default function NewCounterPage() {
  return (
    <div className="max-w-2xl">
      <Button asChild variant="ghost" size="sm" className="mb-2">
        <Link href="/counters">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to counters
        </Link>
      </Button>
      <PageHeader
        title="New counter"
        description="Create a sequence counter."
      />
      <CounterForm />
    </div>
  );
}
