"use client";

import { EmptyState } from "@/components/shared/EmptyState";
import { FlowSteps } from "@/components/shared/FlowSteps";
import { PageSpinner } from "@/components/shared/PageSpinner";
import { FishListingDrawer } from "@/components/owner/FishListingDrawer";
import { KatoCard } from "@/components/owner/KatoCard";
import { KatoFormDrawer } from "@/components/owner/KatoFormDrawer";
import { Store } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [katos, setKatos] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingKato, setEditingKato] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [listingDrawerOpen, setListingDrawerOpen] = useState(false);
  const [listingKato, setListingKato] = useState(null);
  const [listingCounts, setListingCounts] = useState({});
  const [togglingOpenId, setTogglingOpenId] = useState(null);

  const fetchKatos = useCallback(async () => {
    try {
      setIsLoading(true);
      const { fetchKatos: fetchKatosAPI } = await import("@/lib/api/kato");
      const result = await fetchKatosAPI({ includeListings: true });

      if (result.success) {
        const data = result.data?.data || [];
        setKatos(data);
        const counts = data.reduce((acc, kato) => {
          acc[kato.id] = kato.listings?.length ?? 0;
          return acc;
        }, {});
        setListingCounts(counts);
      } else {
        setKatos([]);
        setListingCounts({});
      }
    } catch (error) {
      console.error("Error fetching Katos:", error);
      setKatos([]);
      setListingCounts({});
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

  const handleToggleOpen = async (kato) => {
    const nextIsOpen = kato.isOpen === false;
    setTogglingOpenId(kato.id);

    try {
      const { updateKato } = await import("@/lib/api/kato");
      const result = await updateKato(kato.id, { isOpen: nextIsOpen });

      if (result.success) {
        toast.success(nextIsOpen ? "Kato is now open" : "Kato marked as closed");
        await fetchKatos();
      } else {
        toast.error(result.error || "Failed to update status");
      }
    } catch (error) {
      console.error("Error toggling open status:", error);
      toast.error("Something went wrong. Please try again.");
    } finally {
      setTogglingOpenId(null);
    }
  };

  const handleFormSuccess = async () => {
    await fetchKatos();
    setDrawerOpen(false);
    setEditingKato(null);
  };

  const hasKatos = katos.length > 0;
  const hasAnyListings = useMemo(
    () => Object.values(listingCounts).some((count) => count > 0),
    [listingCounts]
  );

  const flowSteps = useMemo(
    () => [
      {
        label: "Add your kato",
        description: "Pin your market on the map",
        complete: hasKatos,
        current: !hasKatos,
      },
      {
        label: "List today's fish",
        description: "Set names and prices per kg",
        complete: hasAnyListings,
        current: hasKatos && !hasAnyListings,
      },
      {
        label: "Share with buyers",
        description: "Send your kato link out",
        complete: false,
        current: hasKatos && hasAnyListings,
      },
    ],
    [hasKatos, hasAnyListings]
  );

  if (isLoading) {
    return <PageSpinner label="Loading your katos…" fullScreen />;
  }

  return (
    <div className="relative px-4 py-4 pb-nav">
      <div className="mb-5">
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Your Katos
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Set up once, then manage fish and share with buyers from here.
        </p>
      </div>

      <FlowSteps steps={flowSteps} className="mb-6" />

      {katos.length === 0 ? (
        <EmptyState
          icon={Store}
          title="No kato yet"
          description="Add your fish market location. Buyers will find you on the Map tab."
          actionLabel="Add your first kato"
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
              onToggleOpen={handleToggleOpen}
              isTogglingOpen={togglingOpenId === kato.id}
            />
          ))}
        </div>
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
          if (!open) {
            setListingKato(null);
            fetchKatos();
          }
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
