import type {ActivityProps} from "@/lib/public-activities";
import {linkedSpan9,type LinkedTriangles9Model} from "@/lib/public-s9-linked-triangles-tools";
import s from "./curve-plane.module.css";

export default function LinkedTriangles9Lab({values:v,change}:ActivityProps<LinkedTriangles9Model>){
  const [a,b,d,second,eq]=v,{x,y,shared,final}=linkedSpan9(v);
  const xmin=second?Math.min(x,0):0,ymax=second?y:b,k=Math.min(329/(a-xmin),212/ymax);
  const length=Math.sqrt(shared),mark=Math.min(16,k*Math.min(a,b,d)/3);
  const p=a*k,q=-b*k,u=a/length*mark,w=b/length*mark;
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 422 310" aria-label={"AB "+a+" and BC "+b+" meet at a right angle."+(second?" CD "+d+" is perpendicular to AC.":"")}>
      <g transform={"translate("+(211-(a+xmin)*k/2)+" "+(155+ymax*k/2)+")"}>
        <path d={"M0 0H"+p+"V"+q} className={s.line}/>
        <path d={"M"+(p-mark)+" 0v-"+mark+"h"+mark} className={s.axis}/>
        <path d={"M0 0L"+p+" "+q} className={s.span}/>
        <text x="-21" y="21">A</text><text x={p+8} y="19">B</text><text x={p+8} y={q-4}>C</text>
        {!!second&&<>
          <path d={"M0 0L"+x*k+" "+(-y*k)+"L"+p+" "+q} className={s.line}/>
          <path d={"M"+(p-u)+" "+(q+w)+"l"+(-w)+" "+(-u)+" "+u+" "+(-w)} className={s.axis}/>
          <text x={x*k-14} y={-y*k-10}>D</text>
        </>}
      </g>
    </svg>
    <p>AB = {a} · BC = {b}{second?" · CD = "+d:""}</p>
    {!!eq&&<p>AC² = {shared}{second?" · AD² = "+shared+" + "+d*d+" = "+final:""}</p>}
    <button type="button" aria-pressed={!!second} onClick={()=>change(3,1-second)}>Second triangle</button>
    <button type="button" aria-pressed={!!eq} onClick={()=>change(4,1-eq)}>Square equation</button>
  </div>;
}
