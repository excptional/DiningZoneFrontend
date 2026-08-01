import { Icon } from "./Icon";

export function Stepper({
  value,
  onIncrement,
  onDecrement,
  min = 0,
  size = "md",
}: {
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
  min?: number;
  size?: "sm" | "md";
}) {
  const btnSize = size === "sm" ? "w-6 h-6" : "w-8 h-8";
  const iconSize = size === "sm" ? 14 : 18;
  return (
		<div className="flex items-center gap-1 bg-primary text-white rounded-full px-1 py-1 z-10 -mt-6">
			<button
				onClick={onDecrement}
				disabled={value <= min}
				className={`${btnSize} flex items-center justify-center rounded-full hover:bg-white/10 active:scale-90 transition-all disabled:opacity-40`}
			>
				<Icon name="remove" size={iconSize} />
			</button>
			<span className="text-label-sm font-bold w-4 text-center">{value}</span>
			<button
				onClick={onIncrement}
				className={`${btnSize} flex items-center justify-center rounded-full hover:bg-white/10 active:scale-90 transition-all`}
			>
				<Icon name="add" size={iconSize} />
			</button>
		</div>
	);
}
