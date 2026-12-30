import {entry,type MatrixBoard} from "@/lib/public-fp1-matrix";
import {copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

function Group({grid,x,y,side}:{grid:MatrixBoard["left"];x:number;y:number;side:string}){
  const {data,highlight,label}=grid,cols=data[0].length;
  const dx=cols===3?54:68,dy=29,w=dx*cols/2+4,h=(dy*data.length)/2+2;
  const orange=side==="right",ink=orange?copper:jade;
  return <g transform={"translate("+x+" "+y+")"} data-matrix-block={side}>
    <text y={-h-12}>{label}</text>
    <path d={"M"+(10-w)+" "+(-h)+"H"+(-w)+"V"+h+"h10M"+(w-10)+" "+(-h)+"H"+w+"V"+h+"h-10"} className={s.axis}/>
    {data.map((row,r)=>row.map((v,c)=>{
      const active=highlight.includes(r*cols+c),label=entry(v);
      return <g key={r+"-"+c} data-matrix-cell={(r+1)+","+(c+1)}
        transform={"translate("+((c-(cols-1)/2)*dx)+" "+((r-(data.length-1)/2)*dy)+")"}>
        {active&&<rect data-matrix-focus x={2-dx/2} y="-13" width={dx-4} height="26" rx="4" stroke={ink} strokeWidth="2"
          strokeDasharray={orange?"4 2":""} fill={ink} fillOpacity=".16"/>}
        <text y="6" style={{fontSize:Math.min(19,1.4*(dx-8)/label.length)}}>{label}</text>
      </g>;
    }))}
  </g>;
}
export function MatrixDisplay({p}:{p:MatrixBoard}){
  return <>
    <Group grid={p.left} x={111} y={118} side="left"/>
    <text x="220" y="124" style={{fontSize:23}}>{p.symbol}</text>
    <Group grid={p.right} x={329} y={118} side="right"/>
    {p.result?<Group grid={p.result} x={220} y={249} side="result"/>:
      <g data-matrix-stop>
        <rect x="74" y="211" width="292" height="53" rx="10" fill={copper} fillOpacity=".12" stroke={copper}/>
        <text x="220" y="244">Operation unavailable</text>
      </g>}
    <text x="220" y="320">{p.detail}</text>
  </>;
}
