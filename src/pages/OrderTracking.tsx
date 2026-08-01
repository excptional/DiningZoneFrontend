import { Image } from "../components/ui/Image";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Layout } from "../components/layout/Layout";
import { MobileHeader } from "../components/layout/MobileHeader";
import { Icon } from "../components/ui/Icon";
import { Skeleton } from "../components/ui/Skeleton";
import { orderService } from "../services/orderService";
import type { Order } from "../types";

const statusSteps = [
  { key: "placed", label: "Order Placed", icon: "receipt_long" },
  { key: "preparing", label: "Preparing", icon: "soup_kitchen" },
  { key: "out_for_delivery", label: "Out for Delivery", icon: "delivery_dining" },
  { key: "delivered", label: "Delivered", icon: "task_alt" },
];

export default function OrderTracking() {
  const { id } = useParams();
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    if (id) orderService.getById(id).then((o) => setOrder(o ?? null));
  }, [id]);

  if (!order) {
    return (
      <Layout>
        <div className="md:hidden">
          <MobileHeader showBack title="Track Order" />
        </div>
        <div className="max-w-5xl mx-auto md:px-lg px-margin-mobile mt-md md:mt-lg pb-xl space-y-lg">
          <div className="bg-white rounded-xl border border-surface-variant p-lg">
            <div className="flex items-center gap-3 mb-lg">
              <Skeleton className="w-14 h-14 rounded-lg" />
              <div className="space-y-2 flex-1">
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-3 w-1/3" />
              </div>
            </div>
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex gap-4 pb-8">
                <Skeleton className="w-8 h-8 rounded-full flex-shrink-0" />
                <Skeleton className="h-4 w-1/3 mt-1" />
              </div>
            ))}
          </div>
          <Skeleton className="h-64 w-full rounded-xl" />
        </div>
      </Layout>
    );
  }

  const activeIndex = statusSteps.findIndex((s) => s.key === order.status);

  return (
    <Layout>
      <div className="md:hidden">
        <MobileHeader showBack title="Track Order" />
      </div>

      <div className="max-w-5xl mx-auto md:px-lg px-margin-mobile mt-md md:mt-lg pb-xl">
        <h1 className="hidden md:block text-headline-lg text-on-background mb-lg">Track Order</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
          <div>
            <div className="bg-white rounded-xl border border-surface-variant p-lg mb-lg">
              <div className="flex items-center gap-3 mb-lg">
                <Image src={order.restaurantImage} className="w-14 h-14 rounded-lg object-cover" alt="" />
                <div>
                  <h3 className="font-semibold text-body-lg text-on-surface">{order.restaurantName}</h3>
                  <p className="text-label-sm text-on-surface-variant">Order #{order.id.toUpperCase()} &bull; {order.placedAt}</p>
                </div>
              </div>

              <div className="relative pl-2">
                {statusSteps.map((step, i) => (
                  <div key={step.key} className="flex gap-4 relative pb-8 last:pb-0">
                    {i < statusSteps.length - 1 && (
                      <div
                        className={`absolute left-[15px] top-8 w-0.5 h-full ${
                          i < activeIndex ? "bg-primary" : "bg-outline-variant"
                        }`}
                      />
                    )}
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 z-10 ${
                        i <= activeIndex ? "bg-primary text-white" : "bg-surface-container-highest text-outline"
                      }`}
                    >
                      <Icon name={step.icon} size={16} />
                    </div>
                    <div className="pt-1">
                      <p className={`font-semibold text-body-md ${i <= activeIndex ? "text-on-surface" : "text-outline"}`}>
                        {step.label}
                      </p>
                      {i === activeIndex && <p className="text-label-sm text-primary">In progress</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {order.deliveryPartner && order.status !== "delivered" && (
              <div className="bg-white rounded-xl border border-surface-variant p-lg flex items-center gap-4">
                <Image src={order.deliveryPartner.photo} className="w-14 h-14 rounded-full object-cover" alt="Delivery partner" fallbackIcon="person" />
                <div className="flex-1">
                  <h4 className="font-semibold text-body-lg text-on-surface">{order.deliveryPartner.name}</h4>
                  <p className="text-label-sm text-on-surface-variant flex items-center gap-1">
                    <Icon name="star" filled size={14} className="text-yellow-500" />
                    {order.deliveryPartner.rating} &bull; Delivery Partner
                  </p>
                </div>
                <button className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center">
                  <Icon name="call" size={18} />
                </button>
              </div>
            )}
          </div>

          <div className="rounded-xl overflow-hidden h-64 md:h-full min-h-[280px] bg-surface-container-low flex items-center justify-center relative border border-surface-variant">
            <Image
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80"
              alt="map"
              fallbackIcon="map"
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/10">
              <Icon name="location_on" filled className="text-primary" size={40} />
              <p className="bg-white rounded-full px-4 py-1.5 mt-2 text-label-sm font-semibold text-on-surface shadow-card">
                ETA: {order.eta}
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
