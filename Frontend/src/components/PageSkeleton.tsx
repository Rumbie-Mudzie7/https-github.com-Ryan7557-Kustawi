import { Skeleton } from "@/components/ui/skeleton";

const PageSkeleton = () => {
    return (
        <div className="w-full">
            {/* Hero Skeleton */}
            <section className="relative h-[85vh] min-h-[500px] flex items-center bg-muted/20 animate-pulse">
                <div className="container mx-auto px-4 text-center">
                    <div className="max-w-3xl mx-auto space-y-6">
                        <Skeleton className="h-12 w-3/4 mx-auto" />
                        <Skeleton className="h-20 w-full mx-auto" />
                        <div className="flex justify-center gap-4">
                            <Skeleton className="h-12 w-32" />
                            <Skeleton className="h-12 w-32" />
                        </div>
                    </div>
                </div>
            </section>

            {/* Grid Content Skeleton */}
            <section className="py-20">
                <div className="container mx-auto px-4">
                    <Skeleton className="h-10 w-48 mx-auto mb-12" />
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[1, 2, 3, 4].map((i) => (
                            <div key={i} className="space-y-4 p-6 border border-border rounded-lg">
                                <Skeleton className="h-6 w-3/4" />
                                <Skeleton className="h-12 w-full" />
                                <Skeleton className="h-4 w-24" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Section Skeleton */}
            <section className="py-20 bg-muted/10">
                <div className="container mx-auto px-4">
                    <div className="max-w-3xl mx-auto space-y-8">
                        <Skeleton className="h-10 w-64 mx-auto" />
                        <Skeleton className="h-40 w-full" />
                    </div>
                </div>
            </section>
        </div>
    );
};

export default PageSkeleton;
