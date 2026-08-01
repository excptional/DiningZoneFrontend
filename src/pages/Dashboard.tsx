import { Image } from "../components/ui/Image";
import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Layout } from "../components/layout/Layout";
import { MobileHeader } from "../components/layout/MobileHeader";
import { Icon } from "../components/ui/Icon";
import { Button } from "../components/ui/Button";
import { Skeleton } from "../components/ui/Skeleton";
import { userService } from "../services/userService";
import { orderService } from "../services/orderService";
import { bookingService } from "../services/bookingService";
import { useFavorites } from "../context/FavoritesContext";
import type { User, Order, Booking } from "../types";

type TabKey = "overview" | "orders" | "bookings" | "addresses" | "payment" | "settings";

const menuItems: { key: TabKey; label: string; icon: string }[] = [
  { key: "orders", label: "My Orders", icon: "receipt_long" },
  { key: "bookings", label: "My Bookings", icon: "event_seat" },
  { key: "addresses", label: "Saved Addresses", icon: "location_on" },
  { key: "payment", label: "Payment Methods", icon: "credit_card" },
  { key: "settings", label: "Settings", icon: "settings" },
];

const statusLabel: Record<Order["status"], string> = {
  placed: "Placed",
  preparing: "Preparing",
  out_for_delivery: "Out for Delivery",
  delivered: "Delivered",
  cancelled: "Cancelled",
};

