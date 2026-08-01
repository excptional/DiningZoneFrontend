import { Image } from "../components/ui/Image";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Icon } from "../components/ui/Icon";
import { Button } from "../components/ui/Button";

const slides = [
  {
    icon: "restaurant_menu",
    title: "Order Your Favorite Food",
    desc: "Explore thousands of dishes from top-rated restaurants near you, delivered fresh to your door.",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: "event_seat",
    title: "Book a Table Instantly",
    desc: "Reserve your spot at the best restaurants in town with real-time availability and instant confirmation.",
    image:
      "https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?auto=format&fit=crop&w=800&q=80",
  },
  {
    icon: "public",
    title: "Explore Global Cuisines",
    desc: "From Italian to Japanese, discover a world of flavors curated just for your taste.",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?auto=format&fit=crop&w=800&q=80",
  },
];

export default function Onboarding() {
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const isLast = active === slides.length - 1;

  return (
    <div className="min-h-screen bg-background flex flex-col md:items-center md:justify-center">
      <div className="w-full md:max-w-md md:bg-white md:rounded-2xl md:shadow-premium md:p-lg flex flex-col min-h-screen md:min-h-0">
        <div className="flex justify-end p-margin-mobile">
          {!isLast && (
            <button onClick={() => navigate("/login")} className="text-label-lg font-semibold text-on-surface-variant">
              Skip
            </button>
          )}
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-margin-mobile text-center">
          <div className="w-full h-64 rounded-2xl overflow-hidden mb-xl relative">
            <Image src={slides[active].image} alt={slides[active].title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end justify-center pb-4">
              <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center">
                <Icon name={slides[active].icon} className="text-primary" size={28} />
              </div>
            </div>
          </div>
          <h1 className="text-headline-xl-mobile md:text-headline-xl text-on-background mb-md">
            {slides[active].title}
          </h1>
          <p className="text-body-lg text-on-surface-variant max-w-sm">{slides[active].desc}</p>
        </div>

        <div className="flex justify-center gap-2 py-lg">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`h-2 rounded-full transition-all ${
                i === active ? "w-6 bg-primary" : "w-2 bg-surface-container-highest"
              }`}
            />
          ))}
        </div>

        <div className="px-margin-mobile pb-xl">
          <Button
            fullWidth
            size="lg"
            onClick={() => (isLast ? navigate("/login") : setActive((a) => a + 1))}
          >
            {isLast ? "Get Started" : "Next"}
          </Button>
        </div>
      </div>
    </div>
  );
}
