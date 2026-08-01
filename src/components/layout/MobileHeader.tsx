import { useNavigate } from "react-router-dom";
import { Icon } from "../ui/Icon";
import { useCart } from "../../context/CartContext";

export function MobileHeader({
  title,
  showBack = false,
  showLocation = false,
  transparent = false,
}: {
  title?: string;
  showBack?: boolean;
  showLocation?: boolean;
  transparent?: boolean;
}) {
  const navigate = useNavigate();
  const { itemCount } = useCart();

  return (
    <header
      className={`md:hidden fixed top-0 left-0 w-full z-40 flex justify-between items-center px-margin-mobile h-16 ${
        transparent ? "bg-transparent" : "bg-surface shadow-card"
      }`}
    >
      {showBack ? (
        <button
          onClick={() => navigate(-1)}
          className="w-9 h-9 flex items-center justify-center rounded-full bg-white/90 shadow-card active:scale-90 transition-all"
        >
          <Icon name="arrow_back" className="text-on-surface" />
        </button>
      ) : showLocation ? (
        <div className="flex items-center gap-2 active:scale-95 transition-transform">
          <Icon name="location_on" className="text-primary" />
          <div className="flex flex-col">
            <span className="text-label-sm text-on-surface-variant leading-none">Deliver to</span>
            <span className="text-body-lg font-bold text-primary leading-none mt-0.5">Work - 5th Avenue</span>
          </div>
          <Icon name="keyboard_arrow_down" className="text-primary" size={18} />
        </div>
      ) : (
        <span className="text-headline-md text-primary font-bold">{title}</span>
      )}

      <div className="flex items-center gap-4">
        <button onClick={() => navigate("/cart")} className="relative active:scale-90 transition-transform">
          <Icon name="shopping_cart" className="text-on-surface" />
          {itemCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {itemCount}
            </span>
          )}
        </button>
        <button onClick={() => navigate("/notifications")} className="active:scale-90 transition-transform">
          <Icon name="notifications" className="text-on-surface" />
        </button>
      </div>
    </header>
  );
}
