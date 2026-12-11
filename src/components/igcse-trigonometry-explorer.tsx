"use client";

import { useId, useState, type ReactNode } from "react";
import katex from "katex";
import { exactTrigValues, inDegrees, sineRuleIntersections, trig, trigLabs, trigPlotBranches, trigRoots,
  trigonometricFunctions, type TrigFunction, type TrigonometryModel, type TrigValues } from "@/lib/igcse-trigonometry-model";
import { Button, Input, Select } from "./controls";
import { DiagramZoom } from "./diagram-zoom";
import styles from "./number-types-explorer.module.css";

type Point = [number,number];
type Explorer = { art:ReactNode; rows:[string,string][] };
const ink = "#183149", teal = "#087374", gold = "#935110", blue = "#4b55a0";
const poly = (points:Point[], stroke=teal, fill="none") =>
  <polyline points={points.map(point=>point.join(",")).join(" ")} stroke={stroke} fill={fill} strokeWidth="2" strokeLinejoin="round" />;
const line = ([x1,y1]:Point,[x2,y2]:Point,stroke=ink,dash=false) =>
  <line {...{x1,y1,x2,y2,stroke}} strokeWidth="1.6" strokeDasharray={dash ? "5 4" : undefined} />;
const label = ([x,y]:Point,text:ReactNode,color=ink) =>
  <text {...{x,y}} textAnchor="middle" fill={color} fontSize="13" fontFamily="system-ui,sans-serif">{text}</text>;
const dot = ([cx,cy]:Point,color=teal) => <circle {...{cx,cy}} r="3" fill={color} />;
const midpoint = ([x,y]:Point,[u,v]:Point,dx=0,dy=0):Point => [(x+u)/2+dx,(y+v)/2+dy];
const number = (value:number) => Math.abs(value)<1e-9 ? "0" : String(Number(value.toPrecision(5)));
const angle = (value:number) => value.toFixed(1)+"^\\circ";
const bearing = (value:number) => String(value).padStart(3,"0")+"^\\circ";
const text = (value:string) => "\\text{"+value+"}";

function RightTriangle({ a,b,foot=0,top=false,legs }: { a:number;b:number;foot?:number;top?:boolean;legs:[string,string,string] }) {
  const scale = Math.min(247/a,150/(b+foot)), left:Point=[60,214-foot*scale];
  const corner:Point=[left[0]+a*scale,left[1]], peak:Point=[corner[0],corner[1]-b*scale];
  const marker = top ? [peak[0]-18,peak[1]+28] as Point : [left[0]+36,left[1]-11] as Point;
  return <>
    {poly([left,corner,peak,left])}
    {poly([[corner[0]-10,corner[1]],[corner[0]-10,corner[1]-10],[corner[0],corner[1]-10]],ink)}
    {label(midpoint(left,corner,0,20),legs[0])}{label(midpoint(corner,peak,29,0),legs[1])}
    {label(midpoint(left,peak,-21,-12),legs[2])}{label(marker,"θ",gold)}
    {foot>0 && <>{line(left,[left[0],214],gold)}{line(corner,[corner[0],214],teal)}
      {line([left[0],214],[corner[0],214],ink,true)}{label([left[0]+15,248],"eye "+number(foot)+" m",gold)}</>}
  </>;
}

function TrigPlot({ fn, target, chosenAngle, show }: { fn:TrigFunction;target?:number;chosenAngle?:number;show:boolean }) {
  const X = (n:number)=>45+n*334/360, Y = (n:number)=>126-44*n;
  const targetY = target === undefined ? undefined : Y(target);
  const sample = chosenAngle === undefined || fn === "tan" && chosenAngle%180===90 ? undefined : trig[fn](chosenAngle);
  return <>
    {[0,90,180,270,360].map(n=><g key={n}>{line([X(n),23],[X(n),237],"#dce6ea")}
      {label([X(n),254],n+"°")}</g>)}
    {[-2,-1,0,1,2].map(n=><g key={n}>{line([45,Y(n)],[379,Y(n)],"#dce6ea")}{label([27,Y(n)+4],n)}</g>)}
    {line([45,Y(0)],[392,Y(0)])}{line([45,22],[45,238])}
    {fn==="tan" && [90,270].map(n=><g key={n} data-trig-asymptote>{line([X(n),25],[X(n),235],gold,true)}</g>)}
    {trigPlotBranches(fn).map((branch,i)=><g key={i} data-trig-branch>{poly(branch.map(([n,v])=>[X(n),Y(v)]))}</g>)}
    {targetY!==undefined && target!==undefined && <>
      {line([45,targetY],[379,targetY],blue,true)}
      {show && trigRoots(fn,target).map(n=><g key={n} data-trig-root>{dot([X(n),targetY],gold)}</g>)}
    </>}
    {chosenAngle!==undefined && <>
      {line([X(chosenAngle),23],[X(chosenAngle),235],gold,true)}
      {sample!==undefined && Math.abs(sample)<=2.25 && dot([X(chosenAngle),Y(sample)],gold)}
    </>}
  </>;
}

