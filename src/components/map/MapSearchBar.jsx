"use client";

import { Logo } from "@/components/shared/Logo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/shared/EmptyState";
import { cn } from "@/lib/utils";
import { Search, X } from "lucide-react";
import Link from "next/link";
import { useCallback } from "react";

export function MapSearchBar({
  query,
  onQueryChange,
  onClear,
  resultCount,
  totalCount,
  className,
  embedded = false,
  compact = false,
  showBrand = false,
  isLoading = false,
}) {
  const hasQuery = Boolean(query.trim());
  const showNoResults =
    hasQuery &&
    !isLoading &&
    resultCount === 0 &&
    typeof totalCount === "number" &&
    totalCount > 0;
  const showLoadingResults = hasQuery && isLoading;

  const handleClear = useCallback(() => {
    onClear?.();
  }, [onClear]);

  const searchContent = (
    <>
      <div
        className={cn(
          "flex items-center gap-1.5 border border-border/80 bg-background/95 shadow-md backdrop-blur-md",
          compact
            ? "rounded-xl p-1"
            : "rounded-2xl p-2 shadow-lg"
        )}
      >
        {showBrand && (
          <Link
            href="/"
            className="flex shrink-0 items-center gap-1.5 rounded-lg pl-0.5 outline-offset-2"
            aria-label="Kato home"
          >
            <Logo size="sm" className="rounded-lg" />
            <span className="hidden font-bold tracking-tight text-foreground min-[380px]:inline text-sm">
              Kato
            </span>
          </Link>
        )}

        {showBrand && (
          <div className="h-6 w-px shrink-0 bg-border/80" aria-hidden="true" />
        )}

        <div className="relative min-w-0 flex-1">
          <Search
            className={cn(
              "pointer-events-none absolute top-1/2 -translate-y-1/2 text-muted-foreground",
              compact ? "left-2.5 h-3.5 w-3.5" : "left-3 h-4 w-4"
            )}
            aria-hidden="true"
          />
          <Input
            type="text"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            spellCheck={false}
            placeholder={compact ? "Search fish, kato…" : "Search fish, kato, owner…"}
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            className={cn(
              "border-0 bg-transparent shadow-none focus-visible:ring-0 [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden",
              compact ? "h-9 pl-8 pr-1 text-sm" : "h-10 pl-9 pr-1"
            )}
            aria-label="Search katos and fish"
          />
        </div>

        {hasQuery && (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={handleClear}
            className={compact ? "h-8 w-8" : undefined}
            aria-label="Clear search"
          >
            <X className={compact ? "h-3.5 w-3.5" : "h-4 w-4"} aria-hidden="true" />
          </Button>
        )}
      </div>

      {showLoadingResults && (
        <p className={cn("text-center text-muted-foreground", compact ? "mt-1 text-[11px]" : "mt-2 text-xs")}>
          Searching…
        </p>
      )}

      {hasQuery && !showNoResults && !showLoadingResults && (
        <p className={cn("text-center text-muted-foreground", compact ? "mt-1 text-[11px]" : "mt-2 text-xs")}>
          {resultCount} of {totalCount} kato{totalCount === 1 ? "" : "s"}
        </p>
      )}

      {showNoResults && (
        embedded ? (
          <p className={cn("rounded-lg border border-dashed border-border bg-muted/40 text-center text-muted-foreground", compact ? "mt-1 px-2 py-1.5 text-[11px]" : "mt-2 rounded-xl px-3 py-2 text-xs")}>
            No katos match.{" "}
            <button
              type="button"
              onClick={handleClear}
              className="font-semibold text-primary underline-offset-2 hover:underline"
            >
              Clear search
            </button>
          </p>
        ) : (
          <EmptyState
            icon={Search}
            title="No katos match your search"
            description="Try a different fish name, kato name, or owner name."
            action={
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="rounded-xl"
                onClick={handleClear}
              >
                Clear search
              </Button>
            }
            className="mt-2 py-8"
          />
        )
      )}
    </>
  );

  if (embedded) {
    return <div className={cn("min-w-0", className)}>{searchContent}</div>;
  }

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-x-0 top-3 z-20 flex flex-col items-center gap-2 px-3 safe-area-top",
        className
      )}
    >
      <div className="pointer-events-auto w-full max-w-md">{searchContent}</div>
    </div>
  );
}
