import { Skeleton } from "@/components/ui/skeleton";

const AdmissionsSkeleton = () => {
  return (
    <div className="w-full">
      <section className="py-20 bg-muted/20 animate-pulse">
        <div className="container mx-auto px-4 text-center space-y-4">
          <Skeleton className="h-12 w-48 mx-auto" />
          <Skeleton className="h-6 w-full max-w-2xl mx-auto" />
        </div>
      </section>

      <section className="container mx-auto px-4 py-20 max-w-5xl space-y-6">
        <div className="border border-border rounded-xl px-8 md:px-12 py-6 bg-card shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <Skeleton className="w-5 h-5 rounded" />
            <Skeleton className="h-6 w-48" />
          </div>
          
          <div className="space-y-12 border-t pt-4">
            {/* Section A */}
            <div className="space-y-4">
              <Skeleton className="h-6 w-56 mb-4" />
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-10 w-full" />
                </div>
                <div className="space-y-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-10 w-full" />
                </div>
              </div>
              <div className="space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-10 w-full max-w-md" />
              </div>
            </div>

            {/* Section B */}
            <div className="space-y-6 pt-4 border-t">
              <Skeleton className="h-6 w-56 mb-4" />
              <div className="grid md:grid-cols-2 gap-6">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <div key={i} className="space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-10 w-full" />
                  </div>
                ))}
              </div>
              <div className="space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-24 w-full" />
              </div>
            </div>
            
            <Skeleton className="h-10 w-40" />
          </div>
        </div>

        {/* Requirements and FAQs */}
        {[1, 2].map((i) => (
          <div key={i} className="border border-border rounded-lg px-6 py-4 bg-card">
            <div className="flex items-center gap-3">
              <Skeleton className="w-5 h-5 rounded" />
              <Skeleton className="h-6 w-32" />
            </div>
          </div>
        ))}
      </section>
    </div>
  );
};

export default AdmissionsSkeleton;
