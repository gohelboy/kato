import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

export function FlowSteps({ steps, className }) {
  return (
    <ol
      className={cn(
        "grid gap-2 sm:grid-cols-3",
        className
      )}
    >
      {steps.map((step, index) => {
        const isComplete = step.complete;
        const isCurrent = step.current;

        return (
          <li
            key={step.label}
            className={cn(
              "flex items-start gap-3 rounded-2xl border px-3 py-3 text-sm",
              isCurrent
                ? "border-primary/40 bg-primary/5"
                : isComplete
                  ? "border-border bg-muted/30"
                  : "border-border bg-card"
            )}
          >
            <span
              className={cn(
                "flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                isComplete
                  ? "bg-success text-success-foreground"
                  : isCurrent
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
              )}
            >
              {isComplete ? (
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                index + 1
              )}
            </span>
            <div className="min-w-0 pt-0.5">
              <p className="font-semibold text-foreground">{step.label}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{step.description}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
