"use client";

import { Map as MapIcon, Satellite, User } from "lucide-react";
import Link from "next/link";

/**
 * Desktop map controls component
 */
export function MapControlsDesktop({ baseLayer, onLayerChange }) {
  return (
    <>
      <Link
        href="/owner/dashboard"
        className="absolute right-4 top-4 z-10 min-h-[44px] px-4 py-2 rounded-full text-sm font-semibold transition-all flex items-center gap-2 bg-white/90 shadow-lg backdrop-blur-md text-slate-700 hover:bg-slate-100 active:bg-slate-200"
        aria-label="Go to dashboard"
      >
        <User className="h-4 w-4" />
      </Link>
      <div className="absolute right-4 top-20 z-10 flex items-center gap-2 rounded-full bg-white/90 px-2 py-1 shadow-lg backdrop-blur-md">
        <button
          type="button"
          onClick={() => onLayerChange("satellite")}
          className={`min-h-[44px] px-4 py-2 rounded-full text-sm font-semibold transition-all flex items-center gap-2 ${
            baseLayer === "satellite"
              ? "bg-slate-900 text-white shadow-md"
              : "bg-transparent text-slate-700 hover:bg-slate-100 active:bg-slate-200"
          }`}
        >
          <Satellite className="h-4 w-4" />
          Satellite
        </button>
        <button
          type="button"
          onClick={() => onLayerChange("street")}
          className={`min-h-[44px] px-4 py-2 rounded-full text-sm font-semibold transition-all flex items-center gap-2 ${
            baseLayer === "street"
              ? "bg-slate-900 text-white shadow-md"
              : "bg-transparent text-slate-700 hover:bg-slate-100 active:bg-slate-200"
          }`}
        >
          <MapIcon className="h-4 w-4" />
          Street
        </button>
      </div>
    </>
  );
}

/**
 * Mobile map controls component
 */
export function MapControlsMobile({
  baseLayer,
  onLayerChange,
  showBottomSheet,
  onToggleBottomSheet,
}) {
  return (
    <>
      <Link
        href="/owner/dashboard"
        className="absolute right-4 top-4 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 shadow-lg backdrop-blur-md active:scale-95"
        aria-label="Go to dashboard"
      >
        <User className="h-5 w-5 text-slate-900" />
      </Link>
      <button
        type="button"
        onClick={onToggleBottomSheet}
        className="absolute right-4 top-20 z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white/90 shadow-lg backdrop-blur-md active:scale-95"
        aria-label="Toggle map controls"
      >
        <svg
          className={`h-6 w-6 text-slate-900 transition-transform ${
            showBottomSheet ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      <div
        className={`absolute bottom-0 left-0 right-0 z-20 transform rounded-t-3xl bg-white shadow-2xl transition-transform duration-300 ease-out ${
          showBottomSheet ? "translate-y-0" : "translate-y-full"
        }`}
        style={{
          paddingBottom: "max(1rem, env(safe-area-inset-bottom))",
        }}
      >
        <div className="flex justify-center pt-3 pb-2">
          <div className="h-1 w-12 rounded-full bg-slate-300"></div>
        </div>

        <div className="px-4 pb-4">
          <h3 className="mb-4 text-lg font-semibold text-slate-900">
            Map Style
          </h3>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => {
                onLayerChange("satellite");
                onToggleBottomSheet();
              }}
              className={`flex-1 min-h-[56px] rounded-2xl px-4 py-3 text-base font-semibold transition-all active:scale-95 flex items-center justify-center gap-2 ${
                baseLayer === "satellite"
                  ? "bg-slate-900 text-white shadow-md"
                  : "bg-slate-100 text-slate-700 active:bg-slate-200"
              }`}
            >
              <Satellite className="h-5 w-5" />
              Satellite
            </button>
            <button
              type="button"
              onClick={() => {
                onLayerChange("street");
                onToggleBottomSheet();
              }}
              className={`flex-1 min-h-[56px] rounded-2xl px-4 py-3 text-base font-semibold transition-all active:scale-95 flex items-center justify-center gap-2 ${
                baseLayer === "street"
                  ? "bg-slate-900 text-white shadow-md"
                  : "bg-slate-100 text-slate-700 active:bg-slate-200"
              }`}
            >
              <MapIcon className="h-5 w-5" />
              Street
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
