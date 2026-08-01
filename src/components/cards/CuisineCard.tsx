import { Image } from "../ui/Image";
import type { Cuisine } from "../../types";
import { Icon } from "../ui/Icon";

export function CuisineCard({
  cuisine,
  onClick,
}: {
  cuisine: Cuisine;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="cuisine-card flex flex-col items-center gap-2 flex-shrink-0 group active:scale-95 transition-all"
    >
      <div className="cuisine-icon w-16 h-16 md:w-20 md:h-20 rounded-full bg-primary/5 flex items-center justify-center overflow-hidden relative transition-all duration-200 group-hover:-translate-y-1 group-hover:bg-secondary-container">
        <Image src={cuisine.image} alt={cuisine.name} className="w-full h-full object-cover opacity-90" />
        <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
          <Icon name={cuisine.icon} className="text-white" size={24} />
        </div>
      </div>
      <span className="text-label-sm font-semibold text-on-surface">{cuisine.name}</span>
    </button>
  );
}
