import {useState} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {decimalString,estimate,exponent,line,race,type RoundingModel} from "@/lib/public-rounding-tools";
import s from "./rounding-lab.module.css";

function DigitStrip({model,values:[n,p,k]}:ActivityProps<RoundingModel>){
  const dp=model==="decimalLens",firstOnly=model==="sigStart";
  const initial=exponent(n,p),last=firstOnly?initial:dp?-k:initial-k+1;
  const hi=Math.max(initial,0),lo=Math.min(-p,last-1);
  const places=Array.from({length:hi-lo+1},(_,i)=>hi-i);
  const w=Math.min(64,450/(places.length+0.5)),start=260-(places.length+0.5)*w/2+w/2;
  const x=(place:number)=>start+(hi-place+(place<0?0.5:0))*w;
  const placeName=(place:number)=>decimalString(10**Math.max(0,place),Math.max(0,-place));
  return <>
    <strong>{decimalString(n,p)}</strong>
    <svg viewBox="0 0 520 184" role="img" aria-label={"Digit strip for "+decimalString(n,p)+". Highlighted place "+placeName(last)}>
      {n<0&&<text x={start-w/2-12} y="88">−</text>}
      {places.map(place=>{
        const highlight=place===last,next=place===last-1&&!firstOnly,kept=(dp||place<=initial)&&place>=last;
        const digit=Math.floor(Math.abs(n)/10**(place+p))%10;
        return <g key={place} transform={"translate("+x(place)+" 0)"}>
          <rect x={-w*0.46} y="47" width={w*0.92} height="63" rx="6"
            fill={highlight?"var(--jade)":next?"var(--copper)":kept?"var(--tint)":"var(--soft)"}/>
          <text y="89" fontSize="29" fontWeight="bold" fill={highlight||next?"var(--on)":"currentColor"}>{place < -p?0:digit}</text>
          {highlight&&<path d="M0 13V40m-8 -9l8 9 8 -9" stroke="var(--jade)" strokeWidth="3" fill="none"/>}
          {next&&<path d="M0 139V117m-8 9l8 -9 8 9" stroke="var(--copper)" strokeWidth="3" fill="none"/>}
        </g>;
      })}
      {lo<0&&<circle cx={x(0)+0.75*w} cy="100" r="4" fill="currentColor"/>}
      <text x="260" y="169" fontSize="19">{firstOnly?"First significant place":dp?"Last decimal place kept":"Last significant place kept"} · {placeName(last)}</text>
    </svg>
    <small>{firstOnly?"Start counting at the arrow.":"The upper arrow marks the last place to keep. The lower arrow marks the deciding digit."} Extra zeros show unused places.</small>
  </>;
}

function RoundRace({values}:Pick<ActivityProps,"values">){
  const [open,show]=useState(false);
  const [n,p,k]=values,r=race(values);
  return <>
    <svg viewBox="0 0 520 230" role="img" aria-label={"Compare one round with two for "+decimalString(n,p)}>
      <text x="260" y="25" fontWeight="bold">{decimalString(n,p)}</text>
      <path d="M260 35L130 74V163M260 35L390 74V163" stroke="var(--muted)" strokeWidth="2" fill="none"/>
      {[0,1].map(i=><g key={i} transform={"translate("+(130+260*i)+" 0)"}>
        <rect x="-114" y="75" width="228" height="55" rx="9" fill="var(--soft)"/>
        <text y="98" fontSize="18">{i?"First "+(k+1)+" d.p.":"Direct to "+k+" d.p."}</text>
        <text y="121" fontWeight="bold">{i?r.middle:"↓"}</text>
        <rect x="-112" y="163" width="224" height="52" rx="10" fill={i?"var(--copper)":"var(--jade)"}/>
        <text y="197" fill="var(--on)" fontWeight="bold">{open?(i?r.twice:r.once):"?"}</text>
      </g>)}
    </svg>
    <button aria-pressed={open} onClick={()=>show(!open)}>{open?"Hide comparison":"Compare paths"}</button>
  </>;
}

export default function RoundingLab(props:ActivityProps<RoundingModel>){
  const {values,model,change}=props,[a,b,c]=values;
  function visual(){
    switch(model){
      case "roundLine":{
        const {left,mid,right,part}=line(values),x=60+400*part;
        return <>
          <svg viewBox="0 0 520 191" role="img" aria-label={"Number line from "+left+" to "+right+" with "+a+" marked"}>
            <text x="260" y="24">Nearest {10**b}</text>
            <path d="M60 109H460M60 94v30M260 94v30M460 94v30" stroke="currentColor" strokeWidth="2"/>
            {[left,mid,right].map((v,i)=><text key={v} x={60+200*i} y="153" fontSize="20">{v}</text>)}
            <text x={x} y="64" fontWeight="bold" fill="var(--copper)" fontSize="21">{a}</text>
            <path d={"M"+x+" 72V109"} stroke="var(--copper)" strokeWidth="3"/>
            <circle cx={x} cy="109" r="9" fill="var(--copper)"/>
          </svg>
          <div>{["Just below","Halfway","Just above"].map((title,i)=>
            <button key={i} onClick={()=>change(0,mid+i-1)}>{title}</button>)}</div>
          <small>Place 1 means tens, 2 hundreds, 3 thousands, 4 ten thousands and 5 hundred thousands.</small>
        </>;
      }
      case "roundRace":return <RoundRace key={values.join()} values={values}/>;
      case "estimateFactors":{
        const e=estimate(values);
        return <svg viewBox="0 0 520 187" role="img" aria-label={"Round "+a+" times "+b+" divided by "+c+" to easier inputs"}>
          {[e.a,e.b,e.c].map((v,i)=><g key={i} transform={"translate("+(84+176*i)+" 0)"}>
            <text y="41">{values[i]}</text>
            <path d="M0 57V92m-8 -9l8 9 8 -9" stroke="var(--copper)" strokeWidth="3" fill="none"/>
            <rect x="-65" y="106" width="130" height="55" rx="10" fill="var(--jade)"/>
            <text y="142" fill="var(--on)" fontWeight="bold">{v}</text>
            {i<2&&[40,142].map(y=><text key={y} x="88" y={y}>{i?"÷":"×"}</text>)}
          </g>)}
        </svg>;
      }
      case "divideCare":{
        const left=a%b,full=Math.floor(a/b);
        return <svg viewBox="0 0 520 195" role="img" aria-label={full+" complete groups, "+left+" units left over"}>
          <text x="260" y="32">{a} ÷ {b}</text>
          <text x="260" y="70" fontSize="20">{full} complete groups</text>
          <rect x="48" y="88" width="424" height="48" rx="5" fill="var(--soft)" stroke="var(--jade)"/>
          <rect x="48" y="88" width={424*left/b} height="48" rx="5" fill="var(--copper)"/>
          {b<=30&&Array.from({length:b-1},(_,i)=><path key={i} d={"M"+(48+424*(i+1)/b)+" 88v48"} stroke="var(--page)" strokeWidth="2"/>)}
          <text x="260" y="173" fontSize="19">{left} of {b} units in the next group · {c} d.p. requested</text>
        </svg>;
      }
      default:return <DigitStrip {...props}/>;
    }
  }
  return <div className={s.visual}>{visual()}</div>;
}
