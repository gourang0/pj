import { Skeleton } from "./skeleton";

export const CardSkeleton = () => (
  <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
    <Skeleton className="h-48 w-full rounded-xl" />
    <Skeleton className="h-6 w-3/4" />
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-2/3" />
    <div className="flex gap-2 pt-2">
      <Skeleton className="h-10 w-24 rounded-lg" />
      <Skeleton className="h-10 w-24 rounded-lg" />
    </div>
  </div>
);

export const CourseSkeleton = () => (
  <div className="rounded-2xl border border-border bg-card overflow-hidden">
    <Skeleton className="h-52 w-full" />
    <div className="p-6 space-y-3">
      <div className="flex gap-2">
        <Skeleton className="h-6 w-20 rounded-full" />
        <Skeleton className="h-6 w-16 rounded-full" />
      </div>
      <Skeleton className="h-7 w-4/5" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
      <div className="flex justify-between pt-4">
        <Skeleton className="h-8 w-24" />
        <Skeleton className="h-10 w-28 rounded-lg" />
      </div>
    </div>
  </div>
);

export const TestimonialSkeleton = () => (
  <div className="rounded-2xl border border-border bg-card p-6 space-y-4">
    <div className="flex items-center gap-3">
      <Skeleton className="h-12 w-12 rounded-full" />
      <div className="space-y-2">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-4 w-24" />
      </div>
    </div>
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-2/3" />
  </div>
);

export const StatSkeleton = () => (
  <div className="text-center space-y-2">
    <Skeleton className="h-12 w-24 mx-auto" />
    <Skeleton className="h-5 w-32 mx-auto" />
  </div>
);

export const HeroSkeleton = () => (
  <div className="min-h-screen flex flex-col items-center justify-center p-8 space-y-6">
    <Skeleton className="h-16 w-3/4 max-w-2xl" />
    <Skeleton className="h-8 w-2/3 max-w-xl" />
    <Skeleton className="h-6 w-1/2 max-w-lg" />
    <div className="flex gap-4 pt-4">
      <Skeleton className="h-12 w-36 rounded-lg" />
      <Skeleton className="h-12 w-36 rounded-lg" />
    </div>
  </div>
);
