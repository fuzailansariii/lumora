import Link from "next/link";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "outline" | "gold";
  className?: string;
  onClick?: () => void;
}

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
  onClick,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center px-6 py-3 text-xs font-medium uppercase tracking-[0.15em] transition-all duration-300";

  const variants = {
    primary:
      "bg-[#111c2c] text-white hover:bg-[#775a19]",
    outline:
      "border border-[#111c2c] text-[#111c2c] hover:bg-[#111c2c] hover:text-white",
    gold:
      "bg-[#775a19] text-white hover:bg-[#111c2c]",
  };

  const classes = `${base} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={classes}
    >
      {children}
    </button>
  );
}