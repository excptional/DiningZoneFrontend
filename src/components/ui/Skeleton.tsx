export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`skeleton rounded-md ${className}`} />;
}

export function RestaurantCardSkeleton() {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-card border border-surface-variant">
      <Skeleton className="h-44 w-full rounded-none" />
      <div className="p-md space-y-3">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
        <div className="flex gap-2">
          <Skeleton className="h-6 w-16 rounded-full" />
          <Skeleton className="h-6 w-16 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function RestaurantRowSkeleton() {
  return (
    <div className="bg-white p-4 rounded-xl flex gap-4 shadow-card border border-surface-variant">
      <Skeleton className="w-24 h-24 rounded-xl flex-shrink-0" />
      <div className="flex-1 space-y-2 py-1">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-3 w-1/2" />
        <Skeleton className="h-3 w-1/3" />
      </div>
    </div>
  );
}

export function CuisineCardSkeleton() {
  return (
    <div className="flex flex-col items-center gap-2 flex-shrink-0">
      <Skeleton className="w-16 h-16 md:w-20 md:h-20 rounded-full" />
      <Skeleton className="h-3 w-12" />
    </div>
  );
}

export function FoodItemCardSkeleton() {
  return (
    <div className="bg-white rounded-xl p-4 flex gap-4 shadow-card border border-surface-variant">
      <div className="flex-1 space-y-2">
        <Skeleton className="h-3 w-10" />
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-1/4" />
      </div>
      <div className="flex flex-col items-center gap-2 flex-shrink-0">
        <Skeleton className="w-20 h-20" />
        <Skeleton className="h-6 w-14 rounded-full" />
      </div>
    </div>
  );
}

export function ReviewCardSkeleton() {
  return (
    <div className="bg-white rounded-xl p-lg shadow-card border border-surface-variant">
      <div className="flex items-center gap-3 mb-3">
        <Skeleton className="w-10 h-10 rounded-full" />
        <div className="flex-1 space-y-1">
          <Skeleton className="h-3 w-1/3" />
          <Skeleton className="h-2.5 w-1/4" />
        </div>
      </div>
      <Skeleton className="h-3 w-full mb-1" />
      <Skeleton className="h-3 w-4/5" />
    </div>
  );
}

export function OrderCardSkeleton() {
  return (
    <div className="bg-white rounded-xl border border-surface-variant p-lg flex gap-4">
      <Skeleton className="w-16 h-16 rounded-lg flex-shrink-0" />
      <div className="flex-1 space-y-2 py-1">
        <Skeleton className="h-4 w-2/3" />
        <Skeleton className="h-3 w-1/2" />
        <Skeleton className="h-3 w-1/4" />
      </div>
    </div>
  );
}

export function DetailHeroSkeleton() {
  return <Skeleton className="h-64 md:h-80 w-full rounded-none" />;
}

export function TextLineSkeleton({ className = "" }: { className?: string }) {
  return <Skeleton className={`h-4 ${className}`} />;
}
