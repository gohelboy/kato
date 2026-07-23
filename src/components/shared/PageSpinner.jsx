import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export function PageSpinner({ label = "Loading…", className, fullScreen = false }) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3",
        fullScreen && "min-h-[50dvh]",
        className
      )}
      role="status"
      aria-live="polite"
    >
      <Loader2
        className="h-8 w-8 animate-spin text-primary"
        aria-hidden="true"
      />
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  );
}
