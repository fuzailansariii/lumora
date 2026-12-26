import { cn } from "@/lib/utils";
import Link from "next/link";

const sizeStyles = {
  sm: "text-lg tracking-[0.02em]",
  md: "text-2xl tracking-[0.01em]",
  lg: "text-3xl tracking-[0em]",
  xl: "text-[3rem] leading-none tracking-[-0.03em]",
} as const;

type LogoSize = keyof typeof sizeStyles;

export interface LogoProps {
  size?: LogoSize;
  href?: string | null;
  className?: string;
}

function LogoWordmark({ size }: { size: LogoSize }) {
  return (
    <span
      className={cn(
        "inline-flex items-baseline font-serif font-bold",
        sizeStyles[size]
      )}
    >
      <span className="text-[#1A1A2E]">Lum</span>
      <span className="text-[#C9A96E]">ora</span>
    </span>
  );
}

export function Logo({
  size = "md",
  href = "/",
  className,
}: LogoProps) {
  const content = <LogoWordmark size={size} />;

  const wrapperClass = cn(
    "inline-flex items-center transition-opacity hover:opacity-90",
    className
  );

  if (href === null) {
    return (
      <span className={wrapperClass}>
        {content}
      </span>
    );
  }

  return (
    <Link
      href={href}
      className={wrapperClass}
      aria-label="Lumora home"
    >
      {content}
    </Link>
  );
}