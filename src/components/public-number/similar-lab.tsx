import type {ActivityProps} from "@/lib/public-activities";
import {value} from "@/lib/public-fractions-tools";
import type {SimilarModel} from "@/lib/public-similar-tools";
import s from "./similar-lab.module.css";

type Props=ActivityProps<SimilarModel>;
type Pt=[number,number];
function arc(p:Pt,u:Pt,v:Pt,r:number){
  function edge([x,y]:Pt){
    const k=r/Math.hypot(x-p[0],y-p[1]);
    return [p[0]+k*(x-p[0]),p[1]+k*(y-p[1])].join(",");
  }
  const sign=(u[0]-p[0])*(v[1]-p[1])-(u[1]-p[1])*(v[0]-p[0]);
  return <path d={"M"+edge(u)+"A"+r+" "+r+" 0 0 "+Number(sign>0)+" "+edge(v)} className={s.arc}/>;
}

function Match({values:[turn,flip,k,distort],change}:Props){
  function triangle(x:number,names:string,angle:number,reversed:boolean,size:number,changed:boolean){
    const rad=angle*Math.PI/180;
    const points:Pt[]=[[-62,42],[62,42],[-24,changed?-6:-46]];
    const [a,b,c]=points.map(([u,v]):Pt=>{
      const h=reversed?-u:u;
      return [x+size*(h*Math.cos(rad)-v*Math.sin(rad)),150+size*(h*Math.sin(rad)+v*Math.cos(rad))];
    });
    const centre=[(a[0]+b[0]+c[0])/3,(a[1]+b[1]+c[1])/3];
    return <g>
      <polygon points={[a,b,c].join(" ")}/>
      {!changed&&<>{arc(a,b,c,14*size)}{arc(b,c,a,20*size)}{arc(b,c,a,26*size)}</>}
      {[a,b,c].map(([u,v],i)=>{
        const d=23/Math.hypot(u-centre[0],v-centre[1]);
        return <text key={i} x={u+(u-centre[0])*d} y={v+(v-centre[1])*d+8}>{names[i]}</text>;
      })}
    </g>;
  }
  return <>
    <svg viewBox="0 0 540 300" role="img" aria-label={"ABC and PQR. PQR turned "+turn+" degrees"+(flip?", reflected":"")+(distort?", height altered":", angle marks at A and P, B and Q")}>
      {triangle(124,"ABC",0,false,1,false)}
      {triangle(396,"PQR",turn,!!flip,k/100,!!distort)}
    </svg>
    <button type="button" onClick={()=>change(0,(turn+60)%360)}>Turn 60°</button>
    <button type="button" aria-pressed={!!flip} onClick={()=>change(1,1-flip)}>Reflect</button>
    <button type="button" onClick={()=>change(3,1-distort)}>{distort?"Restore shape":"Alter height"}</button>
  </>;
}

