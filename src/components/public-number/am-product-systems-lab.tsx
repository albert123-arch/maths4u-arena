import {useId} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {productSystem,type AmProductSystemsModel} from "@/lib/public-am-product-systems-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof productSystem>;

function Intersections({d}:{d:Data}){
  const id="product"+useId().replace(/[^a-z0-9]/gi,"");
  const reach=Math.max(d.circle?Math.sqrt(d.n):Math.abs(d.s)*0.75,d.ratio?0:Math.sqrt(Math.abs(d.p)),
    ...d.points.flatMap(p=>[Math.abs(p.x),Math.abs(p.y)]));
  const step=Math.max(1,Math.ceil((reach+0.45)/4)),edge=step*4,unit=158/edge;
  const x=(v:number)=>209+unit*v,y=(v:number)=>181-unit*v;
  const axis=Array.from({length:9},(_,i)=>(i-4)*step);
  // Sample each branch in log space, without ever connecting across x = 0.
  const branch=(sign:number)=>Array.from({length:161},(_,i)=>{
    const u=sign*edge*(Math.abs(d.p)/(edge*edge))**(i/160);
    return (i?"L":"M")+x(u).toFixed(3)+" "+y(d.p/u).toFixed(3);
  }).join("");
  const label=d.ratio?"A line and the allowed ratios, excluding the origin.":(d.circle?"A circle":"A line")+" and a fixed product.";
  return <svg viewBox="0 0 410 386" role="img" aria-label={label+" "+(d.mode===2?d.report:"Predict the common points.")}>
    <defs><clipPath id={id}><rect x="50" y="22" width="318" height="318"/></clipPath></defs>
    {axis.map(t=><g key={t}>
      <path d={"M"+x(t)+" 23V339M51 "+y(t)+"H367"} className={t?s.grid:s.axis}/>
      <text x={x(t)} y="367" textAnchor="middle">{t}</text>
      <text x="40" y={y(t)+6} textAnchor="end">{t}</text>
    </g>)}
    <text x="386" y="187">x</text><text x="221" y="17">y</text>
    <g clipPath={"url(#"+id+")"}>
      {d.circle?<circle className={s.line} cx={x(0)} cy={y(0)} r={d.n?unit*Math.sqrt(d.n):2}/>:
        <line className={s.line} x1={x(-edge)} x2={x(edge)} y1={y(d.s+edge)} y2={y(d.s-edge)}/>}
      {d.ratio?d.slopes.map(t=><line key={t} className={s.other} data-ratio={t}
        x1={x(-t*edge)} x2={x(t*edge)} y1={y(-edge)} y2={y(edge)}/>):
        d.p===0?<path className={s.other} data-axes="both" d="M51 181H367M209 23V339"/>:
          [-1,1].map(sign=><path key={sign} data-branch={sign} className={s.other} d={branch(sign)}/>)}
      {d.ratio&&<circle data-open="origin" cx={x(0)} cy={y(0)} r="5" fill="var(--page)" stroke="currentColor" strokeWidth="2"/>}
      {d.mode===2&&d.points.map(({x:u,y:v},i)=><circle key={i} className={s.partner}
        data-solution={i} cx={x(u)} cy={y(v)} r="5"/>)}
    </g>
  </svg>;
}

