"use client";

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
import { Loader2, MapPin, Pencil, Phone, Plus, User, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

const DashboardPage = () => {
  const [katos, setKatos] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingKato, setEditingKato] = useState(null); // Track which kato is being edited
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
  } = useForm({
    defaultValues: {
      katoName: "",
      ownerName: "",
      contactNumber: "",
      latitude: "",
      longitude: "",
    },
  });

  // Fetch Katos on component mount
  useEffect(() => {
    fetchKatos();
  }, []);

  const fetchKatos = async () => {
    try {
      setIsLoading(true);
      const { fetchKatos: fetchKatosAPI } = await import("@/lib/api/kato");
      const result = await fetchKatosAPI();

      if (result.success) {
        setKatos(result.data?.data || []);
      } else {
        console.error("API returned error:", result.error);
        setKatos([]);
      }
    } catch (error) {
      console.error("Error fetching Katos:", error);
      setKatos([]);
    } finally {
      setIsLoading(false);
    }
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser");
      return;
    }

    setIsGettingLocation(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;
        setValue("latitude", lat.toString());
        setValue("longitude", lng.toString());
        setIsGettingLocation(false);
      },
      (error) => {
        console.error("Error getting location:", error);
        alert("Failed to get your location. Please allow location access.");
        setIsGettingLocation(false);
      }
    );
  };

  const onSubmit = async (data) => {
    try {
      const { createKato, updateKato } = await import("@/lib/api/kato");

      const katoData = {
        katoName: data.katoName,
        ownerName: data.ownerName,
        contactNumber: data.contactNumber,
        latitude:
          typeof data.latitude === "number"
            ? data.latitude
            : parseFloat(data.latitude),
        longitude:
          typeof data.longitude === "number"
            ? data.longitude
            : parseFloat(data.longitude),
      };

      const result = editingKato
        ? await updateKato(editingKato.id, katoData)
        : await createKato(katoData);

      if (result.success) {
        await fetchKatos();
        setDrawerOpen(false);
        setEditingKato(null);
        reset();
      } else {
        alert(
          `Error: ${
            result.error?.message ||
            result.error ||
            `Failed to ${editingKato ? "update" : "create"} Kato`
          }`
        );
      }
    } catch (error) {
      console.error("Error:", error);
      alert(
        `Failed to ${editingKato ? "update" : "create"} Kato. Please try again.`
      );
    }
  };

  const handleEdit = (kato) => {
    setEditingKato(kato);
    // Pre-populate form with kato data
    setValue("katoName", kato.katoName);
    setValue("ownerName", kato.ownerName);
    setValue("contactNumber", kato.contactNumber);
    setValue("latitude", kato.latitude.toString());
    setValue("longitude", kato.longitude.toString());
    setDrawerOpen(true);
  };

  const handleCreateNew = () => {
    setEditingKato(null);
    reset();
    setDrawerOpen(true);
  };

  return (
    <div className="flex h-full flex-col bg-white">
      {isLoading ? (
        <div className="flex flex-col items-center justify-center h-full">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-solid border-primary border-t-transparent" />
          <p className="mt-4 text-sm text-muted-foreground">Loading Katos...</p>
        </div>
      ) : katos.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-full">
          <h2 className="text-2xl font-bold text-center">No Kato Added</h2>
          <p className="text-sm text-center">
            Please add a Kato to get started
          </p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto p-4">
          <div className="space-y-4">
            {katos.map((kato) => (
              <div
                key={kato.id}
                className="rounded-lg border bg-card p-4 shadow-sm"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 space-y-2">
                    <h3 className="text-lg font-semibold">{kato.katoName}</h3>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <User className="h-4 w-4" />
                      <span>{kato.ownerName}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Phone className="h-4 w-4" />
                      <span>{kato.contactNumber}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mt-2">
                      <MapPin className="h-3 w-3" />
                      <span>
                        {kato.latitude.toFixed(6)}, {kato.longitude.toFixed(6)}
                      </span>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleEdit(kato)}
                    className="ml-2 h-8 w-8"
                    aria-label="Edit kato"
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="absolute bottom-20 right-4 z-10">
        <Button
          onClick={handleCreateNew}
          className="h-14 w-14 rounded-full shadow-lg"
          size="icon"
        >
          <Plus className="h-6 w-6" />
        </Button>
      </div>

      <Drawer
        open={drawerOpen}
        onOpenChange={(open) => {
          setDrawerOpen(open);
          if (!open) {
            setEditingKato(null);
            reset();
          }
        }}
      >
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>
              {editingKato ? "Edit Kato" : "Create New Kato"}
            </DrawerTitle>
            <DrawerDescription>
              {editingKato
                ? "Update the Kato information"
                : "Add a new Kato to your site"}
            </DrawerDescription>
          </DrawerHeader>
          <form onSubmit={handleSubmit(onSubmit)} className="px-4">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="katoName" className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  Kato Name
                </Label>
                <Input
                  id="katoName"
                  placeholder="Enter Kato name"
                  {...register("katoName", {
                    required: "Kato name is required",
                    minLength: {
                      value: 1,
                      message: "Kato name must be at least 1 character",
                    },
                  })}
                />
                {errors.katoName && (
                  <p className="text-sm text-destructive">
                    {errors.katoName.message}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label htmlFor="ownerName" className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Owner Name
                </Label>
                <Input
                  id="ownerName"
                  placeholder="Enter owner name"
                  {...register("ownerName", {
                    required: "Owner name is required",
                    minLength: {
                      value: 1,
                      message: "Owner name must be at least 1 character",
                    },
                  })}
                />
                {errors.ownerName && (
                  <p className="text-sm text-destructive">
                    {errors.ownerName.message}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <Label
                  htmlFor="contactNumber"
                  className="flex items-center gap-2"
                >
                  <Phone className="h-4 w-4" />
                  Contact Number
                </Label>
                <Input
                  id="contactNumber"
                  type="tel"
                  placeholder="Enter contact number"
                  {...register("contactNumber", {
                    required: "Contact number is required",
                    minLength: {
                      value: 10,
                      message: "Contact number must be at least 10 digits",
                    },
                    pattern: {
                      value: /^[0-9+\-\s()]+$/,
                      message: "Please enter a valid contact number",
                    },
                  })}
                />
                {errors.contactNumber && (
                  <p className="text-sm text-destructive">
                    {errors.contactNumber.message}
                  </p>
                )}
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="latitude">
                    Location (Latitude / Longitude)
                  </Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={getCurrentLocation}
                    disabled={isGettingLocation}
                    className="gap-2"
                  >
                    {isGettingLocation ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Getting...
                      </>
                    ) : (
                      <>
                        <MapPin className="h-4 w-4" />
                        Get Current
                      </>
                    )}
                  </Button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <Input
                      id="latitude"
                      type="number"
                      step="any"
                      placeholder="Latitude"
                      {...register("latitude", {
                        required: "Latitude is required",
                        validate: (value) => {
                          const num = parseFloat(value);
                          if (isNaN(num)) return "Latitude must be a number";
                          if (num < -90 || num > 90)
                            return "Latitude must be between -90 and 90";
                          return true;
                        },
                      })}
                    />
                    {errors.latitude && (
                      <p className="text-xs text-destructive mt-1">
                        {errors.latitude.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <Input
                      id="longitude"
                      type="number"
                      step="any"
                      placeholder="Longitude"
                      {...register("longitude", {
                        required: "Longitude is required",
                        validate: (value) => {
                          const num = parseFloat(value);
                          if (isNaN(num)) return "Longitude must be a number";
                          if (num < -180 || num > 180)
                            return "Longitude must be between -180 and 180";
                          return true;
                        },
                      })}
                    />
                    {errors.longitude && (
                      <p className="text-xs text-destructive mt-1">
                        {errors.longitude.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <DrawerFooter>
              <div className="flex justify-between gap-2">
                <DrawerClose asChild>
                  <Button
                    variant="outline"
                    disabled={isSubmitting}
                    className="gap-2"
                  >
                    <X className="h-4 w-4" />
                    Cancel
                  </Button>
                </DrawerClose>
                <Button type="submit" disabled={isSubmitting} className="gap-2">
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      {editingKato ? "Updating..." : "Creating..."}
                    </>
                  ) : editingKato ? (
                    <>
                      <Pencil className="h-4 w-4" />
                      Update Kato
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" />
                      Create Kato
                    </>
                  )}
                </Button>
              </div>
            </DrawerFooter>
          </form>
        </DrawerContent>
      </Drawer>
    </div>
  );
};

export default DashboardPage;
