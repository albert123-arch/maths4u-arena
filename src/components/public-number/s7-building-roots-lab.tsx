import type {ActivityProps} from "@/lib/public-activities";
import {cubeBorder,powerGap,type BuildingRootsModel} from "@/lib/public-s7-building-roots-tools";
import s from "./curve-plane.module.css";

export default function BuildingRootsLab({model,values:[n,p],change}:ActivityProps<BuildingRootsModel>){
  if(model==="s7PowerGap"){
    const {first,second,gap}=powerGap(n,p),w=320*first/second,sup=p===2?"²":"³";
    return <div className={s.lab}>
      <svg viewBox="0 0 360 210" role="img" aria-label={"Power "+p+". "+first+" increases to "+second+". The difference is "+gap}>
        {[first,second].map((v,i)=><g key={i} transform={"translate(20 "+(i?90:10)+")"}>
          <text x="0" y="20">{n+i}{sup} = {v}</text>
          <rect y="31" width={w} height="34" fill="var(--jade)" fillOpacity=".35" stroke="currentColor"/>
          {i===1&&<>
            <rect x={w} y="31" width={320-w} height="34" fill="var(--copper)" fillOpacity=".22" stroke="currentColor"/>
            {Array.from({length:Math.floor((320-w)/8)},(_,j)=><path key={j} d={"M"+(w+j*8+2)+" 32l4 32"} stroke="currentColor" strokeWidth="1.5"/>)}
            <path d={"M"+w+" 72v9H320v-9"} className={s.axis}/>
            <text x="320" y="108" textAnchor="end">Extra {gap}</text>
          </>}
        </g>)}
      </svg>
      {["Compare squares","Compare cubes"].map((label,i)=><button key={label} type="button" aria-pressed={p===i+2} onClick={()=>change(1,i+2)}>{label}</button>)}
    </div>;
  }
  const {inner,outer,added}=cubeBorder(n),unit=252/outer;
  return <div className={s.lab}>
    <p>Side {Array.from({length:n},(_,i)=>i+1).join(" + ")} = {outer}</p>
    <svg viewBox="0 0 342 316" role="img" aria-label={"Square of side "+outer+". Previous side "+inner+". The new band adds "+added+" unit squares."}>
      <g transform="translate(22 22)">
        {Array.from({length:n},(_,i)=>{
          const {inner:a,outer:b}=cubeBorder(i+1),x=a*unit,y=b*unit;
          return <path key={i} d={"M"+x+" 0H"+y+"V"+y+"H0V"+x+"H"+x+"Z"} stroke="currentColor" strokeWidth="1.5" fill={i+1===n?"var(--copper)":"var(--jade)"} fillOpacity={i+1===n ? .56 : i%2 ? .13 : .32}/>;
        })}
        {!!p&&Array.from({length:outer-1},(_,i)=>{
          const z=(i+1)*unit;
          return <path key={i} d={"M"+z+" 0v252M0 "+z+"h252"} className={s.grid}/>;
        })}
        <path d={"M"+inner*unit+" "+inner*unit+"H252"} className={s.guide}/>
        <path d={"M260 "+inner*unit+"h8V252h-8"} className={s.axis}/>
        <text x="278" y={unit*(inner+n/2)+6}>{n}</text>
        <text x="126" y="282" textAnchor="middle">New band width {n}</text>
      </g>
    </svg>
    <button type="button" disabled={n===1} onClick={()=>change(0,n-1)}>Remove band</button>
    <button type="button" disabled={n===9} onClick={()=>change(0,n+1)}>Add band</button>
    <button type="button" aria-pressed={!!p} onClick={()=>change(1,1-p)}>Unit grid</button>
  </div>;
}
