"use client";

import { useId, type MouseEvent } from "react";
import type { DrawingGrid, GridPoint } from "@/lib/transformation-drawing";

type Polygon = { points: GridPoint[]; colour: string; label: string; closed?: boolean; marked?: number };
type Segment = { from: GridPoint; to: GridPoint; colour: string; arrow?: boolean; dashed?: boolean };
type GridProps = {
  extent: number;
  snap: number;
  polygons?: Polygon[];
  references?: DrawingGrid["references"];
  segments?: Segment[];
  points?: { point: GridPoint; label: string }[];
  onPlace?: (point:GridPoint)=>void;
};

export const gridColours = { original:"#126780", image:"#764099", intermediate:"#865110", reference:"#873c22" };
const inset=29, right=391, size=right-inset;

function mirrorEnds([a,b,c]:[number,number,number], n:number): GridPoint[] {
  const hits:GridPoint[]=[];
  for(const edge of [-n,n]) {
    if(b) hits.push([edge,(c-a*edge)/b]);
    if(a) hits.push([(c-b*edge)/a,edge]);
  }
  return hits.filter(([x,y],i)=>Math.abs(x)<=n && Math.abs(y)<=n
    && hits.findIndex(([u,v])=>u===x&&v===y)===i);
}

export function TransformationGrid({extent:n,snap,polygons=[],references=[],segments=[],points=[],onPlace}:GridProps) {
  const id=useId(), unit=size/(2*n);
  const x=(value:number)=>inset+(value+n)*unit, y=(value:number)=>right-(value+n)*unit;
  const labels=Array.from({length:2*n+1},(_,i)=>i-n).filter(value=>value%Math.ceil(n/5)===0);
  function place(event:MouseEvent<SVGSVGElement>) {
    if(!onPlace)return;
    const svg=event.currentTarget, matrix=svg.getScreenCTM();
    if(!matrix)return;
    const pt=new DOMPoint(event.clientX,event.clientY).matrixTransform(matrix.inverse());
    if(pt.x<inset||pt.x>right||pt.y<inset||pt.y>right)return;
    const snapTo=(value:number)=>Math.round(value/snap)*snap;
    onPlace([snapTo((pt.x-inset)/unit-n),snapTo((right-pt.y)/unit-n)]);
  }
  return <svg viewBox="0 0 420 420" width="420" height="420" role="img" aria-label="Equal-scale Cartesian grid"
    data-transformation-grid data-grid-extent={n} onClick={place}
    style={{width:"100%",height:"auto",display:"block",cursor:onPlace?"crosshair":undefined,touchAction:"pan-y pinch-zoom"}}>
    <defs>
      <pattern id={id+"-grid"} width={unit*snap} height={unit*snap} x={inset} y={inset} patternUnits="userSpaceOnUse">
        <path d={"M "+unit*snap+" 0 H 0 V "+unit*snap} fill="none" stroke="#d0dde1" strokeWidth={snap===.5?.65:1} />
      </pattern>
      <marker id={id+"-arrow"} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
        <path d="M 0 0 L 10 5 L 0 10 z" fill="context-stroke" />
      </marker>
      <clipPath id={id+"-clip"}><rect x={inset} y={inset} width={size} height={size} /></clipPath>
    </defs>
    <rect width="420" height="420" fill="white" rx="5" />
    <rect x={inset} y={inset} width={size} height={size} fill={"url(#"+id+"-grid)"} stroke="#aec1c9" />
    <path d={"M "+inset+" "+y(0)+" H "+right+" M "+x(0)+" "+right+" V "+inset} stroke="#324b59" strokeWidth="1.4" />
    <g fontSize="11" fill="#263c49" fontFamily="system-ui,sans-serif">
      {labels.map(v=><g key={v}>
        <text x={x(v)} y={right+16} textAnchor="middle">{v}</text>
        <text x={inset-6} y={y(v)+4} textAnchor="end">{v}</text>
      </g>)}
      <text x={403} y={y(0)+4}>x</text><text x={x(0)+6} y={20}>y</text>
    </g>
    <g clipPath={"url(#"+id+"-clip)"}>
      {references.map((ref,i)=>{
        if(ref.kind==="centre")return <g key={i} data-grid-reference="centre"><circle cx={x(ref.point[0])} cy={y(ref.point[1])} r="5" fill="#fff"
          stroke={gridColours.reference} strokeWidth="2"/><text x={x(ref.point[0])+7} y={y(ref.point[1])-7} fill={gridColours.reference} fontSize="12">Centre</text></g>;
        const ends=mirrorEnds(ref.line,n);
        return ends.length>=2 && <line key={i} data-grid-reference="mirror" x1={x(ends[0][0])} y1={y(ends[0][1])}
          x2={x(ends[1][0])} y2={y(ends[1][1])} stroke={gridColours.reference} strokeWidth="2" strokeDasharray="6 4" />;
      })}
      {segments.map(({from,to,colour,arrow,dashed},i)=><line key={i} x1={x(from[0])} y1={y(from[1])} x2={x(to[0])} y2={y(to[1])}
        stroke={colour} strokeWidth="2" strokeDasharray={dashed?"5 3":undefined} markerEnd={arrow?"url(#"+id+"-arrow)":undefined} />)}
      {polygons.map(({points,colour,label,closed=true,marked=-1},index)=>{
        const Shape=closed?"polygon":"polyline";
        return <g key={label} data-grid-polygon={label}>
          <Shape points={points.map(([u,v])=>x(u)+","+y(v)).join(" ")} fill={closed?colour:"none"} fillOpacity=".12"
            stroke={colour} strokeWidth="2.3" strokeLinejoin="round" strokeDasharray={index===2?"5 3":undefined} />
          {points.map(([u,v],i)=><circle key={i} cx={x(u)} cy={y(v)} r={i===marked?5:3} fill={i===marked?"white":colour} stroke={colour} strokeWidth="1.4" />)}
        </g>;
      })}
    </g>
    <g fontSize="12" fontFamily="system-ui,sans-serif" fill="#183149">
      {points.map(({point:[u,v],label})=><text key={label} x={x(u)+6} y={y(v)-7}>{label}</text>)}
    </g>
  </svg>;
}
