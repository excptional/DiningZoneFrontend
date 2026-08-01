import { Icon } from "./Icon";

export function StarRating({
  rating,
  reviewCount,
  size = 16,
  className = "",
}: {
  rating: number;
  reviewCount?: number;
  size?: number;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-1 ${className}`}>
      <Icon name="star" filled className="text-yellow-500" size={size} />
      <span className="text-label-sm font-semibold text-on-surface">{rating.toFixed(1)}</span>
      {reviewCount !== undefined && (
        <span className="text-label-sm text-on-surface-variant">({reviewCount.toLocaleString()})</span>
      )}
    </div>
  );
}
