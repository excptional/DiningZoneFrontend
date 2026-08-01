import { Image } from "../ui/Image";
import type { MenuItem } from "../../types";
import { VegDot } from "../ui/Chip";
import { Stepper } from "../ui/Stepper";
import { Icon } from "../ui/Icon";
import { StarRating } from "../ui/StarRating";

export function FoodItemCard({
	item,
	quantity,
	onAdd,
	onIncrement,
	onDecrement,
	isFavorite,
	onToggleFavorite,
}: {
	item: MenuItem;
	quantity: number;
	onAdd: () => void;
	onIncrement: () => void;
	onDecrement: () => void;
	isFavorite?: boolean;
	onToggleFavorite?: () => void;
}) {
	return (
		<div className="bg-white rounded-xl p-4 flex gap-4 shadow-card border border-surface-variant">
			<div className="flex-1 min-w-0">
				<div className="flex items-center gap-2 mb-1">
					<VegDot isVeg={item.isVeg} />
					{item.isPopular && (
						<span className="text-label-sm text-secondary font-bold uppercase tracking-wide">
							Popular
						</span>
					)}
				</div>
				<h4 className="font-semibold text-body-lg text-on-surface mb-1">
					{item.name}
				</h4>
				<p className="text-label-sm text-on-surface-variant mb-2 line-clamp-2">
					{item.description}
				</p>
				<div className="flex items-center gap-3">
					<span className="text-body-lg font-bold text-on-surface">
						₹{item.price.toFixed(2)}
					</span>
					{item.rating && <StarRating rating={item.rating} size={13} />}
				</div>
			</div>
			<div className="flex flex-col items-center gap-2 flex-shrink-0">
				<div className="w-20 h-20 rounded-md overflow-hidden relative">
					<Image
						src={item.image}
						alt={item.name}
						className="w-full h-full object-cover"
					/>
					{onToggleFavorite && (
						<button
							onClick={(e) => {
								e.stopPropagation();
								onToggleFavorite();
							}}
							className="absolute top-1 right-1 w-6 h-6 rounded-full bg-white/90 flex items-center justify-center active:scale-90 transition-all"
						>
							<Icon
								name="favorite"
								filled={isFavorite}
								size={13}
								className={isFavorite ? "text-red-500" : "text-outline"}
							/>
						</button>
					)}
				</div>
				{quantity > 0 ? (
					<Stepper
						value={quantity}
						onIncrement={onIncrement}
						onDecrement={onDecrement}
						size="sm"
					/>
				) : (
					<button
						onClick={onAdd}
						className="relative z-10 px-4 py-1.5 rounded-full bg-white border-[1.5px] border-primary text-primary font-bold text-label-sm active:scale-95 transition-all hover:bg-primary/5 -mt-6 shadow-card flex items-center gap-1"
					>
						<Icon name="add" size={14} />
						ADD
					</button>
				)}
			</div>
		</div>
	);
}
