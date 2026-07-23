"use client";

import { Button } from "@/components/ui/button";
import { copyToClipboard, getKatoShareUrl } from "@/lib/utils/share";
import { cn } from "@/lib/utils";
import { Check, Share2 } from "lucide-react";
import { useCallback, useState } from "react";
import { toast } from "sonner";

export function ShareButton({
  katoId,
  katoName,
  label = "Share",
  size = "default",
  variant = "outline",
  className,
}) {
  const [copied, setCopied] = useState(false);

  const handleShare = useCallback(async () => {
    const url = getKatoShareUrl(katoId);
    const shareData = {
      title: katoName ? `${katoName} on Kato` : "Kato — Fish Market",
      text: katoName
        ? `Check out ${katoName} on Kato — fresh fish near you.`
        : "Find fresh fish at local katos near you.",
      url,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch (error) {
        if (error?.name === "AbortError") return;
      }
    }

    try {
      await copyToClipboard(url);
      setCopied(true);
      toast.success("Link copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Could not copy link");
    }
  }, [katoId, katoName]);

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      onClick={handleShare}
      className={cn("w-full min-w-0", className)}
      aria-label={`Share ${katoName || "kato"}`}
    >
      {copied ? (
        <Check className="h-4 w-4" aria-hidden="true" />
      ) : (
        <Share2 className="h-4 w-4" aria-hidden="true" />
      )}
      {label ? label : null}
    </Button>
  );
}
