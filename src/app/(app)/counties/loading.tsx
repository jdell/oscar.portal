import { PageHeaderSkeleton } from "@/components/page-header-skeleton";
import { DataTableSkeleton } from "@/components/data-table-skeleton";

export default function CountiesLoading() {
  return (
    <div>
      <PageHeaderSkeleton hasAction />
      <DataTableSkeleton rows={8} columns={2} />
    </div>
  );
}
