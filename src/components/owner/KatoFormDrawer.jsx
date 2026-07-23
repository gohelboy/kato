"use client";

import { LocationPicker } from "@/components/map/LocationPicker";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, MapPin, Pencil, Plus, X } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

export function KatoFormDrawer({
  open,
  onOpenChange,
  editingKato,
  onSuccess,
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
    watch,
  } = useForm({
    defaultValues: {
      katoName: "",
      ownerName: "",
      contactNumber: "",
      latitude: "",
      longitude: "",
      isOpen: true,
    },
  });

  const latitude = watch("latitude");
  const longitude = watch("longitude");
  const isOpen = watch("isOpen");

  useEffect(() => {
    if (!open) return;

    if (editingKato) {
      setValue("katoName", editingKato.katoName);
      setValue("ownerName", editingKato.ownerName);
      setValue("contactNumber", editingKato.contactNumber);
      setValue("latitude", editingKato.latitude.toString());
      setValue("longitude", editingKato.longitude.toString());
      setValue("isOpen", editingKato.isOpen !== false);
    } else {
      reset();
    }
  }, [open, editingKato, reset, setValue]);

  const handleLocationChange = (lat, lng) => {
    setValue("latitude", lat.toFixed(6), { shouldValidate: true });
    setValue("longitude", lng.toFixed(6), { shouldValidate: true });
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported on this device");
      return;
    }

    toast.loading("Getting your location…", { id: "geo" });
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setValue("latitude", position.coords.latitude.toFixed(6), {
          shouldValidate: true,
        });
        setValue("longitude", position.coords.longitude.toFixed(6), {
          shouldValidate: true,
        });
        toast.success("Location updated", { id: "geo" });
      },
      () => {
        toast.error("Allow location access to use GPS", { id: "geo" });
      }
    );
  };

  const onSubmit = async (data) => {
    try {
      const { createKato, updateKato } = await import("@/lib/api/kato");

      const katoData = {
        katoName: data.katoName.trim(),
        ownerName: data.ownerName.trim(),
        contactNumber: data.contactNumber.trim(),
        latitude: parseFloat(data.latitude),
        longitude: parseFloat(data.longitude),
        ...(editingKato ? { isOpen: Boolean(data.isOpen) } : {}),
      };

      const result = editingKato
        ? await updateKato(editingKato.id, katoData)
        : await createKato(katoData);

      if (result.success) {
        toast.success(
          editingKato ? "Kato updated successfully" : "Kato created successfully"
        );
        reset();
        onSuccess?.();
      } else {
        toast.error(
          result.error?.message ||
            result.error ||
            `Failed to ${editingKato ? "update" : "create"} kato`
        );
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error("Something went wrong. Please try again.");
    }
  };

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent className="max-h-[92dvh]">
        <DrawerHeader className="border-b border-border">
          <DrawerTitle>
            {editingKato ? "Edit Kato" : "Add New Kato"}
          </DrawerTitle>
          <DrawerDescription>
            {editingKato
              ? "Update your market details and pin location"
              : "Register your fish market so buyers can find you"}
          </DrawerDescription>
        </DrawerHeader>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-1 flex-col overflow-hidden"
        >
          <div className="flex-1 space-y-5 overflow-y-auto overscroll-contain px-5 py-4">
            <section className="space-y-4 rounded-2xl border border-border bg-muted/40 p-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Business Info
              </h3>

              <div className="space-y-2">
                <Label htmlFor="katoName">Kato Name</Label>
                <Input
                  id="katoName"
                  name="katoName"
                  autoComplete="organization"
                  placeholder="e.g. JAY BEE FOOD…"
                  {...register("katoName", {
                    required: "Kato name is required",
                  })}
                />
                {errors.katoName && (
                  <p className="text-xs text-destructive" role="alert">
                    {errors.katoName.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="ownerName">Owner Name</Label>
                <Input
                  id="ownerName"
                  name="ownerName"
                  autoComplete="name"
                  placeholder="Your full name…"
                  {...register("ownerName", {
                    required: "Owner name is required",
                  })}
                />
                {errors.ownerName && (
                  <p className="text-xs text-destructive" role="alert">
                    {errors.ownerName.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="contactNumber">Phone Number</Label>
                <Input
                  id="contactNumber"
                  name="contactNumber"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  spellCheck={false}
                  placeholder="10-digit mobile…"
                  {...register("contactNumber", {
                    required: "Phone number is required",
                    minLength: {
                      value: 10,
                      message: "Enter at least 10 digits",
                    },
                    pattern: {
                      value: /^[0-9+\-\s()]+$/,
                      message: "Enter a valid phone number",
                    },
                  })}
                />
                <p className="text-xs text-muted-foreground">
                  Buyers see a Call button — your number stays hidden until they
                  tap
                </p>
                {errors.contactNumber && (
                  <p className="text-xs text-destructive" role="alert">
                    {errors.contactNumber.message}
                  </p>
                )}
              </div>
            </section>

            <section className="space-y-3 rounded-2xl border border-border bg-muted/40 p-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Pin Location
                </h3>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={getCurrentLocation}
                  className="rounded-lg bg-card"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  Use GPS
                </Button>
              </div>

              <LocationPicker
                key={editingKato?.id ?? "new-kato"}
                latitude={latitude}
                longitude={longitude}
                onLocationChange={handleLocationChange}
                isActive={open}
              />

              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1.5">
                  <Label htmlFor="latitude" className="text-xs text-muted-foreground">
                    Latitude
                  </Label>
                  <Input
                    id="latitude"
                    name="latitude"
                    type="number"
                    inputMode="decimal"
                    step="any"
                    placeholder="22.4299…"
                    className="tabular-nums"
                    {...register("latitude", {
                      required: "Latitude is required",
                      validate: (value) => {
                        const num = parseFloat(value);
                        if (Number.isNaN(num)) return "Must be a number";
                        if (num < -90 || num > 90) return "Between -90 and 90";
                        return true;
                      },
                    })}
                  />
                  {errors.latitude && (
                    <p className="text-xs text-destructive" role="alert">
                      {errors.latitude.message}
                    </p>
                  )}
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="longitude" className="text-xs text-muted-foreground">
                    Longitude
                  </Label>
                  <Input
                    id="longitude"
                    name="longitude"
                    type="number"
                    inputMode="decimal"
                    step="any"
                    placeholder="70.0821…"
                    className="tabular-nums"
                    {...register("longitude", {
                      required: "Longitude is required",
                      validate: (value) => {
                        const num = parseFloat(value);
                        if (Number.isNaN(num)) return "Must be a number";
                        if (num < -180 || num > 180)
                          return "Between -180 and 180";
                        return true;
                      },
                    })}
                  />
                  {errors.longitude && (
                    <p className="text-xs text-destructive" role="alert">
                      {errors.longitude.message}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {editingKato && (
              <section className="space-y-3 rounded-2xl border border-border bg-muted/40 p-4">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Today&apos;s status
                </h3>
                <p className="text-sm text-muted-foreground">
                  Let buyers know if you&apos;re selling fish today.
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { value: true, label: "Open today" },
                    { value: false, label: "Closed today" },
                  ].map(({ value, label }) => (
                    <Button
                      key={label}
                      type="button"
                      variant={isOpen === value ? "default" : "outline"}
                      className="rounded-xl"
                      onClick={() => setValue("isOpen", value)}
                    >
                      {label}
                    </Button>
                  ))}
                </div>
                <input type="hidden" {...register("isOpen")} />
              </section>
            )}
          </div>

          <DrawerFooter>
            <div className="flex w-full gap-2">
              <DrawerClose asChild>
                <Button
                  type="button"
                  variant="outline"
                  disabled={isSubmitting}
                  className="h-11 flex-1 rounded-xl"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  Cancel
                </Button>
              </DrawerClose>
              <Button
                type="submit"
                disabled={isSubmitting}
                className="h-11 flex-1 rounded-xl"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    Saving…
                  </>
                ) : editingKato ? (
                  <>
                    <Pencil className="h-4 w-4" aria-hidden="true" />
                    Update
                  </>
                ) : (
                  <>
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    Create
                  </>
                )}
              </Button>
            </div>
          </DrawerFooter>
        </form>
      </DrawerContent>
    </Drawer>
  );
}
