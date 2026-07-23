"use client";

import { AppShell } from "@/components/shared/AppShell";
import Link from "next/link";
import { Plus } from "lucide-react";

export default function OwnerLayout({ children }) {
  return (
    <AppShell
      subtitle="Owner portal"
      headerAction={
        <Link
          href="/owner/dashboard?create=true"
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-transform hover:bg-primary/90 active:scale-95"
          aria-label="Add new kato"
        >
          <Plus className="h-5 w-5" aria-hidden="true" />
        </Link>
      }
    >
      {children}
    </AppShell>
  );
}
