import { Image } from "../components/ui/Image";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "../components/layout/Layout";
import { MobileHeader } from "../components/layout/MobileHeader";
import { StarRating } from "../components/ui/StarRating";
import { Icon } from "../components/ui/Icon";
import { Button } from "../components/ui/Button";
import { Chip } from "../components/ui/Chip";
import { Skeleton } from "../components/ui/Skeleton";
import { restaurantService } from "../services/restaurantService";
import type { Restaurant } from "../types";

const LUNCH_SLOTS = ["12:00 PM", "12:30 PM", "1:00 PM", "1:30 PM"];
const DINNER_SLOTS = ["7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM"];

function formatDate(iso: string) {
	if (!iso) return "";
	const d = new Date(`${iso}T00:00:00`);
	return d.toLocaleDateString(undefined, {
		weekday: "short",
		month: "short",
		day: "numeric",
	});
}

function SectionCard({
	icon,
	title,
	subtitle,
	children,
}: {
	icon: string;
	title: string;
	subtitle?: string;
	children: React.ReactNode;
}) {
	return (
		<div className="bg-white border border-surface-variant rounded-2xl p-lg shadow-card">
			<div className="flex items-center gap-3 mb-md">
				<div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
					<Icon name={icon} size={18} className="text-primary" />
				</div>
				<h3 className="font-semibold text-label-lg text-on-surface">
					{title}
					{subtitle && (
						<span className="font-normal text-on-surface-variant">
							{" "}
							{subtitle}
						</span>
					)}
				</h3>
			</div>
			{children}
		</div>
	);
}

