import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/layout/page-header";
import { ReferralReasonForm } from "../referral-reason-form";

export default function NewReferralReasonPage() {
  return (
    <div className="max-w-xl">
      <Button asChild variant="ghost" size="sm" className="mb-2">
        <Link href="/referral-reasons">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to referral reasons
        </Link>
      </Button>
      <PageHeader
        title="New referral reason"
        description="Create a reason that can be used when referring a client."
      />
      <ReferralReasonForm />
    </div>
  );
}
