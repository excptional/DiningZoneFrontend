import { Image } from "../components/ui/Image";
import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Layout } from "../components/layout/Layout";
import { Icon } from "../components/ui/Icon";
import { Button } from "../components/ui/Button";
import { orderService } from "../services/orderService";
import { bookingService } from "../services/bookingService";
import type { Order, Booking } from "../types";

export default function Confirmation() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const type = params.get("type");
  const id = params.get("id");
  const [order, setOrder] = useState<Order | null>(null);
  const [booking, setBooking] = useState<Booking | null>(null);

  useEffect(() => {
    if (type === "order" && id) orderService.getById(id).then((o) => setOrder(o ?? null));
    if (type === "booking" && id) bookingService.getById(id).then((b) => setBooking(b ?? null));
  }, [type, id]);

  return (
    <Layout showFooter={false}>
      <div className="flex flex-col items-center justify-center px-margin-mobile py-16 md:py-24 max-w-lg mx-auto text-center">
        <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-lg">
          <Icon name="check_circle" filled className="text-primary" size={48} />
        </div>
        <h1 className="text-headline-xl-mobile md:text-headline-xl text-on-background mb-2">
          {type === "booking" ? "Reservation Confirmed!" : "Order Placed!"}
        </h1>
        <p className="text-body-lg text-on-surface-variant mb-lg">
          {type === "booking"
            ? "We've saved your table. See you soon!"
            : "Your food is being prepared and will be on its way shortly."}
        </p>

        {order && (
          <div className="w-full bg-white rounded-xl border border-surface-variant p-lg text-left mb-lg">
            <div className="flex items-center gap-3 mb-md">
              <Image src={order.restaurantImage} className="w-12 h-12 rounded-lg object-cover" alt="" />
              <div>
                <h3 className="font-semibold text-body-lg text-on-surface">{order.restaurantName}</h3>
                <p className="text-label-sm text-on-surface-variant">Order #{order.id.toUpperCase()}</p>
              </div>
            </div>
            <div className="space-y-1 text-body-md text-on-surface-variant mb-md">
              {order.items.map((c) => (
                <div key={c.menuItem.id} className="flex justify-between">
                  <span>{c.quantity}x {c.menuItem.name}</span>
                  <span>₹{(c.quantity * c.menuItem.price).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between font-bold text-body-lg pt-md border-t border-surface-variant">
              <span>Total</span>
              <span>₹{order.total.toFixed(2)}</span>
            </div>
            <div className="flex items-center gap-2 mt-md text-primary text-label-lg font-semibold">
              <Icon name="schedule" size={18} />
              ETA: {order.eta}
            </div>
          </div>
        )}

        {booking && (
          <div className="w-full bg-white rounded-xl border border-surface-variant p-lg text-left mb-lg">
            <div className="flex items-center gap-3 mb-md">
              <Image src={booking.restaurantImage} className="w-12 h-12 rounded-lg object-cover" alt="" />
              <div>
                <h3 className="font-semibold text-body-lg text-on-surface">{booking.restaurantName}</h3>
                <p className="text-label-sm text-on-surface-variant">Booking #{booking.id.toUpperCase()}</p>
              </div>
            </div>
            <div className="space-y-2 text-body-md text-on-surface-variant">
              <div className="flex items-center gap-2"><Icon name="calendar_month" size={18} className="text-primary" />{booking.date}</div>
              <div className="flex items-center gap-2"><Icon name="schedule" size={18} className="text-primary" />{booking.time}</div>
              <div className="flex items-center gap-2"><Icon name="group" size={18} className="text-primary" />{booking.guests} guests</div>
              {booking.specialRequests && (
                <div className="flex items-center gap-2"><Icon name="edit_note" size={18} className="text-primary" />{booking.specialRequests}</div>
              )}
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 w-full">
          {type === "order" && order && (
            <Button fullWidth onClick={() => navigate(`/order/${order.id}/tracking`)}>
              <Icon name="local_shipping" size={20} />
              Track Order
            </Button>
          )}
          <Button fullWidth variant="secondary" onClick={() => navigate("/")}>
            Back to Home
          </Button>
        </div>
      </div>
    </Layout>
  );
}
