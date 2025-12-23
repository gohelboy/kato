"use client";

import { cn } from "@/lib/utils";
import { Home, Map, Plus, Settings } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  {
    name: "Home",
    href: "/owner/dashboard",
    icon: Home,
  },
  {
    name: "Map",
    href: "/",
    icon: Map,
  },
  {
    name: "Settings",
    href: "/owner/settings",
    icon: Settings,
  },
];

const OwnerLayout = ({ children }) => {
  const pathname = usePathname();

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-white">
      {/* Top Bar - Instagram style */}
      <header className="sticky top-0 z-50 flex h-14 items-center justify-between border-b border-slate-200 bg-white px-4">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900">
            <span className="text-lg font-bold text-white">K</span>
          </div>
          <h1 className="text-lg font-bold text-slate-900">Kato</h1>
        </div>
        <button className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 transition-colors active:bg-slate-200">
          <Plus className="h-5 w-5 text-slate-900" />
        </button>
      </header>

      {/* Main Content - Full screen */}
      <main className="flex-1 overflow-y-auto">{children}</main>

      {/* Bottom Tab Bar - Instagram style */}
      <nav className="sticky bottom-0 z-50 flex h-16 items-center justify-around border-t border-slate-200 bg-white">
        {navItems.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex flex-col items-center justify-center gap-1 transition-colors",
                isActive ? "text-slate-900" : "text-slate-400"
              )}
            >
              <Icon className={cn("h-6 w-6", isActive && "scale-110")} />
              <span className="text-[10px] font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default OwnerLayout;
