"use client";

import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export function MobileHeader({ onMenuClick }) {
  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 lg:hidden">
      <Button
        variant="ghost"
        size="icon"
        onClick={onMenuClick}
        aria-label="Open menu"
      >
        <Menu className="h-6 w-6" />
      </Button>
      <h1 className="text-lg font-semibold text-slate-900">Owner Portal</h1>
      <div className="h-8 w-8 rounded-full bg-slate-300"></div>
    </header>
  );
}
