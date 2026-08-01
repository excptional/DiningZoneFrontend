import { useEffect, useState } from "react";
import { Layout } from "../components/layout/Layout";
import { MobileHeader } from "../components/layout/MobileHeader";
import { Icon } from "../components/ui/Icon";
import { Chip } from "../components/ui/Chip";
import { FoodItemCard } from "../components/cards/FoodItemCard";
import { restaurantService } from "../services/restaurantService";
import { useCart } from "../context/CartContext";
import { useFavorites } from "../context/FavoritesContext";
import type { MenuItem } from "../types";

const trending = [
	"Butter Chicken",
	"Margherita Pizza",
	"Sushi",
	"Rosogolla",
	"Burger",
	"Tacos",
];
const recent = ["Shorshe Ilish", "Truffle Tagliatelle", "Kosha Mangsho"];

export default function Search() {
	const [query, setQuery] = useState("");
	const [results, setResults] = useState<MenuItem[]>([]);
	const { items: cartItems, addItem, updateQuantity } = useCart();
	const { isFavorite, toggleFavorite } = useFavorites();

	useEffect(() => {
		if (query.trim()) {
			restaurantService.searchMenu(query).then(setResults);
		} else {
			setResults([]);
		}
	}, [query]);

	const getQty = (menuItemId: string) =>
		cartItems.find((c) => c.menuItem.id === menuItemId)?.quantity ?? 0;

	return (
		<Layout>
			<div className="md:hidden">
				<MobileHeader showBack title="Search" />
			</div>

			<div className="max-w-3xl mx-auto md:px-lg px-margin-mobile mt-md md:mt-lg pb-xl">
				<div className="flex items-center gap-2 bg-white border border-surface-variant rounded-xl px-4 py-3 shadow-card mb-lg">
					<Icon name="search" className="text-on-surface-variant" size={20} />
					<input
						autoFocus
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						placeholder="Search dishes, cuisines..."
						className="flex-1 bg-transparent text-body-lg text-on-surface placeholder:text-outline"
					/>
					{query && (
						<button onClick={() => setQuery("")}>
							<Icon
								name="close"
								className="text-on-surface-variant"
								size={20}
							/>
						</button>
					)}
				</div>

				{!query && (
					<>
						<div className="mb-lg">
							<h3 className="text-label-lg font-semibold text-on-surface-variant mb-md">
								Recent Searches
							</h3>
							<div className="flex flex-col gap-2">
								{recent.map((r) => (
									<button
										key={r}
										onClick={() => setQuery(r)}
										className="flex items-center gap-3 text-left py-2 text-body-md text-on-surface hover:text-primary transition-colors"
									>
										<Icon name="history" className="text-outline" size={20} />
										{r}
									</button>
								))}
							</div>
						</div>

						<div>
							<h3 className="text-label-lg font-semibold text-on-surface-variant mb-md">
								Trending Dishes
							</h3>
							<div className="flex flex-wrap gap-2">
								{trending.map((t) => (
									<Chip key={t} onClick={() => setQuery(t)}>
										{t}
									</Chip>
								))}
							</div>
						</div>
					</>
				)}

				{query && (
					<>
						<p className="text-label-sm text-on-surface-variant mb-md">
							{results.length} results for "{query}"
						</p>
						<div className="space-y-4">
							{results.map((item) => (
								<FoodItemCard
									key={item.id}
									item={item}
									quantity={getQty(item.id)}
									onAdd={() => addItem(item, item.restaurantId)}
									onIncrement={() => addItem(item, item.restaurantId)}
									onDecrement={() =>
										updateQuantity(item.id, getQty(item.id) - 1)
									}
									isFavorite={isFavorite(item.id)}
									onToggleFavorite={() => toggleFavorite(item.id)}
								/>
							))}
						</div>
						{results.length === 0 && (
							<div className="text-center py-xl text-on-surface-variant">
								<Icon
									name="search_off"
									size={40}
									className="mb-2 text-outline"
								/>
								<p>No dishes found. Try a different search.</p>
							</div>
						)}
					</>
				)}
			</div>
		</Layout>
	);
}
