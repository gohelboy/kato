"use client";

import { LogoWithText } from "@/components/shared/Logo";
import { APP_NAV_ITEMS, getActiveNavId } from "@/lib/constants/navigation";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

function BottomNav({ compact = false }) {
  const pathname = usePathname();
  const activeId = getActiveNavId(pathname);

  return (
    <nav
      className="shrink-0 border-t border-border bg-card/95 backdrop-blur-xl pb-[env(safe-area-inset-bottom)]"
      aria-label="Main navigation"
    >
      <div
        className={cn(
          "mx-auto flex max-w-lg items-stretch justify-around px-1",
          compact ? "h-[var(--nav-height-compact)]" : "h-[var(--nav-height)]"
        )}
      >
        {APP_NAV_ITEMS.map((item) => {
          const isActive = item.id === activeId;
          const Icon = item.icon;

          return (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "relative flex flex-1 flex-col items-center justify-center rounded-lg transition-colors",
                compact ? "gap-0 py-1" : "gap-0.5 px-2 py-1.5",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {isActive && (
                <span
                  className={cn(
                    "absolute rounded-full bg-primary",
                    compact
                      ? "inset-x-4 top-0.5 h-0.5"
                      : "inset-x-3 top-1 h-0.5"
                  )}
                />
              )}
              <Icon
                className={cn(compact ? "h-5 w-5" : "h-5 w-5", isActive && "scale-105")}
                aria-hidden="true"
              />
              <span
                className={cn(
                  "font-medium",
                  compact ? "sr-only" : "max-md:sr-only md:text-xs"
                )}
              >
                {item.name}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export function AppShell({
  subtitle = "Fish Market Map",
  headerAction = null,
  children,
  fullBleed = false,
  compact = false,
  hideHeader = false,
  className,
}) {
  return (
    <div className={cn("flex h-dvh flex-col overflow-hidden bg-background", className)}>
      {!hideHeader && (
        <header className="shrink-0 border-b border-border bg-card/95 backdrop-blur-xl pt-[env(safe-area-inset-top)]">
          <div
            className={cn(
              "mx-auto flex max-w-lg items-center justify-between gap-2 px-3",
              compact ? "h-[var(--header-height-compact)]" : "h-[var(--header-height)] px-4"
            )}
          >
            <Link href="/" className="min-w-0 rounded-lg outline-offset-2">
              <LogoWithText subtitle={subtitle} compact={compact} />
            </Link>
            {headerAction ? (
              <div className="shrink-0">{headerAction}</div>
            ) : compact ? null : (
              <div className="h-10 w-10 shrink-0" aria-hidden="true" />
            )}
          </div>
        </header>
      )}

      <div
        className={cn(
          "flex min-h-0 flex-1 flex-col",
          fullBleed ? "overflow-hidden" : "overflow-y-auto overscroll-contain"
        )}
      >
        {fullBleed ? (
          children
        ) : (
          <div className="mx-auto w-full max-w-lg flex-1">{children}</div>
        )}
      </div>

      <BottomNav compact={compact} />
    </div>
  );
}
