import { demoUser, menuItems } from "../data/mockData";
import type { User, MenuItem } from "../types";
import { delay } from "./apiUtils";

let user: User = { ...demoUser };

export const userService = {
	getCurrentUser: (): Promise<User> => delay(user),

	toggleFavorite: (menuItemId: string): Promise<User> => {
		const isFav = user.favoriteMenuItemIds.includes(menuItemId);
		user = {
			...user,
			favoriteMenuItemIds: isFav
				? user.favoriteMenuItemIds.filter((id) => id !== menuItemId)
				: [...user.favoriteMenuItemIds, menuItemId],
		};
		return delay(user, 150);
	},

	getFavoriteMenuItems: (): Promise<MenuItem[]> =>
		delay(menuItems.filter((m) => user.favoriteMenuItemIds.includes(m.id))),

	updateProfile: (
		updates: Partial<Pick<User, "name" | "email" | "phone">>
	): Promise<User> => {
		user = { ...user, ...updates };
		return delay(user, 400);
	},
};
