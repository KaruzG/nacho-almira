import { CategoriesSkeleton } from "@/components/admin/skeletons/AdminSkeletons";
import { Skeleton } from "@/components/ui/Skeleton";

export default function CategoriesLoading() {
  return (
    <div>
      <div className="mb-8 flex flex-col gap-2">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-10 w-64" />
      </div>
      <div className="bg-primary-light border border-secondary-dark/10 rounded-xl p-6 sm:p-8 max-w-2xl">
        <CategoriesSkeleton />
      </div>
    </div>
  );
}
