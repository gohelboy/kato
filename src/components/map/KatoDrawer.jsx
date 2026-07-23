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
import { LISTING_STATUS } from "@/lib/constants/listings";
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
        result.success && Array.isArray(result.data) ? result.data : [],
      );
      setIsLoadingListings(false);
    };

    loadListings();
  }, [open, kato?.id]);

  const availableListings = useMemo(
    () =>
      listings.filter(
        (listing) =>
          !listing.status || listing.status === LISTING_STATUS.AVAILABLE,
      ),
    [listings],
  );

  if (!kato) return null;

  const katoIsOpen = isKatoOpen(kato);

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="max-h-[85dvh]">
        <DrawerHeader className="border-b border-border px-5 pb-3 pt-0">
          <div className="flex items-center gap-3">
            <Avatar name={kato.katoName} size="md" className="shrink-0" />

            <div className="min-w-0 flex-1 overflow-hidden">
              <div className="flex items-center gap-2">
                <DrawerTitle className="min-w-0 flex-1 truncate text-base font-bold leading-tight">
                  {kato.katoName}
                </DrawerTitle>
                <ShareButton
                  katoId={kato.id}
                  katoName={kato.katoName}
                  label=""
                  size="icon-sm"
                  variant="ghost"
                  className="h-9 w-9 shrink-0 rounded-lg"
                />
              </div>

              <div className="mt-1 flex min-w-0 items-center gap-2">
                <p className="min-w-0 flex-1 truncate text-sm text-muted-foreground">
                  {kato.ownerName}
                </p>
                <Badge
                  variant={katoIsOpen ? "default" : "secondary"}
                  className={`shrink-0 rounded-md px-2 py-0 text-[10px] font-semibold ${
                    katoIsOpen
                      ? "bg-success text-success-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {getKatoOpenLabel(kato)}
                </Badge>
              </div>
            </div>
          </div>
        </DrawerHeader>

        <div className="space-y-4 overflow-y-auto overscroll-contain px-5 py-4">
          {!katoIsOpen && (
            <div className="flex items-start gap-2.5 rounded-xl border border-border bg-muted/50 px-3 py-2.5 text-sm text-muted-foreground">
              <Clock
                className="mt-0.5 h-4 w-4 shrink-0"
                aria-hidden="true"
              />
              <p className="leading-snug">
                Closed today — call to check if they open later.
              </p>
            </div>
          )}

          <div className="grid grid-cols-2 gap-2">
            <CallButton
              phoneNumber={kato.contactNumber}
              label="Call"
              size="sm"
              className="h-11 w-full min-w-0 rounded-xl"
            />
            <NavigateButton
              latitude={kato.latitude}
              longitude={kato.longitude}
              label="Navigate"
              size="sm"
              className="h-11 w-full min-w-0 rounded-xl bg-card"
            />
          </div>

          <section>
            <div className="mb-2 flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <Fish className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                <h3 className="truncate text-sm font-semibold">Fish Available</h3>
              </div>
              {!isLoadingListings && availableListings.length > 0 && (
                <Badge variant="secondary" className="shrink-0 rounded-md">
                  {availableListings.length}
                </Badge>
              )}
            </div>

            {isLoadingListings ? (
              <PageSpinner label="Loading fish…" className="py-5" />
            ) : availableListings.length === 0 ? (
              <EmptyState
                icon={Fish}
                title="No fish listed right now"
                description="Call to ask what's fresh today."
                action={
                  <CallButton
                    phoneNumber={kato.contactNumber}
                    label="Call owner"
                    size="sm"
                    className="rounded-xl gap-2"
                  />
                }
                className="py-5"
              />
            ) : (
              <ul className="space-y-2" aria-label="Fish listings">
                {availableListings.map((listing) => (
                  <li
                    key={listing.id}
                    className="flex items-center gap-3 rounded-xl border border-border bg-muted/30 px-3 py-2.5"
                  >
                    <span className="min-w-0 flex-1 truncate text-sm font-medium">
                      {listing.fishName}
                    </span>
                    <span className="shrink-0 rounded-md bg-success/10 px-2 py-1 text-xs font-bold tabular-nums text-success">
                      {formatFishPricePerKg(listing.pricePerKg)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <DrawerFooter className="px-5 py-3">
          <DrawerClose asChild>
            <Button variant="outline" className="h-10 w-full rounded-xl">
              <X className="h-4 w-4" aria-hidden="true" />
              Close
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
