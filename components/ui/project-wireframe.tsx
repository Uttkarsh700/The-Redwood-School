import s from "./project-showcase.module.css";

const points = (count: number, fn: (i: number) => [number, number]) =>
  Array.from({ length: count }, (_, i) => fn(i).map(n => n.toFixed(2)).join(",")).join(" ");

function Voice() {
  return <>
    {Array.from({ length: 37 }, (_, row) => <polyline key={row} className={s.voice}
      opacity={.32 + .55 * Math.sin(row / 37 * Math.PI)}
      points={points(94, i => {
        const t = i / 93, envelope = Math.sin(t * Math.PI) ** 1.4;
        const wave = Math.sin(t * 12.7 + row * .10) + .48 * Math.cos(t * 21 - row * .07);
        return [9 + t * 282, 87 + row * 2.3 + wave * envelope * 45];
      })} />)}
    <path d="M16 229H284" opacity=".2" />
    {Array.from({length:55}, (_,i) => {
      const h = 3 + Math.abs(Math.sin(i*.78)*Math.cos(i*.19))*16;
      return <path key={i} d={`M${17+i*5} 235v${-h}`} opacity=".65" />;
    })}
  </>;
}

function Documents() {
  return <g transform="translate(4 6) skewY(-5)">
    {[0,1,2].map(i => <g key={i} transform={`translate(${38+14*i} ${62-11*i})`}>
      <rect width="155" height="172" rx="4" fill={["#232522","#333733","#20231f"][i]} stroke="#767b72" />
      {i === 2 && <><text x="14" y="24">INVOICE</text>
        {[40,49,58,78,91,104,128,139].map((y,j)=><path key={y} d={`M15 ${y}h${[96,63,75,110,110,98,54,80][j]}`} opacity=".55" />)}
        <rect x="10" y="68" width="126" height="44" stroke="#b3c3a9" strokeDasharray="3 3" />
        <path className={s.scan} d="M0 68h155" stroke="#c9e0bd" strokeWidth="2" /></>}
    </g>)}
    <path d="M203 133h31v39h21" strokeDasharray="3 3" /><rect x="210" y="172" width="65" height="32" rx="3" fill="#30352d"/><text x="223" y="192">JSON</text>
  </g>;
}

function TimeSeries({ forecast }: { forecast: boolean }) {
  const chart = points(69, i => [20 + i * (forecast ? 2.35 : 3.8), 198-i*1.65+Math.sin(i*.48)*8+Math.cos(i*.93)*4]);
  return <>
    {[65,105,145,185,225].map(y=><path key={y} d={`M17 ${y}H282`} opacity=".2" />)}
    {forecast ? <>
      <path d="M180 87 Q213 47 230 70 T282 27 L282 108 Q255 138 230 106 T180 87" fill="#9faf9c" opacity=".18" stroke="none" />
      <path d="M180 87 Q209 51 230 87 T282 65" stroke="#c4dcb9" strokeWidth="2" strokeDasharray="4 4"/>
      <path d="M180 42V226" strokeDasharray="2 5" opacity=".5" /><text x="188" y="213">FORECAST</text></> :
      Array.from({length:38},(_,i)=><path key={i} d={`M${19+i*7} 223v-${8+Math.abs(Math.sin(i*3.7)*Math.cos(i*.5))*30}`} strokeWidth="4" opacity=".25"/>)}
    <polyline points={chart} strokeWidth="2" /><polyline points={chart} className={s.signal} pathLength="100" />
    <text x="18" y="248">{forecast ? "OBSERVED" : "PRICE HISTORY"}</text>
  </>;
}

function Agents() {
  const nodes = [[60,75,"SEARCH"],[60,186,"SOURCES"],[149,130,"VERIFY"],[239,130,"REPORT"]] as const;
  return <>{["M60 75C115 75 100 130 149 130","M60 186C118 186 100 130 149 130","M149 130H239"].map(d=>
    <g key={d}><path d={d} stroke="#8e998a"/><path d={d} className={s.signal} pathLength="100"/></g>)}
    {nodes.map(([x,y,label])=><g key={label} transform={`translate(${x} ${y})`}>
      <rect x="-26" y="-21" width="52" height="42" rx="5" fill="#171917"/>
      <path d="m0 -9 9 5v10l-9 5-9-5V-4Zm-9 5 9 5 9-5M0 1v10" stroke="#c9d9bf"/>
      <text y="38" textAnchor="middle">{label}</text></g>)}</>;
}

function Anomalies() {
  const dots = Array.from({length:1450},(_,i)=>{
    const radius= Math.sqrt(((i*397)%1451)/1451);
    const x=135 + Math.cos(i*2.39996)*100*radius, y=147 + Math.sin(i*2.39996)*51*radius - (x-135)*.34;
    return `M${x.toFixed(1)} ${y.toFixed(1)}h.4`;
  }).join("");
  return <><path d={dots} strokeLinecap="round" strokeWidth="1.8" opacity=".7" />
    {[[56,69],[239,166],[186,57]].map(([x,y])=><g key={x}><circle cx={x} cy={y} r="9" stroke="#dcb7a5" className={s.beacon}/><circle cx={x} cy={y} r="2.5" fill="#e0c6b8"/></g>)}
    <path d="M186 57h32l11-16h53" opacity=".55"/><text x="228" y="35">REVIEW</text></>;
}

