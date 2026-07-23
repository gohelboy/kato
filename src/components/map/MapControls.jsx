"use client";

import { cn } from "@/lib/utils";
import { Layers, Map as MapIcon, Satellite } from "lucide-react";

function LayerToggleButton({ active, onClick, children, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      aria-label={label}
      className={cn(
        "flex min-h-9 items-center justify-center gap-1.5 rounded-xl px-3 text-xs font-semibold transition-colors active:scale-[0.98]",
        active
          ? "bg-primary text-primary-foreground"
          : "bg-muted/60 text-foreground hover:bg-muted"
      )}
    >
      {children}
    </button>
  );
}

export function MapLayerToggle({ baseLayer, onLayerChange, className }) {
  return (
    <div className={cn("flex gap-1 rounded-xl border border-border/80 bg-background/95 p-1 shadow-sm", className)}>
      <LayerToggleButton
        active={baseLayer === "satellite"}
        onClick={() => onLayerChange("satellite")}
        label="Satellite view"
      >
        <Satellite className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">Satellite</span>
      </LayerToggleButton>
      <LayerToggleButton
        active={baseLayer === "street"}
        onClick={() => onLayerChange("street")}
        label="Street view"
      >
        <MapIcon className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">Street</span>
      </LayerToggleButton>
    </div>
  );
}

export function MapLayerFab({ onClick, className }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "glass-panel flex h-11 w-11 items-center justify-center rounded-2xl shadow-lg transition-transform active:scale-95",
        className
      )}
      aria-label="Change map style"
    >
      <Layers className="h-5 w-5 text-primary" aria-hidden="true" />
    </button>
  );
}

export function MapStyleSheet({
  baseLayer,
  onLayerChange,
  open,
  onClose,
}) {
  if (!open) return null;

  return (
    <>
      <button
        type="button"
        className="fixed inset-0 z-30 bg-black/25 backdrop-blur-[1px]"
        onClick={onClose}
        aria-label="Close map style menu"
      />
      <div
        className="fixed inset-x-0 bottom-[var(--nav-height)] z-40 rounded-t-2xl border-t border-border bg-card shadow-2xl safe-area-bottom"
        role="dialog"
        aria-label="Map style"
      >
        <div className="mx-auto max-w-lg px-5 pb-5 pt-3">
          <h3 className="mb-3 text-base font-bold">Map style</h3>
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
                  onClose();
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
