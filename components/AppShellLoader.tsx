"use client";

import dynamic from "next/dynamic";

// The page's HTML is an empty shell anyway (I18nProvider's waitForLocale), so the server
// evaluating the whole module tree behind AppShell was dead work. `ssr: false` is only legal
// in a client component, hence this wrapper.
const AppShell = dynamic(() => import("./AppShell").then((mod) => mod.AppShell), { ssr: false });

/** Renders the app shell on the client only; the server never evaluates it. */
export function AppShellLoader() {
  return <AppShell />;
}
