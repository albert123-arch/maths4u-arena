import {jade,copper} from "./am-vector-plane";
import {probabilityLabel} from "@/lib/public-s2-poisson";
import s from "./curve-plane.module.css";

type Props={
  bars:number[];selected:number[];compare?:number[];
  title:string;detail:string;footer:string;offset?:number;
};

export function CountPlot({bars,selected,compare,title,detail,footer,offset=0}:Props){
  const peak=Math.max(...bars,...(compare??[]),.001);
  const top=Math.ceil(peak*100)/100,step=348/bars.length;
  const y=(value:number)=>254-150*value/top;
  const pos=(i:number)=>57+step*(i+.5);
  const labelEvery=Math.max(1,Math.ceil(bars.length/8));
  return <g data-count-plot="">
    <text x="220" y="52">{title}</text>
    <text x="220" y="79">{detail}</text>
    <path className={s.axis} d="M57 104V254H405"/>
    <path className={s.grid} d="M57 104H405M57 179H405"/>
    <text x="26" y="110">{Number(top.toFixed(2))}</text>
    <text x="31" y="257">0</text>
    {bars.map((p,i)=>{
      const x=pos(i),chosen=selected.includes(offset+i);
      const width=step*(compare ? .37 : .78);
      return <g key={i}>
        <rect x={x-(compare?width:width/2)} y={y(p)} height={254-y(p)} width={width}
          data-count={offset+i} data-selected={chosen} fill={chosen?copper:jade} opacity={chosen?1:.68}>
          <title>{(offset+i)+" · "+probabilityLabel(p)}</title>
        </rect>
        {compare&&<rect x={x} y={y(compare[i])} width={width} height={254-y(compare[i])} fill="none" stroke="currentColor" strokeWidth="1.5"/>}
        {chosen&&<path d={"M"+(x-4)+" "+(y(p)-9)+"h8l-4 6z"} fill="currentColor"/>}
        {i%labelEvery===0&&<text x={x} y="278">{offset+i}</text>}
      </g>;
    })}
    <text x="220" y="314">{footer}</text>
  </g>;
}
