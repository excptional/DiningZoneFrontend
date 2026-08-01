import { Image } from "../ui/Image";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Icon } from "../ui/Icon";
import { Button } from "../ui/Button";
import { useCart } from "../../context/CartContext";

const navLinks = [
  { label: "Discover", path: "/" },
  { label: "Restaurants", path: "/restaurants" },
  { label: "Favorites", path: "/favorites" },
  { label: "My Orders", path: "/dashboard/orders" },
];

export function DesktopNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { itemCount } = useCart();
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const submitSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/restaurants?q=${encodeURIComponent(query)}`);
  };

  return (
    <nav
      className={`hidden md:block fixed top-0 w-full z-50 transition-all duration-200 ${
        scrolled ? "bg-surface/95 backdrop-blur-lg shadow-md" : "bg-surface"
      }`}
    >
      <div className="flex justify-between items-center px-lg py-md max-w-7xl mx-auto">
        <div className="flex items-center gap-xl">
          <Link to="/" className="text-headline-lg text-primary flex items-center gap-2">
            <Icon name="restaurant" className="text-primary" />
            Dining Zone
          </Link>
          <div className="hidden lg:flex items-center gap-lg">
            {navLinks.map((link) => {
              const active = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`font-semibold text-label-lg pb-1 border-b-2 transition-colors ${
                    active
                      ? "text-primary border-primary"
                      : "text-on-surface-variant border-transparent hover:text-primary"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>

        <form onSubmit={submitSearch} className="hidden lg:flex items-center bg-surface-container-low rounded-full px-4 py-2 w-72">
          <Icon name="search" className="text-on-surface-variant" size={20} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search restaurants, cuisines..."
            className="bg-transparent flex-1 px-2 text-body-md text-on-surface placeholder:text-outline"
          />
        </form>

        <div className="flex items-center gap-md">
          <Link to="/cart" className="relative p-2 rounded-full hover:bg-surface-container-low transition-colors">
            <Icon name="shopping_cart" className="text-on-surface" />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Link>
          <Link to="/dashboard" className="p-1 rounded-full hover:bg-surface-container-low transition-colors">
            <Image
              src="https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=100&q=80"
              alt="profile"
              fallbackIcon="person"
              className="w-8 h-8 rounded-full object-cover"
            />
          </Link>
          <Button size="sm" onClick={() => navigate("/booking")}>
            Book a Table
          </Button>
        </div>
      </div>
    </nav>
  );
}
