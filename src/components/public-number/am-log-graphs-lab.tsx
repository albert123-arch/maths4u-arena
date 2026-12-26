import type {ActivityProps} from "@/lib/public-activities";
import {label,logGraphData,type AmLogGraphModel} from "@/lib/public-am-log-graphs-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

export default function AmLogGraphsLab({model,values,change}:ActivityProps<AmLogGraphModel>){
  const data=logGraphData(model,values);
  const {a,h,root,X,Y,x,y,u,t,left,right,top,original,gate,points}=data;
  const tick=Math.ceil((right-left)/7);
  const ticks=Array.from({length:Math.floor((right-left)/tick)+1},(_,i)=>left+i*tick);
  return <div className={s.lab}>
    <p><LessonFormula tex={data.formula}/></p>
    <svg viewBox="0 0 450 300" role="img" aria-label={data.report}>
      <path className={s.axis} opacity=".75" d="M34 126H423"/>
      {h!==0&&<path className={s.axis} opacity=".75" d={"M"+X(0)+" 14V237"}/>}
      <text x="428" y="132">x</text><text x={X(0)-18} y="18">y</text>
      {[1-top,top-1].map(v=><g key={v}>
        <path className={s.grid} d={"M40 "+Y(v)+"H415"}/>
        <text x="31" y={Y(v)+6} textAnchor="end">{v}</text>
      </g>)}
      {ticks.map(v=><g key={v}>
        {v!==0&&<path className={s.grid} d={"M"+X(v)+" 21V245"}/>}
        <text x={X(v)} y="267" textAnchor="middle">{v}</text>
      </g>)}
      <path data-asymptote={h} className={s.guide} d={"M"+X(h)+" 20V245"}/>
      {original&&<g>
        <path className={s.guide} opacity=".6" data-original="true" d={original}/>
        <path className={s.other} d={"M"+X(u)+" "+Y(t)+"L"+X(x)+" "+Y(y!)}/>
        <circle cx={X(u)} cy={Y(t)} r="5" className={s.dot}/>
      </g>}
      {gate&&<path className={s.other} d={"M"+X(x)+" 245V"+(y===null?126:Y(y))}/>}
      {!points&&!gate&&<path className={s.other} d={"M40 "+Y(t)+"H415"}/>}
      <path className={s.line} d={data.curve}/>
      <circle className={s.partner} cx={X(root)} cy="126" r="5" data-zero={root}/>
      {y!==null?<circle data-trial={x} className={s.point} cx={X(x)} cy={Y(y)} r="6"/>:
        <path className={s.span} data-excluded={x} d={"M"+(X(x)-6)+" 120l12 12m0 -12l-12 12"}/>}
      <path className={s.grid} d="M40 245H415"/>
      <path className={s.line} d={"M"+X(h)+" 245"+(a>0?"H415l-8 -6m8 6l-8 6":"H40l8 -6m-8 6l8 6")}/>
      <circle cx={X(h)} cy="245" r="5" fill="var(--page)" stroke="var(--jade)" strokeWidth="3"/>
      <text x="225" y="293" textAnchor="middle">Allowed inputs · {data.domain}</text>
    </svg>
    <div>
      <button type="button" onClick={()=>change(1,1-values[1])}>Reverse a</button>
      <button type="button" onClick={()=>change(4,1-values[4])}>Reverse k</button>
      {gate&&<button type="button" onClick={()=>change(5,0)}>Test zero</button>}
      {points&&<button type="button" onClick={()=>change(6,1-values[6])}>{original?"Hide original":"Show original"}</button>}
    </div>
    {!gate&&<div>{[-1,0,1].map(v=><button key={v} type="button" aria-pressed={v===t}
      onClick={()=>change(5,v)}>{points?"Original height ":"Height "}{v}</button>)}</div>}
    {points?<table>
      <caption>{original?"Dashed original, solid image":"Same argument"} · up to 4 decimal places</caption>
      <thead><tr><th scope="col">Curve</th><th scope="col">x</th><th scope="col">y</th></tr></thead>
      <tbody><tr><th scope="row">Original</th><td>{label(u)}</td><td>{t}</td></tr>
        <tr><th scope="row">New</th><td>{label(x)}</td><td>{label(y!)}</td></tr></tbody>
    </table>:<table>
      <caption>{gate?"Input test":"Horizontal line"} · up to 4 decimal places</caption>
      <thead><tr><th scope="col">x</th><th scope="col">ax + b</th><th scope="col">y</th></tr></thead>
      <tbody><tr><td>{label(x)}</td><td>{label(u)}</td><td>{y===null?"Undefined":label(y)}</td></tr></tbody>
    </table>}
  </div>;
}
