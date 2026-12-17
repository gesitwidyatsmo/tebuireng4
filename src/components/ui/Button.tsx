import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "secondary-light"
  | "ghost"
  | "whatsapp";

export type ButtonSize = "md" | "sm";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-accent text-ink hover:bg-accent-dark font-semibold shadow-xs",
  secondary:
    "border-2 border-primary text-primary hover:bg-primary-soft font-semibold",
  "secondary-light":
    "border-2 border-white/45 text-white hover:bg-white/10 font-semibold",
  ghost: "text-primary hover:underline font-medium px-2",
  whatsapp:
    "bg-[#25D366] text-ink hover:bg-[#1ebe5d] font-semibold shadow-xs",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: "min-h-12 px-4 py-2.5 text-[15px] sm:px-6 sm:text-base",
  sm: "min-h-11 px-3.5 py-2 text-sm sm:px-4",
};

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius-control)] text-center leading-snug transition-colors duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary/30 disabled:pointer-events-none disabled:opacity-50";

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

export type ButtonProps = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        BASE_CLASSES,
        SIZE_CLASSES[size],
        VARIANT_CLASSES[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export type ButtonLinkProps = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children"> & {
    href: string;
    external?: boolean;
    hideExternalIcon?: boolean;
  };

export function ButtonLink({
  href,
  external = false,
  hideExternalIcon = false,
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: ButtonLinkProps) {
  const classes = cn(
    BASE_CLASSES,
    SIZE_CLASSES[size],
    VARIANT_CLASSES[variant],
    className,
  );

  const showExternalIcon =
    external && !hideExternalIcon && variant !== "whatsapp";

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
        {...props}
      >
        {children}
        {showExternalIcon && (
          <ArrowUpRight
            className="h-4 w-4 shrink-0"
            strokeWidth={1.75}
            aria-hidden="true"
          />
        )}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
