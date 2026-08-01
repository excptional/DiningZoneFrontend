import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "dark";
  size?: "sm" | "md" | "lg";
  fullWidth?: boolean;
  icon?: string;
}

const variants = {
  primary: "bg-primary text-white hover:bg-primary/90",
  secondary: "bg-transparent border-[1.5px] border-primary text-primary hover:bg-primary/5",
  ghost: "bg-primary/5 text-primary hover:bg-primary/10",
  dark: "bg-inverse-surface text-white hover:bg-inverse-surface/90",
};

const sizes = {
  sm: "px-4 py-2 text-label-sm",
  md: "px-6 py-3 text-label-lg",
  lg: "px-8 py-4 text-label-lg",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  icon,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`rounded-xl font-semibold transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed ${
        variants[variant]
      } ${sizes[size]} ${fullWidth ? "w-full" : ""} ${className}`}
      {...props}
    >
      {icon && <span className="material-symbols-outlined" style={{ fontSize: 20 }}>{icon}</span>}
      {children}
    </button>
  );
}
