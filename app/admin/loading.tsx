import {
  DashboardHeaderSkeleton,
  ProjectFormSkeleton,
  ProjectListSkeleton,
} from "@/components/admin/skeletons/AdminSkeletons";

export default function AdminLoading() {
  return (
    <div>
      <DashboardHeaderSkeleton />
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 mt-8">
        <div className="bg-primary-light border border-secondary-dark/10 rounded-xl p-6 sm:p-8">
          <ProjectFormSkeleton />
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="text-sm font-bold tracking-[0.15em] uppercase text-secondary">
            Existing Works
          </h2>
          <ProjectListSkeleton count={3} />
        </div>
      </div>
    </div>
  );
}
