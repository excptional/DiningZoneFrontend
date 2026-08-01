import { demoBookings, restaurants } from "../data/mockData";
import type { Booking } from "../types";
import { delay } from "./apiUtils";

let bookings: Booking[] = [...demoBookings];

export const bookingService = {
  getAll: (): Promise<Booking[]> => delay(bookings),

  getById: (id: string): Promise<Booking | undefined> =>
    delay(bookings.find((b) => b.id === id)),

  create: (params: {
    restaurantId: string;
    date: string;
    time: string;
    guests: number;
    specialRequests?: string;
  }): Promise<Booking> => {
    const restaurant = restaurants.find((r) => r.id === params.restaurantId);
    const booking: Booking = {
      id: `b${bookings.length + 1}`,
      restaurantId: params.restaurantId,
      restaurantName: restaurant?.name ?? "Restaurant",
      restaurantImage: restaurant?.image ?? "",
      date: params.date,
      time: params.time,
      guests: params.guests,
      specialRequests: params.specialRequests,
      status: "confirmed",
    };
    bookings = [booking, ...bookings];
    return delay(booking, 600);
  },

  getAvailableSlots: (): Promise<{ time: string; available: boolean }[]> =>
    delay([
      { time: "5:00 PM", available: true },
      { time: "5:30 PM", available: true },
      { time: "6:00 PM", available: false },
      { time: "6:30 PM", available: true },
      { time: "7:00 PM", available: true },
      { time: "7:30 PM", available: true },
      { time: "8:00 PM", available: false },
      { time: "8:30 PM", available: true },
      { time: "9:00 PM", available: true },
      { time: "9:30 PM", available: false },
    ]),
};
