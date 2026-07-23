"use client";

import { Avatar } from "@/components/shared/Avatar";
import { Button } from "@/components/ui/button";
import { CallButton } from "@/components/ui/CallButton";
import {
  Card,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";
import { Fish, Pencil } from "lucide-react";

export function KatoCard({ kato, onEdit, onManageFish }) {
  return (
    <Card className="overflow-hidden gap-0 py-0">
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

      <CardFooter className="grid grid-cols-2 gap-2 border-t border-border bg-muted/30 px-4 py-3">
        <CallButton
          phoneNumber={kato.contactNumber}
          label="Call"
          size="sm"
          className="h-10 w-full rounded-xl"
        />
        <Button
          variant="outline"
          size="sm"
          onClick={() => onManageFish(kato)}
          className="h-10 rounded-xl gap-2"
        >
          <Fish className="h-4 w-4" aria-hidden="true" />
          Fish
        </Button>
      </CardFooter>
    </Card>
  );
}