export default function TableBooking() {
	const navigate = useNavigate();
	const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
	const [loading, setLoading] = useState(true);

	const [date, setDate] = useState("");
	const [time, setTime] = useState("");
	const [guests, setGuests] = useState(2);
	const [specialRequests, setSpecialRequests] = useState("");
	const [submitting, setSubmitting] = useState(false);
	const [confirmed, setConfirmed] = useState(false);

	useEffect(() => {
		restaurantService.getRestaurant().then((r) => {
			setRestaurant(r);
			setLoading(false);
		});
	}, []);

	const todayStr = new Date().toISOString().split("T")[0];
	const canSubmit = Boolean(date && time && guests > 0);

	const handleConfirm = () => {
		if (!canSubmit || submitting) return;
		setSubmitting(true);
		// TODO: wire to a real bookingService.create() once available.
		// Simulated confirm for now so the flow is fully functional.
		setTimeout(() => {
			setSubmitting(false);
			setConfirmed(true);
		}, 600);
	};

	const submitBooking = (e: React.FormEvent) => {
		e.preventDefault();
		handleConfirm();
	};

	if (loading) {
		return (
			<Layout>
				<div className="md:hidden">
					<MobileHeader showBack title="Book a Table" />
				</div>
				<div className="max-w-2xl mx-auto md:px-lg px-margin-mobile mt-md space-y-4">
					<Skeleton className="h-32 w-full rounded-xl" />
					<Skeleton className="h-10 w-full rounded-lg" />
					<Skeleton className="h-10 w-full rounded-lg" />
					<Skeleton className="h-10 w-2/3 rounded-lg" />
				</div>
			</Layout>
		);
	}

	if (confirmed && restaurant) {
		return (
			<Layout>
				<div className="max-w-lg mx-auto px-margin-mobile md:px-lg mt-xl text-center pb-xl">
					<div className="w-20 h-20 rounded-full bg-secondary-container flex items-center justify-center mx-auto mb-lg">
						<Icon
							name="event_available"
							size={40}
							className="text-on-secondary-container"
						/>
					</div>
					<h1 className="text-headline-lg text-on-background mb-2">
						Table Reserved!
					</h1>
					<p className="text-body-md text-on-surface-variant mb-lg">
						Your table at {restaurant.name} is confirmed. We look forward to
						hosting you.
					</p>
					<div className="bg-white border border-surface-variant rounded-xl p-lg text-left mb-lg shadow-card">
						<div className="flex items-center gap-3 mb-3">
							<Icon name="calendar_month" size={20} className="text-primary" />
							<span className="text-body-md text-on-surface">{date}</span>
						</div>
						<div className="flex items-center gap-3 mb-3">
							<Icon name="schedule" size={20} className="text-primary" />
							<span className="text-body-md text-on-surface">{time}</span>
						</div>
						<div className="flex items-center gap-3 mb-3">
							<Icon name="group" size={20} className="text-primary" />
							<span className="text-body-md text-on-surface">
								{guests} guest{guests > 1 ? "s" : ""}
							</span>
						</div>
						{specialRequests && (
							<div className="flex items-start gap-3">
								<Icon
									name="edit_note"
									size={20}
									className="text-primary flex-shrink-0"
								/>
								<span className="text-body-md text-on-surface">
									{specialRequests}
								</span>
							</div>
						)}
					</div>
					<div className="flex gap-3">
						<Button variant="secondary" fullWidth onClick={() => navigate("/")}>
							Back to Home
						</Button>
						<Button fullWidth onClick={() => navigate("/bookings")}>
							View My Bookings
						</Button>
					</div>
				</div>
			</Layout>
		);
	}

	return (
		<Layout>
			<div className="md:hidden">
				<MobileHeader showBack title="Book a Table" />
			</div>

			<div className="max-w-2xl mx-auto px-margin-mobile md:px-lg mt-md md:mt-lg pb-56 md:pb-xl">
				<h1 className="hidden md:block text-headline-lg text-on-background mb-lg">
					Book a Table
				</h1>

				{restaurant && (
					<div className="flex items-center gap-3 bg-white border border-surface-variant rounded-2xl p-3 mb-lg shadow-card">
						<Image
							src={restaurant.image}
							alt={restaurant.name}
							className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
						/>
						<div className="min-w-0">
							<h2 className="font-semibold text-label-lg text-on-surface truncate">
								{restaurant.name}
							</h2>
							<p className="text-label-sm text-on-surface-variant truncate mb-1">
								{restaurant.address}
							</p>
							<StarRating
								rating={restaurant.rating}
								reviewCount={restaurant.reviewCount}
							/>
						</div>
					</div>
				)}

				<form onSubmit={submitBooking} className="space-y-lg">
					<SectionCard icon="calendar_month" title="Date & Time">
						<div className="relative mb-lg">
							<div className="flex items-center gap-3 bg-surface-container-highest rounded-xl px-4 py-3 pointer-events-none">
								<Icon
									name="calendar_month"
									size={20}
									className="text-primary flex-shrink-0"
								/>
								<span
									className={`flex-1 text-body-md ${
										date ? "text-on-surface font-medium" : "text-outline"
									}`}
								>
									{date ? formatDate(date) : "Select a date"}
								</span>
								<Icon
									name="expand_more"
									size={20}
									className="text-on-surface-variant flex-shrink-0"
								/>
							</div>
							<input
								type="date"
								min={todayStr}
								value={date}
								onChange={(e) => setDate(e.target.value)}
								required
								aria-label="Booking date"
								className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
							/>
						</div>

						<p className="text-label-sm font-semibold text-on-surface-variant mb-2">
							Lunch
						</p>
						<div className="flex flex-wrap gap-2 mb-lg">
							{LUNCH_SLOTS.map((slot) => (
								<Chip
									key={slot}
									active={time === slot}
									onClick={() => setTime(slot)}
								>
									{slot}
								</Chip>
							))}
						</div>

						<p className="text-label-sm font-semibold text-on-surface-variant mb-2">
							Dinner
						</p>
						<div className="flex flex-wrap gap-2">
							{DINNER_SLOTS.map((slot) => (
								<Chip
									key={slot}
									active={time === slot}
									onClick={() => setTime(slot)}
								>
									{slot}
								</Chip>
							))}
						</div>
					</SectionCard>

					<SectionCard icon="group" title="Guests">
						<div className="flex items-center justify-center gap-lg">
							<button
								type="button"
								onClick={() => setGuests((g) => Math.max(1, g - 1))}
								className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center text-on-surface hover:bg-primary/10 transition-colors"
							>
								<Icon name="remove" size={20} />
							</button>
							<div className="text-center w-16">
								<p className="text-headline-md font-bold text-on-surface leading-none">
									{guests}
								</p>
								<p className="text-label-sm text-on-surface-variant mt-1">
									guest{guests > 1 ? "s" : ""}
								</p>
							</div>
							<button
								type="button"
								onClick={() => setGuests((g) => Math.min(20, g + 1))}
								className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white hover:opacity-90 transition-opacity"
							>
								<Icon name="add" size={20} />
							</button>
						</div>
					</SectionCard>

					<SectionCard
						icon="edit_note"
						title="Special Requests"
						subtitle="(optional)"
					>
						<textarea
							value={specialRequests}
							onChange={(e) => setSpecialRequests(e.target.value)}
							placeholder="Window seat, birthday celebration, allergies..."
							rows={3}
							className="w-full bg-surface-container-highest border-none rounded-xl px-4 py-3 text-body-md text-on-surface placeholder:text-outline resize-none"
						/>
					</SectionCard>

					<Button
						type="submit"
						fullWidth
						size="lg"
						disabled={!canSubmit || submitting}
						className="hidden md:flex"
					>
						{submitting ? "Confirming..." : "Confirm Booking"}
					</Button>
				</form>
			</div>

			{/* Sticky confirm bar - mobile */}
			<div className="md:hidden fixed bottom-20 left-0 w-full px-margin-mobile z-30">
				<div className="flex items-center gap-3 bg-white p-3 rounded-xl shadow-floating border border-surface-variant">
					<div className="min-w-0 flex-1">
						<p className="font-semibold text-label-lg text-on-surface truncate">
							{guests} guest{guests > 1 ? "s" : ""}
						</p>
						<p className="text-label-sm text-on-surface-variant truncate">
							{date || "Select date"} &bull; {time || "Select time"}
						</p>
					</div>
					<Button onClick={handleConfirm} disabled={!canSubmit || submitting}>
						{submitting ? "Confirming..." : "Confirm"}
					</Button>
				</div>
			</div>
		</Layout>
	);
}
