export default function LoadingSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div
          key={i}
          className="relative bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100 animate-pulse"
        >
          <div className="p-4 pb-0">
            <div className="flex items-center justify-between mb-3">
              <div className="h-4 w-16 bg-gray-200 rounded" />
              <div className="h-4 w-12 bg-gray-200 rounded" />
            </div>

            <div className="flex items-center justify-center py-6">
              <div className="w-24 h-24 rounded-xl bg-gray-200" />
            </div>
          </div>

          <div className="px-4 pb-4">
            <div className="flex items-center justify-between gap-3">
              <div className="h-5 bg-gray-200 rounded w-2/3" />
              <div className="w-9 h-9 rounded-full bg-gray-200" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
