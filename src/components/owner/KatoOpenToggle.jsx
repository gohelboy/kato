"use client";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getKatoOpenLabel, isKatoOpen } from "@/lib/constants/kato";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export function KatoOpenToggle({
  kato,
  onToggle,
  isUpdating = false,
  className,
  compact = false,
}) {
  const open = isKatoOpen(kato);

  return (
    <div
      className={cn(
        "flex items-center justify-between gap-2 rounded-xl border border-border bg-muted/40 px-3 py-2",
        className
      )}
    >
      <Badge
        variant={open ? "default" : "secondary"}
        className={cn(
          "shrink-0 rounded-lg",
          open ? "bg-success text-success-foreground" : "bg-muted text-muted-foreground"
        )}
      >
        {getKatoOpenLabel(kato)}
      </Badge>
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={isUpdating}
        onClick={() => onToggle?.(kato)}
        className="h-8 shrink-0 rounded-lg px-3 text-xs"
      >
        {isUpdating ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
        ) : open ? (
          compact ? "Close" : "Mark closed"
        ) : (
          compact ? "Open" : "Mark open"
        )}
      </Button>
    </div>
  );
}
