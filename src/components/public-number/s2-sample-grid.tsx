import {jade,copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Props={
  labels:string[];picks:number[];excluded:number[];
  heading:string;detail:string;status:string;
};
export function SampleGrid({labels,picks,excluded,heading,detail,status}:Props){
  const columns=labels.length>12?6:4;
  const rows=Math.ceil(labels.length/columns);
  return <g data-grid="sample">
    <text x="220" y="52">{heading}</text>
    <text x="220" y="80">{detail}</text>
    {labels.map((label,k)=>{
      const id=k+1,copies=picks.filter(v=>v===id).length,missing=excluded.includes(id);
      const x=220+(k%columns-(columns-1)/2)*(columns===6?59:81);
      const y=185+(Math.floor(k/columns)-(rows-1)/2)*(rows===4?43:54);
      return <g key={id} transform={"translate("+x+" "+y+")"} data-copies={copies}>
        <title>{"Unit "+id+" · "+label+(missing?" · excluded":" · drawn "+copies+" times")}</title>
        <circle r="17" fill={copies?copper:"none"} fillOpacity=".22" stroke={copies?copper:jade}
          strokeWidth={copies?3:1.5} strokeDasharray={missing?"3 4":undefined}/>
        <text y="6">{label}</text>
        {missing&&<path d="M-14 14L14 -14" className={s.axis}/>}
        {copies>1&&<circle r="20" fill="none" stroke={copper} strokeWidth="2"/>}
      </g>;
    })}
    <text x="220" y="302">{status}</text>
  </g>;
}
