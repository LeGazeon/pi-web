import { Suspense } from "react";
import { AppShellLoader } from "@/components/AppShellLoader";
import { I18nProvider } from "@/hooks/useI18n";
import { EARLY_READS_SCRIPT } from "@/lib/early-reads-script";

export default function Home() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: EARLY_READS_SCRIPT }} />
      <Suspense>
        <I18nProvider waitForLocale>
          <AppShellLoader />
        </I18nProvider>
      </Suspense>
    </>
  );
}
