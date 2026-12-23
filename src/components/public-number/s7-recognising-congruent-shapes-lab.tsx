import type {ActivityProps} from "@/lib/public-activities";
import {diamond,labelledTriangle,position,type RecognisingCongruentModel} from "@/lib/public-s7-recognising-congruent-shapes-tools";
import s from "./curve-plane.module.css";

const coords=(p:number[][],k:number)=>p.map(([x,y])=>x*k+","+y*k).join(" ");
export default function RecognisingCongruentLab({model,values:v,change}:ActivityProps<RecognisingCongruentModel>){
  const [a,b,c,d,e,f]=v;
  if(model==="s7SquarePair"){
    const k=84/Math.max(a,b),first=diamond(a,90),second=position(diamond(b,c),d);
    return <div className={s.lab}>
      <p>Square · {a} units and 90°</p>
      <p>Copy · {b} units and {c}°</p>
      <svg viewBox="0 0 380 196" role="img" aria-label={"Square of side "+a+". Equal-sided quadrilateral of side "+b+" with a "+c+" degree corner, turned "+d+" degrees."}>
        <polygon transform={"translate("+(e?190:92)+" 98)"} points={coords(first,k)} className={s.line}/>
        <polygon transform={"translate("+(e?190:288)+" 98)"} points={coords(second,k)} className={s.other}/>
      </svg>
      <button type="button" onClick={()=>change(4,1-e)}>{e?"Separate":"Overlay outlines"}</button>
      <button type="button" onClick={()=>change(3,(d+45)%180)}>Turn by 45°</button>
      <button type="button" onClick={()=>change(2,90)}>Make right angles</button>
    </div>;
  }
  const {first,second,letters}=labelledTriangle(v),k=101/Math.hypot(...first[0])/2;
  const i=e-1,j=e%3;
  return <div className={s.lab}>
    <p>Follow {"ABCA".slice(i,i+2)} on the two triangles</p>
    <svg viewBox="0 0 376 186" role="img" aria-label={"Triangle ABC and its "+(d?"reflected ":"")+"copy after a turn of "+c+" degrees. Corresponding vertices in the copy are "+letters.split("").join(", ")+"."}>
      {[first,second].map((p,h)=><g key={h} transform={"translate("+(h?281:95)+" 93)"}>
        <polygon points={coords(p,k)} className={s.axis}/>
        {(!h||!!f)&&<>
          <line x1={p[i][0]*k} y1={p[i][1]*k} x2={p[j][0]*k} y2={p[j][1]*k} className={s.line}/>
          <circle cx={p[i][0]*k} cy={p[i][1]*k} r="6" className={s.point}/>
        </>}
        {p.map(([x,y],idx)=><text key={idx} textAnchor="middle" x={1.42*k*x} y={1.42*k*y+6}>{(h?letters:"ABC")[idx]}</text>)}
      </g>)}
    </svg>
    <button type="button" onClick={()=>change(5,1-f)}>{f?"Hide partners":"Mark partners"}</button>
    <button type="button" onClick={()=>change(3,1-d)}>Flip copy</button>
    <button type="button" onClick={()=>change(4,e%3+1)}>Next edge</button>
  </div>;
}