function Chain({d}:{d:Data}){
  const variable=d.terms?"r":d.swap?"x":"y",first=d.terms?"a":d.swap?"y":"x";
  const labels=d.terms?["a","ar","ar²","ar³"].slice(0,d.gap+2):[first,"xy",d.swap?"x²y":"xy²"];
  const last=labels.length-1;
  const rows=d.mode===2?d.points.map(pair=>{
    const start=d.swap?pair.y:pair.x,rate=d.swap?pair.x:pair.y;
    return labels.map((_,i)=>start*rate**i);
  }):[];
  const scale=104/Math.max(1,Math.abs(d.n),Math.abs(d.p),...rows.flat().map(Math.abs));
  const height=last*82+76;
  return <svg viewBox={"0 0 410 "+height} role="img" aria-label={"Repeated multiplication by "+variable+
    ". The second and last values are "+d.n+" and "+d.p+". "+(d.mode===2?d.report:"Find the missing values.")}>
    <path className={s.axis} d={"M298 10V"+(height-10)}/>
    {labels.map((label,i)=>{
      const cy=38+i*82,known=i===1||i===last;
      const values=rows.length?rows.map(r=>r[i]):known?[i===1?d.n:d.p]:[];
      const missing=values.length===2?Math.abs(values[0]):values[0];
      const rounded=values.length?Number(missing.toFixed(3)):0;
      const relation=values.length&&Math.abs(rounded-missing)>1e-9?" ≈ ":" = ";
      const result=known?(i===1?d.n:d.p):values.length?(values.length===2?"±":"")+rounded:"?";
      return <g key={i}>
        <rect x="14" y={cy-23} width="164" height="46" rx="10" className={known?s.line:s.grid}/>
        <text x="96" y={cy+6} textAnchor="middle">{label}{known?" = ":relation}{result}</text>
        {i<last&&<>
          <path d={"M96 "+(cy+23)+"v35m-6 -7l6 7 6 -7"} className={s.axis}/>
          <text x="113" y={cy+46}>× {variable}</text>
        </>}
        {values.map((v,j)=><rect key={j} data-term={i} data-value={v} x={298+Math.min(v*scale,0)}
          y={cy+(values.length===1?-7:j?3:-17)} width={Math.max(1,Math.abs(v*scale))} height="14"
          fill={j?"var(--copper)":"var(--jade)"}/>)}
      </g>;
    })}
  </svg>;
}

export default function AmProductSystemsLab({model,values,change}:ActivityProps<AmProductSystemsModel>){
  const d=productSystem(model,values);
  return <div className={s.lab}>
    {d.lines.map(tex=><p key={tex}><LessonFormula tex={tex}/></p>)}
    {d.chain?<Chain d={d}/>:<Intersections d={d}/>}
    <p>{d.chain?"Bars show signed values from zero. Left is negative.":d.ratio?
      "Dashed lines show possible ratios. The origin is excluded.":"The dashed graph shows the product."}</p>
    <div>{[d.chain?"Chain":"Graphs","Eliminate","All pairs"].map((name,i)=><button type="button" key={name}
      aria-pressed={d.mode===i} onClick={()=>change(values.length-1,i)}>{name}</button>)}</div>
    {d.mode>0&&d.work.map(tex=><p key={tex}><LessonFormula tex={tex}/></p>)}
    {d.mode===2&&<>
      <p data-count={d.infinite?"infinite":d.points.length}>{d.report}</p>
      {d.points.map((pair,i)=><p key={i} data-answer-pair={i}>
        {d.points.length===2&&d.terms?(i?"Lower bars · ":"Upper bars · "):null}
        <LessonFormula tex={(d.terms?"(a,r)":"(x,y)")+"=("+pair.X+",\\ "+pair.Y+")"}/>
      </p>)}
    </>}
    <div>
      {d.terms?<button type="button" onClick={()=>change(2,3-d.gap)}>{d.gap===1?"Use fourth term":"Use third term"}</button>:
        d.chain?<button type="button" onClick={()=>change(2,1-values[2])}>Swap powers</button>:
        d.ratio?<button type="button" onClick={()=>change(2,0)}>Zero sum</button>:
        <button type="button" onClick={()=>change(1,0)}>Zero product</button>}
      {d.chain&&<button type="button" onClick={()=>change(0,0)}>Zero first product</button>}
      {d.chain&&<button type="button" onClick={()=>change(1,0)}>Zero last value</button>}
      {d.ratio&&<button type="button" onClick={()=>change(1,-2*d.n)}>Set ratio sum to −2</button>}
      <button type="button" onClick={()=>change(1,-d.p)}>Reverse sign</button>
    </div>
  </div>;
}
