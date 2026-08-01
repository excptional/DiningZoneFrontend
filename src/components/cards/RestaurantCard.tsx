import { Image } from "../ui/Image";
import { useNavigate } from "react-router-dom";
import type { Restaurant } from "../../types";
import { StarRating } from "../ui/StarRating";
import { Icon } from "../ui/Icon";
import { useFavorites } from "../../context/FavoritesContext";

export function RestaurantCard({ restaurant }: { restaurant: Restaurant }) {
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(restaurant.id);

  return (
    <div
      onClick={() => navigate(`/restaurant/${restaurant.id}`)}
      className="bg-white rounded-xl overflow-hidden shadow-card border border-surface-variant transition-all hover:border-primary/20 hover:-translate-y-0.5 cursor-pointer group"
    >
      <div className="relative h-44 overflow-hidden">
        <Image
          src={restaurant.image}
          alt={restaurant.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavorite(restaurant.id);
          }}
          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center active:scale-90 transition-all"
        >
          <Icon name="favorite" filled={fav} className={fav ? "text-red-500" : "text-outline"} size={18} />
        </button>
        {restaurant.discount && (
          <span className="absolute top-3 left-3 bg-secondary-container text-on-secondary-container text-label-sm font-bold px-3 py-1 rounded-full">
            {restaurant.discount}
          </span>
        )}
        {!restaurant.isOpen && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <span className="text-white font-semibold text-label-lg">Closed Now</span>
          </div>
        )}
        <div className="absolute bottom-3 right-3 bg-white/95 px-2 py-1 rounded-full flex items-center gap-1">
          <StarRating rating={restaurant.rating} size={14} />
        </div>
      </div>
      <div className="p-md">
        <h3 className="text-headline-md text-on-surface mb-1 truncate">{restaurant.name}</h3>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-label-sm text-on-surface-variant truncate">
            {restaurant.cuisines.join(", ")} &bull; {restaurant.deliveryTime}
          </span>
        </div>
        <div className="flex gap-2 flex-wrap">
          {restaurant.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="px-3 py-1 rounded-full bg-primary/5 text-primary text-label-sm">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function RestaurantListRow({ restaurant }: { restaurant: Restaurant }) {
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();
  const fav = isFavorite(restaurant.id);
  return (
    <div
      onClick={() => navigate(`/restaurant/${restaurant.id}`)}
      className="bg-white p-4 rounded-xl flex gap-4 shadow-card border border-surface-variant transition-all hover:border-primary/20 cursor-pointer"
    >
      <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
        <Image src={restaurant.image} alt={restaurant.name} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1 flex flex-col justify-center min-w-0">
        <div className="flex justify-between items-start mb-1 gap-2">
          <h4 className="font-semibold text-body-lg text-on-surface truncate">{restaurant.name}</h4>
          <button
            onClick={(e) => {
              e.stopPropagation();
              toggleFavorite(restaurant.id);
            }}
          >
            <Icon name="favorite" filled={fav} className={fav ? "text-red-500" : "text-outline"} size={18} />
          </button>
        </div>
        <p className="text-label-sm text-on-surface-variant mb-2 truncate">
          {restaurant.cuisines.join(" \u2022 ")} &bull; {restaurant.deliveryTime}
        </p>
        <div className="flex items-center gap-3">
          <StarRating rating={restaurant.rating} size={14} />
          {restaurant.discount && (
            <span className="text-label-sm text-secondary font-bold">{restaurant.discount}</span>
          )}
        </div>
      </div>
    </div>
  );
}
