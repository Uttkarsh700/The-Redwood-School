import "./globals.css";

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
          <header className="site-header">
            <div className="brand">
              <img src="/assets/redwood.svg" alt="The Redwood School" width="340" height="75" />
            </div>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
