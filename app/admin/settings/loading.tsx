import { ServicesStatusSkeleton } from "@/components/admin/skeletons/AdminSkeletons";
import { Skeleton } from "@/components/ui/Skeleton";

export default function SettingsLoading() {
  return (
    <div>
      <div className="mb-8 flex flex-col gap-2">
        <Skeleton className="h-4 w-40" />
        <Skeleton className="h-10 w-48" />
      </div>
      <div className="bg-primary-light border border-secondary-dark/10 rounded-xl py-10 px-6 sm:px-10 max-w-md">
        <ServicesStatusSkeleton />
      </div>
    </div>
  );
}
