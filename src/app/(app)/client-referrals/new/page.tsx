import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/layout/page-header";
import { ClientReferralForm } from "../client-referral-form";

export default function NewClientReferralPage() {
  return (
    <div className="max-w-xl">
      <Button asChild variant="ghost" size="sm" className="mb-2">
        <Link href="/client-referrals">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to client referrals
        </Link>
      </Button>
      <PageHeader
        title="New referral source"
        description="Create a source used when recording a client referral."
      />
      <ClientReferralForm />
    </div>
  );
}
