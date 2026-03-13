import { Skeleton } from "@/components/ui/skeleton";

const IndexSkeleton = () => {
  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative h-[85vh] min-h-[500px] flex items-center bg-muted/20 animate-pulse">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-6">
            <Skeleton className="h-12 md:h-16 w-3/4 mx-auto" />
            <Skeleton className="h-20 w-full max-w-2xl mx-auto" />
            <div className="flex flex-wrap gap-4 justify-center">
              <Skeleton className="h-12 w-32" />
              <Skeleton className="h-12 w-40" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-card py-12 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="text-center space-y-2">
                <Skeleton className="w-8 h-8 mx-auto" />
                <Skeleton className="h-8 w-20 mx-auto" />
                <Skeleton className="h-4 w-32 mx-auto" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Skeleton className="h-10 w-64 mx-auto mb-4" />
          <Skeleton className="h-4 w-96 mx-auto mb-12 max-w-full" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-card border border-border rounded-lg p-6 space-y-4">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-4 w-24" />
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Skeleton className="h-10 w-40 mx-auto" />
          </div>
        </div>
      </section>

      {/* Events Carousel */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
            <Skeleton className="h-10 w-64 mx-auto" />
            <Skeleton className="h-4 w-full max-w-xl mx-auto" />
          </div>
          <div className="relative px-12 py-12">
            <div className="flex gap-4 overflow-hidden">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-full md:w-1/2 lg:w-1/3 shrink-0">
                  <div className="border border-border rounded-lg overflow-hidden h-full">
                    <div className="h-3 bg-muted" />
                    <div className="p-6 text-center space-y-4">
                      <Skeleton className="h-4 w-32 mx-auto" />
                      <Skeleton className="h-6 w-3/4 mx-auto" />
                      <Skeleton className="h-10 w-full mx-auto" />
                      <Skeleton className="h-4 w-24 mx-auto" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-secondary/10 py-16">
        <div className="container mx-auto px-4 text-center space-y-6">
          <Skeleton className="h-10 w-3/4 max-w-md mx-auto" />
          <Skeleton className="h-12 w-full max-w-lg mx-auto" />
          <Skeleton className="h-12 w-32 mx-auto" />
        </div>
      </section>
    </div>
  );
};

export default IndexSkeleton;