function explorer(model:TrigonometryModel,v:TrigValues,show:boolean):Explorer {
  const {a,b,d,h,angle:theta} = v;
  switch(model) {
    case "pythagoras": {
      const triangle:Point[] = [[0,0],[a,0],[a,b]];
      const squares = triangle.map(([x,y],i)=>{
        const [u,w] = triangle[(i+1)%3], dx=w-y, dy=x-u;
        return [[x,y],[u,w],[u+dx,w+dy],[x+dx,y+dy]] as Point[];
      });
      const all = squares.flat(), xs=all.map(p=>p[0]), ys=all.map(p=>p[1]), minX=Math.min(...xs), minY=Math.min(...ys);
      const scale=Math.min(342/(Math.max(...xs)-minX),220/(Math.max(...ys)-minY));
      const position = ([x,y]:Point):Point=>[38+(x-minX)*scale,248-(y-minY)*scale];
      const c=Math.hypot(a,b), areas=[a*a,b*b,a*a+b*b];
      return {art:<>{squares.map((square,i)=>{
        const [color, background] = [[blue,"#e8ebfa"],[gold,"#fff1e4"],[teal,"#e6f4f3"]][i];
        return <g key={i}>{poly([...square,square[0]].map(position),color,background)}
          {label(position(midpoint(square[0],square[2])),["a²","b²","c²"][i],color)}</g>;
      })}{poly([...triangle,triangle[0]].map(position),ink)}</>,
      rows:[["Area on a",number(areas[0])],["Area on b",number(areas[1])],["Area on c",number(areas[2])],["Hypotenuse",number(c)]]};
    }
    case "right-triangle-ratios": {
      const top = v.ref===1, opposite=top ? a : b, adjacent=top ? b : a, hyp=Math.hypot(a,b);
      return {art:<RightTriangle a={a} b={b} top={top} legs={[a+(top ? " (opposite)" : " (adjacent)"),
        b+(top ? " (adjacent)" : " (opposite)"),"hypotenuse"]} />,
        rows:[["Angle",angle(inDegrees(Math.atan2(opposite,adjacent)))],["Sine",number(opposite/hyp)],
          ["Cosine",number(adjacent/hyp)],["Tangent",number(opposite/adjacent)]]};
    }
    case "bearings-and-two-dimensions": {
      const east=d*trig.sin(theta), north=d*trig.cos(theta), center:Point=[210,133], dest:Point=[210+108*east/d,133-108*north/d];
      const arc = Array.from({length:60},(_,i):Point=>[210+37*trig.sin(theta*i/59),133-37*trig.cos(theta*i/59)]);
      return {art:<>{line([210,25],[210,241],blue,true)}{line([87,133],[333,133],blue,true)}
        {label([210,21],"N")}{label([210,260],"S")}{label([347,138],"E")}{label([75,138],"W")}
        {line(center,[dest[0],center[1]],ink,true)}{line([dest[0],center[1]],dest,ink,true)}
        {line(center,dest,teal)}{poly(arc,gold)}{dot(center)}{dot(dest)}{label([dest[0]+12,dest[1]-8],"B")}</>,
        rows:[["Bearing to B",bearing(theta)],["Reverse bearing",bearing((theta+180)%360)],
          ["East or west displacement",number(east)+"\\,\\mathrm{km}"],["North or south displacement",number(north)+"\\,\\mathrm{km}"]]};
    }
    case "elevation-and-distance": {
      const rise=d*trig.tan(theta);
      return {art:<RightTriangle a={d} b={rise} foot={v.eye} legs={[d+" m","rise","line of sight"]} />,
        rows:[["Rise above eye level",number(rise)+"\\,\\mathrm{m}"],["Eye height",number(v.eye)+"\\,\\mathrm{m}"],
          ["Tower height",number(rise+v.eye)+"\\,\\mathrm{m}"]]};
    }
    case "exact-values": {
      const center:Point=[105,218], point:Point=[105+153*trig.cos(theta),218-153*trig.sin(theta)];
      const arc = Array.from({length:91},(_,i):Point=>[105+153*trig.cos(i),218-153*trig.sin(i)]);
      return {art:<>{line([64,218],[309,218])}{line([105,240],[105,47])}{poly(arc,"#a3b8be")}
        {line(center,point,teal)}{line([point[0],218],point,gold,true)}{dot(point)}
        {label([point[0]+22,point[1]-10],theta+"°",gold)}{label([258,238],"1")}{label([90,65],"1")}</>,
        rows:exactTrigValues[theta].map((value,i)=>[trigonometricFunctions[i],value])};
    }
    case "trig-graphs": {
      const fn=trigonometricFunctions[v.fn];
      const value=fn==="tan" && theta%180===90 ? text("undefined") : number(trig[fn](theta));
      return {art:<TrigPlot fn={fn} chosenAngle={theta} show={show} />,
        rows:[["Angle",angle(theta)],[fn,value],["Unit circle x",number(trig.cos(theta))],["Unit circle y",number(trig.sin(theta))]]};
    }
    case "trig-equations": {
      const fn=trigonometricFunctions[v.fn], roots=trigRoots(fn,v.target);
      return {art:<TrigPlot fn={fn} target={v.target} show={show} />,
        rows:[["Number of solutions",String(roots.length)],["Angles",roots.length ? roots.map(angle).join(",\\ ") : text("None")]]};
    }
    case "sine-rule": {
      const {x,y,hits,angles}=sineRuleIntersections(theta,a,b);
      const minX=Math.min(0,x-a),maxX=Math.max(0,x+a)+2,minY=Math.min(0,y-a),maxY=y+a;
      const scale=Math.min(309/(maxX-minX),172/(maxY-minY));
      const pos=(u:number,w:number):Point=>[54+(u-minX)*scale,222-(w-minY)*scale];
      const A=pos(0,0),C=pos(x,y),[cx,cy]=C;
      return {art:<>{line(A,pos(maxX,0))}{line(A,C,teal)}{dot(A)}{dot(C)}
        <circle {...{cx,cy}} r={a*scale} fill="none" stroke={gold} strokeDasharray="5 4" />
        {label([A[0]-10,A[1]+18],"A")}{label([C[0],C[1]-9],"C")}{label(midpoint(A,C,-19,-6),"b = "+b)}
        {label([cx+a*scale*.36,cy+a*scale*.42],"a = "+a,gold)}
        {show && hits.map((n,i)=>{const B=pos(n,0);return <g key={n} data-trig-ssa-hit>
          {line(C,B,i ? blue : teal)}{dot(B)}{label([B[0],B[1]+18],"B"+(i+1))}</g>;})}</>,
        rows:[["Positive ray intersections",String(hits.length)],["Possible angles B",angles.length ? angles.map(angle).join(",\\ ") : text("None")]]};
    }
    case "cosine-rule-and-area": {
      const rise=a*trig.sin(theta), foot=a*trig.cos(theta), low=Math.min(0,foot), high=Math.max(b,foot);
      const scale=Math.min(264/(high-low),151/rise), X=(x:number)=>66+(x-low)*scale;
      const C:Point=[X(0),208], B:Point=[X(b),208], A:Point=[X(foot),208-rise*scale], H:Point=[A[0],208];
      return {art:<>{poly([C,B,A,C],teal,"#e7f4f3")}{line(A,H,gold,true)}{line(C,H,ink,true)}
        {label(midpoint(C,A,-16,-12),"a = "+a)}{label(midpoint(C,B,0,20),"b = "+b)}
        {label(midpoint(B,A,15,-10),"c")}{label([C[0],247],"C = "+theta+"°",gold)}</>,
        rows:[["Third side",number(Math.hypot(b-foot,rise))],["Perpendicular height",number(rise)],["Area",number(b*rise/2)]]};
    }
    case "three-dimensional-trigonometry": {
      const pyramid=v.shape===1,w=pyramid ? v.l : v.w,projection=pyramid ? v.l/Math.SQRT2 : Math.hypot(v.l,w);
      const scale=Math.min(213/(v.l+.53*w),152/(h+.39*w));
      const A:Point=[72,225],B:Point=[72+v.l*scale,225],C:Point=[B[0]+.53*w*scale,225-.39*w*scale],D:Point=[A[0]+.53*w*scale,C[1]];
      const base=[A,B,C,D] as Point[], center=midpoint(A,C), start=pyramid ? C : A, end=pyramid ? center : C;
      const top:Point=[end[0],end[1]-h*scale];
      const roof=base.map(([x,y]):Point=>[x,y-h*scale]);
      return {art:v.view===1 ? <RightTriangle a={projection} b={h} legs={["projection","h = "+h,"sloping line"]} />
        : <>{poly([...base,A],ink)}
          {pyramid ? base.map((p,i)=><g key={i}>{line(p,top)}</g>) : <>
            {poly([...roof,roof[0]],ink)}{base.map((p,i)=><g key={i}>{line(p,roof[i])}</g>)}</>}
          {line(start,end,blue,true)}{line(end,top,gold,true)}{line(start,top,teal)}
          {label(midpoint(A,B,0,20),pyramid ? "side = "+v.l : "length = "+v.l)}
          {!pyramid && label(midpoint(B,C,23,12),"w = "+w)}
          {label(midpoint(end,top,25,0),"h = "+h,gold)}
          {label([210,23],"Dashed blue line shows the horizontal projection",blue)}</>,
        rows:[["Projection length",number(projection)],["Sloping length",number(Math.hypot(projection,h))],
          ["Line–plane angle",angle(inDegrees(Math.atan2(h,projection)))]]};
    }
  }
}

