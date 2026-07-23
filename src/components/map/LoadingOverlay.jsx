"use client";

import { LogoWithText } from "@/components/shared/Logo";
import { Loader2 } from "lucide-react";

export function LoadingOverlay({ isLoading }) {
  if (!isLoading) return null;

  return (
    <div
      className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-background/80 backdrop-blur-sm"
      role="status"
      aria-live="polite"
      aria-label="Loading map"
    >
      <div className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-card px-8 py-6 shadow-lg">
        <LogoWithText subtitle="Loading map…" />
        <Loader2 className="h-6 w-6 animate-spin text-primary" aria-hidden="true" />
      </div>
    </div>
  );
}
