"use client";

import { LogoWithText } from "@/components/shared/Logo";
import { cn } from "@/lib/utils";
import { Home, Map, Plus, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { name: "Dashboard", href: "/owner/dashboard", icon: Home },
  { name: "Map", href: "/", icon: Map },
  { name: "Settings", href: "/owner/settings", icon: Settings },
];

export default function OwnerLayout({ children }) {
  const pathname = usePathname();

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-card/95 backdrop-blur-xl safe-area-inset">
        <div className="mx-auto flex h-[var(--header-height)] max-w-lg items-center justify-between px-4">
          <LogoWithText subtitle="Owner Portal" />
          <Link
            href="/owner/dashboard?create=true"
            className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-transform hover:bg-primary/90 active:scale-95"
            aria-label="Add new kato"
          >
            <Plus className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </header>

      <main id="main-content" className="flex-1 overflow-y-auto overscroll-contain">
        <div className="mx-auto max-w-lg">{children}</div>
      </main>

      <nav
        className="sticky bottom-0 z-50 border-t border-border bg-card/95 backdrop-blur-xl safe-area-bottom"
        aria-label="Main navigation"
      >
        <div className="mx-auto flex h-[var(--nav-height)] max-w-lg items-stretch justify-around px-2">
          {navItems.map((item) => {
            const isActive =
              pathname === item.href ||
              pathname.startsWith(`${item.href}/`);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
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
    </div>
  );
}
