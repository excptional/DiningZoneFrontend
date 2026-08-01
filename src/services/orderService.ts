import { demoOrders, restaurants } from "../data/mockData";
import type { Order, CartItem } from "../types";
import { delay } from "./apiUtils";

let orders: Order[] = [...demoOrders];

export const orderService = {
  getAll: (): Promise<Order[]> => delay(orders),

  getById: (id: string): Promise<Order | undefined> =>
    delay(orders.find((o) => o.id === id)),

  place: (params: {
    restaurantId: string;
    items: CartItem[];
    subtotal: number;
    tax: number;
    deliveryFee: number;
    discount: number;
    total: number;
  }): Promise<Order> => {
    const restaurant = restaurants.find((r) => r.id === params.restaurantId);
    const order: Order = {
      id: `o${orders.length + 1}`,
      restaurantId: params.restaurantId,
      restaurantName: restaurant?.name ?? "Restaurant",
      restaurantImage: restaurant?.image ?? "",
      items: params.items,
      subtotal: params.subtotal,
      tax: params.tax,
      deliveryFee: params.deliveryFee,
      discount: params.discount,
      total: params.total,
      status: "placed",
      placedAt: "Just now",
      eta: "30-40 mins",
      deliveryPartner: {
        name: "Jordan Blake",
        photo:
          "https://images.unsplash.com/photo-1633332755192-727a05c4013d?auto=format&fit=crop&w=200&q=80",
        phone: "+1 (555) 899-2211",
        rating: 4.9,
      },
    };
    orders = [order, ...orders];
    return delay(order, 600);
  },
};
