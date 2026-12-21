import { camera, prismVertices, type Point, type Mirror, type View } from "@/lib/shape-labs";
import type { PointerEvent } from "react";

const ink="#183656", teal="#006c67", orange="#ac4306", blue="#2553ae";
const size=38, left=42, bottom=328;
type GridProps = {
  source:Point[]; marks:(Point|undefined)[]; mirror:Mirror; min?:number;
  onPlace?:(p:Point)=>void; measured?:boolean; options?:boolean; selected?:number;
};

export function MirrorGrid({source,marks,mirror,min=0,onPlace,measured=false,options=false,selected}:GridProps) {
  const x=(n:number)=>left+size*(n-min), y=(n:number)=>bottom-size*(n-min);
  const range=Array.from({length:9},(_,i)=>min+i);
  const line=mirror==="diagonal"?"M42 328L346 24":mirror==="horizontal"?"M42 176H346":`M${x(mirror)} 24V328`;
  const label=mirror==="diagonal"?"y = x":mirror==="horizontal"?"x-axis":"x = "+mirror;
  const name=(i:number,image:boolean)=>options&&image?"QR"[i]:(source.length===1?"P":"ABC"[i])+(image?"′":"");
  function mark(p:Point,i:number,image:boolean){
    const fixed = measured && mirror===source[i]?.[0];
    if (fixed && !image) return null;
    const color=image?orange:blue;
    return <g key={i}>
      <circle cx={x(p[0])} cy={y(p[1])} r={image?7:5} fill={color} stroke="white" strokeWidth="1.5"/>
      {image&&i===selected&&<circle cx={x(p[0])} cy={y(p[1])} r="11" stroke={color} fill="none" strokeWidth="2"/>}
      <text x={x(p[0])+10} y={y(p[1])-10} fill={color} stroke="white" strokeWidth="4" paintOrder="stroke" fontWeight="700">{fixed?"P = P′":name(i,image)}</text>
    </g>;
  }
  function polygon(points:Point[],color:string){
    return <polygon points={points.map(([a,b])=>x(a)+","+y(b)).join(" ")} fill={color} fillOpacity=".13" stroke={color} strokeWidth="2.5"/>;
  }
  function place(e:PointerEvent<SVGSVGElement>){
    const svg=e.currentTarget, matrix=svg.getScreenCTM();
    if(!onPlace||!matrix||!e.isPrimary) return;
    const pt=svg.createSVGPoint();
    pt.x=e.clientX; pt.y=e.clientY;
    const pos=pt.matrixTransform(matrix.inverse());
    const i=Math.round((pos.x-left)/size), j=Math.round((bottom-pos.y)/size);
    if(i>=0&&i<=8&&j>=0&&j<=8) onPlace([i+min,j+min]);
  }
  const description=(list:(Point|undefined)[],image:boolean)=>list.map((p,i)=>name(i,image)+(p?" at ("+p.join(", ")+")":" not placed")).join(". ");
  return <svg viewBox="0 0 384 375" role="img" aria-label={"Mirror "+label+". "+description(source,false)+". "+description(marks,true)}
    style={onPlace?{touchAction:"none",cursor:"crosshair",userSelect:"none"}:undefined}
    onPointerDown={onPlace?e=>{if(e.isPrimary&&e.button===0){e.currentTarget.setPointerCapture?.(e.pointerId);place(e);}}:undefined}
    onPointerMove={onPlace?e=>{if(e.currentTarget.hasPointerCapture?.(e.pointerId))place(e);}:undefined}>
    <g fontSize="16" fill={ink}>
      {range.map(n=><g key={n}>
        <path d={`M${x(n)} 24V328 M42 ${y(n)}H346`} stroke={n===0?ink:"#ccdae9"} strokeWidth={n===0?1.8:1}/>
        <text x={x(n)} y="349" textAnchor="middle">{n}</text><text x="31" y={y(n)+5} textAnchor="end">{n}</text>
      </g>)}
      <text x="365" y={y(0)+5}>x</text><text x={x(0)-5} y="16">y</text>
      {source.length===3&&polygon(source,blue)}
      {marks.length===3&&marks.every(p=>p!==undefined)&&polygon(marks,orange)}
      <path d={line} stroke={teal} strokeWidth="3.5" strokeDasharray="8 4"/>
      {measured&&marks.map((p,i)=>p&&<line key={i} x1={x(source[i][0])} y1={y(source[i][1])}
        x2={x(p[0])} y2={y(p[1])} stroke={ink} strokeWidth="2" strokeDasharray="4 3"/>)}
      {measured&&typeof mirror==="number"&&source.length===1&&mirror!==source[0][0]&&
        <path d={`M${x(mirror)-10} ${y(source[0][1])}v-10h10`} fill="none" stroke={ink} strokeWidth="2"/>}
      {source.map((p,i)=>mark(p,i,false))}
      {marks.map((p,i)=>p&&mark(p,i,true))}
      <text x="192" y="369" textAnchor="middle" fill={teal} fontWeight="700">Mirror · {label}</text>
    </g>
  </svg>;
}

