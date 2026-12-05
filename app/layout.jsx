import "./globals.css";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { SiteHeader } from "@/components/site-header";
import { GlobalFooter } from "@/components/ui/global-footer";

export const metadata = {
  metadataBase: new URL(process.env.REDWOOD_SITE_URL || (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL : "http://127.0.0.1:3000")),
  title: "The Redwood School",
  description: "Learn data analytics, data science and AI through hands-on projects and expert guidance at The Redwood School.",
};

export const viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body>
        <div className="page">
          <SiteHeader />
          {children}
          <GlobalFooter />
        </div>
      </body>
    </html>
  );
}
