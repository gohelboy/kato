"use client";

import { EmptyState } from "@/components/shared/EmptyState";
import { PageSpinner } from "@/components/shared/PageSpinner";
import { Avatar } from "@/components/shared/Avatar";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  createFishListing,
  deleteFishListing,
  fetchFishListings,
  updateFishListing,
} from "@/lib/api/fishListing";
import { formatFishPricePerKg } from "@/lib/utils/format";
import {
  LISTING_STATUS,
  LISTING_STATUS_LABELS,
} from "@/lib/constants/listings";
import { Fish, Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

export function FishListingDrawer({ kato, open, onOpenChange }) {
  const [listings, setListings] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [editingListing, setEditingListing] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { fishName: "", pricePerKg: "", status: LISTING_STATUS.AVAILABLE },
  });

  const loadListings = useCallback(async () => {
    if (!kato?.id) return;

    setIsLoading(true);
    const result = await fetchFishListings(kato.id);
    setListings(result.success && Array.isArray(result.data) ? result.data : []);
    setIsLoading(false);
  }, [kato?.id]);

  useEffect(() => {
    if (open && kato?.id) {
      loadListings();
      setEditingListing(null);
      setDeleteTarget(null);
      reset();
    }
  }, [open, kato?.id, loadListings, reset]);

  const onSubmit = async (data) => {
    if (!kato?.id) return;

    const listingData = {
      fishName: data.fishName.trim(),
      pricePerKg: parseFloat(data.pricePerKg),
      status: data.status || LISTING_STATUS.AVAILABLE,
    };

    const result = editingListing
      ? await updateFishListing(editingListing.id, listingData)
      : await createFishListing(kato.id, listingData);

    if (result.success) {
      toast.success(editingListing ? "Listing updated" : "Fish added");
      await loadListings();
      setEditingListing(null);
      reset();
    } else {
      toast.error(result.error || "Failed to save listing");
    }
  };

  const handleEdit = (listing) => {
    setEditingListing(listing);
    setValue("fishName", listing.fishName);
    setValue("pricePerKg", listing.pricePerKg.toString());
    setValue("status", listing.status || LISTING_STATUS.AVAILABLE);
  };

  const toggleListingStatus = async (listing) => {
    const nextStatus =
      listing.status === LISTING_STATUS.SOLD
        ? LISTING_STATUS.AVAILABLE
        : LISTING_STATUS.SOLD;

    const result = await updateFishListing(listing.id, { status: nextStatus });
    if (result.success) {
      toast.success(
        nextStatus === LISTING_STATUS.SOLD ? "Marked as sold" : "Marked available"
      );
      await loadListings();
    } else {
      toast.error(result.error || "Failed to update status");
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;

    const result = await deleteFishListing(deleteTarget);
    if (result.success) {
      toast.success("Listing removed");
      if (editingListing?.id === deleteTarget) {
        setEditingListing(null);
        reset();
      }
      await loadListings();
    } else {
      toast.error(result.error || "Failed to delete listing");
    }
    setDeleteTarget(null);
  };

  if (!kato) return null;

  return (
    <>
      <Drawer open={open} onOpenChange={onOpenChange}>
        <DrawerContent className="max-h-[90dvh]">
          <DrawerHeader className="border-b border-border">
            <div className="flex items-center gap-3">
              <Avatar name={kato.katoName} size="sm" />
              <div className="min-w-0">
                <DrawerTitle className="truncate">Fish Listings</DrawerTitle>
                <p className="truncate text-sm text-muted-foreground">
                  {kato.katoName}
                </p>
              </div>
            </div>
          </DrawerHeader>

          <div className="flex-1 space-y-5 overflow-y-auto overscroll-contain px-5 py-4">
            <section>
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-semibold">Today&apos;s Stock</h3>
                {!isLoading && listings.length > 0 && (
                  <Badge variant="secondary">{listings.length} items</Badge>
                )}
              </div>

              {isLoading ? (
                <PageSpinner label="Loading listings…" className="py-8" />
              ) : listings.length === 0 ? (
                <EmptyState
                  icon={Fish}
                  title="No fish listed yet"
                  description="Buyers won't see fish at this kato until you add today's stock."
                  actionLabel="Add your first fish below"
                  onAction={() => {
                    document.getElementById("fishName")?.focus();
                  }}
                  className="py-8"
                />
              ) : (
                <div className="space-y-2">
                  {listings.map((listing) => {
                    const isSold = listing.status === LISTING_STATUS.SOLD;

                    return (
                    <div
                      key={listing.id}
                      className="flex items-center justify-between rounded-xl border border-border bg-card p-3 shadow-xs"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="truncate font-medium">{listing.fishName}</p>
                          <Badge
                            variant={isSold ? "secondary" : "outline"}
                            className="shrink-0 text-[10px]"
                          >
                            {LISTING_STATUS_LABELS[listing.status] || "Available"}
                          </Badge>
                        </div>
                        <p
                          className={`tabular-nums text-sm font-bold ${
                            isSold ? "text-muted-foreground line-through" : "text-success"
                          }`}
                        >
                          {formatFishPricePerKg(listing.pricePerKg)}
                        </p>
                      </div>
                      <div className="flex shrink-0 gap-1">
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="h-8 rounded-lg px-2 text-xs"
                          onClick={() => toggleListingStatus(listing)}
                        >
                          {isSold ? "Available" : "Sold"}
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          onClick={() => handleEdit(listing)}
                          aria-label={`Edit ${listing.fishName}`}
                        >
                          <Pencil className="h-4 w-4" aria-hidden="true" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon-sm"
                          className="text-destructive hover:text-destructive"
                          onClick={() => setDeleteTarget(listing.id)}
                          aria-label={`Delete ${listing.fishName}`}
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </Button>
                      </div>
                    </div>
                    );
                  })}
                </div>
              )}
            </section>

            <section className="rounded-2xl border border-border bg-muted/40 p-4">
              <h3 className="mb-4 flex items-center gap-2 text-sm font-semibold">
                <Plus className="h-4 w-4" aria-hidden="true" />
                {editingListing ? "Edit Fish" : "Add Fish"}
              </h3>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="fishName">Fish Name</Label>
                  <Input
                    id="fishName"
                    name="fishName"
                    placeholder="e.g. Shrimp, Prawn fish…"
                    {...register("fishName", { required: "Fish name is required" })}
                  />
                  {errors.fishName && (
                    <p className="text-xs text-destructive" role="alert">
                      {errors.fishName.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pricePerKg">Price per kg (₹)</Label>
                  <Input
                    id="pricePerKg"
                    name="pricePerKg"
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="any"
                    placeholder="e.g. 140…"
                    className="tabular-nums"
                    {...register("pricePerKg", {
                      required: "Price is required",
                      validate: (value) => {
                        const num = parseFloat(value);
                        if (Number.isNaN(num)) return "Must be a number";
                        if (num <= 0) return "Must be greater than 0";
                        return true;
                      },
                    })}
                  />
                  {errors.pricePerKg && (
                    <p className="text-xs text-destructive" role="alert">
                      {errors.pricePerKg.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label>Status</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {[LISTING_STATUS.AVAILABLE, LISTING_STATUS.SOLD].map((status) => (
                      <Button
                        key={status}
                        type="button"
                        variant={
                          (watch("status") || LISTING_STATUS.AVAILABLE) === status
                            ? "default"
                            : "outline"
                        }
                        className="rounded-xl"
                        onClick={() => setValue("status", status)}
                      >
                        {LISTING_STATUS_LABELS[status]}
                      </Button>
                    ))}
                  </div>
                  <input type="hidden" {...register("status")} />
                </div>

                <div className="flex gap-2">
                  {editingListing && (
                    <Button
                      type="button"
                      variant="outline"
                      className="flex-1 rounded-xl"
                      onClick={() => {
                        setEditingListing(null);
                        reset();
                      }}
                    >
                      Cancel
                    </Button>
                  )}
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex-1 rounded-xl"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        Saving…
                      </>
                    ) : editingListing ? (
                      "Update"
                    ) : (
                      "Add Fish"
                    )}
                  </Button>
                </div>
              </form>
            </section>
          </div>

          <DrawerFooter>
            <DrawerClose asChild>
              <Button variant="outline" className="h-11 w-full rounded-xl">
                <X className="h-4 w-4" aria-hidden="true" />
                Done
              </Button>
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>

      <Drawer open={!!deleteTarget} onOpenChange={() => setDeleteTarget(null)}>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Delete Listing?</DrawerTitle>
            <p className="text-sm text-muted-foreground">
              This fish will no longer appear for buyers on the map.
            </p>
          </DrawerHeader>
          <DrawerFooter>
            <Button
              variant="outline"
              className="rounded-xl"
              onClick={() => setDeleteTarget(null)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              className="rounded-xl"
              onClick={confirmDelete}
            >
              Delete
            </Button>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </>
  );
}
