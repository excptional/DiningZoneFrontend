import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { userService } from "../services/userService";

interface FavoritesContextValue {
  favoriteIds: Set<string>;
  isFavorite: (id: string) => boolean;
  toggleFavorite: (id: string) => void;
  loading: boolean;
}

const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    userService.getCurrentUser().then((user) => {
      setFavoriteIds(new Set(user.favoriteRestaurantIds));
      setLoading(false);
    });
  }, []);

  const toggleFavorite = (id: string) => {
    // Optimistic update so the heart icon responds instantly.
    setFavoriteIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    userService.toggleFavorite(id);
  };

  const isFavorite = (id: string) => favoriteIds.has(id);

  return (
    <FavoritesContext.Provider value={{ favoriteIds, isFavorite, toggleFavorite, loading }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites must be used within FavoritesProvider");
  return ctx;
}
