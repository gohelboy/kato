import { cn } from "@/lib/utils";

export function Logo({ className, size = "md" }) {
  const sizes = {
    sm: "h-8 w-8 text-sm",
    md: "h-9 w-9 text-base",
    lg: "h-11 w-11 text-lg",
  };

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-xl bg-primary font-bold text-primary-foreground shadow-sm",
        sizes[size],
        className
      )}
      aria-hidden="true"
    >
      K
    </div>
  );
}

export function LogoWithText({ subtitle, className, compact = false }) {
  return (
    <div className={cn("flex min-w-0 items-center gap-2", compact ? "gap-2" : "gap-2.5", className)}>
      <Logo size={compact ? "sm" : "md"} />
      <div className="min-w-0">
        <p
          className={cn(
            "truncate font-bold tracking-tight text-foreground",
            compact ? "text-sm" : "text-base"
          )}
        >
          Kato
        </p>
        {subtitle && !compact && (
          <p className="truncate text-xs text-muted-foreground">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
