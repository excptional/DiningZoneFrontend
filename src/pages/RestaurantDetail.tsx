import { Image } from "../components/ui/Image";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Layout } from "../components/layout/Layout";
import { MobileHeader } from "../components/layout/MobileHeader";
import { StarRating } from "../components/ui/StarRating";
import { Icon } from "../components/ui/Icon";
import { Button } from "../components/ui/Button";
import { ReviewCard } from "../components/cards/ReviewCard";
import { DetailHeroSkeleton, Skeleton } from "../components/ui/Skeleton";
import { restaurantService } from "../services/restaurantService";
import type { Restaurant, MenuItem, Review } from "../types";

type Tab = "menu" | "reviews" | "photos" | "info";

export default function RestaurantDetail() {
	const { id } = useParams();
	const navigate = useNavigate();
	const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
	const [menu, setMenu] = useState<MenuItem[]>([]);
	const [reviews, setReviews] = useState<Review[]>([]);
	const [tab, setTab] = useState<Tab>("menu");
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		if (!id) return;
		setLoading(true);
		Promise.all([
			restaurantService.getById(id).then((r) => setRestaurant(r ?? null)),
			restaurantService.getMenu().then(setMenu),
			restaurantService.getReviews().then(setReviews),
		]).then(() => setLoading(false));
	}, [id]);

	if (loading || !restaurant) {
		return (
			<Layout mobileTopPadding={false}>
				<DetailHeroSkeleton />
				<div className="max-w-7xl mx-auto md:px-lg px-margin-mobile mt-md space-y-3">
					<Skeleton className="h-6 w-2/3" />
					<Skeleton className="h-4 w-1/3" />
					<div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-lg">
						{Array.from({ length: 6 }).map((_, i) => (
							<Skeleton key={i} className="h-24 rounded-xl" />
						))}
					</div>
				</div>
			</Layout>
		);
	}

	const tabs: { key: Tab; label: string }[] = [
		{ key: "menu", label: "Menu" },
		{ key: "reviews", label: "Reviews" },
		{ key: "photos", label: "Photos" },
		{ key: "info", label: "Info" },
	];

	return (
		<Layout mobileTopPadding={false}>
			{/* Hero */}
			<div className="relative h-64 md:h-80">
				<Image
					src={restaurant.image}
					alt={restaurant.name}
					className="w-full h-full object-cover"
				/>
				<div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
				<div className="md:hidden">
					<MobileHeader showBack transparent />
				</div>
				<div className="absolute bottom-4 left-4 right-4 md:left-lg md:right-auto md:max-w-2xl">
					<h1 className="text-white font-bold text-2xl md:text-headline-xl mb-1">
						{restaurant.name}
					</h1>
					<div className="flex items-center gap-3 flex-wrap">
						<StarRating
							rating={restaurant.rating}
							reviewCount={restaurant.reviewCount}
							className="[&>span]:text-white"
						/>
						<span className="text-white/80 text-body-md">
							{restaurant.cuisines.join(", ")}
						</span>
						<span
							className={`text-label-sm font-bold px-2 py-0.5 rounded-full ${
								restaurant.isOpen
									? "bg-secondary-container text-on-secondary-container"
									: "bg-error-container text-on-error-container"
							}`}
						>
							{restaurant.isOpen ? "Open Now" : "Closed"}
						</span>
					</div>
				</div>
			</div>

			<div className="max-w-7xl mx-auto md:px-lg">
				<div className="px-margin-mobile md:px-0 grid grid-cols-1 md:grid-cols-3 gap-lg mt-md">
					<div className="md:col-span-2">
						<p className="text-body-md text-on-surface-variant mb-md">
							{restaurant.address} &bull; {restaurant.hours}
						</p>

						{/* Tabs */}
						<div className="flex gap-lg border-b border-surface-variant mb-lg overflow-x-auto no-scrollbar">
							{tabs.map((t) => (
								<button
									key={t.key}
									onClick={() => setTab(t.key)}
									className={`pb-3 text-label-lg font-semibold whitespace-nowrap flex-shrink-0 border-b-2 transition-colors ${
										tab === t.key
											? "text-primary border-primary"
											: "text-on-surface-variant border-transparent"
									}`}
								>
									{t.label}
								</button>
							))}
						</div>

						{tab === "menu" && (
							<div>
								<div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-lg">
									{menu.slice(0, 6).map((m) => (
										<div
											key={m.id}
											className="rounded-xl overflow-hidden relative h-24"
										>
											<Image
												src={m.image}
												alt={m.name}
												className="w-full h-full object-cover"
											/>
											<div className="absolute inset-0 bg-black/30 flex items-end p-2">
												<span className="text-white text-label-sm font-semibold">
													{m.name}
												</span>
											</div>
										</div>
									))}
								</div>
								<Button
									fullWidth
									size="lg"
									onClick={() => navigate(`/restaurant/${restaurant.id}/menu`)}
								>
									<Icon name="restaurant_menu" size={20} />
									View Full Menu
								</Button>
							</div>
						)}

						{tab === "reviews" && (
							<div className="space-y-4 pb-xl">
								{reviews.length === 0 && (
									<p className="text-on-surface-variant">No reviews yet.</p>
								)}
								{reviews.map((r) => (
									<ReviewCard key={r.id} review={r} />
								))}
							</div>
						)}

						{tab === "photos" && (
							<div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pb-xl">
								{restaurant.gallery.map((g, i) => (
									<div key={i} className="h-32 rounded-xl overflow-hidden">
										<Image
											src={g}
											alt=""
											className="w-full h-full object-cover"
										/>
									</div>
								))}
							</div>
						)}

						{tab === "info" && (
							<div className="space-y-4 pb-xl text-body-md text-on-surface-variant">
								<p>{restaurant.description}</p>
								<div className="flex items-center gap-2">
									<Icon name="location_on" className="text-primary" size={20} />
									{restaurant.address}
								</div>
								<div className="flex items-center gap-2">
									<Icon name="schedule" className="text-primary" size={20} />
									{restaurant.hours}
								</div>
								<div className="flex items-center gap-2">
									<Icon name="payments" className="text-primary" size={20} />
									Price range: {restaurant.priceRange}
								</div>
							</div>
						)}
					</div>

					{/* Sticky booking/order widget - desktop */}
					<div className="hidden md:block">
						<div className="sticky top-24 bg-white rounded-xl border border-surface-variant p-lg shadow-card">
							<h3 className="font-semibold text-headline-md text-on-surface mb-md">
								Reserve or Order
							</h3>
							<Button
								fullWidth
								size="md"
								className="mb-3"
								onClick={() => navigate(`/restaurant/${restaurant.id}/book`)}
							>
								<Icon name="event_seat" size={20} />
								Book a Table
							</Button>
							<Button
								fullWidth
								size="md"
								variant="secondary"
								onClick={() => navigate(`/restaurant/${restaurant.id}/menu`)}
							>
								<Icon name="delivery_dining" size={20} />
								Order Online
							</Button>
							<div className="mt-lg pt-lg border-t border-surface-variant text-body-md text-on-surface-variant space-y-2">
								<div className="flex items-center gap-2">
									<Icon name="location_on" size={18} className="text-primary" />
									{restaurant.address}
								</div>
								<div className="flex items-center gap-2">
									<Icon name="schedule" size={18} className="text-primary" />
									{restaurant.hours}
								</div>
							</div>
						</div>
					</div>
				</div>
				<div className="md:hidden h-24" />
			</div>

			{/* Sticky bottom CTA - mobile */}
			<div className="md:hidden fixed bottom-20 left-0 w-full px-margin-mobile z-30">
				<div className="flex gap-3 bg-white/95 backdrop-blur p-3 rounded-xl shadow-floating">
					<Button
						variant="secondary"
						fullWidth
						onClick={() => navigate(`/restaurant/${restaurant.id}/book`)}
					>
						Book a Table
					</Button>
					<Button
						fullWidth
						onClick={() => navigate(`/restaurant/${restaurant.id}/menu`)}
					>
						Order Now
					</Button>
				</div>
			</div>
		</Layout>
	);
}
