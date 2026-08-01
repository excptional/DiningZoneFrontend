import type { ReactNode } from "react";

export function Chip({
  children,
  active = false,
  onClick,
  className = "",
}: {
  children: ReactNode;
  active?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-1.5 rounded-full text-label-sm font-semibold whitespace-nowrap flex-shrink-0 transition-all active:scale-95 ${
        active
          ? "bg-primary text-white"
          : "bg-primary/5 text-primary hover:bg-primary/10"
      } ${className}`}
    >
      {children}
    </button>
  );
}

export function VegDot({ isVeg }: { isVeg: boolean }) {
  return (
    <span
      className={`inline-block w-2 h-2 rounded-full ${isVeg ? "bg-primary" : "bg-red-600"}`}
      title={isVeg ? "Veg" : "Non-Veg"}
    />
  );
}
