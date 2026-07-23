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

export function LogoWithText({ subtitle, className }) {
  return (
    <div className={cn("flex min-w-0 items-center gap-2.5", className)}>
      <Logo size="md" />
      <div className="min-w-0">
        <p className="truncate text-base font-bold tracking-tight text-foreground">
          Kato
        </p>
        {subtitle && (
          <p className="truncate text-xs text-muted-foreground">{subtitle}</p>
        )}
      </div>
    </div>
  );
}
