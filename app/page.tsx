"use client";

import { useEffect, useMemo, useState } from "react";
import RestaurantCard from "@/components/RestaurantCard";
import FilterPanel from "@/components/FilterPanel";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import { Filter, Restaurant } from "@/lib/types";

export default function Page() {
  const [restaurants, setRestaurants] = useState<Restaurant[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [filters, setFilters] = useState<Filter[] | null>(null);

  async function loadFilters() {
    try {
      const res = await fetch("/api/proxy/filter");
      if (!res.ok) throw new Error("Failed to load filters");
      const data = await res.json();
      setFilters(data.filters);
    } catch (err) {
      console.error(err);
    }
  }

  async function loadRestaurants() {
    setLoading(true);
    setError(null);
    try {
      const qs = selectedCategories.length
        ? `?filter_ids=${selectedCategories.join(",")}`
        : "";
      const res = await fetch(`/api/proxy/restaurants${qs}`);
      if (!res.ok) throw new Error("Failed to load restaurants");
      const data = await res.json();
      setRestaurants(data.restaurants ?? data);
    } catch (err) {
      console.error(err);
      const errorMessage =
        err instanceof Error
          ? err.message
          : "An error occurred while loading restaurants";
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    setLoading(true);
    loadFilters();
    loadRestaurants();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    loadRestaurants();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedCategories]);

  const chips = useMemo(() => filters ?? [], [filters]);

  const toggleCategory = (id: string) => {
    if (selectedCategories.includes(id)) {
      setSelectedCategories(selectedCategories.filter((s) => s !== id));
    } else {
      setSelectedCategories([...selectedCategories, id]);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-[1400px] mx-auto px-6 py-6">
        <header className="mb-6">
          <div className="flex items-center gap-2.5">
            <img src="images/munchies.png" alt="munchies logo" />
          </div>
        </header>

        <div className="mb-6">
          <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-hide">
            {chips.map((c) => {
              if (!c?.name || !c?.image_url) return null;
              const isSelected = selectedCategories.includes(c.id);

              return (
                <button
                  key={c.id}
                  className={`relative flex items-center justify-between min-w-[145px] px-4 py-1.5 rounded-xl text-sm font-medium transition-all shadow-sm border ${
                    isSelected
                      ? "bg-emerald-600 text-white border-emerald-600"
                      : "bg-white text-gray-700 hover:bg-gray-50 border-gray-100"
                  }`}
                  style={{ height: "48px" }}
                  type="button"
                  onClick={() => toggleCategory(c.id)}
                >
                  <span className="z-10">{c.name}</span>
                  <div className="flex-shrink-0 -mr-1">
                    <img
                      src={c.image_url}
                      alt={c.name}
                      className="w-10 h-10 object-contain"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex gap-6">
          {/* Sidebar */}
          <aside className="w-56 flex-shrink-0">
            <FilterPanel
              filters={filters}
              selected={selectedCategories}
              onChange={setSelectedCategories}
            />
          </aside>

          <section className="flex-1 min-w-0">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">
              Restaurant&apos;s
            </h2>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                {error}
              </div>
            )}

            {loading ? (
              <LoadingSkeleton />
            ) : !restaurants?.length ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🍽️</div>
                <p className="text-gray-600 text-lg">No restaurants found</p>
                <p className="text-gray-500 text-sm mt-2">
                  Try adjusting your filters
                </p>
              </div>
            ) : (
              <div
                className="grid gap-[16px] justify-center"
                style={{
                  gridTemplateColumns: "repeat(auto-fit, 327px)",
                }}
              >
                {restaurants.map((r) => (
                  <RestaurantCard key={r.id} restaurant={r} />
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
