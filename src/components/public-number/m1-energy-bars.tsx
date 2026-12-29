import {motionValue as f} from "@/lib/public-m1-motion";
import {copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type ThreeRows=[[string,number],[string,number],[string,number]];

// The three bars share one signed scale, including at zero and when all values are negative.
export function EnergyBars({rows,unit="J",scale=0}:{rows:ThreeRows;unit?:string;scale?:number}){
  const amounts=rows.map(([,v])=>v),lo=Math.min(0,...amounts),hi=Math.max(0,...amounts);
  const width=378/Math.max(1,hi-lo,scale),zero=31-lo*width;
  return <g data-energy-bars={unit}>
    {rows.map(([label,value],n)=>{
      const y=180+54*n,x=zero+value*width;
      return <g key={n} data-quantity={label} data-amount={f(value)}>
        <text x="30" y={y} textAnchor="start">{label}</text>
        <text x="410" y={y} textAnchor="end">{f(value)} {unit}</text>
        <path d={"M31 "+(y+17)+"H409"} className={s.grid}/>
        <rect x={Math.min(x,zero)} y={y+10} width={Math.abs(x-zero)} height="14" rx="3"
          fill={value<0?copper:jade}/>
        <path d={"M"+zero+" "+(y+6)+"v22"} className={s.axis}/>
      </g>;
    })}
  </g>;
}
