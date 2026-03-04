export default function CatalogoLoading() {
  return (
    <div className="container-custom section-padding animate-pulse">
      {/* Breadcrumb skeleton */}
      <div className="flex items-center gap-2 mb-6">
        <div className="h-3 w-12 bg-chocolate/10 rounded" />
        <div className="h-3 w-3 bg-chocolate/10 rounded" />
        <div className="h-3 w-16 bg-chocolate/10 rounded" />
      </div>

      {/* Header skeleton */}
      <div className="mb-8">
        <div className="h-9 w-80 max-w-full bg-chocolate/10 rounded-lg mb-2" />
        <div className="h-5 w-64 max-w-full bg-chocolate/10 rounded" />
      </div>

      {/* Search bar skeleton */}
      <div className="h-14 w-full bg-chocolate/10 rounded-full mb-6" />

      {/* Controls skeleton */}
      <div className="flex items-center gap-3 mb-6">
        <div className="h-10 w-24 bg-chocolate/10 rounded-full lg:hidden" />
        <div className="flex-1" />
        <div className="h-10 w-28 bg-chocolate/10 rounded-full" />
        <div className="h-10 w-20 bg-chocolate/10 rounded-full" />
      </div>

      {/* Layout skeleton */}
      <div className="flex gap-8">
        {/* Sidebar skeleton (desktop) */}
        <div className="hidden lg:block w-64 flex-shrink-0">
          <div className="bg-white rounded-2xl p-5 space-y-4">
            <div className="h-5 w-20 bg-chocolate/10 rounded" />
            {[...Array(7)].map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-4 h-4 bg-chocolate/10 rounded" />
                <div className="h-4 flex-1 bg-chocolate/10 rounded" />
              </div>
            ))}
          </div>
        </div>

        {/* Grid skeleton */}
        <div className="flex-1">
          <div className="h-4 w-40 bg-chocolate/10 rounded mb-4" />
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
            {[...Array(9)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden">
                <div className="aspect-square bg-chocolate/10" />
                <div className="p-4 space-y-2">
                  <div className="h-4 w-3/4 bg-chocolate/10 rounded" />
                  <div className="h-3 w-1/2 bg-chocolate/10 rounded" />
                  <div className="h-6 w-20 bg-chocolate/10 rounded" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
