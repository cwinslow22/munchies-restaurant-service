"use client";

type Filter = {
  id: string;
  name: string;
};

export default function FilterPanel({
  filters,
  selected,
  onChange,
}: {
  filters: Filter[] | null;
  selected: string[];
  onChange: (next: string[]) => void;
}) {
  function toggle(id: string) {
    if (selected.includes(id)) onChange(selected.filter((s) => s !== id));
    else onChange([...selected, id]);
  }

  return (
    <div className="sticky top-6">
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h3 className="text-base font-semibold mb-5 text-gray-900">Filter</h3>
        <div className="mb-5">
          <div className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Food Category
          </div>
          {!filters && (
            <div className="text-sm text-gray-500">Loading filters…</div>
          )}
          <div className="space-y-2.5">
            {filters?.map((f) => (
              <label
                key={f.id}
                className="flex items-center gap-2.5 cursor-pointer group"
              >
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={selected.includes(f.id)}
                    onChange={() => toggle(f.id)}
                    className="h-4 w-4 rounded border-2 border-gray-300 text-emerald-600 focus:ring-2 focus:ring-emerald-500 focus:ring-offset-0 cursor-pointer transition-colors"
                  />
                </div>
                <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors">
                  {f.name}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Delivery Time Section */}
        <div className="mb-5">
          <div className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Delivery Time
          </div>
          <div className="grid grid-cols-2 gap-2">
            {["0-10 min", "10-30 min", "30-60 min", "1 hour+"].map((t) => (
              <button
                key={t}
                className="text-xs px-3 py-2 rounded-lg bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 transition-colors font-medium cursor-not-allowed"
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {/* Price Range Section */}
        <div>
          <div className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Price Range
          </div>
          <div className="flex gap-2">
            {["$", "$$", "$$$", "$$$$"].map((p) => (
              <button
                key={p}
                className="flex-1 px-2 py-2 rounded-lg bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-700 transition-colors font-medium text-xs cursor-not-allowed"
              >
                {p}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
