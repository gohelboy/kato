"use client";

import { EmptyState } from "@/components/shared/EmptyState";
import { PageSpinner } from "@/components/shared/PageSpinner";
import { FishListingDrawer } from "@/components/owner/FishListingDrawer";
import { KatoCard } from "@/components/owner/KatoCard";
import { KatoFormDrawer } from "@/components/owner/KatoFormDrawer";
import { Button } from "@/components/ui/button";
import { MapPin, Plus, Store } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useState } from "react";

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [katos, setKatos] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingKato, setEditingKato] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [listingDrawerOpen, setListingDrawerOpen] = useState(false);
  const [listingKato, setListingKato] = useState(null);

  const fetchKatos = useCallback(async () => {
    try {
      setIsLoading(true);
      const { fetchKatos: fetchKatosAPI } = await import("@/lib/api/kato");
      const result = await fetchKatosAPI();

      if (result.success) {
        setKatos(result.data?.data || []);
      } else {
        setKatos([]);
      }
    } catch (error) {
      console.error("Error fetching Katos:", error);
      setKatos([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchKatos();
  }, [fetchKatos]);

  useEffect(() => {
    if (searchParams.get("create") === "true") {
      setEditingKato(null);
      setDrawerOpen(true);
      router.replace("/owner/dashboard", { scroll: false });
    }
  }, [searchParams, router]);

  const handleEdit = (kato) => {
    setEditingKato(kato);
    setDrawerOpen(true);
  };

  const handleCreateNew = () => {
    setEditingKato(null);
    setDrawerOpen(true);
  };

  const handleManageListings = (kato) => {
    setListingKato(kato);
    setListingDrawerOpen(true);
  };

  const handleFormSuccess = async () => {
    await fetchKatos();
    setDrawerOpen(false);
    setEditingKato(null);
  };

  if (isLoading) {
    return <PageSpinner label="Loading your katos…" fullScreen />;
  }

  return (
    <div className="relative px-4 pb-[var(--fab-offset)] pt-4">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Your Katos
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage locations and fish listings for buyers on the map
        </p>
      </div>

      {katos.length === 0 ? (
        <EmptyState
          icon={Store}
          title="No kato yet"
          description="Register your fish market location so buyers can find you on the map."
          actionLabel="Add Your First Kato"
          onAction={handleCreateNew}
        />
      ) : (
        <div className="space-y-3">
          {katos.map((kato) => (
            <KatoCard
              key={kato.id}
              kato={kato}
              onEdit={handleEdit}
              onManageFish={handleManageListings}
            />
          ))}
        </div>
      )}

      {katos.length > 0 && (
        <Button
          onClick={handleCreateNew}
          size="icon-lg"
          className="fixed bottom-[var(--fab-offset)] right-4 z-40 h-14 w-14 rounded-2xl shadow-xl"
          aria-label="Add new kato"
        >
          <Plus className="h-6 w-6" aria-hidden="true" />
        </Button>
      )}

      <KatoFormDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        editingKato={editingKato}
        onSuccess={handleFormSuccess}
      />

      <FishListingDrawer
        kato={listingKato}
        open={listingDrawerOpen}
        onOpenChange={(open) => {
          setListingDrawerOpen(open);
          if (!open) setListingKato(null);
        }}
      />
    </div>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={<PageSpinner label="Loading…" fullScreen />}>
      <DashboardContent />
    </Suspense>
  );
}
