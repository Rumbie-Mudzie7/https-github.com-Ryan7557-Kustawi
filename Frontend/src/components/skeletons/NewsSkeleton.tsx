import { Skeleton } from "@/components/ui/skeleton";

const NewsSkeleton = () => {
  return (
    <div className="w-full">
      <section className="py-20 bg-muted/20 animate-pulse">
        <div className="container mx-auto px-4 text-center space-y-4">
          <Skeleton className="h-12 w-64 mx-auto" />
          <Skeleton className="h-6 w-full max-w-2xl mx-auto" />
        </div>
      </section>

      <section className="container mx-auto px-4 py-16 max-w-4xl space-y-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="border border-border rounded-lg px-6 py-4 bg-card">
            <div className="flex items-center gap-3">
              <Skeleton className="w-5 h-5 rounded" />
              <Skeleton className="h-6 w-48" />
            </div>
            
            {i === 1 && (
              <div className="mt-6 space-y-4 border-t pt-4">
                {[1, 2, 3, 4].map((j) => (
                  <div key={j} className="border-b border-border pb-4 last:border-0 last:pb-0 space-y-2">
                    <Skeleton className="h-3 w-24" />
                    <Skeleton className="h-5 w-64 mt-1" />
                    <Skeleton className="h-4 w-full max-w-2xl mt-1" />
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
};

export default NewsSkeleton;
