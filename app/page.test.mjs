import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

// The page's HTML is an empty shell (I18nProvider's waitForLocale), so the server evaluating
// the ~1 MB module tree behind AppShell was dead work. The split is only legal from a client
// component, and only as long as the page never imports the shell directly.
test("the page loads the shell with ssr disabled, from a client component", async () => {
  const page = await readFile(new URL("./page.tsx", import.meta.url), "utf8");
  const loader = await readFile(new URL("../components/AppShellLoader.tsx", import.meta.url), "utf8");

  assert.match(loader, /^"use client";/, "AppShellLoader must be a client component");
  assert.match(
    loader,
    /dynamic\(\(\) => import\("\.\/AppShell"\)\.then\(\(mod\) => mod\.AppShell\), \{ ssr: false \}\)/,
    "AppShellLoader must load the shell via next/dynamic with ssr: false",
  );

  assert.match(page, /import \{ AppShellLoader \} from "@\/components\/AppShellLoader";/);
  assert.doesNotMatch(page, /from "@\/components\/AppShell"/, "the page must not import the shell directly");
});
