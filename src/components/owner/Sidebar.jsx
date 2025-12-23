"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Building2, BarChart3, Settings, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  {
    name: "Dashboard",
    href: "/owner/dashboard",
    icon: <Home className="h-5 w-5" />,
  },
  {
    name: "Properties",
    href: "/owner/properties",
    icon: <Building2 className="h-5 w-5" />,
  },
  {
    name: "Analytics",
    href: "/owner/analytics",
    icon: <BarChart3 className="h-5 w-5" />,
  },
  {
    name: "Settings",
    href: "/owner/settings",
    icon: <Settings className="h-5 w-5" />,
  },
];

export function Sidebar({ sidebarOpen, setSidebarOpen }) {
  const pathname = usePathname();

  const NavLink = ({ item, onClick }) => {
    const isActive =
      pathname === item.href || pathname.startsWith(`${item.href}/`);
    return (
      <Link
        href={item.href}
        onClick={onClick}
        className={cn(
          "relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200",
          isActive
            ? "bg-slate-900 text-white shadow-md font-semibold before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1 before:h-6 before:bg-white before:rounded-r-full"
            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
        )}
      >
        {item.icon}
        {item.name}
      </Link>
    );
  };

  return (
    <>
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:border-r lg:border-slate-200 lg:bg-white">
        <div className="flex h-16 items-center border-b border-slate-200 px-6">
          <Link href="/owner/dashboard" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900">
              <span className="text-lg font-bold text-white">K</span>
            </div>
            <h1 className="text-xl font-bold text-slate-900">Owner Portal</h1>
          </Link>
        </div>
        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => (
            <NavLink key={item.href} item={item} />
          ))}
        </nav>
        <div className="border-t border-slate-200 p-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-slate-300"></div>
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-900">Owner Name</p>
              <p className="text-xs text-slate-500">owner@example.com</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 transform bg-white transition-transform duration-300 ease-in-out lg:hidden",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4">
          <Link href="/owner/dashboard" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-900">
              <span className="text-lg font-bold text-white">K</span>
            </div>
            <h1 className="text-lg font-bold text-slate-900">Owner Portal</h1>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="h-6 w-6" />
          </Button>
        </div>
        <nav className="flex-1 space-y-1 px-3 py-4">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              item={item}
              onClick={() => setSidebarOpen(false)}
            />
          ))}
        </nav>
      </aside>
    </>
  );
}

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="flex border-t border-slate-200 bg-white lg:hidden">
      {navItems.slice(0, 4).map((item) => {
        const isActive =
          pathname === item.href || pathname.startsWith(`${item.href}/`);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex flex-1 flex-col items-center gap-1 py-2 text-xs transition-all duration-200",
              isActive ? "text-slate-900" : "text-slate-500"
            )}
          >
            <div
              className={cn(
                "transition-all duration-200",
                isActive ? "text-slate-900 scale-110" : "text-slate-500"
              )}
            >
              {item.icon}
            </div>
            <span
              className={cn(
                "font-medium transition-all duration-200",
                isActive && "font-semibold"
              )}
            >
              {item.name}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
