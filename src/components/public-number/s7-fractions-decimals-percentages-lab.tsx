import type {ActivityProps} from "@/lib/public-activities";
import {barCells,sampledCells,type FractionPercentsModel} from "@/lib/public-s7-fractions-decimals-percentages-tools";
import s from "./curve-plane.module.css";

const cells=(n:number)=>Array.from({length:n},(_,i)=>i);
const end=(i:number)=>[105*Math.sin(i*Math.PI/5),-105*Math.cos(i*Math.PI/5)].join(" ");
export default function FractionPercentsLab({model,values:v,change}:ActivityProps<FractionPercentsModel>){
  const [a,b,c,d]=v;
  if(model==="s7WheelTen"){
    return <div className={s.lab}>
      <svg viewBox="-132 -132 264 264" role="img" aria-label={a+" of ten equal sectors coloured. Counting "+(b?"the uncoloured":"the coloured")+" part."}>
        {cells(10).map(i=><g key={i}>
          <path d={"M0 0L"+end(i)+"A105 105 0 0 1 "+end(i+1)+"Z"} fill={i<a?"var(--jade)":"var(--page)"} stroke="currentColor"/>
          {(i<a)===!b&&<path transform={"rotate("+(36*i+18)+")"} d="M0 -111V-123" className={s.span}/>}
        </g>)}
      </svg>
      <button type="button" onClick={()=>change(1,1-b)}>{b?"Count coloured":"Count uncoloured"}</button>
      <button type="button" disabled={a===10} onClick={()=>change(0,a+1)}>Colour one more</button>
    </div>;
  }
  if(model==="s7ColourHundred"){
    const {counts,valid}=sampledCells(v),label=["solid","striped","empty","solid and striped"][c-1];
    return <div className={s.lab}>
      <p>{valid?"Count "+label+" tiles":"Too many marked tiles. Reduce either count."}</p>
      <svg viewBox="0 0 264 264" role="img" aria-label={valid?counts.join(", ")+" solid, striped and empty tiles. Count "+label:"More than one whole selected"}>
        {valid&&cells(100).map(i=>{
          const group=i<a?1:i<a+b?2:3,mark=d&&(c===4?group<3:group===c);
          return <g key={i} transform={"translate("+(3+i%10*26)+" "+(3+Math.floor(i/10)*26)+")"}>
            <rect width="24" height="24" stroke="currentColor" fill={group===1?"var(--jade)":"var(--page)"}/>
            {group===2&&<path d="M1 13L13 1M1 23L23 1M11 23L23 11" className={s.axis}/>}
            {!!mark&&<rect x="3" y="3" width="18" height="18" className={s.span}/>}
          </g>;
        })}
      </svg>
      <button type="button" onClick={()=>change(2,c%4+1)}>Next group</button>
      <button type="button" onClick={()=>change(3,1-d)}>{d?"Hide outlines":"Outline group"}</button>
    </div>;
  }
  const eighths=model==="s7EightShares",{groups,marked,valid}=eighths?{groups:8,marked:a*12.5,valid:true}:barCells(v);
  const lines=eighths&&!c?4:groups;
  return <div className={s.lab}>
    <p>{eighths?"Whole · "+b:groups+" equal groups"}{!valid&&" · too many groups shaded"}</p>
    <svg viewBox="0 0 384 138" role="img" aria-label={valid?(eighths?a:b)+" of "+groups+" groups shaded":"Selection exceeds the whole"}>
      <rect x="12" y="28" width={valid?3.6*marked:0} height="58" fill="var(--jade)" fillOpacity=".65"/>
      {!eighths&&!!c&&cells(99).map(i=><path key={i} d={"M"+(12+3.6*(i+1))+" 28v58"} className={s.grid}/>)}
      <rect x="12" y="28" width="360" height="58" className={s.axis}/>
      {cells(lines-1).map(i=><path key={i} d={"M"+(12+360*(i+1)/lines)+" 28v58"} className={s.axis} style={{strokeWidth:lines>25?1:2}}/>)}
      <text x="12" y="115">0%</text><text x="192" y="115" textAnchor="middle">50%</text><text x="372" y="115" textAnchor="end">100%</text>
    </svg>
    <button type="button" onClick={()=>change(2,1-c)}>{eighths?(c?"Show quarters":"Split quarters"):(c?"Hide hundredths":"Show hundredths")}</button>
    {!eighths&&<button type="button" onClick={()=>change(1,Math.min(groups,b+1))}>{valid?"Add a group":"Fit whole"}</button>}
  </div>;
}