export default function Dashboard() {
  const { tab } = useParams<{ tab?: string }>();
  const navigate = useNavigate();
  const activeTab = (tab as TabKey) ?? "overview";

  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const { favoriteIds } = useFavorites();

  useEffect(() => {
    Promise.all([
      userService.getCurrentUser().then(setUser),
      orderService.getAll().then(setOrders),
      bookingService.getAll().then(setBookings),
    ]).then(() => setLoading(false));
  }, []);

  if (loading || !user) {
    return (
      <Layout>
        <div className="md:hidden">
          <MobileHeader showBack={false} title="Profile" />
        </div>
        <div className="max-w-7xl mx-auto md:px-lg px-margin-mobile mt-md md:mt-lg pb-xl">
          <div className="flex items-center gap-4 mb-lg">
            <Skeleton className="w-16 h-16 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-3 w-40" />
            </div>
          </div>
          <div className="space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-14 w-full rounded-xl" />
            ))}
          </div>
        </div>
      </Layout>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case "orders":
        return (
          <div className="space-y-4">
            {orders.map((o) => (
              <div
                key={o.id}
                className="bg-white rounded-xl border border-surface-variant p-4 md:p-lg flex gap-3 md:gap-4 cursor-pointer hover:border-primary/30 min-w-0"
                onClick={() => navigate(`/order/${o.id}/tracking`)}
              >
                <Image src={o.restaurantImage} className="w-14 h-14 md:w-16 md:h-16 rounded-lg object-cover flex-shrink-0" alt="" />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col gap-1 mb-1">
                    <h4 className="font-semibold text-body-md md:text-body-lg text-on-surface truncate">{o.restaurantName}</h4>
                    <span className="self-start text-label-sm font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary whitespace-nowrap">
                      {statusLabel[o.status]}
                    </span>
                  </div>
                  <p className="text-label-sm text-on-surface-variant mb-1 truncate">{o.placedAt} &bull; {o.items.length} item(s)</p>
                  <p className="text-body-md font-semibold text-on-surface">₹{o.total.toFixed(2)}</p>
                </div>
              </div>
            ))}
            {orders.length === 0 && <p className="text-on-surface-variant">No orders yet.</p>}
          </div>
        );
      case "bookings":
        return (
          <div className="space-y-4">
            {bookings.map((b) => (
              <div key={b.id} className="bg-white rounded-xl border border-surface-variant p-4 md:p-lg flex gap-3 md:gap-4 min-w-0">
                <Image src={b.restaurantImage} className="w-14 h-14 md:w-16 md:h-16 rounded-lg object-cover flex-shrink-0" alt="" />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-col gap-1 mb-1">
                    <h4 className="font-semibold text-body-md md:text-body-lg text-on-surface truncate">{b.restaurantName}</h4>
                    <span className={`self-start text-label-sm font-bold px-2 py-0.5 rounded-full capitalize whitespace-nowrap ${
                      b.status === "confirmed" ? "bg-primary/10 text-primary" : "bg-surface-container-highest text-on-surface-variant"
                    }`}>
                      {b.status}
                    </span>
                  </div>
                  <p className="text-label-sm text-on-surface-variant truncate">{b.date} at {b.time} &bull; {b.guests} guests</p>
                </div>
              </div>
            ))}
            {bookings.length === 0 && <p className="text-on-surface-variant">No bookings yet.</p>}
          </div>
        );
      case "addresses":
        return (
          <div className="space-y-4">
            {user.addresses.map((a) => (
              <div key={a.id} className="bg-white rounded-xl border border-surface-variant p-lg flex items-center gap-4">
                <Icon name="location_on" className="text-primary" size={24} />
                <div className="flex-1">
                  <h4 className="font-semibold text-body-lg text-on-surface">{a.label} {a.isDefault && <span className="text-label-sm text-primary">(Default)</span>}</h4>
                  <p className="text-label-sm text-on-surface-variant">{a.fullAddress}</p>
                </div>
                <Icon name="chevron_right" className="text-outline" size={20} />
              </div>
            ))}
            <Button variant="secondary" icon="add">Add New Address</Button>
          </div>
        );
      case "payment":
        return (
          <div className="space-y-4">
            {user.paymentMethods.map((p) => (
              <div key={p.id} className="bg-white rounded-xl border border-surface-variant p-lg flex items-center gap-4">
                <Icon name={p.icon} className="text-primary" size={24} />
                <div className="flex-1">
                  <h4 className="font-semibold text-body-lg text-on-surface">{p.label}</h4>
                  <p className="text-label-sm text-on-surface-variant">{p.detail}</p>
                </div>
                <Icon name="chevron_right" className="text-outline" size={20} />
              </div>
            ))}
            <Button variant="secondary" icon="add">Add Payment Method</Button>
          </div>
        );
      case "settings":
        return (
          <div className="bg-white rounded-xl border border-surface-variant p-lg space-y-lg">
            <div>
              <label className="text-label-sm font-semibold text-on-surface-variant mb-1 block">Full Name</label>
              <input defaultValue={user.name} className="w-full border border-outline-variant rounded-xl px-4 py-3 text-body-md" />
            </div>
            <div>
              <label className="text-label-sm font-semibold text-on-surface-variant mb-1 block">Email</label>
              <input defaultValue={user.email} className="w-full border border-outline-variant rounded-xl px-4 py-3 text-body-md" />
            </div>
            <div>
              <label className="text-label-sm font-semibold text-on-surface-variant mb-1 block">Phone</label>
              <input defaultValue={user.phone} className="w-full border border-outline-variant rounded-xl px-4 py-3 text-body-md" />
            </div>
            <Button>Save Changes</Button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <Layout>
      <div className="md:hidden">
        <MobileHeader showBack={activeTab !== "overview"} title={activeTab === "overview" ? "Profile" : menuItems.find((m) => m.key === activeTab)?.label} />
      </div>

      <div className="max-w-7xl mx-auto md:px-lg px-margin-mobile mt-md md:mt-lg pb-xl">
        {/* Mobile: overview = profile menu list */}
        {activeTab === "overview" && (
          <div className="md:hidden">
            <div className="flex items-center gap-4 mb-lg">
              <Image src={user.avatar} className="w-16 h-16 rounded-full object-cover" alt={user.name} fallbackIcon="person" />
              <div>
                <h2 className="text-headline-md text-on-background">{user.name}</h2>
                <p className="text-label-sm text-on-surface-variant">{user.email}</p>
              </div>
            </div>
            <div className="bg-white rounded-xl border border-surface-variant divide-y divide-surface-variant">
              {menuItems.map((item) => (
                <Link key={item.key} to={`/dashboard/${item.key}`} className="flex items-center gap-3 p-4">
                  <Icon name={item.icon} className="text-primary" size={22} />
                  <span className="flex-1 text-body-lg text-on-surface">{item.label}</span>
                  <Icon name="chevron_right" className="text-outline" size={20} />
                </Link>
              ))}
              <Link to="/favorites" className="flex items-center gap-3 p-4">
                <Icon name="favorite" className="text-primary" size={22} />
                <span className="flex-1 text-body-lg text-on-surface">Favorites</span>
                <Icon name="chevron_right" className="text-outline" size={20} />
              </Link>
              <Link to="/help" className="flex items-center gap-3 p-4">
                <Icon name="help" className="text-primary" size={22} />
                <span className="flex-1 text-body-lg text-on-surface">Help &amp; Support</span>
                <Icon name="chevron_right" className="text-outline" size={20} />
              </Link>
              <button onClick={() => navigate("/login")} className="flex items-center gap-3 p-4 w-full text-left">
                <Icon name="logout" className="text-error" size={22} />
                <span className="flex-1 text-body-lg text-error">Logout</span>
              </button>
            </div>
          </div>
        )}

        {/* Mobile: sub-tab content */}
        {activeTab !== "overview" && <div className="md:hidden">{renderContent()}</div>}

        {/* Desktop: sidebar + content, always */}
        <div className="hidden md:grid grid-cols-4 gap-lg">
          <aside className="col-span-1">
            <div className="bg-white rounded-xl border border-surface-variant p-lg sticky top-24">
              <div className="flex items-center gap-3 mb-lg">
                <Image src={user.avatar} className="w-14 h-14 rounded-full object-cover" alt={user.name} fallbackIcon="person" />
                <div>
                  <h3 className="font-semibold text-body-lg text-on-surface">{user.name}</h3>
                  <p className="text-label-sm text-on-surface-variant">{user.email}</p>
                </div>
              </div>
              <div className="flex flex-col gap-1">
                <Link
                  to="/dashboard"
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-semibold text-body-md transition-colors ${
                    activeTab === "overview" ? "bg-primary/10 text-primary" : "text-on-surface-variant hover:bg-surface-container-low"
                  }`}
                >
                  <Icon name="dashboard" size={20} />
                  Overview
                </Link>
                {menuItems.map((item) => (
                  <Link
                    key={item.key}
                    to={`/dashboard/${item.key}`}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-semibold text-body-md transition-colors ${
                      activeTab === item.key ? "bg-primary/10 text-primary" : "text-on-surface-variant hover:bg-surface-container-low"
                    }`}
                  >
                    <Icon name={item.icon} size={20} />
                    {item.label}
                  </Link>
                ))}
                <Link to="/favorites" className="flex items-center gap-3 px-3 py-2.5 rounded-lg font-semibold text-body-md text-on-surface-variant hover:bg-surface-container-low">
                  <Icon name="favorite" size={20} />
                  Favorites
                </Link>
                <button onClick={() => navigate("/login")} className="flex items-center gap-3 px-3 py-2.5 rounded-lg font-semibold text-body-md text-error hover:bg-error-container/40 text-left">
                  <Icon name="logout" size={20} />
                  Logout
                </button>
              </div>
            </div>
          </aside>

          <div className="col-span-3">
            <h1 className="text-headline-lg text-on-background mb-lg">
              {activeTab === "overview" ? `Welcome back, ${user.name.split(" ")[0]}` : menuItems.find((m) => m.key === activeTab)?.label}
            </h1>

            {activeTab === "overview" ? (
              <div className="grid grid-cols-3 gap-lg">
                <div className="bg-white rounded-xl border border-surface-variant p-lg text-center">
                  <Icon name="receipt_long" className="text-primary mb-2" size={28} />
                  <p className="text-headline-lg text-on-background">{orders.length}</p>
                  <p className="text-label-sm text-on-surface-variant">Total Orders</p>
                </div>
                <div className="bg-white rounded-xl border border-surface-variant p-lg text-center">
                  <Icon name="event_seat" className="text-primary mb-2" size={28} />
                  <p className="text-headline-lg text-on-background">{bookings.length}</p>
                  <p className="text-label-sm text-on-surface-variant">Reservations</p>
                </div>
                <div className="bg-white rounded-xl border border-surface-variant p-lg text-center">
                  <Icon name="favorite" className="text-primary mb-2" size={28} />
                  <p className="text-headline-lg text-on-background">{favoriteIds.size}</p>
                  <p className="text-label-sm text-on-surface-variant">Favorites</p>
                </div>
              </div>
            ) : (
              renderContent()
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}
