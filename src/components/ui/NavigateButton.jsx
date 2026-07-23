import { Button } from "@/components/ui/button";
import { getGoogleMapsNavigateUrl } from "@/lib/utils/maps";
import { cn } from "@/lib/utils";
import { Navigation } from "lucide-react";

export function NavigateButton({
  latitude,
  longitude,
  label = "Navigate",
  className,
  size = "lg",
  variant = "outline",
}) {
  const mapsUrl = getGoogleMapsNavigateUrl(latitude, longitude);

  if (!mapsUrl) return null;

  return (
    <Button
      asChild
      size={size}
      variant={variant}
      className={cn("gap-2 font-semibold", className)}
    >
      <a href={mapsUrl} rel="noopener noreferrer">
        <Navigation className="h-5 w-5" aria-hidden="true" />
        {label}
      </a>
    </Button>
  );
}
