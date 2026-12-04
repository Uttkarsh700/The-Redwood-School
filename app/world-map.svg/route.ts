import DottedMap from "dotted-map";
import { mapRegion } from "@/lib/data/network-cities";

export const dynamic = "force-static";

export function GET() {
  const map = new DottedMap({height:88, grid:"diagonal", region:mapRegion});
  const svg = map.getSVG({radius:.23, color:"#89938d", shape:"circle", backgroundColor:"transparent"});
  return new Response(svg, {headers:{"Content-Type":"image/svg+xml; charset=utf-8"}});
}
