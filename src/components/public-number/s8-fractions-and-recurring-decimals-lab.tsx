import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {divisors,marks,recurringDigits,screenReading,type CycleDigitsModel} from "@/lib/public-s8-fractions-and-recurring-decimals-tools";

export default function CycleDigitsLab({model,values:v,change}:ActivityProps<CycleDigitsModel>){
  const [n,card,first,last]=v,dots=model==="s8DotCheck",d=dots?divisors[card-1]:card;
  const {digits,whole}=recurringDigits(n,d);
  const display=dots?"First dot "+first+" · last dot "+last:(last?"Rounded":"Cut off")+" · "+screenReading(v).text;
  return <div className={s.lab}>
    <svg viewBox="0 0 462 195" role="img" aria-label={n+" divided by "+d+". First twelve decimal places "+whole+"."+digits+". "+display}>
      <text x="231" y="27" textAnchor="middle">{n} ÷ {d}</text>
      <text x="61" y="87" textAnchor="end" style={{fontSize:23}}>{whole}.</text>
      {digits.split("").map((digit,index)=>{
        const i=index+1,x=82+32*index;
        return <g key={i}>
          <rect className={s.grid} x={x-15} y={62} width={30} height={36}/>
          {dots&&(i===first||i===last)&&<circle cx={x} cy={51} r={5} className={s.point}/>}
          <text x={x} y="87" textAnchor="middle" style={{fontSize:22}}>{digit}</text>
          <text x={x} y="126" textAnchor="middle">{i}</text>
        </g>;
      })}
      {!dots&&<path className={s.span} d={"M66 104h"+32*first}/>}
      <text x="231" y="171" textAnchor="middle">{display}</text>
    </svg>
    {dots?<>
      <button type="button" onClick={()=>change(2,first%12+1)}>Move first dot</button>
      <button type="button" onClick={()=>change(3,last%12+1)}>Move last dot</button>
      <button type="button" onClick={()=>change(1,card%divisors.length+1)}>Next divisor</button>
      {marks(v).period===0&&<p>This fraction terminates. Remove both dots in your written answer.</p>}
    </>:<>
      <button type="button" aria-pressed={!!last} onClick={()=>change(3,1-last)}>Round the display</button>
      <button type="button" onClick={()=>change(2,first===9?1:first+1)}>{first===9?"One place":"One more place"}</button>
    </>}
    <p>Positions count from the decimal point. The strip shows twelve places, with zeroes added after a terminating decimal.</p>
  </div>;
}
