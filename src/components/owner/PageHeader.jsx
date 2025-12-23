"use client";

import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PageHeader({ title, description, actionLabel, onAction }) {
  return (
    <div className="border-b border-slate-200 bg-white px-4 py-3">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <h1 className="text-xl font-bold text-slate-900">{title}</h1>
          {description && (
            <p className="mt-0.5 text-xs text-slate-500">{description}</p>
          )}
        </div>
        {actionLabel && (
          <Button size="sm" onClick={onAction} className="ml-3">
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">{actionLabel}</span>
          </Button>
        )}
      </div>
    </div>
  );
}
