"use client";

import { LogoWithText } from "@/components/shared/Logo";
import { APP_NAV_ITEMS, getActiveNavId } from "@/lib/constants/navigation";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";

function BottomNav() {
  const pathname = usePathname();
  const activeId = getActiveNavId(pathname);

  return (
    <nav
      className="shrink-0 border-t border-border bg-card/95 backdrop-blur-xl safe-area-bottom"
      aria-label="Main navigation"
    >
      <div className="mx-auto flex h-[var(--nav-height)] max-w-lg items-stretch justify-around px-2">
        {APP_NAV_ITEMS.map((item) => {
          const isActive = item.id === activeId;
          const Icon = item.icon;

          return (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "relative flex flex-1 flex-col items-center justify-center gap-0.5 rounded-xl px-2 py-1.5 text-xs font-medium transition-colors",
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {isActive && (
                <span className="absolute inset-x-3 top-1 h-0.5 rounded-full bg-primary" />
              )}
              <Icon
                className={cn("h-5 w-5", isActive && "scale-105")}
                aria-hidden="true"
              />
              <span>{item.name}</span>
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
  className,
}) {
  return (
    <div className={cn("flex h-dvh flex-col overflow-hidden bg-background", className)}>
      <header className="shrink-0 border-b border-border bg-card/95 backdrop-blur-xl safe-area-inset">
        <div className="mx-auto flex h-[var(--header-height)] max-w-lg items-center justify-between gap-3 px-4">
          <Link href="/" className="min-w-0 rounded-lg outline-offset-2">
            <LogoWithText subtitle={subtitle} />
          </Link>
          {headerAction ? (
            <div className="shrink-0">{headerAction}</div>
          ) : (
            <div className="h-10 w-10 shrink-0" aria-hidden="true" />
          )}
        </div>
      </header>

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

      <BottomNav />
    </div>
  );
}
