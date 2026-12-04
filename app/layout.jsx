import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { GlobalFooter } from "@/components/ui/global-footer";

export const metadata = {
  title: "The Redwood School",
  description: "Learn data analytics, data science and AI through hands-on projects and expert guidance at The Redwood School.",
};

export const viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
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
