import type {ActivityProps} from "@/lib/public-activities";
import {rightTest,type PythagorasModel} from "@/lib/public-pythagoras-tools";
import s from "./pythagoras-lab.module.css";

type Props=ActivityProps<PythagorasModel>;
const tag=(x:number,y:number,r:number)=>"M"+x+" "+(y-r)+"h"+r+"v"+r;
function Turn({values:[a,b,t],change}:Props){
  const k=241/Math.hypot(a,b),w=a*k,h=b*k;
  const corners=[[-w/2,h/2],[w/2,h/2],[-w/2,-h/2]];
  return <>
    <strong>AB = {a} · AC = {b}</strong>
    <svg viewBox="0 0 480 344" role="img" aria-label={"Triangle ABC turned "+t+" degrees. Angle A is right. AB is "+a+" and AC is "+b}>
      <g transform={"translate(240 172) rotate("+t+")"}>
        <polygon points={corners.join(" ")} className={s.shape}/>
        <path className={s.marker} d={tag(-w/2,h/2,Math.min(20,w/3,h/3))}/>
        {corners.map(([x,y],i)=><g key={i} transform={"translate("+1.24*x+" "+1.24*y+") rotate("+(-t)+")"}>
          <text y={8}>{"ABC"[i]}</text>
        </g>)}
      </g>
    </svg>
    <button type="button" onClick={()=>change(2,(t+90)%360)}>Quarter turn</button>
    <button type="button" onClick={()=>change(2,(t+37)%360)}>Turn 37°</button>
  </>;
}

function Tiles({values:[a,b,mode],change}:Props){
  const k=270/(a+b),w=k*a,h=k*b;
  const diamond=[[w,0],[270,w],[h,270],[0,h]];
  return <>
    <strong>Outer side {a+b} · each triangle {a*b/2} square units</strong>
    <svg role="img" viewBox="0 0 460 310" aria-label={mode?"Two uncovered squares of sides "+a+" and "+b:"Four equal triangles leave a central square of side c"}>
      <g transform="translate(95 20)">
        <rect width={270} height={270} className={s.shape}/>
        {mode?<><rect width={w} height={w} className={s.tile}/>
          <rect x={w} y={w} width={h} height={h} className={s.tile}/>
          <path d={"M"+w+" 0L270 "+w+"M0 "+w+"L"+w+" 270"} className={s.marker}/>
          {w>50&&<text x={w/2} y={w/2+8}>a²</text>}
          {h>50&&<text x={w+h/2} y={w+h/2+8}>b²</text>}</>:
          <><polygon className={s.tile} points={diamond.join(" ")}/><text x="135" y="143">c²</text></>}
      </g>
    </svg>
    <p>{mode?"Two squares · "+a*a+" and "+b*b:"One square · subtract the four triangles"}</p>
    <button type="button" onClick={()=>change(2,1-mode)}>{mode?"Show one square":"Rearrange triangles"}</button>
    <button type="button" onClick={()=>change(1,a)}>Make legs equal</button>
  </>;
}

function Test({values,change}:Props){
  const {a,b,c,sum,large,shape}=rightTest(values);
  const k=376/c,x=(a*a+c*c-b*b)/(2*c),height=Math.sqrt(Math.max(0,a*a-x*x));
  return <>
    <strong>Sorted sides · {a}, {b}, {c}</strong>
    <svg viewBox="0 0 480 380" role="img" aria-label={shape==="No triangle"?"Separate segments of lengths "+[a,b,c].join(", "):"Triangle with base "+c+" and adjacent sides "+a+" and "+b}>
      {shape==="No triangle"?<g className={s.marker}>
        <path d="M52 140H428"/><path d={"M52 219h"+a*k+"M428 242h"+(-b*k)} stroke="var(--copper)"/>
      </g>:<polygon className={s.shape} points={[[52,347],[428,347],[52+k*x,347-k*height]].join(" ")}/>}
    </svg>
    <p>Compare {a}² + {b}² = {sum} with {c}² = {large}</p>
    <button type="button" onClick={()=>change(2,Math.min(65,values[2]+1))} disabled={values[2]===65}>Increase side 3</button>
    <button type="button" onClick={()=>change(2,Math.max(1,values[2]-1))} disabled={values[2]===1}>Decrease side 3</button>
  </>;
}

function Journey({model,values:[a,b,c],change}:Props){
  const leg=model==="pyLeg",joined=model==="pyTwin"||model==="pyCable",ok=!leg||a>b;
  const width=joined?a+c:leg?b:a,height=leg?Math.sqrt(Math.max(0,a*a-b*b)):model==="pyCable"?Math.sqrt(b):b;
  const k=Math.min(384/width,224/Math.max(1,height)),w=width*k,h=height*k,p=joined?a*k:0;
  const mark=Math.min(17,(w-p)/3,h/3);
  const message=joined?"Base split into "+a+" and "+c+(model==="pyCable"?" · height squared ":" · height ")+b:leg?"Hypotenuse "+a+" · leg "+b:"Two perpendicular edges of lengths "+a+" and "+b;
  return <>
    <strong>{message}</strong>
    <svg role="img" viewBox="0 0 480 300" aria-label={ok?message:"No right triangle for these lengths. Compare the proposed hypotenuse and leg."}>
      {ok?<g transform={"translate("+(240-w/2)+" "+(150+h/2)+")"}>
        {model==="pyRoute"&&c===1&&<rect className={s.marker} width={w} y={-h} height={h}/>}
        <polygon points={[[0,0],[w,0],[p,-h]].join(" ")} className={s.shape}/>
        <path d={tag(p,0,mark)} className={s.marker}/>
        <path d={joined?"M"+p+" 0V"+(-h):"M"+w+" 0H0V"+(-h)} className={s.dashed}/>
        {!joined&&<path className={s.direct} d={"M0 "+(-h)+"L"+w+" 0"}/>}
      </g>:<g className={s.marker}>
        <path d={"M40 110h"+400*a/b}/><path d="M40 202H440" stroke="var(--copper)"/>
      </g>}
    </svg>
    {!ok&&<p>The proposed hypotenuse must be longer than the leg. Adjust the two lengths.</p>}
    {leg&&<p>Remaining square area · {a*a} − {b*b} = {a*a-b*b}</p>}
    {leg?<button type="button" disabled={a<2} onClick={()=>change(1,a-1)}>Set leg one shorter</button>:joined?
      <button type="button" onClick={()=>change(2,a)}>Match both runs</button>:
      <button type="button" onClick={()=>change(2,1-c)}>{c?"Hide rectangle":"Complete rectangle"}</button>}
  </>;
}
export default function PythagorasLab(props:Props){
  const Scene=props.model==="pyTurn"?Turn:props.model==="pyTest"?Test:props.model==="pyTiles"?Tiles:Journey;
  return <div className={s.lab}><Scene {...props}/></div>;
}
