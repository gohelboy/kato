"use client";

import { Settings, Bell, HelpCircle, ChevronRight, Smartphone } from "lucide-react";
import { LogoWithText } from "@/components/shared/Logo";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";

const settingsSections = [
  {
    title: "Business",
    items: [
      {
        icon: Settings,
        label: "Profile & Business Info",
        description: "Update your kato details",
        soon: true,
      },
      {
        icon: Bell,
        label: "Notifications",
        description: "Buyer inquiries and updates",
        soon: true,
      },
    ],
  },
  {
    title: "Support",
    items: [
      {
        icon: HelpCircle,
        label: "Help Center",
        description: "How to list fish and manage katos",
        soon: true,
      },
      {
        icon: Smartphone,
        label: "Install App",
        description: "Add Kato to your home screen",
        soon: true,
      },
    ],
  },
];

export default function SettingsPage() {
  return (
    <div className="px-4 py-4 pb-nav">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Manage your account and preferences
        </p>
      </div>

      <Card className="mb-6 gap-0 py-0 overflow-hidden">
        <CardHeader className="border-b border-border bg-muted/30 px-4 py-4">
          <LogoWithText subtitle="Owner account" />
        </CardHeader>
        <CardContent className="px-4 py-3">
          <p className="text-sm text-muted-foreground">
            More settings coming soon. Use Dashboard to manage katos and fish
            listings.
          </p>
        </CardContent>
      </Card>

      <div className="space-y-6">
        {settingsSections.map((section) => (
          <section key={section.title}>
            <h2 className="mb-2 px-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {section.title}
            </h2>
            <div className="space-y-2">
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    type="button"
                    disabled={item.soon}
                    className="flex w-full items-center gap-3 rounded-2xl border border-border bg-card p-4 text-left shadow-xs transition-colors hover:bg-accent/50 disabled:opacity-60"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium">{item.label}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                    {item.soon ? (
                      <span className="shrink-0 rounded-full bg-muted px-2 py-0.5 text-[10px] font-semibold uppercase text-muted-foreground">
                        Soon
                      </span>
                    ) : (
                      <ChevronRight
                        className="h-4 w-4 shrink-0 text-muted-foreground"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
