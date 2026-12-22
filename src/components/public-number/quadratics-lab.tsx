import type {ActivityProps} from "@/lib/public-activities";
import {boxMesh} from "@/lib/public-solid-view";
import {SolidTurn} from "@/components/public-number/solid-turn";
import {boxValues,zeros,type QuadraticsModel} from "@/lib/public-quadratics-tools";
import {combine} from "@/lib/public-simplifying-tools";
import {linear} from "@/lib/public-brackets-tools";
import s from "./quadratics-lab.module.css";

type Props=ActivityProps<QuadraticsModel>;
function Box({values,change}:Props){
  const {sides}=boxValues(values);
  const labels=sides.map((side,i)=>linear(1,values[i])+" = "+side);
  return <>
    <strong>At x = {values[3]}</strong>
    <SolidTurn mesh={boxMesh(sides[0],sides[1],sides[2])} label={"Cuboid "+sides.join(" by ")} turn={values[4]} rotate={angle=>change(4,angle)}/>
    <table aria-label="Dimensions of the cuboid">
      <thead><tr>{["Width","Height","Depth"].map(t=><th scope="col" key={t}>{t}</th>)}</tr></thead>
      <tbody><tr>{labels.map((t,i)=><td key={i}>{t}</td>)}</tr></tbody>
    </table>
    <button type="button" onClick={()=>change(3,values[3]===25?10:values[3]+1)}>Try another x</button>
  </>;
}

function Square({values:[a,b,x],change}:Props){
  const side=a*x,end=side+b,k=220/Math.max(side,end),width=Math.abs(b)*k,offset=k*Math.min(side,end);
  const base="("+linear(a,b)+")²";
  return <>
    <strong>{base} at x = {x}</strong>
    <svg role="img" viewBox="0 0 460 264" aria-label={"Square of side "+end+". Two signed strips of area "+side*b+" each and a corner correction of "+b*b}>
      <g transform="translate(120 22)" stroke="currentColor" strokeWidth="2">
        <rect width={side*k} height={side*k} fill="var(--jade)" fillOpacity=".16"/>
        <g fill="var(--copper)" fillOpacity=".4" strokeDasharray={b<0?"6 3":undefined}>
          <rect x={offset} width={width} height={side*k}/>
          <rect y={offset} width={side*k} height={width}/>
        </g>
        <rect x={offset} y={offset} width={width} height={width} fill="var(--jade)" fillOpacity=".42"/>
        <rect width={end*k} height={end*k} fill="none" stroke="var(--jade)" strokeWidth="5"/>
      </g>
    </svg>
    <p>Base {side**2} · {b<0?"remove":"add"} two strips of {Math.abs(side*b)} · {b<0?"restore":"add"} corner {b*b}</p>
    <button type="button" onClick={()=>change(1,b?-b:1)}>{b?"Reverse shift":"Add one"}</button>
  </>;
}

function Split({values:[a,b,mode],change}:Props){
  const k=Math.min(426/(a+b),225/a),w=(a-b)*k,t=b*k;
  return <>
    <strong>{mode?(a+b)+" × "+(a-b):a+"² − "+b+"²"}</strong>
    <svg role="img" viewBox="0 0 480 272" aria-label={mode?"Rectangle with a rotated strip of width "+b:"Square of side "+a+" with a corner of side "+b+" cut away"}>
      <g transform={"translate("+(240-k*(mode?a+b:a)/2)+" "+(136-(mode?w:a*k)/2)+")"} stroke="currentColor" strokeWidth="2">
        <rect width={a*k} height={w} fill="var(--jade)" fillOpacity=".28"/>
        {!mode&&<rect x={w} y={w} width={t} height={t} strokeDasharray="6 4" fill="none"/>}
        <rect x={mode?a*k:0} y={mode?0:w} width={mode?t:w} height={mode?w:t} fill="var(--copper)" fillOpacity=".6"/>
      </g>
    </svg>
    <button type="button" onClick={()=>change(2,1-mode)}>{mode?"Restore the cut":"Turn the strip"}</button>
  </>;
}

