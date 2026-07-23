"use client";

import { Avatar } from "@/components/shared/Avatar";
import { EmptyState } from "@/components/shared/EmptyState";
import { PageSpinner } from "@/components/shared/PageSpinner";
import { Button } from "@/components/ui/button";
import { CallButton } from "@/components/ui/CallButton";
import { NavigateButton } from "@/components/ui/NavigateButton";
import { ShareButton } from "@/components/ui/ShareButton";
import { Badge } from "@/components/ui/badge";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { fetchFishListings } from "@/lib/api/fishListing";
import {
  LISTING_STATUS,
} from "@/lib/constants/listings";
import { getKatoOpenLabel, isKatoOpen } from "@/lib/constants/kato";
import { formatFishPricePerKg } from "@/lib/utils/format";
import { Clock, Fish, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

export function KatoDrawer({ open, onOpenChange, kato }) {
  const [listings, setListings] = useState([]);
  const [isLoadingListings, setIsLoadingListings] = useState(false);

  useEffect(() => {
    if (!open || !kato?.id) {
      setListings([]);
      return;
    }

    const loadListings = async () => {
      setIsLoadingListings(true);
      const result = await fetchFishListings(kato.id);
      setListings(
        result.success && Array.isArray(result.data) ? result.data : []
      );
      setIsLoadingListings(false);
    };

    loadListings();
  }, [open, kato?.id]);

  const availableListings = useMemo(
    () =>
      listings.filter(
        (listing) =>
          !listing.status || listing.status === LISTING_STATUS.AVAILABLE
      ),
    [listings]
  );

  if (!kato) return null;

  const katoIsOpen = isKatoOpen(kato);

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerHeader className="border-b border-border">
          <div className="flex items-start gap-3">
            <Avatar name={kato.ownerName} size="lg" />
            <div className="min-w-0 flex-1 pt-1">
              <DrawerTitle className="truncate text-xl">{kato.katoName}</DrawerTitle>
              <p className="mt-0.5 truncate text-sm text-muted-foreground">
                {kato.ownerName}
              </p>
              <Badge
                variant={katoIsOpen ? "default" : "secondary"}
                className={`mt-2 rounded-lg ${
                  katoIsOpen
                    ? "bg-success text-success-foreground"
                    : "bg-muted text-muted-foreground"
                }`}
              >
                {getKatoOpenLabel(kato)}
              </Badge>
            </div>
            <ShareButton
              katoId={kato.id}
              katoName={kato.katoName}
              label=""
              size="icon-sm"
              variant="ghost"
              className="shrink-0 rounded-xl"
            />
          </div>
        </DrawerHeader>

        <div className="space-y-5 overflow-y-auto overscroll-contain px-5 py-4">
          {!katoIsOpen && (
            <div className="flex items-start gap-3 rounded-xl border border-border bg-muted/50 px-4 py-3 text-sm text-muted-foreground">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
              <p>
                This kato is closed today. You can still call to check if they
                open later.
              </p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            <CallButton
              phoneNumber={kato.contactNumber}
              label="Call"
              size="default"
              className="h-12 w-full rounded-xl text-sm"
            />
            <NavigateButton
              latitude={kato.latitude}
              longitude={kato.longitude}
              label="Navigate"
              size="default"
              className="h-12 w-full rounded-xl bg-card text-sm"
            />
          </div>

          <section>
            <div className="mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Fish className="h-5 w-5 text-primary" aria-hidden="true" />
                <h3 className="font-semibold">Fish Available</h3>
              </div>
              {!isLoadingListings && availableListings.length > 0 && (
                <Badge variant="secondary">{availableListings.length}</Badge>
              )}
            </div>

            {isLoadingListings ? (
              <PageSpinner label="Loading fish…" className="py-6" />
            ) : availableListings.length === 0 ? (
              <EmptyState
                icon={Fish}
                title="No fish listed right now"
                description="The owner may update stock later today. Call to ask what's fresh."
                action={
                  <CallButton
                    phoneNumber={kato.contactNumber}
                    label="Call owner"
                    size="sm"
                    className="rounded-xl gap-2"
                  />
                }
                className="py-6"
              />
            ) : (
              <ul className="space-y-2" aria-label="Fish listings">
                {availableListings.map((listing) => (
                  <li
                    key={listing.id}
                    className="flex items-center justify-between rounded-xl border border-border bg-muted/30 px-4 py-3"
                  >
                    <span className="block truncate font-medium">
                      {listing.fishName}
                    </span>
                    <span className="tabular-nums shrink-0 rounded-lg bg-success/10 px-2.5 py-1 text-sm font-bold text-success">
                      {formatFishPricePerKg(listing.pricePerKg)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="outline" className="h-11 w-full rounded-xl">
              <X className="h-4 w-4" aria-hidden="true" />
              Close
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
