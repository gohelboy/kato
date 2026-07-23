"use client";

import { LogoWithText } from "@/components/shared/Logo";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import {
  ChevronRight,
  Fish,
  HelpCircle,
  Map,
  Plus,
  Smartphone,
  Store,
} from "lucide-react";
import Link from "next/link";

const quickLinks = [
  {
    icon: Store,
    label: "Manage katos",
    description: "Edit locations and contact details",
    href: "/owner/dashboard",
  },
  {
    icon: Plus,
    label: "Add a new kato",
    description: "Register another fish market",
    href: "/owner/dashboard?create=true",
  },
  {
    icon: Map,
    label: "Open buyer map",
    description: "See how buyers find you",
    href: "/",
  },
];

const helpItems = [
  {
    title: "1. Add your kato",
    body: "Use the + button in the header to pin your market on the map.",
  },
  {
    title: "2. List fish",
    body: "Open Dashboard → Manage fish on any kato to set today's prices.",
  },
  {
    title: "3. Share your link",
    body: "Tap Share on a kato card or buyer drawer to send buyers straight to you.",
  },
];

export default function SettingsPage() {
  return (
    <div className="px-4 py-4 pb-nav">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Quick links and help for using Kato
        </p>
      </div>

      <Card className="mb-6 gap-0 overflow-hidden py-0">
        <CardHeader className="border-b border-border bg-muted/30 px-4 py-4">
          <LogoWithText subtitle="Owner account" />
        </CardHeader>
        <CardContent className="px-4 py-3">
          <p className="text-sm text-muted-foreground">
            Use the tabs below to switch between the buyer map, your dashboard,
            and this help page anytime.
          </p>
        </CardContent>
      </Card>

      <section className="mb-6">
        <h2 className="mb-2 px-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Quick actions
        </h2>
        <div className="space-y-2">
          {quickLinks.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href + item.label}
                href={item.href}
                className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-xs transition-colors hover:bg-accent/50 active:scale-[0.99]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{item.label}</p>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
                <ChevronRight
                  className="h-4 w-4 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </div>
      </section>

      <section className="mb-6">
        <h2 className="mb-2 flex items-center gap-2 px-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
          How Kato works
        </h2>
        <div className="space-y-2">
          {helpItems.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-border bg-muted/30 px-4 py-3"
            >
              <p className="text-sm font-semibold text-foreground">{item.title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-2 flex items-center gap-2 px-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <Smartphone className="h-3.5 w-3.5" aria-hidden="true" />
          Install app
        </h2>
        <Card className="gap-0 py-0">
          <CardContent className="space-y-3 px-4 py-4">
            <p className="text-sm text-muted-foreground">
              On mobile, open your browser menu and choose{" "}
              <span className="font-medium text-foreground">Add to Home screen</span>{" "}
              for quick access to the map and dashboard.
            </p>
            <Button variant="outline" className="w-full rounded-xl" asChild>
              <Link href="/">
                <Fish className="h-4 w-4" aria-hidden="true" />
                Open map to install
              </Link>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