function Signs({values:[a,b,sum,product],change}:Props){
  return <>
    <strong>Target · {combine([1,sum,product],["x²","x",""])}</strong>
    <svg viewBox="0 0 480 204" role="img" aria-label={"Trial "+a+" and "+b+". Sum "+(a+b)+", product "+a*b}>
      {[a,b].map((v,i)=><g key={i} transform={"translate(240 "+(57+88*i)+")"}>
        <line x1="-192" x2="192" stroke="currentColor" opacity=".4" strokeWidth="2"/>
        <path d="M0 -11V11" stroke="currentColor" strokeWidth="2"/>
        <line x2={12*v} stroke={i?"var(--copper)":"var(--jade)"} strokeWidth="9"/>
        <circle cx={12*v} r="10" fill={i?"var(--copper)":"var(--jade)"}/>
        <text x={12*v} y="-20" fontSize="26" fill="currentColor" textAnchor="middle">{v}</text>
      </g>)}
    </svg>
    <table aria-label="Compare the trial pair with both targets">
      <thead><tr><th scope="col">Test</th><th scope="col">Trial</th><th scope="col">Target</th></tr></thead>
      <tbody>{[["Sum",a+b,sum],["Product",a*b,product]].map(([title,v,t])=>
        <tr key={title}><th scope="row">{title}</th><td>{v}</td><td>{t}{v===t?" ✓":""}</td></tr>)}</tbody>
    </table>
    {[a,b].map((v,i)=><button key={i} type="button" onClick={()=>change(i,v?-v:1)}>{v?"Negate ":"Set to 1 · "}{i?"second":"first"}</button>)}
  </>;
}

function ZeroGraph({values,change}:Props){
  const [a,b,x]=values,{roots,low,mid,y}=zeros(values);
  const X=(v:number)=>240+21*v;
  const top=Math.max(12,-low/2,y+3),bottom=Math.min(-6,low-3);
  const Y=(v:number)=>28+228*(top-v)/(top-bottom);
  // Clip the parabola at the top and the two vertical edges of the grid.
  const left=Math.max(-10,mid-Math.sqrt(top-low)),right=Math.min(10,mid+Math.sqrt(top-low));
  const f=(t:number)=>(t+a)*(t+b);
  const controlY=f(left)+(right-left)*(left-mid);
  const eq="y = ("+linear(1,a)+")("+linear(1,b)+")";
  return <>
    <strong>{eq}</strong>
    <svg viewBox="0 0 480 304" role="img" aria-label={eq+". Zeros at "+roots.join(" and ")+". Probe at "+x+", "+y}>
      <path d={"M30 "+Y(0)+"H450M240 18V268"} stroke="currentColor" strokeWidth="2" fill="none"/>
      <g fill="currentColor" fontSize="20" textAnchor="middle">
        {[-10,-5,0,5,10].map(t=><g key={t}>
          <path d={"M"+X(t)+" 24V266"} stroke="currentColor" strokeDasharray="3 5" opacity=".35"/>
          <text x={X(t)} y="292">{t}</text>
        </g>)}
        <text x="466" y={Y(0)+5}>x</text><text x="258" y="20">y</text>
      </g>
      <path d={"M"+X(left)+" "+Y(f(left))+" Q"+X((left+right)/2)+" "+Y(controlY)+" "+X(right)+" "+Y(f(right))} stroke="var(--jade)" strokeWidth="4" fill="none"/>
      {roots.map(t=><circle key={t} cx={X(t)} cy={Y(0)} r="7" fill="var(--jade)"/>)}
      <path d={"M"+X(x)+" "+Y(0)+"V"+Y(y)} stroke="var(--copper)" strokeDasharray="5 3" strokeWidth="3"/>
      <circle cx={X(x)} cy={Y(y)} r="10" stroke="var(--copper)" strokeWidth="4" fill="none"/>
    </svg>
    <p>Probe ({x}, {y}) · vertical scale adjusts to the probe</p>
    <button type="button" onClick={()=>change(2,-a)}>Zero first factor</button>
    <button type="button" onClick={()=>change(2,-b)}>Zero second factor</button>
    <button type="button" onClick={()=>change(1,a)}>Repeat first factor</button>
  </>;
}

export default function QuadraticsLab(props:Props){
  const Scene={qaBox:Box,qaSquare:Square,qaSplit:Split,qaSign:Signs,qaZero:ZeroGraph}[props.model];
  return <div className={s.lab}><Scene {...props}/></div>;
}
