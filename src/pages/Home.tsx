import { Image } from "../components/ui/Image";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "../components/layout/Layout";
import { MobileHeader } from "../components/layout/MobileHeader";
import { CuisineCard } from "../components/cards/CuisineCard";
import { Icon } from "../components/ui/Icon";
import { Button } from "../components/ui/Button";
import { CuisineCardSkeleton, Skeleton } from "../components/ui/Skeleton";
import { restaurantService } from "../services/restaurantService";
import type { Cuisine, MenuItem } from "../types";

export default function Home() {
	const navigate = useNavigate();
	const [cuisines, setCuisines] = useState<Cuisine[]>([]);
	const [popularItems, setPopularItems] = useState<MenuItem[]>([]);
	const [query, setQuery] = useState("");
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		Promise.all([
			restaurantService.getCuisines().then(setCuisines),
			restaurantService.getPopularItems().then(setPopularItems),
		]).then(() => setLoading(false));
	}, []);

	const submitSearch = (e: React.FormEvent) => {
		e.preventDefault();
		navigate(`/menu?q=${encodeURIComponent(query)}`);
	};

	const goToMenu = (cuisineName?: string) => {
		navigate(cuisineName ? `/menu?cuisine=${cuisineName}` : "/menu");
	};

	return (
		<Layout>
			{/* ---------------- MOBILE ---------------- */}
			<div className="md:hidden">
				<MobileHeader showLocation />

				<div className="px-margin-mobile mt-md mb-lg">
					<form
						onSubmit={submitSearch}
						className="flex items-center gap-2 bg-white border border-surface-variant rounded-xl px-4 py-3 shadow-card transition-all"
					>
						<Icon name="search" className="text-on-surface-variant" size={20} />
						<input
							value={query}
							onChange={(e) => setQuery(e.target.value)}
							placeholder="Search dishes..."
							className="flex-1 bg-transparent text-body-md text-on-surface placeholder:text-outline"
						/>
						<Icon name="tune" className="text-primary" size={20} />
					</form>
				</div>

				<section className="mb-xl">
					<div className="flex items-center justify-between px-margin-mobile mb-md">
						<h2 className="text-headline-md text-on-background">
							Explore Cuisines
						</h2>
					</div>
					<div className="flex gap-4 overflow-x-auto no-scrollbar px-margin-mobile pb-1">
						{loading
							? Array.from({ length: 6 }).map((_, i) => (
									<CuisineCardSkeleton key={i} />
							  ))
							: cuisines.map((c) => (
									<CuisineCard
										key={c.id}
										cuisine={c}
										onClick={() => goToMenu(c.name)}
									/>
							  ))}
					</div>
				</section>

				<section className="px-margin-mobile mb-xl">
					<div className="flex items-center justify-between mb-md">
						<h2 className="text-headline-md text-on-background">
							Popular Dishes
						</h2>
						<button
							onClick={() => goToMenu()}
							className="text-primary text-label-lg font-semibold"
						>
							See All
						</button>
					</div>
					<div className="grid grid-cols-2 gap-3">
						{loading
							? Array.from({ length: 4 }).map((_, i) => (
									<MenuItemCardSkeleton key={i} />
							  ))
							: popularItems
									.slice(0, 4)
									.map((m) => (
										<MenuItemCard
											key={m.id}
											item={m}
											onClick={() => goToMenu()}
										/>
									))}
					</div>
				</section>
			</div>

			{/* ---------------- DESKTOP ---------------- */}
			<div className="hidden md:block">
				<section className="relative max-w-7xl mx-auto px-lg mt-md">
					<div className="relative rounded-2xl overflow-hidden h-[420px] flex items-center">
						<Image
							src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80"
							alt="hero"
							className="absolute inset-0 w-full h-full object-cover"
						/>
						<div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
						<div className="relative z-10 px-xl max-w-xl">
							<h1 className="text-white font-bold text-5xl leading-tight mb-md">
								Discover, Order &amp; Book{" "}
								<span className="text-primary-fixed">Great Food</span>
							</h1>
							<p className="text-white/80 text-body-lg mb-lg max-w-md">
								Explore Dining Zone's menu, order for delivery, or reserve a
								table in seconds.
							</p>
							<form
								onSubmit={submitSearch}
								className="bg-white rounded-xl p-2 flex items-center gap-2 shadow-premium max-w-lg"
							>
								<Icon
									name="search"
									className="text-on-surface-variant ml-2"
									size={20}
								/>
								<input
									value={query}
									onChange={(e) => setQuery(e.target.value)}
									placeholder="Search cuisines or dishes..."
									className="flex-1 text-body-md text-on-surface placeholder:text-outline py-2"
								/>
								<Button type="submit" size="sm">
									Find Dishes
								</Button>
							</form>
						</div>
					</div>
				</section>

				<section className="max-w-7xl mx-auto px-lg mt-xl mb-xl">
					<div className="flex items-center justify-between mb-lg">
						<h2 className="text-headline-lg text-on-background">
							Explore Cuisines
						</h2>
					</div>
					<div className="grid grid-cols-8 gap-lg">
						{loading
							? Array.from({ length: 8 }).map((_, i) => (
									<CuisineCardSkeleton key={i} />
							  ))
							: cuisines.map((c) => (
									<CuisineCard
										key={c.id}
										cuisine={c}
										onClick={() => goToMenu(c.name)}
									/>
							  ))}
					</div>
				</section>

				<section className="max-w-7xl mx-auto px-lg mb-xl">
					<div className="flex items-center justify-between mb-lg">
						<h2 className="text-headline-lg text-on-background">
							Popular Dishes
						</h2>
						<button
							onClick={() => goToMenu()}
							className="text-primary text-label-lg font-semibold"
						>
							View Full Menu
						</button>
					</div>
					<div className="grid grid-cols-4 gap-lg">
						{loading
							? Array.from({ length: 4 }).map((_, i) => (
									<MenuItemCardSkeleton key={i} />
							  ))
							: popularItems
									.slice(0, 4)
									.map((m) => (
										<MenuItemCard
											key={m.id}
											item={m}
											onClick={() => goToMenu()}
										/>
									))}
					</div>
				</section>

				<section className="max-w-7xl mx-auto px-lg mb-xl">
					<div className="grid grid-cols-3 gap-lg text-center">
						{[
							{
								icon: "explore",
								title: "Browse",
								desc: "Discover Dining Zone's cuisines curated to your taste.",
							},
							{
								icon: "restaurant_menu",
								title: "Order or Book",
								desc: "Order food for delivery, or reserve a table instantly.",
							},
							{
								icon: "celebration",
								title: "Enjoy",
								desc: "Sit back and enjoy a seamless, delicious experience.",
							},
						].map((step, i) => (
							<div
								key={step.title}
								className="relative flex flex-col items-center px-lg"
							>
								<div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-md">
									<Icon name={step.icon} className="text-primary" size={28} />
								</div>
								<h3 className="text-headline-md text-on-background mb-1">
									{step.title}
								</h3>
								<p className="text-body-md text-on-surface-variant">
									{step.desc}
								</p>
								{i < 2 && (
									<div className="hidden md:block absolute top-8 left-[60%] w-full border-t-2 border-dashed border-outline-variant" />
								)}
							</div>
						))}
					</div>
				</section>

				<section className="max-w-7xl mx-auto px-lg mb-xl">
					<div className="grid grid-cols-3 gap-lg items-stretch">
						<div className="col-span-2 bg-surface rounded-2xl p-lg premium-shadow border border-white/50 shadow-premium">
							<div className="flex gap-1 mb-md text-yellow-500">
								{[1, 2, 3, 4, 5].map((s) => (
									<Icon key={s} name="star" filled size={18} />
								))}
							</div>
							<p className="text-headline-md italic text-on-surface-variant leading-relaxed mb-lg">
								"Dining Zone has completely transformed how I discover new
								places. The reservations are always confirmed instantly, and the
								curated lists never disappoint."
							</p>
							<div className="flex items-center gap-md">
								<Image
									src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=100&q=80"
									alt="reviewer"
									fallbackIcon="person"
									className="w-12 h-12 rounded-full object-cover"
								/>
								<div>
									<h4 className="font-semibold text-label-lg text-on-surface">
										Elena Rodriguez
									</h4>
									<p className="text-label-sm text-on-surface-variant">
										Food Critic &amp; Blogger
									</p>
								</div>
							</div>
						</div>
						<div className="flex flex-col gap-lg">
							<div className="bg-primary text-white p-lg rounded-2xl flex-1 shadow-premium">
								<p className="text-body-md mb-lg">
									"The reward system is fantastic. I've earned so many points
									towards my favorite meals!"
								</p>
								<div className="flex items-center gap-sm">
									<div className="w-10 h-10 rounded-full bg-white/20" />
									<div>
										<h4 className="font-semibold text-label-lg">Marcus Chen</h4>
										<p className="text-label-sm text-white/70">Regular Diner</p>
									</div>
								</div>
							</div>
							<div className="bg-white rounded-2xl p-lg flex-1 shadow-premium border border-white/50">
								<p className="text-body-md text-on-surface-variant mb-lg">
									"Reliable, sleek, and intuitive. Best dining app in the market
									right now."
								</p>
								<div className="flex items-center gap-sm">
									<div className="w-10 h-10 rounded-full bg-surface-container-highest" />
									<div>
										<h4 className="font-semibold text-label-lg text-on-surface">
											Sarah Jenkins
										</h4>
										<p className="text-label-sm text-on-surface-variant">
											Tech Entrepreneur
										</p>
									</div>
								</div>
							</div>
						</div>
					</div>
				</section>

				<section className="max-w-7xl mx-auto px-lg mb-xl">
					<div className="bg-inverse-surface rounded-[2rem] p-xl flex items-center gap-xl overflow-hidden relative">
						<div className="absolute -right-20 -bottom-20 w-80 h-80 bg-primary/20 rounded-full blur-[100px]" />
						<div className="relative z-10 flex-1">
							<h2 className="text-white font-bold text-headline-xl mb-md">
								Dine Smarter with the App
							</h2>
							<p className="text-white/70 text-body-lg mb-xl max-w-lg">
								Get exclusive deals, real-time alerts, and personalized
								recommendations directly on your phone. Available on iOS and
								Android.
							</p>
							<div className="flex gap-md">
								<button className="bg-white text-on-surface px-xl py-md rounded-xl flex items-center gap-md hover:bg-surface-container-highest transition-all">
									<Icon name="apple" size={32} />
									<div className="text-left">
										<p className="text-[10px] uppercase tracking-wider font-bold opacity-60">
											Download on
										</p>
										<p className="font-semibold text-headline-md">App Store</p>
									</div>
								</button>
								<button className="bg-white text-on-surface px-xl py-md rounded-xl flex items-center gap-md hover:bg-surface-container-highest transition-all">
									<Icon name="play_arrow" size={32} />
									<div className="text-left">
										<p className="text-[10px] uppercase tracking-wider font-bold opacity-60">
											Get it on
										</p>
										<p className="font-semibold text-headline-md">
											Google Play
										</p>
									</div>
								</button>
							</div>
						</div>
					</div>
				</section>
			</div>
		</Layout>
	);
}

