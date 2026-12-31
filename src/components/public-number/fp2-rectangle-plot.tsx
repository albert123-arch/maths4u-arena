import type {RectanglePlot} from "@/lib/public-fp2-rectangles";
import {display} from "@/lib/public-fp1-rational";
import {copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

export function RectangleGraph({p}:{p:RectanglePlot}){
  const {nodes,curve,right}=p;
  const a=nodes[0][0],b=nodes[nodes.length-1][0];
  const top=Math.max(...curve.map(([,y])=>y));
  const X=(x:number)=>72+322*(x-a)/(b-a),Y=(y:number)=>278-220*y/top;
  return <>
    <path d="M72 48V278H408" className={s.axis}/>
    <text x="60" y="64" textAnchor="end">{display(top)}</text>
    <text x="55" y="282">0</text>
    {nodes.slice(0,-1).map(([x],i)=>{
      const [u,y]=nodes[i+Number(right)];
      return <rect data-strip={i} key={i} x={X(x)} y={Y(y)} width={X(nodes[i+1][0])-X(x)}
        height={278-Y(y)} fill={copper} opacity=".9" fillOpacity=".16" stroke={copper} strokeWidth="1.6">
        <title>{display(u)+" gives height "+display(y)}</title>
      </rect>;
    })}
    <polyline className={s.line} points={curve.map(([x,y])=>X(x)+","+Y(y)).join(" ")}/>
    {nodes.map(([x,y],i)=><g key={i}>
      <path d={"M"+X(x)+" 278v6"} className={s.axis}/>
      {i%Math.ceil((nodes.length-1)/4)===0&&i!==nodes.length-1&&
        (i===0||X(b)-X(x)>57)&&<text x={X(x)} y="308">{Number(x.toFixed(2))}</text>}
      {(right?i>0:i<nodes.length-1)&&<circle data-sample cx={X(x)} cy={Y(y)} r="4.3" fill={jade} stroke="var(--page)" strokeWidth="1.5"/>}
    </g>)}
    <text x={X(b)} y="308">{display(b)}</text>
  </>;
}
