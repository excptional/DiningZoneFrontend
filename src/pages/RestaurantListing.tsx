import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Layout } from "../components/layout/Layout";
import { MobileHeader } from "../components/layout/MobileHeader";
import { RestaurantCard, RestaurantListRow } from "../components/cards/RestaurantCard";
import { Chip } from "../components/ui/Chip";
import { Icon } from "../components/ui/Icon";
import { Dropdown } from "../components/ui/Dropdown";
import { RestaurantCardSkeleton, RestaurantRowSkeleton } from "../components/ui/Skeleton";
import { restaurantService } from "../services/restaurantService";
import type { Restaurant, Cuisine } from "../types";

type SortKey = "rating" | "delivery" | "reviews";

const sortOptions = [
  { value: "rating", label: "Top Rated" },
  { value: "reviews", label: "Most Reviewed" },
  { value: "delivery", label: "Fastest Delivery" },
];

export default function RestaurantListing() {
  const [params, setParams] = useSearchParams();
  const navigate = useNavigate();
  const query = params.get("q") ?? "";
  const cuisineFilter = params.get("cuisine") ?? "";

  const [all, setAll] = useState<Restaurant[]>([]);
  const [cuisines, setCuisines] = useState<Cuisine[]>([]);
  const [sort, setSort] = useState<SortKey>("rating");
  const [vegOnly, setVegOnly] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [viewGrid, setViewGrid] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      restaurantService.getAll().then(setAll),
      restaurantService.getCuisines().then(setCuisines),
    ]).then(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    let list = [...all];
    if (query) {
      const q = query.toLowerCase();
      list = list.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.cuisines.some((c) => c.toLowerCase().includes(q))
      );
    }
    if (cuisineFilter) {
      list = list.filter((r) => r.cuisines.some((c) => c.toLowerCase() === cuisineFilter.toLowerCase()));
    }
    if (vegOnly) {
      list = list.filter((r) => r.tags.some((t) => t.toLowerCase().includes("veg")) || r.cuisines.includes("Healthy"));
    }
    if (minRating > 0) {
      list = list.filter((r) => r.rating >= minRating);
    }
    if (sort === "rating") list.sort((a, b) => b.rating - a.rating);
    if (sort === "reviews") list.sort((a, b) => b.reviewCount - a.reviewCount);
    if (sort === "delivery") list.sort((a, b) => parseInt(a.deliveryTime) - parseInt(b.deliveryTime));
    return list;
  }, [all, query, cuisineFilter, vegOnly, minRating, sort]);

  const setCuisine = (name: string) => {
    const next = new URLSearchParams(params);
    if (cuisineFilter === name) next.delete("cuisine");
    else next.set("cuisine", name);
    setParams(next);
  };

  return (
    <Layout>
      {/* ---------------- MOBILE ---------------- */}
      <div className="md:hidden">
        <MobileHeader showBack title="Restaurants" />
        <div className="px-margin-mobile mt-md mb-md">
          <div className="flex items-center gap-2 bg-white border border-surface-variant rounded-xl px-4 py-3 shadow-card">
            <Icon name="search" className="text-on-surface-variant" size={20} />
            <input
              value={query}
              onChange={(e) => {
                const next = new URLSearchParams(params);
                next.set("q", e.target.value);
                setParams(next);
              }}
              placeholder="Search restaurants, cuisines..."
              className="flex-1 bg-transparent text-body-md text-on-surface placeholder:text-outline"
            />
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto no-scrollbar px-margin-mobile mb-md pb-1">
          {cuisines.map((c) => (
            <Chip key={c.id} active={cuisineFilter === c.name} onClick={() => setCuisine(c.name)}>
              {c.name}
            </Chip>
          ))}
        </div>

        <div className="flex items-center justify-between px-margin-mobile mb-md">
          <span className="text-label-sm text-on-surface-variant">{filtered.length} results</span>
          <div className="flex items-center gap-2">
            <Dropdown
              value={sort}
              onChange={(v) => setSort(v as SortKey)}
              options={sortOptions}
              align="right"
              triggerClassName="text-label-sm font-semibold bg-surface-container-low rounded-full px-3 py-1.5"
            />
          </div>
        </div>

        <div className="px-margin-mobile space-y-4 mb-xl">
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => <RestaurantRowSkeleton key={i} />)
          ) : (
            filtered.map((r) => <RestaurantListRow key={r.id} restaurant={r} />)
          )}
          {!loading && filtered.length === 0 && (
            <div className="text-center py-xl text-on-surface-variant">
              <Icon name="search_off" size={40} className="mb-2 text-outline" />
              <p>No restaurants match your search.</p>
            </div>
          )}
        </div>
      </div>

      {/* ---------------- DESKTOP ---------------- */}
      <div className="hidden md:block max-w-7xl mx-auto px-lg pb-xl">
        <div className="flex items-center gap-2 text-label-sm text-on-surface-variant my-md">
          <span className="cursor-pointer hover:text-primary" onClick={() => navigate("/")}>Home</span>
          <Icon name="chevron_right" size={16} />
          <span className="text-on-surface font-semibold">Restaurants</span>
        </div>

        <div className="flex items-center justify-between mb-lg">
          <h1 className="text-headline-lg text-on-background">
            {cuisineFilter ? `${cuisineFilter} Restaurants` : query ? `Results for "${query}"` : "All Restaurants"}
          </h1>
          <div className="flex items-center gap-3">
            <span className="text-label-sm text-on-surface-variant">{filtered.length} results</span>
            <Dropdown
              value={sort}
              onChange={(v) => setSort(v as SortKey)}
              options={sortOptions}
              align="right"
              triggerClassName="text-label-sm font-semibold bg-white rounded-lg px-3 py-2 border border-outline-variant min-w-[150px]"
            />
            <button
              onClick={() => setViewGrid(true)}
              className={`p-2 rounded-lg ${viewGrid ? "bg-primary text-white" : "bg-surface-container-low text-on-surface-variant"}`}
            >
              <Icon name="grid_view" size={18} />
            </button>
            <button
              onClick={() => setViewGrid(false)}
              className={`p-2 rounded-lg ${!viewGrid ? "bg-primary text-white" : "bg-surface-container-low text-on-surface-variant"}`}
            >
              <Icon name="view_list" size={18} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-lg">
          <aside className="col-span-1">
            <div className="bg-white rounded-xl border border-surface-variant p-lg sticky top-24">
              <h3 className="font-semibold text-label-lg text-on-surface mb-md">Cuisine</h3>
              <div className="flex flex-col gap-2 mb-lg">
                {cuisines.map((c) => (
                  <label key={c.id} className="flex items-center gap-2 text-body-md text-on-surface-variant cursor-pointer">
                    <input
                      type="checkbox"
                      checked={cuisineFilter === c.name}
                      onChange={() => setCuisine(c.name)}
                      className="rounded accent-primary"
                    />
                    {c.name}
                  </label>
                ))}
              </div>

              <h3 className="font-semibold text-label-lg text-on-surface mb-md">Minimum Rating</h3>
              <div className="flex gap-2 mb-lg">
                {[0, 3, 4, 4.5].map((r) => (
                  <button
                    key={r}
                    onClick={() => setMinRating(r)}
                    className={`px-3 py-1.5 rounded-full text-label-sm font-semibold ${
                      minRating === r ? "bg-primary text-white" : "bg-surface-container-low text-on-surface-variant"
                    }`}
                  >
                    {r === 0 ? "Any" : `${r}+`}
                  </button>
                ))}
              </div>

              <h3 className="font-semibold text-label-lg text-on-surface mb-md">Dietary</h3>
              <label className="flex items-center gap-2 text-body-md text-on-surface-variant cursor-pointer">
                <input type="checkbox" checked={vegOnly} onChange={(e) => setVegOnly(e.target.checked)} className="rounded accent-primary" />
                Vegetarian Friendly
              </label>
            </div>
          </aside>

          <div className="col-span-3">
            {loading ? (
              <div className="grid grid-cols-3 gap-lg">
                {Array.from({ length: 6 }).map((_, i) => (
                  <RestaurantCardSkeleton key={i} />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-xl text-on-surface-variant">
                <Icon name="search_off" size={40} className="mb-2 text-outline" />
                <p>No restaurants match your filters.</p>
              </div>
            ) : viewGrid ? (
              <div className="grid grid-cols-3 gap-lg">
                {filtered.map((r) => (
                  <RestaurantCard key={r.id} restaurant={r} />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filtered.map((r) => (
                  <RestaurantListRow key={r.id} restaurant={r} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
