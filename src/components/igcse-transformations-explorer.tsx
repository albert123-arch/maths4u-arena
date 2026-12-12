"use client";

import { useId, useState, type ComponentProps } from "react";
import katex from "katex";
import { addVector, demoTriangle, exampleOperations, scaleVector, symmetryReflection, transformationLab, transformationStages,
  visibleTransformationControls, type TransformationsModel, type TransformationValues } from "@/lib/igcse-transformations-model";
import type { GridPoint } from "@/lib/transformation-drawing";
import { Button, Input, Select } from "./controls";
import { DiagramZoom } from "./diagram-zoom";
import { gridColours, TransformationGrid } from "./transformation-grid";
import styles from "./number-types-explorer.module.css";

type Scene=Omit<ComponentProps<typeof TransformationGrid>,"extent"|"snap">&{ extent:number;formula:string;legend:string };
const origin:GridPoint=[0,0];
const number=(n:number)=>String(Number(n.toPrecision(5)));
const column=([x,y]:GridPoint)=>"\\begin{pmatrix}"+number(x)+"\\\\"+number(y)+"\\end{pmatrix}";
const point=([x,y]:GridPoint)=>"("+number(x)+","+number(y)+")";
const scale=(points:GridPoint[])=>Math.max(6,Math.ceil(Math.max(...points.flat().map(Math.abs)))+1);
const arrow=(from:GridPoint,to:GridPoint,colour:string,dashed=false)=>({from,to,colour,arrow:true,dashed});
const {original,image:colour,intermediate}=gridColours;

function vectorScene(model:TransformationsModel,v:TransformationValues):Scene {
  const u:GridPoint=[v.x,v.y], other:GridPoint=[v.u,v.v];
  if(model==="vector-arithmetic"){
    const mode=v.mode;
    const result=mode===2?scaleVector(u,v.factor):addVector(u,scaleVector(other,mode===1?-1:1));
    const expression=mode===2?number(v.factor)+"\\mathbf u":mode===1?"\\mathbf u-\\mathbf v":"\\mathbf u+\\mathbf v";
    return {extent:scale([u,result]),segments:[arrow(origin,u,original),...(mode===2?[]:[arrow(u,result,intermediate)]),arrow(origin,result,colour,true)],
      points:[{point:u,label:"u"},{point:result,label:"Result"}],
      formula:expression+"="+column(result),legend:"Teal shows u. Purple shows the result."};
  }
  if(model==="vector-magnitude"){
    const scaled=scaleVector(u,v.factor);
    return {extent:scale([u,scaled]),segments:[arrow(origin,u,original),arrow(origin,scaled,colour,true),
      {from:origin,to:[u[0],0],colour:intermediate,dashed:true},{from:[u[0],0],to:u,colour:intermediate,dashed:true}],
      formula:"|\\mathbf u|=\\sqrt{"+(u[0]**2+u[1]**2)+"}\\approx "+number(Math.hypot(...u))
        +",\\quad |k\\mathbf u|\\approx "+number(Math.hypot(...scaled)),
      legend:"Teal shows u. Purple shows the scaled vector."};
  }
  if(model==="vector-routes"){
    const A:GridPoint=[-3,-1],B:GridPoint=[4,4],f=v.m/(v.m+v.n);
    const P=addVector(A,scaleVector(addVector(B,scaleVector(A,-1)),f));
    return {extent:6,segments:[arrow(A,B,original),arrow(origin,A,original),arrow(origin,B,original),arrow(A,P,colour)],
      points:[{point:A,label:"A"},{point:B,label:"B"},{point:P,label:"P"}],
      formula:"\\overrightarrow{AP}=\\frac{"+v.m+"}{"+(v.m+v.n)+"}\\overrightarrow{AB}",
      legend:"The purple arrow starts at A and ends at the dividing point P."};
  }
  if(v.mode===1){
    const P:GridPoint=[-1,-1],direction:GridPoint=[2,1],Q=addVector(P,direction),R=addVector(P,scaleVector(direction,v.factor));
    const distinct=v.factor!==0&&v.factor!==1;
    return {extent:scale([P,Q,R]),segments:[arrow(P,Q,original),arrow(P,R,colour,true)],
      points:[{point:P,label:v.factor===0?"P = R":"P"},{point:Q,label:v.factor===1?"Q = R":"Q"},
        ...(distinct?[{point:R,label:"R"}]:[])],
      formula:"\\overrightarrow{PR}="+number(v.factor)+"\\overrightarrow{PQ}",
      legend:distinct?"The non-zero vectors share P. The three points lie on one line.":"Two points coincide. Choose another scalar to see three distinct points."};
  }
  const A:GridPoint=[6,1],B:GridPoint=[2,6], f=v.m/(v.m+v.n);
  const P=scaleVector(A,f),Q=scaleVector(B,f);
  return {extent:7,polygons:[{points:[origin,A,B],colour:original,label:"Triangle OAB"},{points:[origin,P,Q],colour,label:"Triangle OPQ"}],
    points:[{point:A,label:"A"},{point:B,label:"B"},{point:P,label:"P"},{point:Q,label:"Q"},{point:origin,label:"O"}],
    formula:"\\overrightarrow{PQ}=\\frac{"+v.m+"}{"+(v.m+v.n)+"}\\overrightarrow{AB}",
    legend:"Teal shows the original triangle OAB. Purple shows the similar triangle OPQ."};
}

