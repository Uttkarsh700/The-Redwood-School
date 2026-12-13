import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { brand, home, pages } from "@/lib/seo";

export const dynamic = "force-static";
export const dynamicParams = false;
const cards = pages.filter(page => page.image.startsWith("/share/"));
export function generateStaticParams() {
  return cards.map(page => ({ card: page.image.slice("/share/".length) }));
}

export async function GET(_: Request, { params }: { params: Promise<{ card: string }> }) {
  const { card } = await params;
  const page = cards.find(item => item.image === "/share/" + card);
  if (!page) return new Response(null, { status: 404 });
  const logo = await readFile(path.join(process.cwd(), "public", "assets", "redwood-logo.svg"));
  return new ImageResponse(<div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between",
    width: "100%", height: "100%", padding: "64px 76px", background: "#f5f4f0", color: "#191919" }}>
    <img alt={brand} width={211} height={83} src={"data:image/svg+xml;base64," + logo.toString("base64")} />
    <div style={{ display: "flex", maxWidth: 1040, fontSize: 76, letterSpacing: -4, lineHeight: 1.04 }}>
      {page === home ? "Data analytics, data science and applied AI" : page.name}
    </div>
    <div style={{ display: "flex", borderTop: "2px solid #cccac3", paddingTop: 19, fontSize: 26 }}>theredwoodschool.com</div>
  </div>, { width: 1200, height: 630 });
}
