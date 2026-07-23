"use client";

import { AppShell } from "@/components/shared/AppShell";
import OLmap from "@/components/OLmap";
import { PageSpinner } from "@/components/shared/PageSpinner";
import { Suspense } from "react";

function MapPageContent() {
  return (
    <AppShell fullBleed compact hideHeader>
      <OLmap />
    </AppShell>
  );
}

export default function Home() {
  return (
    <Suspense fallback={<PageSpinner label="Loading map…" className="h-dvh" />}>
      <MapPageContent />
    </Suspense>
  );
}