function Parallel({model,values:[a,b,c],change}:Props){
  const nested=model==="simNest",r=a/(a+b);
  const A:Pt=[252,35],B:Pt=[72,275],C:Pt=[454,275];
  const D:Pt=[252-180*r,35+240*r],E:Pt=[252+202*r,35+240*r];
  const u=99*a/Math.max(a,b),v=99*b/Math.max(a,b),centre=62+396*r;
  const label=nested?"AD = "+a+" · DB = "+b+" · BC = "+c:"AO = "+a+" · OC = "+b+" · AB = "+c;
  return <>
    <strong>{label}</strong>
    <svg viewBox="0 0 520 316" role="img" aria-label={label+(nested?". D on AB, E on AC and DE parallel to BC":". AC and BD cross at O, AB parallel to CD")}>
      {nested?<g>
        <polygon points={[A,B,C].join(" ")}/><polygon points={[A,D,E].join(" ")} className={s.other}/>
        <path className={s.mark} d={"M"+((D[0]+E[0])/2-4)+" "+(D[1]-6)+"l8 6-8 6M259 269l8 6-8 6"}/>
        <text x="252" y="25">A</text><text x="48" y="292">B</text><text x="477" y="292">C</text>
        <text x={D[0]-22} y={D[1]+5}>D</text><text x={E[0]+22} y={E[1]+5}>E</text>
      </g>:<g>
        <polygon points={[[62,158-u],[62,158+u],[centre,158]].join(" ")}/>
        <polygon className={s.other} points={[[458,158+v],[458,158-v],[centre,158]].join(" ")}/>
        <path className={s.mark} d="M55 162l7 -8 7 8M451 162l7 -8 7 8"/>
        <text x="36" y={166-u}>A</text><text x="36" y={166+u}>B</text>
        <text x="484" y={166+v}>C</text><text x="484" y={166-v}>D</text><text x={centre} y="139">O</text>
      </g>}
    </svg>
    <p>Ratio diagram · {nested?"DE ∥ BC":"AB ∥ CD"}. Use the stated lengths.</p>
    <button type="button" onClick={()=>change(1,a)}>{nested?"Make D the midpoint":"Match AO and OC"}</button>
    <button type="button" onClick={()=>change(1,b===10?2:b+1)}>{nested?"Change DB":"Change OC"}</button>
  </>;
}

function Measure({model,values:[a,b,c],change}:Props){
  const mirror=model==="simMirror",shadow=model==="simShadow";
  const base=mirror||shadow?b:a,target=mirror||shadow?c:b,h=mirror?a/100:shadow?a:c;
  const k=Math.min((mirror?444:398)/(base+target),212/Math.max(h,h*target/base));
  const w=base*k,u=target*k,d=h*k,e=d*target/base;
  const start=(520-w-u-(mirror?0:46))/2,mid=start+w,end=mid+u+(mirror?0:46);
  const startHeight=mirror?"Eye "+a+" cm":(shadow?"Pole ":"Height ")+h;
  const label=mirror?"Observer and wall seen across a mirror":shadow?"Parallel sunlight reaches both shadow tips":"Two similar right triangles on one baseline";
  const index=mirror||shadow?2:1,max=mirror?30:40;
  function marker(x:number,dir:number,n:number){
    const m=Math.min(14,n/3);
    return <path className={s.mark} d={"M"+x+" "+(244-m)+"h"+(dir*m)+"v"+m}/>;
  }
  return <>
    <strong>{startHeight} · {mirror?"distances":shadow?"shadows":"bases"} {base} and {target}{mirror?" m":""}</strong>
    <svg role="img" viewBox="0 0 520 282" aria-label={label+". "+startHeight+", first run "+base+", second run "+target}>
      <path className={s.baseline} d="M18 244H502"/>
      <polygon points={[[start,244],[mid,244],[start,244-d]].join(" ")}/>
      <polygon className={s.other} points={[[end-u,244],[end,244],[mirror?end:end-u,244-e]].join(" ")}/>
      {marker(start,1,Math.min(w,d))}{marker(mirror?end:end-u,mirror?-1:1,Math.min(u,e))}
      {mirror&&<rect x={mid-12} y="242" width="24" height="6" fill="var(--jade)"/>}
      {shadow&&<path d={"M"+start+" 244v"+(-d)+"M"+(end-u)+" 244v"+(-e)} className={s.mark}/>}
    </svg>
    <p>{mirror?"Equal angles at the mirror":shadow?"Both rays have the same direction":"Second height = "+h+" × "+value(target,base)}</p>
    <button type="button" onClick={()=>change(index,Math.min(max,base))}>{mirror?"Match distances":shadow?"Match shadows":"Match bases"}</button>
    <button type="button" onClick={()=>change(index,target===max?1:target+1)}>Change second run</button>
  </>;
}
export default function SimilarLab(props:Props){
  const View=props.model==="simMatch"?Match:props.model==="simNest"||props.model==="simCross"?Parallel:Measure;
  return <div className={s.lab}><View {...props}/></div>;
}
