import { Skeleton } from "@/components/ui/skeleton"

export function AppShellSkeleton() {
  return (
    <div className="bg-background flex h-screen overflow-hidden">
      {/* Sidebar skeleton — desktop only */}
      <aside className="border-border hidden w-64 flex-col border-r md:flex">
        <div className="flex h-14 items-center gap-2.5 px-4">
          <Skeleton className="size-8 rounded-lg" />
          <Skeleton className="h-5 w-24" />
        </div>
        <div className="flex-1 space-y-2 p-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="flex items-center gap-3 px-3 py-2">
              <Skeleton className="size-[18px] rounded" />
              <Skeleton className="h-4 w-28" />
            </div>
          ))}
        </div>
      </aside>

      {/* Main area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header skeleton */}
        <div className="border-border flex h-14 items-center justify-between border-b px-4">
          <Skeleton className="size-8 rounded-lg md:hidden" />
          <div />
          <div className="flex items-center gap-3">
            <Skeleton className="h-8 w-32 rounded-lg" />
            <Skeleton className="size-7 rounded-full" />
          </div>
        </div>

        {/* Content skeleton */}
        <div className="flex-1 p-6">
          <Skeleton className="mb-6 h-7 w-40" />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-24 rounded-xl" />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
