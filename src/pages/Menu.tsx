import { useEffect, useMemo, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { Layout } from "../components/layout/Layout";
import { MobileHeader } from "../components/layout/MobileHeader";
import { FoodItemCard } from "../components/cards/FoodItemCard";
import { Chip } from "../components/ui/Chip";
import { Button } from "../components/ui/Button";
import { Icon } from "../components/ui/Icon";
import { FoodItemCardSkeleton, Skeleton } from "../components/ui/Skeleton";
import { restaurantService } from "../services/restaurantService";
import { useCart } from "../context/CartContext";
import { useFavorites } from "../context/FavoritesContext";
import type { Cuisine, MenuItem } from "../types";

export default function Menu() {
	const navigate = useNavigate();
	const [params, setParams] = useSearchParams();
	const cuisineFilter = params.get("cuisine") ?? "";

	const [items, setItems] = useState<MenuItem[]>([]);
	const [cuisines, setCuisines] = useState<Cuisine[]>([]);
	const [categories, setCategories] = useState<string[]>([]);
	const [activeCategory, setActiveCategory] = useState<string>("");
	const [loading, setLoading] = useState(true);
	const {
		items: cartItems,
		addItem,
		updateQuantity,
		itemCount,
		total,
	} = useCart();
	const { isFavorite, toggleFavorite } = useFavorites();

	useEffect(() => {
		setLoading(true);
		Promise.all([
			restaurantService.getMenu().then((m) => {
				setItems(m);
				const cats = Array.from(new Set(m.map((x) => x.category)));
				setCategories(cats);
				setActiveCategory(cats[0] ?? "");
			}),
			restaurantService.getCuisines().then(setCuisines),
		]).then(() => setLoading(false));
	}, []);

	const filteredItems = useMemo(() => {
		if (!cuisineFilter) return items;
		return items.filter(
			(m) => m.cuisine.toLowerCase() === cuisineFilter.toLowerCase()
		);
	}, [items, cuisineFilter]);

	const grouped = useMemo(() => {
		const map: Record<string, MenuItem[]> = {};
		for (const item of filteredItems) {
			if (!map[item.category]) map[item.category] = [];
			map[item.category].push(item);
		}
		return map;
	}, [filteredItems]);

	const setCuisine = (name: string) => {
		const next = new URLSearchParams(params);
		if (cuisineFilter === name) next.delete("cuisine");
		else next.set("cuisine", name);
		setParams(next);
	};

	const getQty = (menuItemId: string) =>
		cartItems.find((c) => c.menuItem.id === menuItemId)?.quantity ?? 0;

	const showCartBar = itemCount > 0;

	if (loading) {
		return (
			<Layout showBottomNav={false}>
				<div className="md:hidden">
					<MobileHeader showBack title="Menu" />
				</div>
				<div className="max-w-7xl mx-auto md:px-lg px-margin-mobile mt-md space-y-4">
					<Skeleton className="h-4 w-24 mb-2" />
					{Array.from({ length: 4 }).map((_, i) => (
						<FoodItemCardSkeleton key={i} />
					))}
				</div>
			</Layout>
		);
	}

	return (
		<Layout showBottomNav={false}>
			<div className="md:hidden">
				<MobileHeader showBack title="Our Menu" />
			</div>

			<div className="max-w-7xl mx-auto md:px-lg px-margin-mobile mt-md md:mt-lg">
				<div className="hidden md:flex items-center justify-between mb-lg">
					<h1 className="text-headline-lg text-on-background">Our Menu</h1>
					<Button
						variant="secondary"
						size="sm"
						onClick={() => navigate("/about")}
					>
						About Dining Zone
					</Button>
				</div>

				{/* Cuisine filter chips */}
				<div className="flex gap-2 overflow-x-auto no-scrollbar mb-lg pb-1">
					<Chip active={!cuisineFilter} onClick={() => setCuisine("")}>
						All Cuisines
					</Chip>
					{cuisines.map((c) => (
						<Chip
							key={c.id}
							active={cuisineFilter === c.name}
							onClick={() => setCuisine(c.name)}
						>
							{c.name}
						</Chip>
					))}
				</div>

				<div className="grid grid-cols-1 md:grid-cols-4 gap-lg">
					{/* Category nav */}
					<div className="md:col-span-1">
						<div className="flex md:flex-col gap-2 overflow-x-auto no-scrollbar md:sticky md:top-24 pb-2 md:pb-0">
							{categories.map((cat) => (
								<button
									key={cat}
									onClick={() => setActiveCategory(cat)}
									className={`px-4 py-2 rounded-full md:rounded-lg text-label-lg font-semibold whitespace-nowrap flex-shrink-0 text-left transition-colors ${
										activeCategory === cat
											? "bg-primary text-white"
											: "bg-white md:bg-transparent text-on-surface-variant hover:bg-primary/5"
									}`}
								>
									{cat}
								</button>
							))}
						</div>
					</div>

					{/* Items */}
					<div className="md:col-span-2">
						{categories.map((cat) => (
							<div
								key={cat}
								id={cat}
								className={activeCategory === cat ? "block" : "hidden md:block"}
							>
								<h2 className="text-headline-md text-on-background mt-lg mb-md first:mt-0">
									{cat}
								</h2>
								<div className="space-y-4 mb-lg">
									{(grouped[cat] ?? []).length === 0 && (
										<p className="text-body-md text-on-surface-variant">
											No dishes in this category yet.
										</p>
									)}
									{(grouped[cat] ?? []).map((item) => (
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
							</div>
						))}
					</div>

					{/* Sticky cart sidebar - desktop */}
					<div className="hidden md:block md:col-span-1">
						<div className="sticky top-24 bg-white rounded-xl border border-surface-variant p-lg shadow-card">
							<h3 className="font-semibold text-headline-md text-on-surface mb-md">
								Your Order
							</h3>
							{cartItems.length === 0 ? (
								<p className="text-body-md text-on-surface-variant">
									Your cart is empty. Add items to get started.
								</p>
							) : (
								<>
									<div className="space-y-3 mb-lg max-h-64 overflow-y-auto">
										{cartItems.map((c) => (
											<div
												key={c.menuItem.id}
												className="flex justify-between text-body-md"
											>
												<span className="text-on-surface">
													{c.quantity}x {c.menuItem.name}
												</span>
												<span className="text-on-surface-variant">
													₹{(c.quantity * c.menuItem.price).toFixed(2)}
												</span>
											</div>
										))}
									</div>
									<div className="flex justify-between font-bold text-body-lg mb-md pt-md border-t border-surface-variant">
										<span>Total</span>
										<span>₹{total.toFixed(2)}</span>
									</div>
									<Button fullWidth onClick={() => navigate("/cart")}>
										Proceed to Checkout
									</Button>
								</>
							)}
						</div>
					</div>
				</div>
			</div>

			{/* Sticky cart bar - mobile */}
			{showCartBar && (
				<button
					onClick={() => navigate("/cart")}
					className="md:hidden fixed bottom-0 left-0 w-full z-40 bg-primary text-white px-margin-mobile py-4 flex items-center justify-between shadow-floating"
				>
					<span className="flex items-center gap-2 font-semibold text-label-lg">
						<Icon name="shopping_cart" size={20} />
						{itemCount} item{itemCount > 1 ? "s" : ""}
					</span>
					<span className="flex items-center gap-1 font-semibold text-label-lg">
						View Cart &bull; ₹{total.toFixed(2)}
						<Icon name="arrow_forward" size={18} />
					</span>
				</button>
			)}
		</Layout>
	);
}
