import { Image } from "../ui/Image";
import type { Review } from "../../types";
import { StarRating } from "../ui/StarRating";

export function ReviewCard({ review }: { review: Review }) {
  return (
    <div className="bg-white rounded-xl p-lg shadow-card border border-surface-variant">
      <div className="flex items-center gap-3 mb-3">
        <Image src={review.userAvatar} alt={review.userName} className="w-10 h-10 rounded-full object-cover" fallbackIcon="person" />
        <div className="flex-1">
          <h4 className="font-semibold text-label-lg text-on-surface">{review.userName}</h4>
          <span className="text-label-sm text-on-surface-variant">{review.date}</span>
        </div>
        <StarRating rating={review.rating} size={14} />
      </div>
      <p className="text-body-md text-on-surface-variant leading-relaxed">{review.comment}</p>
    </div>
  );
}
