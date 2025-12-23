"use client";

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { User, Phone, MapPin, X } from "lucide-react";

/**
 * Drawer component for displaying kato details
 */
export function KatoDrawer({ open, onOpenChange, kato }) {
  if (!kato) return null;

  return (
    <Drawer open={open} onOpenChange={onOpenChange}>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>{kato.katoName}</DrawerTitle>
          <DrawerDescription>Kato Details</DrawerDescription>
        </DrawerHeader>
        <div className="px-4 pb-4 space-y-4">
          <div className="flex items-start gap-3">
            <User className="h-5 w-5 text-slate-400 mt-0.5 shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-500">Owner</p>
              <p className="text-base text-slate-900 mt-1">{kato.ownerName}</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone className="h-5 w-5 text-slate-400 mt-0.5 shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-500">
                Contact Number
              </p>
              <p className="text-base text-slate-900 mt-1">
                {kato.contactNumber}
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <MapPin className="h-5 w-5 text-slate-400 mt-0.5 shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-500">Location</p>
              <p className="text-sm text-slate-600 mt-1">
                Latitude: {parseFloat(kato.latitude).toFixed(6)}
                <br />
                Longitude: {parseFloat(kato.longitude).toFixed(6)}
              </p>
            </div>
          </div>
        </div>
        <DrawerFooter>
          <DrawerClose asChild>
            <Button variant="outline" className="gap-2">
              <X className="h-4 w-4" />
              Close
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
