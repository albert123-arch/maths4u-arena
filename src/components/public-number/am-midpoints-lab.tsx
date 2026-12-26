import type {ActivityProps} from "@/lib/public-activities";
import {endpointTrial,fixedReach,segmentMeasure,triangleAxis,type AmMidpointsModel} from "@/lib/public-am-midpoints-tools";
import {showPoint,type Point} from "@/lib/public-simple-plane-transformations-tools";
import {LessonFormula} from "../lesson-formula";
import {CoordinateGrid} from "./coordinate-grid";
import s from "./curve-plane.module.css";

const around=([x,y]:Point,pad=2):Point[]=>[[x-pad,y-pad],[x+pad,y+pad]];
function marker([x,y]:Point,style=s.partner){
  return <circle cx={x} cy={y} r="6" className={style}/>;
}
function frame([x,y]:Point){
  return <rect x={x-8} y={y-8} width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2"/>;
}

export default function AmMidpointsLab({model,values,change}:ActivityProps<AmMidpointsModel>){
  if(model==="amSegmentMeasure"){
    const {a,b,corner,delta,mid,square,tex,mark,report}=segmentMeasure(values);
    return <div className={s.lab}>
      <p>A {showPoint(a)} · B {showPoint(b)}</p>
      <CoordinateGrid points={[a,b]} label={report}>{map=>{
        const [x,y]=map(a),[u,v]=map(b),[h,k]=map(corner);
        const sx=Math.sign(x+u-2*h)*Math.min(12,Math.abs(x-u)/2);
        const sy=Math.sign(y+v-2*k)*Math.min(12,Math.abs(y-v)/2);
        return <>
          <path className={s.guide} d={"M"+x+" "+y+"L"+h+" "+k+"L"+u+" "+v}/>
          {sx!==0&&sy!==0&&<path className={s.axis} d={"M"+(h+sx)+" "+k+"v"+sy+"h"+(-sx)}/>}
          <line className={s.line} x1={x} y1={y} x2={u} y2={v} data-square={square}/>
          {marker([x,y])}{marker([u,v],s.point)}
          {!!mark&&frame(map(mid))}
        </>;
      }}</CoordinateGrid>
      <p>Change in x {delta[0]} · change in y {delta[1]}</p>
      <p><LessonFormula tex={"AB^2="+square+",\\qquad AB="+tex}/></p>
      {!!mark&&<p>Midpoint {showPoint(mid)}</p>}
      <div>
        <button type="button" onClick={()=>change(4,1-values[4])}>Swap corner</button>
        <button type="button" onClick={()=>change(5,1-mark)}>{mark?"Hide midpoint":"Mark midpoint"}</button>
        <button type="button" onClick={()=>change(3,a[1])}>Match heights</button>
      </div>
    </div>;
  }
  if(model==="amEndpointMirror"){
    const {a,m,candidate,actual,step,correct,t,report}=endpointTrial(values);
    return <div className={s.lab}>
      <p>A {showPoint(a)} · target M {showPoint(m)}</p>
      <CoordinateGrid points={[...around(a,3),...around(m,3),...around(candidate,3)]} label={report}>{map=>{
        const [x,y]=map(a),[u,v]=map(candidate),[h,k]=map(m);
        return <>
          <path className={s.guide} d={"M"+x+" "+y+"L"+h+" "+k}/>
          <line className={s.line} x1={x} y1={y} x2={u} y2={v} data-match={correct}/>
          {marker([x,y])}{marker([u,v],s.point)}
          {marker(map(actual),s.dot)}{frame([h,k])}
        </>;
      }}</CoordinateGrid>
      <p>AM step {showPoint(step)} · steps taken {t}</p>
      <table><caption>Align the midpoint dot with the target square</caption>
        <tbody>
          <tr><th scope="row">Trial B</th><td>{showPoint(candidate)}</td></tr>
          <tr><th scope="row">Trial midpoint</th><td>{showPoint(actual)}</td></tr>
        </tbody>
      </table>
      <div>{[1,2,3].map(n=><button key={n} type="button" aria-pressed={t===n} onClick={()=>change(4,n)}>{n} {n===1?"step":"steps"}</button>)}</div>
    </div>;
  }
  if(model==="amFixedReach"){
    const {centre,r,vertical,k,gap,axis,points,tex,solution,report}=fixedReach(values);
    const nearest:Point=vertical?[k,centre[1]]:[centre[0],k];
    return <div className={s.lab}>
      <p>Centre {showPoint(centre)} · radius {r} · {axis} = {k}</p>
      <CoordinateGrid points={[...around(centre,r+2),...around(nearest)]} label={report}>{(map,unit)=>{
        const [cx,cy]=map(centre),[x,y]=map(nearest);
        return <>
          <circle className={s.line} cx={cx} cy={cy} r={r*unit}/>
          <path className={s.guide} d={"M"+cx+" "+cy+"L"+x+" "+y}/>
          <path className={s.other} d={vertical?"M"+x+" 26V366":"M52 "+y+"H392"}/>
          {marker([cx,cy])}
          {points.map((p,i)=>{
            const [u,v]=map(p);
            return <g key={i} data-hit={i}>
              <line className={s.axis} x1={cx} y1={cy} x2={u} y2={v}/>
              {marker([u,v],s.point)}
            </g>;
          })}
        </>;
      }}</CoordinateGrid>
      <p><LessonFormula tex={tex}/> · {solution?<LessonFormula tex={solution}/>:"No real point"}</p>
      <div>
        <button type="button" onClick={()=>change(3,1-vertical)}>{vertical?"Horizontal line":"Vertical line"}</button>
        <button type="button" onClick={()=>change(4,0)}>Through centre</button>
        <button type="button" onClick={()=>change(4,gap<0?-r:r)}>Touch circle</button>
        <button type="button" onClick={()=>change(4,gap<0?-r-1:r+1)}>Outside circle</button>
      </div>
    </div>;
  }
  const {a,b,p,base,name,mid,valid,motion,line,left,right,area2,symmetry,reflect,image,report}=triangleAxis(values);
  const points=[a,b,p,...around(mid)];
  if(reflect&&image)points.push(...around(image,3));
  return <div className={s.lab}>
    <p>{base[0]} {showPoint(a)} · {base[1]} {showPoint(b)} · {name} {showPoint(p)}</p>
    <CoordinateGrid points={points} label={report}>{map=>{
      const [x,y]=map(a),[u,v]=map(b),[h,k]=map(mid),[px,py]=map(p);
      const [dx,dy]=motion,scale=valid?540/Math.hypot(dx,dy):0;
      const size=valid?Math.min(12,Math.hypot(u-x,v-y)/3)/Math.hypot(dx,dy):0;
      const mx=dx*size,my=-dy*size;
      const [ix,iy]=map(image??p);
      return <>
        <path className={s.axis} d={"M"+x+" "+y+"L"+px+" "+py+"L"+u+" "+v}/>
        <line className={s.line} x1={x} y1={y} x2={u} y2={v}/>
        {valid&&<>
          <line className={s.other} x1={h-dy*scale} y1={k-dx*scale} x2={h+dy*scale} y2={k+dx*scale} data-axis={symmetry}/>
          <path className={s.axis} d={"M"+(h+mx)+" "+(k+my)+"l"+my+" "+(-mx)+"l"+(-mx)+" "+(-my)}/>
        </>}
        {!!reflect&&image&&<>
          <path className={s.guide} d={"M"+px+" "+py+"L"+ix+" "+iy}/>
          <circle className={s.axis} cx={ix} cy={iy} r="10" data-image={name}/>
        </>}
        {marker([x,y])}{marker([u,v])}{marker([px,py],s.point)}
      </>;
    }}</CoordinateGrid>
    {valid?<><p>Midpoint {showPoint(mid)} · <LessonFormula tex={line.form!}/></p>
      {!area2&&<p>Collinear points · no triangle</p>}
      <table><caption>Squared distances from {name}</caption>
        <thead><tr><th scope="col">{name}{base[0]}²</th><th scope="col">{name}{base[1]}²</th></tr></thead>
        <tbody><tr><td>{left}</td><td>{right}</td></tr></tbody>
      </table></>:<p>{report}</p>}
    <div>
      {["AB","BC","CA"].map((label,i)=><button key={label} type="button" aria-pressed={base===label} onClick={()=>change(6,i)}>Base {label}</button>)}
      <button type="button" disabled={!valid} onClick={()=>change(7,1-reflect)}>{reflect?"Hide reflection":"Show reflection"}</button>
    </div>
  </div>;
}
