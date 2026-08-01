import { Link, useLocation } from "react-router-dom";
import { Icon } from "../ui/Icon";

const items = [
  { label: "Home", path: "/", icon: "home" },
  { label: "Search", path: "/search", icon: "search" },
  { label: "Bookings", path: "/booking", icon: "event_seat" },
  { label: "Orders", path: "/dashboard/orders", icon: "receipt_long" },
  { label: "Profile", path: "/dashboard", icon: "person" },
];

export function BottomNav() {
  const location = useLocation();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 w-full z-40 flex justify-around items-center bg-surface pb-safe pt-2 pb-2 shadow-navtop rounded-t-xl">
      {items.map((item) => {
        const active =
          item.path === "/" ? location.pathname === "/" : location.pathname.startsWith(item.path);
        return (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center justify-center gap-0.5 px-3 py-1 relative active:scale-90 transition-all duration-200 ${
              active ? "text-primary font-bold" : "text-on-surface-variant"
            }`}
          >
            <Icon name={item.icon} filled={active} />
            <span className="text-label-sm">{item.label}</span>
            {active && <span className="absolute -bottom-1 w-1 h-1 bg-primary rounded-full" />}
          </Link>
        );
      })}
    </nav>
  );
}
