import { Skeleton } from "@/components/ui/skeleton";

const ResourcesSkeleton = () => {
  return (
    <div className="w-full">
      <section className="py-20 bg-muted/20 animate-pulse">
        <div className="container mx-auto px-4 text-center space-y-4">
          <Skeleton className="h-12 w-64 mx-auto" />
          <Skeleton className="h-6 w-full max-w-2xl mx-auto" />
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 max-w-4xl space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="border border-border rounded-lg px-6 py-4 bg-card">
            <div className="flex items-center gap-3">
              <Skeleton className="w-5 h-5 rounded" />
              <Skeleton className="h-6 w-48" />
            </div>
            
            {i === 1 && (
              <div className="mt-6 space-y-6 border-t pt-4">
                <Skeleton className="h-4 w-3/4 mb-6" />
                <div className="space-y-4">
                  {[1, 2, 3, 4].map((j) => (
                    <div key={j} className="border border-border rounded-lg p-4 bg-background">
                      <div className="flex items-center justify-between mb-3">
                        <div className="space-y-2">
                          <Skeleton className="h-5 w-40" />
                          <Skeleton className="h-3 w-56" />
                        </div>
                        <div className="flex gap-3">
                          <Skeleton className="w-12 h-4" />
                          <Skeleton className="w-12 h-4" />
                          <Skeleton className="w-12 h-4" />
                        </div>
                      </div>
                      <div className="flex gap-2">
                        {[1, 2, 3, 4, 5, 6].map((k) => (
                          <Skeleton key={k} className="h-6 w-12 rounded" />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
};

export default ResourcesSkeleton;