function scene(model:TransformationsModel,v:TransformationValues):Scene {
  const operations=exampleOperations(model,v);
  if(!operations.length)return vectorScene(model,v);
  const result=transformationStages(operations), stage=operations.length===2?result.stages[0]:undefined;
  const all=[...demoTriangle,...result.image,...(stage??[]),
    ...result.references.flatMap(ref=>ref.kind==="centre"?[ref.point]:[])];
  return {extent:scale(all),references:result.references,
    polygons:[{points:demoTriangle,colour:original,label:"Original A"},{points:result.image,colour,label:"Image B"},
      ...(stage?[{points:stage,colour:intermediate,label:"Intermediate image"}]:[])],
    formula:point(demoTriangle[0])+(stage?"\\to "+point(stage[0]):"")+"\\to "+point(result.image[0]),
    legend:"Teal shows A. Purple shows B."+(stage?" Brown shows the intermediate image.":"")};
}

export default function IgcseTransformationsExplorer({model,title}:{model:TransformationsModel;title:string}) {
  const heading=useId(), lab=transformationLab(model);
  const [values,setValues]=useState(()=>Object.fromEntries(lab.controls.map(control=>[control.key,control.initial])));
  const [reveal,setReveal]=useState(false);
  const symmetry = model === "symmetry-overlap" ? symmetryReflection(values.shape === 1, values.axis) : null;
  const data: Scene = symmetry ? {
    extent: 5, references: [{kind:"mirror", line:symmetry.mirror}],
    polygons: [{points:symmetry.outline,colour:original,label:"Original outline"},
      ...(reveal ? [{points:symmetry.image,colour,label:"Reflected outline"}] : [])],
    formula:"",
    legend: !reveal ? "Will the two outlines match exactly?" : symmetry.matches
      ? "The reflected outline coincides with the original. This is a line of symmetry."
      : "Part of the reflected outline lies outside the original. This is not a line of symmetry.",
  } : scene(model,values);
  function update(key: string, value: number) {
    setReveal(false);
    setValues(previous=>({...previous,[key]:value}));
  }
  return <section aria-labelledby={heading} className={"card "+styles.explorer} data-transformations-lab={model}>
    <h3 id={heading}>{title}</h3><p>{lab.description}</p>
    <div className={styles.controls}>
      {visibleTransformationControls(model,values).map(control=><label key={control.key}>
        <span>{control.label} {"min" in control&&<output>{values[control.key]}</output>}</span>
        {"options" in control
          ? <Select value={values[control.key]} onChange={event=>update(control.key,Number(event.target.value))}>
              {control.options.map(([key,label])=><option key={key} value={key}>{label}</option>)}</Select>
          : <Input type="range" min={control.min} max={control.max} step={control.step} value={values[control.key]} aria-label={control.label}
              onChange={event=>update(control.key,Number(event.target.value))} />}
      </label>)}
    </div>
    <div style={{maxWidth:440}}><DiagramZoom><TransformationGrid {...data} snap={1} /></DiagramZoom></div>
    {symmetry && <Button type="button" onClick={()=>setReveal(value=>!value)} aria-pressed={reveal}>{reveal ? "Hide reflection" : "Test this line"}</Button>}
    <p aria-live={symmetry ? "polite" : undefined}>{data.legend}</p>
    {data.formula && <div aria-live="polite" data-transformations-formula dangerouslySetInnerHTML={{__html:katex.renderToString(data.formula)}} />}
  </section>;
}