function Retail() {
  return <g transform="rotate(-5 150 135)">
    <rect x="20" y="42" width="260" height="178" rx="7" fill="#202320" stroke="#787d75"/>
    <path d="M20 70H280M162 70v150" opacity=".5"/><text x="32" y="60">SALES OVERVIEW</text>
    <text x="32" y="91">REVENUE</text><text x="173" y="91">SEGMENTS</text>
    {[27,38,32,51,46,67,80].map((h,i)=><rect key={i} x={34+i*17} y={195-h} width="10" height={h} fill={i===6?"#c1d5b6":"#7b867a"} stroke="none" />)}
    <circle cx="220" cy="145" r="29" stroke="#525b50" strokeWidth="10"/><circle cx="220" cy="145" r="29" stroke="#d5dbcf" strokeWidth="10" strokeDasharray="106 183" className={s.ring}/>
  </g>;
}

function KnowledgeRetrieval() {
  const routes = ["M57 76C88 76 73 129 121 129", "M57 137L121 129", "M57 198C95 198 79 129 121 129",
    "M143 129C179 129 162 78 198 78", "M143 129C179 129 162 184 198 184", "M228 78Q261 81 261 117"];
  return <>
    {routes.map(d => <g key={d}><path d={d} stroke="#626e61"/><path d={d} pathLength="100" className={s.signal}/></g>)}
    {[59,120,181].map(y=><g key={y} transform={`translate(23 ${y})`}>
      <path d="M0 0h22l9 9v28H0z M22 0v10h9" fill="#242824"/><path d="M6 17h19m-19 5h15m-15 5h12" opacity=".55"/>
    </g>)}
    {Array.from({length:49},(_,i)=><circle key={i} cx={112+(i%7)*6} cy={110+Math.floor(i/7)*6} r="2" fill="#c0d7ba" stroke="none" opacity={.25+((i*11)%17)/23}/>)}
    {[65,171].map((y,i)=><g key={y}><rect x="191" y={y} width="43" height="25" rx="3" fill="#252b24"/>
      <text x="198" y={y+16}>{i ? "DOC B" : "DOC A"}</text></g>)}
    <rect x="227" y="117" width="61" height="43" rx="4" fill="#31382f"/>
    <text x="234" y="134">ANSWER</text><text x="234" y="149">[A]</text>
    <text x="94" y="175">EMBEDDINGS</text>
  </>;
}

function Inspection() {
  return <>
    <rect x="21" y="33" width="258" height="186" rx="4" stroke="#747c72"/>
    <text x="31" y="50">VISION / INSPECTION</text>
    <g transform="translate(141 133) rotate(-18)">
      <rect x="-85" y="-39" width="170" height="78" rx="13" fill="#343834"/>
      {[-60,-20,20,60].map(x=><g key={x}><circle cx={x} r="13" fill="#1c1e1c"/><circle cx={x} r="9" stroke="#646d62"/></g>)}
      <path d="m31 -38-6 8 6 3-9 8" stroke="#e0bda5" strokeWidth="2"/>
    </g>
    <path d="M27 81h246" stroke="#c2d8ba" className={s.inspectionScan}/>
    <g className={s.detectionBox} stroke="#dfb69d"><rect x="145" y="83" width="41" height="36" strokeDasharray="3 3"/>
      <path d="M145 91v-8h8m25 0h8v8m0 20v8h-8m-25 0h-8v-8M187 90l15-17h43"/><text x="202" y="67">CRACK</text></g>
    <text x="31" y="207">SURFACE INSPECTION</text>
  </>;
}

function Reporting() {
  return <>
    <path d="M34 79H61V103M186 113h62v39" stroke="#737d70"/>
    <path d="M34 79H61V103M186 113h62v39" pathLength="100" className={s.signal}/>
    <rect x="15" y="44" width="170" height="34" rx="8" fill="#252925"/>
    <text x="27" y="65">WHICH REGION LED SALES?</text>
    <rect x="44" y="95" width="146" height="69" rx="4" fill="#1b1e1b"/>
    <text x="55" y="115">SELECT region, SUM(sales)</text><text x="55" y="131">FROM orders</text><text x="55" y="147">GROUP BY region</text>
    <rect x="163" y="151" width="115" height="77" rx="4" fill="#282e28"/><text x="173" y="168">SALES REPORT</text>
    {[18,29,22,37].map((h,i)=><rect className={s.reportBar} key={i} x={174+12*i} y={214-h} width="8" height={h} fill={i===3?"#c6d9bd":"#858e83"} stroke="none" style={{animationDelay:i*100+"ms"}}/>)}
    <path d="M227 185h39m-39 7h28m-28 7h34m-34 7h24" opacity=".65"/>
  </>;
}

const figures = [Voice, Documents, ()=><TimeSeries forecast={false}/>, Agents, Anomalies, ()=><TimeSeries forecast/>, Retail, KnowledgeRetrieval, Inspection, Reporting];
const captions = ["Audio signal", "Document extraction", "Market trends", "Source verification", "Transaction anomalies", "Demand forecast", "Customer segments", "Semantic retrieval", "Defect detection", "Question to report"];

export function ProjectWireframe({index}: {index:number}) {
  const Figure = figures[index];
  return <figure className={s.figure}>
    <span aria-hidden="true" className={s.cross}>+</span>
    <svg viewBox="0 0 300 260" aria-hidden="true" fill="none" stroke="currentColor"><Figure /></svg>
    <figcaption>{captions[index]}</figcaption>
  </figure>;
}
