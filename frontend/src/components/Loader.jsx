/**
 * Loader - Skeleton and spinner components
 */
export const Spinner = () => (
  <div className="flex items-center justify-center min-h-[200px]">
    <div className="w-12 h-12 border-4 border-netflix-red border-t-transparent rounded-full animate-spin" />
  </div>
);

export const SkeletonCard = () => (
  <div className="flex-shrink-0 w-[200px] aspect-[2/3] rounded-lg skeleton img-loading" />
);

export const SkeletonCarousel = () => (
  <div className="mb-12">
    <div className="h-8 w-48 skeleton rounded mb-4 mx-4" />
    <div className="flex gap-4 px-4 overflow-hidden">
      {[...Array(6)].map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  </div>
);

export default Spinner;
