import { cn } from "@/lib/utils";

export function Avatar({ name, className, size = "md" }) {
  const initial = name?.trim()?.charAt(0)?.toUpperCase() || "K";
  const sizes = {
    sm: "h-9 w-9 text-sm",
    md: "h-11 w-11 text-sm",
    lg: "h-14 w-14 text-lg",
  };

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-primary font-semibold text-primary-foreground",
        sizes[size],
        className
      )}
      aria-hidden="true"
    >
      {initial}
    </div>
  );
}
