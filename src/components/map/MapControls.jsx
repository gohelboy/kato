"use client";

import { Logo } from "@/components/shared/Logo";
import { cn } from "@/lib/utils";
import { Layers, Map as MapIcon, Satellite, Store } from "lucide-react";
import Link from "next/link";

function FloatingButton({ className, children, ...props }) {
  return (
    <button
      type="button"
      className={cn(
        "glass-panel flex min-h-11 items-center justify-center rounded-2xl px-4 text-sm font-semibold text-foreground transition-[transform,background-color] active:scale-95",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function MapControlsDesktop({ baseLayer, onLayerChange }) {
  return (
    <div className="absolute right-4 top-4 z-10 flex flex-col gap-2">
      <Link
        href="/owner/dashboard"
        className="glass-panel flex min-h-11 items-center gap-2 rounded-2xl px-4 text-sm font-semibold text-foreground transition-[transform,background-color] hover:bg-card active:scale-95"
        aria-label="Open owner dashboard"
      >
        <Store className="h-4 w-4" aria-hidden="true" />
        Owner
      </Link>

      <div className="glass-panel flex gap-1 rounded-2xl p-1">
        <FloatingButton
          onClick={() => onLayerChange("satellite")}
          className={cn(
            "min-h-10 rounded-xl border-0 bg-transparent px-3 shadow-none",
            baseLayer === "satellite" && "bg-primary text-primary-foreground"
          )}
          aria-pressed={baseLayer === "satellite"}
        >
          <Satellite className="h-4 w-4" aria-hidden="true" />
          Satellite
        </FloatingButton>
        <FloatingButton
          onClick={() => onLayerChange("street")}
          className={cn(
            "min-h-10 rounded-xl border-0 bg-transparent px-3 shadow-none",
            baseLayer === "street" && "bg-primary text-primary-foreground"
          )}
          aria-pressed={baseLayer === "street"}
        >
          <MapIcon className="h-4 w-4" aria-hidden="true" />
          Street
        </FloatingButton>
      </div>
    </div>
  );
}

export function MapControlsMobile({
  baseLayer,
  onLayerChange,
  showBottomSheet,
  onToggleBottomSheet,
}) {
  return (
    <>
      <div className="absolute right-4 top-4 z-10 flex flex-col gap-2 safe-area-inset">
        <Link
          href="/owner/dashboard"
          className="glass-panel flex h-12 w-12 items-center justify-center rounded-2xl active:scale-95"
          aria-label="Open owner dashboard"
        >
          <Store className="h-5 w-5 text-primary" aria-hidden="true" />
        </Link>

        <button
          type="button"
          onClick={onToggleBottomSheet}
          className="glass-panel flex h-12 w-12 items-center justify-center rounded-2xl active:scale-95"
          aria-label="Change map style"
          aria-expanded={showBottomSheet}
        >
          <Layers className="h-5 w-5 text-primary" aria-hidden="true" />
        </button>
      </div>

      {showBottomSheet && (
        <button
          type="button"
          className="fixed inset-0 z-10 bg-black/20 backdrop-blur-[1px]"
          onClick={onToggleBottomSheet}
          aria-label="Close map style menu"
        />
      )}

      <div
        className={cn(
          "absolute bottom-0 left-0 right-0 z-20 rounded-t-2xl border-t border-border bg-card shadow-2xl transition-transform duration-300 ease-out safe-area-bottom",
          showBottomSheet ? "translate-y-0" : "translate-y-full pointer-events-none"
        )}
        role="dialog"
        aria-hidden={!showBottomSheet}
      >
        <div className="px-5 pb-5 pt-2">
          <div className="mb-4 flex items-center gap-2">
            <Logo size="sm" />
            <h3 className="text-base font-bold">Map Style</h3>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: "satellite", label: "Satellite", icon: Satellite },
              { id: "street", label: "Street", icon: MapIcon },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => {
                  onLayerChange(id);
                  onToggleBottomSheet();
                }}
                className={cn(
                  "flex min-h-14 flex-col items-center justify-center gap-1 rounded-xl border text-sm font-semibold transition-colors active:scale-[0.98]",
                  baseLayer === id
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-muted/50 text-foreground"
                )}
                aria-pressed={baseLayer === id}
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                {label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
