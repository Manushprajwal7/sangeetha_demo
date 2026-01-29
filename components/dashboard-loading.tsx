import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function DashboardLoading() {
  return (
    <div className="space-y-4 sm:space-y-6 lg:space-y-8 p-2 sm:p-4 lg:p-6">
      {/* Header Skeleton */}
      <div className="mb-4 sm:mb-6">
        <Skeleton className="h-10 w-64 mb-2" />
        <Skeleton className="h-4 w-96" />
      </div>

      {/* KPI Cards Skeleton */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {[...Array(6)].map((_, i) => (
          <Card key={i} className="p-4 sm:p-6">
            <Skeleton className="h-4 w-32 mb-4" />
            <Skeleton className="h-12 w-40 mb-3" />
            <Skeleton className="h-3 w-24 mb-4" />
            <Skeleton className="h-16 w-full" />
          </Card>
        ))}
      </div>

      {/* Charts Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {[...Array(3)].map((_, i) => (
          <Card key={i} className="p-4 sm:p-6">
            <Skeleton className="h-6 w-48 mb-6" />
            <Skeleton className="h-64 w-full" />
          </Card>
        ))}
      </div>

      {/* Additional Content Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {[...Array(2)].map((_, i) => (
          <Card key={i} className="p-4 sm:p-6 lg:col-span-1">
            <Skeleton className="h-6 w-40 mb-4" />
            <div className="space-y-3">
              {[...Array(4)].map((_, j) => (
                <Skeleton key={j} className="h-20 w-full" />
              ))}
            </div>
          </Card>
        ))}
        <Card className="p-4 sm:p-6 lg:col-span-1">
          <Skeleton className="h-6 w-40 mb-4" />
          <Skeleton className="h-96 w-full" />
        </Card>
      </div>
    </div>
  );
}