export function Tile({turn=0,fold,square=false}:{turn?:number;fold?:"Vertical"|"Horizontal"|"Diagonal";square?:boolean}){
  const w = square?60:84;
  const axes={Vertical:"M136 14V202",Horizontal:"M16 108H256",Diagonal:"M"+(136-w)+" 168L"+(136+w)+" 48"};
  // Reflect the bottom-right corner in the diagonal through the centre.
  const projection = (w*w-60*60)/(w*w+60*60);
  const corner = (136+2*projection*w-w)+","+(108-2*projection*60-60);
  return <svg viewBox="0 0 272 216" role="img" aria-label={(square?"Square":"Rectangle")+(fold?" with "+fold.toLowerCase()+" fold":" turned "+turn*90+" degrees")}>
    <rect x={136-w} y="48" width={2*w} height="120" fill="#d8eeeb" stroke={teal} strokeWidth="3"/>
    <g transform={`rotate(${90*turn} 136 108)`}>
      <rect x={136-w} y="48" width={2*w} height="120" fill="#2553ae" fillOpacity=".12" stroke={blue} strokeDasharray="6 4" strokeWidth="3"/>
      {!fold&&<circle cx={145-w} cy="57" r="5" fill={orange}/>}
    </g>
    {fold&&<g stroke={orange} strokeWidth="2" fill="#ffbf78" fillOpacity=".58">
      {fold==="Diagonal" ? <polygon points={(136-w)+",168 "+(136+w)+",48 "+corner}/> :
        <rect x={136-w} y="48" width={fold==="Vertical"?w:2*w} height={fold==="Horizontal"?60:120}/>}
      <path d={axes[fold]} stroke="white" strokeWidth="4"/>
      <path d={axes[fold]} fill="none" strokeWidth="3" strokeDasharray="8 4"/>
    </g>}
    <circle cx="136" cy="108" r="3" fill={ink}/>
  </svg>;
}

// Each face follows the same winding. Project first, then cull the back
// faces. The two pieces touch only at their common rectangular face.
const faces=[[0,1,2],[5,4,3],[0,3,4,1],[1,4,5,2],[2,5,3,0]];
export function PrismFigure({base=6,height=4,length,angle=34,view="Angled",joined=false}:{
  base?:number;height?:number;length:number;angle?:number;view?:View;joined?:boolean;
}){
  const project=camera(view,angle);
  const solids=[false,true].map(other=>prismVertices(base,height,length,other).map(project));
  // Frame the longest prism at the same zoom so changing length keeps the end size fixed.
  const all=[false,true].flatMap(other=>prismVertices(base,height,10,other).map(project));
  const scale=Math.min(320/(2*Math.max(...all.map(p=>Math.abs(p[0])))),200/(2*Math.max(...all.map(p=>Math.abs(p[1])))));
  const colors=[["#9fdfd2","#9fdfd2","#559fa7","#75c2bd","#bee9e5"],["#ffddaf","#ffddaf","#ffe9c6","#f7bd7b","#facb8f"]];
  return <svg viewBox="0 0 400 290" role="img" aria-label={`${view} view. ${joined?"Two triangular prisms form a cuboid.":"One triangular prism."} Base ${base} cm, perpendicular height ${height} cm, length ${length} cm.`}>
    <g stroke={ink} strokeWidth="2" strokeLinejoin="round">
      {solids.slice(0,joined?2:1).map((solid,i)=>faces.map((face,j)=>{
        // Skip the common diagonal when both pieces are joined.
        if(joined&&j===3)return null;
        const points=face.map(v=>solid[v]);
        const [a,b,c]=points;
        const cross=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
        if(cross>=-1e-8)return null;
        return <polygon key={j} fill={colors[i][j]} points={points.map(([x,y])=>(200+scale*x)+","+(130+scale*y)).join(" ")}/>;
      }))}
    </g>
    <g fill={ink} fontSize="16" fontWeight="650" textAnchor="middle">
      {view==="End"&&<>
        <path d={`M${200-base*scale/2} ${130+height*scale/2-13}h13v13`} stroke={ink} strokeWidth="2" fill="none"/>
        <text x="200" y={155+height*scale/2}>{base} cm</text>
        <text x={173-base*scale/2} y="132">{height} cm</text>
      </>}
      {view==="Side"&&<text x="200" y={155+height*scale/2}>Length {length} cm</text>}
      <text x="200" y="280" fill={teal}>{joined?"Two matching halves":"One triangular prism"} · {view.toLowerCase()} view</text>
    </g>
  </svg>;
}
