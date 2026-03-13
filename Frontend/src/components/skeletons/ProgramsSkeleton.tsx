import { Skeleton } from "@/components/ui/skeleton";

const ProgramsSkeleton = () => {
  return (
    <div className="w-full">
      <section className="py-20 bg-muted/20 animate-pulse">
        <div className="container mx-auto px-4 text-center space-y-4">
          <Skeleton className="h-12 w-64 mx-auto" />
          <Skeleton className="h-6 w-full max-w-2xl mx-auto" />
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 max-w-4xl space-y-4">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="border border-border rounded-lg px-6 py-4 bg-card">
            <div className="flex items-center gap-3">
              <Skeleton className="w-5 h-5 rounded-full" />
              <Skeleton className="h-6 w-64" />
            </div>
            {i === 1 && (
              <div className="mt-6 space-y-6 border-t pt-4">
                <Skeleton className="h-4 w-full" />
                <div className="space-y-2">
                  <Skeleton className="h-5 w-32" />
                  <div className="grid md:grid-cols-2 gap-2">
                    {[1, 2, 3, 4, 5, 6].map((j) => (
                      <Skeleton key={j} className="h-4 w-4/5" />
                    ))}
                  </div>
                </div>
                <div className="flex flex-wrap gap-6">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-4 w-48" />
                </div>
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
};

export default ProgramsSkeleton;
