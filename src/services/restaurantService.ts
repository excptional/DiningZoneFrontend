import {
	restaurant,
	restaurants,
	cuisines,
	menuItems,
	reviews,
	menuCategories,
} from "../data/mockData";
import type { Restaurant, MenuItem } from "../types";
import { delay } from "./apiUtils";

export const restaurantService = {
	// Dining Zone is the only restaurant in this app.
	getRestaurant: (): Promise<Restaurant> => delay(restaurant),

	getAll: (): Promise<Restaurant[]> => delay(restaurants),

	getById: (id: string): Promise<Restaurant | undefined> =>
		delay(restaurants.find((r) => r.id === id)),

	getCuisines: () => delay(cuisines),

	getMenu: (): Promise<MenuItem[]> => delay(menuItems),

	getMenuByCuisine: (cuisineName: string): Promise<MenuItem[]> =>
		delay(
			cuisineName
				? menuItems.filter(
						(m) => m.cuisine.toLowerCase() === cuisineName.toLowerCase()
				  )
				: menuItems
		),

	getMenuCategories: () => delay(menuCategories),

	// Search across dishes, not restaurants - there's only one restaurant to search within.
	searchMenu: (query: string): Promise<MenuItem[]> => {
		const q = query.trim().toLowerCase();
		if (!q) return delay(menuItems);
		return delay(
			menuItems.filter(
				(m) =>
					m.name.toLowerCase().includes(q) ||
					m.description.toLowerCase().includes(q) ||
					m.cuisine.toLowerCase().includes(q) ||
					m.category.toLowerCase().includes(q)
			)
		);
	},

	getReviews: () => delay(reviews),

	getPopularItems: (): Promise<MenuItem[]> =>
		delay(menuItems.filter((m) => m.isPopular)),
};
