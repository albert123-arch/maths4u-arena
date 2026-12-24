import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {expandPair,type ExpandTermsModel} from "@/lib/public-s8-expanding-brackets-tools";

export default function ExpandTermsLab({values:v,change}:ActivityProps<ExpandTermsModel>){
  const [k,,,,b,step,reverse]=v,{outside,first,left,right,expanded}=expandPair(v);
  return <div className={s.lab}>
    <p>{reverse?"Factor from "+expanded:"Expand "+outside+"("+first+(b<0?" − ":" + ")+Math.abs(b)+")"}</p>
    <svg viewBox="0 0 352 219" role="img" aria-label={"Common factor "+outside+". "+(reverse?"Products "+left+", "+right:"Bracket terms "+first+", "+b)+". Paths shown "+step}>
      <rect x="129" y="5" width="94" height="40" rx="7" fill="var(--jade)" fillOpacity=".2" stroke="currentColor"/>
      <text x="176" y="32" textAnchor="middle">{outside}</text>
      {[first,String(b)].map((term,i)=>{
        const on=i<step,product=i?right:left,x=i?260:92;
        return <g key={i}>
          <path d={"M176 45L"+x+" 88"} className={on?s.line:s.guide}/>
          <g transform={"translate("+x+" 0)"}>
            <rect x="-54" y="88" width="108" height="41" rx="6" className={s.axis}/>
            <text y="115" textAnchor="middle">{reverse?product:term}</text>
            <path d="M0 129v35m-5-6 5 6 5-6" className={on?s.span:s.guide}/>
            <text x="12" y="152">{reverse?"÷":"×"} {outside}</text>
            <rect x="-61" y="168" width="122" height="42" rx="5" fill="var(--copper)" fillOpacity=".13" stroke="currentColor"/>
            <text y="194" textAnchor="middle">{on?reverse?k?term:"?":product:"?"}</text>
          </g>
        </g>;
      })}
    </svg>
    {reverse&&!k&&<p>Choose a non-zero factor to work backwards.</p>}
    <button type="button" onClick={()=>change(5,(step+1)%3)}>{["First path","Both paths","Cover paths"][step]}</button>
    <button type="button" onClick={()=>change(0,-k)}>Opposite factor</button>
    <button type="button" onClick={()=>change(6,1-reverse)}>{reverse?"Expand":"Read in reverse"}</button>
  </div>;
}
