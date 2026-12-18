import { cn } from "@/src/lib/utils";

type Variant = "primary" | "secondary" | "ghost";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  /** Open in a new tab (adds rel="noopener noreferrer"). */
  external?: boolean;
  /** Download the file under this name instead of opening it. */
  download?: string;
  variant?: Variant;
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
  className?: string;
  onClick?: () => void;
  "aria-label"?: string;
}

const variants: Record<Variant, string> = {
  primary: "bg-fg text-bg border border-transparent hover:bg-fg/85",
  secondary: "bg-surface text-fg border border-line hover:border-fg/25",
  ghost: "text-muted border border-transparent hover:text-fg",
};

const sizes = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
};

export function Button({ children, href, external, download, variant = "primary", size = "md", icon, className, onClick, ...rest }: ButtonProps) {
  const cls = cn(
    "group/cta inline-flex items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-colors duration-300",
    variants[variant],
    sizes[size],
    className,
  );
  const content = (
    <>
      {children}
      {icon}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        className={cls}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...(download ? { download } : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }
  return (
    <button type="button" onClick={onClick} className={cls} {...rest}>
      {content}
    </button>
  );
}