export default function IgcseTrigonometryExplorer({title,model}:{title:string;model:TrigonometryModel}) {
  const heading=useId(), resultId=useId(), {controls,question}=trigLabs[model];
  const [values,setValues]=useState(()=>Object.fromEntries(controls.map(c=>[c.key,c.initial])));
  const [picked,setPicked]=useState(""), [prediction,setPrediction]=useState(""), [revealed,setRevealed]=useState(false);
  const {art,rows}=explorer(model,values,revealed);
  function change(key:string,value:string) {
    setValues(previous=>({...previous,[key]:Number(value)}));
    setPrediction("");
    setRevealed(false);
  }
  return <section className={"card "+styles.explorer} data-trigonometry-lab={model} aria-labelledby={heading}>
    <h3 id={heading}>{title}</h3>
    <p>{question.prompt}</p>
    <div className={styles.controls}>
      <label>First method <Select value={picked} onChange={event=>setPicked(event.target.value)}>
        <option value="">Choose a method</option>
        {[question.answer,...question.other].sort().map(choice=><option key={choice}>{choice}</option>)}
      </Select></label>
      {picked && <p role="status">{picked===question.answer ? "Correct choice. " : "Reconsider your choice. "}{question.reason}</p>}
    </div>
    <div className={styles.controls}>
      {controls.map(control=><label key={control.key}>
        <span>{control.label} {"min" in control && <output>{values[control.key]}</output>}</span>
        {"options" in control
          ? <Select value={values[control.key]} onChange={event=>change(control.key,event.target.value)}>
              {control.options.map(([key,option])=><option key={key} value={key}>{option}</option>)}</Select>
          : <Input type="range" min={control.min} max={control.max} step={control.step} value={values[control.key]}
              aria-label={control.label} disabled={model==="three-dimensional-trigonometry" && control.key==="w" && values.shape===1}
              onChange={event=>change(control.key,event.target.value)} />}
      </label>)}
    </div>
    <div style={{maxWidth:420}}><DiagramZoom>
      <svg viewBox="0 0 420 268" width="420" height="268" role="img" aria-label={title+" schematic"}
        style={{display:"block",width:"100%",height:"auto"}} data-trig-figure>
        <rect width="420" height="268" fill="#fff" rx="5" />{art}
      </svg>
    </DiagramZoom></div>
    <form onSubmit={event=>{
      event.preventDefault();
      if (revealed || prediction.trim()) setRevealed(!revealed);
    }}>
      <div className={styles.controls}>
        <label>Your prediction <Input required maxLength={200} value={prediction} onChange={event=>setPrediction(event.target.value)} /></label>
        <Button type="submit" aria-controls={resultId} aria-expanded={revealed}>{revealed ? "Hide values" : "Reveal values"}</Button>
      </div>
    </form>
    <div id={resultId} aria-live="polite">{revealed && <dl className={styles.results} data-trig-results>
      {rows.map(([name,value])=><div key={name}><dt>{name}</dt>
        <dd dangerouslySetInnerHTML={{__html:katex.renderToString(value)}} /></div>)}
    </dl>}</div>
  </section>;
}
