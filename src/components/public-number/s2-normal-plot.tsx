import {jade,copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Props={
  mean:number;sd:number;low?:number;high?:number;outside?:boolean;
  heading:string;sub:string;foot:string;
};

export function NormalPlot({mean,sd,low,high,outside=false,heading,sub,foot}:Props){
  const z=(x:number)=>(x-mean)/sd;
  const span=Math.max(3.7,low===undefined?0:Math.abs(z(low))+.6,high===undefined?0:Math.abs(z(high))+.6);
  const left=low===undefined?-span:z(low),right=high===undefined?span:z(high);
  const X=(v:number)=>220+182*v/span;
  const Y=(v:number)=>246-134*Math.exp(-v*v/2);
  const path=(a:number,b:number)=>Array.from({length:121},(_,i)=>{
    const v=a+(b-a)*i/120;
    return (i?"L":"M")+X(v).toFixed(2)+" "+Y(v).toFixed(2);
  }).join("");
  const areas=outside?[[-span,left],[right,span]]:[[left,right]];
  return <g data-normal-area={outside?"outside":"inside"}>
    <text x="220" y="51">{heading}</text><text x="220" y="80">{sub}</text>
    {areas.map(([a,b],i)=>{
      const from=Math.max(-span,a),to=Math.min(span,b);
      return from<to?<path key={i} d={path(from,to)+"V246H"+X(from)+"Z"} fill={jade} fillOpacity=".42"/>:null;
    })}
    <path d={path(-span,span)} stroke={copper} strokeWidth="3" fill="none"/>
    <path className={s.axis} d="M37 246H403"/>
    {[low,high].map((v,i)=>v!==undefined&&Math.abs(z(v))<=span?
      <path key={i} className={s.guide} d={"M"+X(z(v))+" 99V246"}/>:null)}
    {[-3,0,3].map(k=><text key={k} x={X(k)} y="273">{Number((mean+k*sd).toFixed(2))}</text>)}
    <text x="220" y="313">{foot}</text>
  </g>;
}
