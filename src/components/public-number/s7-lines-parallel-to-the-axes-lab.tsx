import type {ActivityProps} from "@/lib/public-activities";
import {edges,type AxisParallelsModel} from "@/lib/public-s7-lines-parallel-to-the-axes-tools";
import s from "./curve-plane.module.css";

const X=(n:number)=>188+24*n,Y=(n:number)=>170-24*n;
export default function AxisParallelsLab({model,values,change}:ActivityProps<AxisParallelsModel>){
  const square=model==="s7SquareCentre",i=square?3:4,show=values[i],{left,right,low,high,x,y,area}=edges(values,square);
  return <div className={s.lab}>
    <svg viewBox="0 0 368 358" role="img" aria-label={"Vertical lines at "+left+" and "+right+", horizontal lines at "+low+" and "+high+(area?". Centre ("+x+", "+y+")":". No enclosed area")}>
      {Array.from({length:13},(_,j)=><g key={j}>
        <path d={"M44 "+Y(j-6)+"H332M"+X(j-6)+" 26V314"} className={j===6?s.axis:s.grid}/>
        <text x={X(j-6)} y="340" textAnchor="middle">{j-6}</text>
        <text x="35" y={Y(j-6)+6} textAnchor="end">{j-6}</text>
      </g>)}
      <text x="342" y="176">x</text><text x="182" y="18">y</text>
      <rect x={X(left)} y={Y(high)} width={24*(right-left)} height={24*(high-low)} fill="var(--jade)" fillOpacity=".18"/>
      <path d={"M"+X(left)+" 26V314M"+X(right)+" 26V314"} className={s.line}/>
      <path d={"M44 "+Y(high)+"H332M44 "+Y(low)+"H332"} className={s.other}/>
      {!!area&&!!show&&<path d={"M"+X(left)+" "+Y(low)+"L"+X(right)+" "+Y(high)+"M"+X(left)+" "+Y(high)+"L"+X(right)+" "+Y(low)} className={s.guide}/>}
      {!!area&&(square||!!show)&&<path d={"M"+(X(x)-7)+" "+Y(y)+"h14M"+X(x)+" "+(Y(y)-7)+"v14"} className={s.axis}/>}
    </svg>
    <p>{area?"Solid vertical · dashed horizontal":"Two lines coincide. Separate them to form a rectangle."}</p>
    <button type="button" onClick={()=>change(i,1-show)}>{show?"Hide diagonals":"Draw diagonals"}</button>
  </div>;
}