function MenuItemCard({
	item,
	onClick,
}: {
	item: MenuItem;
	onClick: () => void;
}) {
	return (
		<button
			onClick={onClick}
			className="text-left rounded-xl overflow-hidden bg-white border border-surface-variant shadow-card hover:shadow-premium transition-all"
		>
			<div className="h-32 relative">
				<Image
					src={item.image}
					alt={item.name}
					className="w-full h-full object-cover"
				/>
				{item.isPopular && (
					<span className="absolute top-2 left-2 bg-primary text-white text-label-sm font-bold px-2 py-0.5 rounded-full">
						Popular
					</span>
				)}
			</div>
			<div className="p-3">
				<div className="flex items-center justify-between gap-2 mb-1">
					<h3 className="font-semibold text-label-lg text-on-surface truncate">
						{item.name}
					</h3>
					{item.rating && (
						<span className="flex items-center gap-0.5 text-label-sm text-on-surface-variant flex-shrink-0">
							<Icon name="star" filled size={14} className="text-yellow-500" />
							{item.rating}
						</span>
					)}
				</div>
				<p className="text-label-sm text-on-surface-variant truncate mb-2">
					{item.description}
				</p>
				<div className="flex items-center justify-between">
					<span className="text-label-lg font-bold text-primary">
						₹{item.price.toFixed(2)}
					</span>
					<span className="text-label-sm text-on-surface-variant">
						{item.cuisine}
					</span>
				</div>
			</div>
		</button>
	);
}

function MenuItemCardSkeleton() {
	return (
		<div className="rounded-xl overflow-hidden border border-surface-variant">
			<Skeleton className="h-32 w-full" />
			<div className="p-3 space-y-2">
				<Skeleton className="h-4 w-2/3" />
				<Skeleton className="h-3 w-full" />
				<Skeleton className="h-4 w-1/3" />
			</div>
		</div>
	);
}
