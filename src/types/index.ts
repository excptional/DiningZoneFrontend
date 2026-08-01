export interface Cuisine {
  id: string;
  name: string;
  icon: string;
  image: string;
}

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  gallery: string[];
  cuisines: string[];
  rating: number;
  reviewCount: number;
  priceRange: "$" | "$$" | "$$$" | "$$$$";
  deliveryTime: string;
  distance: string;
  address: string;
  hours: string;
  isOpen: boolean;
  isPremium?: boolean;
  discount?: string;
  tags: string[];
  description: string;
}

export interface MenuItem {
	id: string;
	restaurantId: string;
	cuisine: string;
	category: string;
	name: string;
	description: string;
	price: number;
	image: string;
	isVeg: boolean;
	isPopular?: boolean;
	rating?: number;
}


export interface Review {
  id: string;
  restaurantId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  date: string;
  comment: string;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  notes?: string;
}

export interface Address {
  id: string;
  label: string;
  fullAddress: string;
  isDefault?: boolean;
}

export interface PaymentMethod {
  id: string;
  type: "card" | "upi" | "wallet" | "cash";
  label: string;
  detail: string;
  icon: string;
}

export interface Order {
  id: string;
  restaurantId: string;
  restaurantName: string;
  restaurantImage: string;
  items: CartItem[];
  subtotal: number;
  tax: number;
  deliveryFee: number;
  discount: number;
  total: number;
  status: "placed" | "preparing" | "out_for_delivery" | "delivered" | "cancelled";
  placedAt: string;
  eta: string;
  deliveryPartner?: {
    name: string;
    photo: string;
    phone: string;
    rating: number;
  };
}

export interface Booking {
  id: string;
  restaurantId: string;
  restaurantName: string;
  restaurantImage: string;
  date: string;
  time: string;
  guests: number;
  specialRequests?: string;
  status: "confirmed" | "pending" | "cancelled" | "completed";
}

export interface User {
	id: string;
	name: string;
	email: string;
	phone: string;
	avatar: string;
	addresses: Address[];
	paymentMethods: PaymentMethod[];
	favoriteMenuItemIds: string[];
}
