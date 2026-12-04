"use client";

import { useId, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { mapRegion } from "@/lib/data/network-cities";
import s from "./global-network.module.css";

type Place = {lat:number; lng:number; label:string};
type Connection = {start:Place; end:Place};
type MapProps = { dots:Connection[]; lineColor?:string };

// Use the same Mercator bounds as the supplied dotted map's land layer.
function mercator(lat:number) { return Math.log(Math.tan(Math.PI/4 + lat*Math.PI/360)); }
function projectPoint({lat,lng}:Place) {
  const north = mercator(mapRegion.lat.max);
  return { x:(lng+180)*800/360, y:(north-mercator(lat))*400/(north-mercator(mapRegion.lat.min)) };
}
function createCurvedPath(start:Place,end:Place) {
  const a=projectPoint(start), b=projectPoint(end);
  const lift=Math.min(50, Math.abs(a.x-b.x)*.26);
  return `M ${a.x} ${a.y} Q ${(a.x+b.x)/2} ${Math.max(4,Math.min(a.y,b.y)-lift)} ${b.x} ${b.y}`;
}

export function WorldMap({dots,lineColor="#bd3e39"}:MapProps) {
  const svgRef=useRef<SVGSVGElement>(null);
  const inView=useInView(svgRef);
  const reduced=useReducedMotion();
  const gradient=useId();
  const [hoveredLocation,setHoveredLocation]=useState<string | null>(null);
  const [selected,setSelected]=useState<string | null>(null);
  const activeLocation=hoveredLocation ?? selected;
  const toggle=(label:string)=>setSelected(previous=>previous===label ? null : label);
  const places=Array.from(new Map(dots.flatMap(({start,end})=>[start,end]).map(p=>[p.label,p])).values());
  return <svg className={s.map} ref={svgRef} viewBox="0 0 800 400" role="group" aria-label="Global learner network. Select a city to highlight its connections."
      onKeyDown={e=>{if(e.key==="Escape"){setSelected(null);setHoveredLocation(null);}}}
      onClick={()=>{setSelected(null);setHoveredLocation(null);}}>
    <image href="/world-map.svg" width="800" height="400" preserveAspectRatio="none" />
    <defs><linearGradient id={gradient}><stop stopColor={lineColor} stopOpacity=".5"/><stop offset=".55" stopColor={lineColor}/><stop offset="1" stopColor={lineColor} stopOpacity=".65"/></linearGradient></defs>
    {dots.map(({start,end},i)=>{
      const d=createCurvedPath(start,end);
      const connected=start.label===activeLocation || end.label===activeLocation;
      return <g key={start.label+end.label} fill="none" className={s.route} data-muted={!!activeLocation && !connected}>
        <path d={d} stroke={lineColor} strokeOpacity=".24" strokeWidth=".85"/>
        <motion.path d={d} stroke={`url(#${gradient})`} strokeWidth="1.3" initial={false}
          animate={inView && !reduced ? {pathLength:[0,1,1],opacity:[.4,1,0]} : {pathLength:1,opacity:.75}}
          transition={inView && !reduced ? {duration:4.5,delay:i*.32,repeat:Infinity,repeatDelay:1.3,times:[0,.65,1],ease:"easeInOut"} : {duration:0}}/>
      </g>;
    })}
    {places.map(p=>{
      const {x,y}=projectPoint(p);
      const active=p.label===activeLocation;
      // Separate the nearby London and Lisbon labels at European latitudes.
      const dy=p.label==="Lisbon"?18:-11;
      return <g key={p.label} transform={`translate(${x} ${y})`} data-selected={active}
          className={s.place} role="button" tabIndex={0} aria-label={p.label} aria-pressed={selected===p.label}
          onPointerEnter={e=>{if(e.pointerType==="mouse")setHoveredLocation(p.label);}} onPointerLeave={()=>setHoveredLocation(null)}
          onClick={e=>{e.stopPropagation();setHoveredLocation(null);toggle(p.label);}}
          onKeyDown={e=>{if(e.key==="Enter" || e.key===" "){e.preventDefault();setHoveredLocation(null);toggle(p.label);}}}>
        <title>{p.label}</title><circle className={s.hit} r="13" fill="transparent"/>
        <circle className={s.halo} r={active?8:5} fill={lineColor} opacity=".16"/>
        <circle r="3.1" fill={lineColor} stroke="white" strokeWidth="1"/>
        <text y={dy} textAnchor="middle">{p.label}</text>
      </g>;
    })}
  </svg>;
}
