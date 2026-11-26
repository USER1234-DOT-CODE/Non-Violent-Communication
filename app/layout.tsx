import { Suspense } from "react";
import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { AgeModeProvider } from "@/lib/age-mode";
import { BottomNav, DesktopNav, TopBar } from "@/components/nav";
import { ServiceWorkerRegister } from "@/components/sw-register";
import { TesterBanner } from "@/components/tester-banner";
import { SettingsApplier } from "@/lib/settings";
import { APP_NAME, APP_TAGLINE } from "@/lib/site";

const nunito = Nunito({ variable: "--font-nunito", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: APP_NAME, template: `%s · ${APP_NAME}` },
  description: APP_TAGLINE,
  appleWebApp: { capable: true, title: APP_NAME, statusBarStyle: "default" },
  // Test version: keep it out of search results.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#1f7a6d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${nunito.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <AgeModeProvider>
          <SettingsApplier />
          <ServiceWorkerRegister />
          <TopBar />
          <Suspense fallback={null}>
            <DesktopNav />
          </Suspense>
          <Suspense fallback={null}>
            <TesterBanner />
          </Suspense>
          {/* Pages read the URL (useParams/usePathname), which Next 16 streams in after the static shell. */}
          <Suspense fallback={<div className="p-6 text-center text-muted">Loading…</div>}>
            <main className="flex-1">{children}</main>
          </Suspense>
          <Suspense fallback={null}>
            <BottomNav />
          </Suspense>
        </AgeModeProvider>
      </body>
    </html>
  );
}
