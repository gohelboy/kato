import { Home, Map, Settings } from "lucide-react";

export const APP_NAV_ITEMS = [
  {
    id: "map",
    name: "Map",
    href: "/",
    icon: Map,
    match: (pathname) => pathname === "/",
  },
  {
    id: "dashboard",
    name: "Dashboard",
    href: "/owner/dashboard",
    icon: Home,
    match: (pathname) =>
      pathname === "/owner/dashboard" || pathname.startsWith("/owner/dashboard/"),
  },
  {
    id: "settings",
    name: "Settings",
    href: "/owner/settings",
    icon: Settings,
    match: (pathname) =>
      pathname === "/owner/settings" || pathname.startsWith("/owner/settings/"),
  },
];

export function getActiveNavId(pathname) {
  const active = APP_NAV_ITEMS.find((item) => item.match(pathname));
  return active?.id ?? null;
}
