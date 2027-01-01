import {jade,copper} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Props={
  heading:string;detail:string;status:string;
  bars:number[];left:number;right:number;obs:number;last?:number;accept?:boolean;
};
export function CriticalBars({heading,detail,status,bars,left,right,obs,last=bars.length-1,accept=false}:Props){
  const top=Math.ceil(100*Math.max(...bars))/100;
  const width=348/(last+1);
  const centre=(k:number)=>55+width*(k+.5);
  const every=Math.max(1,Math.ceil((last+1)/9));
  return <g data-observed={obs}>
    <text x="220" y="51">{heading}</text>
    <text x="220" y="79">{detail}</text>
    <path className={s.axis} d="M55 112V243H404"/>
    <path className={s.grid} d="M55 112H403M55 178H403"/>
    <text x="26" y="117">{top}</text><text x="30" y="248">0</text>
    {bars.slice(0,last+1).map((v,k)=>{
      const chosen=accept?k>left&&k<right:k<=left||k>=right;
      const h=131*v/top,x=centre(k);
      return <g key={k} data-in-event={chosen}>
        <rect x={x-.4*width} y={243-h} width={.8*width} height={h} fill={chosen?copper:jade} opacity={chosen?1:.65}>
          <title>{k+" · "+v.toPrecision(4)+(chosen?" · selected":"")}</title>
        </rect>
        {chosen&&<path stroke={copper} strokeWidth="5" d={"M"+(x-.4*width)+" 252h"+(.8*width)}/>}
        {obs===k&&<path d={"M"+(x-6)+" "+(231-h)+"h12l-6 9Z"} fill="currentColor"/>}
        {k%every===0&&<text x={x} y="277">{k}</text>}
      </g>;
    })}
    {last<bars.length-1&&<text x="417" y="244">→</text>}
    <text x="220" y="313">{status}</text>
  </g>;
}
