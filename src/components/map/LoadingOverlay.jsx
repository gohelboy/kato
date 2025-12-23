"use client";

/**
 * Loading overlay component for map
 */
export function LoadingOverlay({ isLoading }) {
  if (!isLoading) return null;

  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-slate-100/95 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-3">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-slate-900"></div>
        <p className="text-sm font-medium text-slate-700">Loading map...</p>
      </div>
    </div>
  );
}
