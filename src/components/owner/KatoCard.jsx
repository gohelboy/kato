"use client";

import { Avatar } from "@/components/shared/Avatar";
import { KatoOpenToggle } from "@/components/owner/KatoOpenToggle";
import { Button } from "@/components/ui/button";
import { CallButton } from "@/components/ui/CallButton";
import {
  Card,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";
import { ShareButton } from "@/components/ui/ShareButton";
import { Fish, MapPin, Pencil } from "lucide-react";
import Link from "next/link";

export function KatoCard({
  kato,
  onEdit,
  onManageFish,
  onToggleOpen,
  isTogglingOpen = false,
}) {
  return (
    <Card className="gap-0 overflow-hidden py-0">
      <div className="flex items-start gap-3 px-4 pb-3 pt-4">
        <Avatar name={kato.katoName} />
        <div className="min-w-0 flex-1">
          <CardTitle className="truncate text-lg">{kato.katoName}</CardTitle>
          <p className="mt-0.5 truncate text-sm text-muted-foreground">
            {kato.ownerName}
          </p>
        </div>
        <Button
          variant="ghost"
          size="icon-sm"
          onClick={() => onEdit(kato)}
          className="shrink-0"
          aria-label={`Edit ${kato.katoName}`}
        >
          <Pencil className="h-4 w-4" aria-hidden="true" />
        </Button>
      </div>

      <div className="px-4 pb-3">
        <KatoOpenToggle
          kato={kato}
          onToggle={onToggleOpen}
          isUpdating={isTogglingOpen}
        />
      </div>

      <CardFooter className="border-t border-border bg-muted/30 px-4 py-3 !block">
        <div className="grid grid-cols-2 gap-2">
          <Button
            variant="default"
            size="sm"
            onClick={() => onManageFish(kato)}
            className="h-10 w-full min-w-0 rounded-xl"
          >
            <Fish className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate">Manage fish</span>
          </Button>
          <Button
            variant="outline"
            size="sm"
            asChild
            className="h-10 w-full min-w-0 rounded-xl"
          >
            <Link href={`/?kato=${kato.id}`} aria-label={`View ${kato.katoName} on map`}>
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">View on map</span>
            </Link>
          </Button>
          <ShareButton
            katoId={kato.id}
            katoName={kato.katoName}
            label="Share"
            size="sm"
            variant="outline"
            className="h-10 w-full min-w-0 rounded-xl"
          />
          <CallButton
            phoneNumber={kato.contactNumber}
            label="Call"
            size="sm"
            className="h-10 w-full min-w-0 rounded-xl"
          />
        </div>
      </CardFooter>
    </Card>
  );
}
