import { useEffect, useState } from "react";
import { Layout } from "../components/layout/Layout";
import { MobileHeader } from "../components/layout/MobileHeader";
import { Icon } from "../components/ui/Icon";
import { RestaurantCard } from "../components/cards/RestaurantCard";
import { RestaurantCardSkeleton } from "../components/ui/Skeleton";
import { restaurantService } from "../services/restaurantService";
import { useFavorites } from "../context/FavoritesContext";
import type { Restaurant } from "../types";

export default function Favorites() {
  const [allRestaurants, setAllRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const { favoriteIds, loading: favLoading } = useFavorites();

  useEffect(() => {
    restaurantService.getAll().then((data) => {
      setAllRestaurants(data);
      setLoading(false);
    });
  }, []);

  // Derive the favorites list from the live favoriteIds set so it always
  // reflects hearts toggled anywhere in the app (home, listing, detail...).
  const favorites = allRestaurants.filter((r) => favoriteIds.has(r.id));
  const isLoading = loading || favLoading;

  return (
    <Layout>
      <div className="md:hidden">
        <MobileHeader showBack title="Favorites" />
      </div>

      <div className="max-w-7xl mx-auto md:px-lg px-margin-mobile mt-md md:mt-lg pb-xl">
        <h1 className="hidden md:block text-headline-lg text-on-background mb-lg">Your Favorites</h1>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-lg">
            {Array.from({ length: 6 }).map((_, i) => (
              <RestaurantCardSkeleton key={i} />
            ))}
          </div>
        ) : favorites.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <Icon name="favorite_border" size={56} className="text-outline-variant mb-md" />
            <h2 className="text-headline-md text-on-background mb-2">No favorites yet</h2>
            <p className="text-body-md text-on-surface-variant">Tap the heart icon on any restaurant to save it here.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-lg">
            {favorites.map((r) => (
              <RestaurantCard key={r.id} restaurant={r} />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
}
