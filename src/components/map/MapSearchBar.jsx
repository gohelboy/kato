"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EmptyState } from "@/components/shared/EmptyState";
import { cn } from "@/lib/utils";
import { Search, X } from "lucide-react";
import { useCallback } from "react";

export function MapSearchBar({
  query,
  onQueryChange,
  onClear,
  resultCount,
  totalCount,
  className,
  embedded = false,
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
      <div className="flex items-center gap-2 rounded-2xl border border-border/80 bg-background/95 p-2 shadow-lg backdrop-blur-md">
        <div className="relative min-w-0 flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            type="text"
            inputMode="search"
            enterKeyHint="search"
            autoComplete="off"
            spellCheck={false}
            placeholder="Search fish, kato, owner…"
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            className="h-10 border-0 bg-transparent pl-9 pr-1 shadow-none focus-visible:ring-0 [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
            aria-label="Search katos and fish"
          />
        </div>

        {hasQuery && (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={handleClear}
            aria-label="Clear search"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </Button>
        )}
      </div>

      {showLoadingResults && (
        <p className="mt-2 text-center text-xs text-muted-foreground">
          Searching…
        </p>
      )}

      {hasQuery && !showNoResults && !showLoadingResults && (
        <p className="mt-2 text-center text-xs text-muted-foreground">
          {resultCount} of {totalCount} kato{totalCount === 1 ? "" : "s"}
        </p>
      )}

      {showNoResults && (
        embedded ? (
          <p className="mt-2 rounded-xl border border-dashed border-border bg-muted/40 px-3 py-2 text-center text-xs text-muted-foreground">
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
