import "./globals.css";
import { Suspense } from "react";
import { AdmissionsAttribution } from "@/components/admissions-attribution";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { SiteHeader } from "@/components/site-header";
import { GlobalFooter } from "@/components/ui/global-footer";
import { SiteSchema } from "@/components/search-schema";
import { ConsentedAnalytics } from "@/components/consented-analytics";
import { measurementId } from "@/lib/analytics-consent";
import { brand, origin, preview } from "@/lib/seo";

export const metadata = {
  metadataBase: new URL(origin),
  title: brand,
  robots: { index: !preview, follow: true },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
    other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : undefined,
  },
};

export const viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <SiteSchema />
        <Suspense fallback={null}><AdmissionsAttribution /></Suspense>
        {measurementId && <ConsentedAnalytics />}
        <div className="page">
          <SiteHeader />
          {children}
          <GlobalFooter />
        </div>
      </body>
    </html>
  );
}
