import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/layout/page-header";
import { FollowUpReasonForm } from "../follow-up-reason-form";

export default function NewFollowUpReasonPage() {
  return (
    <div className="max-w-2xl">
      <Button asChild variant="ghost" size="sm" className="mb-2">
        <Link href="/follow-up-reasons">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to follow-up reasons
        </Link>
      </Button>
      <PageHeader
        title="New follow-up reason"
        description="Create a reason that schedules a follow-up with a client."
      />
      <FollowUpReasonForm />
    </div>
  );
}
