import { Button } from "@/components/ui/button";
import { getTelHref } from "@/lib/utils/phone";
import { cn } from "@/lib/utils";
import { Phone } from "lucide-react";

export function CallButton({
  phoneNumber,
  label = "Call Owner",
  className,
  size = "lg",
  variant = "success",
}) {
  if (!phoneNumber) return null;

  return (
    <Button
      asChild
      size={size}
      variant={variant}
      className={cn("gap-2 font-semibold shadow-sm", className)}
    >
      <a href={getTelHref(phoneNumber)}>
        <Phone className="h-5 w-5" aria-hidden="true" />
        {label}
      </a>
    </Button>
  );
}
