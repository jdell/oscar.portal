import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/layout/page-header";
import { CountyForm } from "../county-form";

export default function NewCountyPage() {
  return (
    <div className="max-w-xl">
      <Button asChild variant="ghost" size="sm" className="mb-2">
        <Link href="/counties">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to counties
        </Link>
      </Button>
      <PageHeader title="New county" description="Create a county." />
      <CountyForm />
    </div>
  );
}
