"use client";
import {useId,useState,type ReactNode} from "react";
import katex from "katex";
import {Button,Input} from "./controls";
import {forceMoment,beamReactions} from "@/lib/equilibrium-exploration-model";
import styles from "./mechanics-explorer.module.css";
export type EquilibriumExploration="moment"|"beam";
type Control=readonly[key:string,label:string,min:number,max:number,step:number,value:number];
const controls:Record<EquilibriumExploration,Control[]>={beam:[["weight","Beam weight (N)",60,180,10,120],["load","Movable load (N)",20,300,10,200],["position","Load position (m)",0,8,.1,4]],moment:[["force","Force magnitude (N)",0,50,1,20],["distance","Distance OP (m)",0,5,.25,3],["angle","Force angle (degrees)",-180,180,5,40]]};
const number=(n:number)=>Number(n.toPrecision(4)).toString().replace("-","−");
const line=(x:number,y:number,X:number,Y:number,color="currentColor",dash?:string)=><line x1={x} y1={y} x2={X} y2={Y} stroke={color} strokeWidth="2" strokeDasharray={dash}/>;
const label=(x:number,y:number,text:string)=><text x={x} y={y} textAnchor="middle">{text}</text>;
const dot=(x:number,y:number,color="#b74a24")=><circle cx={x} cy={y} r="4" fill={color}/>;
type Visual={drawing:ReactNode;metrics:[string,string][];tex:string;message:string};
function model(mode:EquilibriumExploration,v:Record<string,number>,id:string):Visual{
 const arrow=(x:number,y:number,X:number,Y:number,color="#087f85")=><line x1={x} y1={y} x2={X} y2={Y} stroke={color} strokeWidth="3" markerEnd={`url(#${id}arrow)`}/>;
 if(mode==="moment"){
  const {moment,arm}=forceMoment(v.force,v.distance,v.angle),x=40+v.distance*48,y=130,a=v.angle*Math.PI/180,c=Math.cos(a),s=Math.sin(a),qx=40+v.distance*48*s*s,qy=y+v.distance*48*s*c;
  return {drawing:<>{line(40,y,x,y)}{line(x-240*c,y+240*s,x+90*c,y-90*s,"#777","5 4")}{line(40,y,qx,qy,"#b36e14","4 3")}{arrow(x,y,x+65*c,y-65*s)}{dot(40,y)}{dot(x,y)}{label(40,155,"O")}{label(x,155,"P")}{label(180,25,"Perpendicular moment arm")}{label(Math.max(35,Math.min(320,x+65*c)),Math.max(45,Math.min(240,y-65*s-12)),"F")}</>,metrics:[["Moment",number(moment)+" N m"],["Perpendicular arm",number(arm)+" m"],["Sense",moment===0?"Zero":moment>0?"Anticlockwise":"Clockwise"]],tex:String.raw`M_O=rF\sin\theta`,message:"The dashed gold segment is perpendicular to the force line. At zero or 180 degrees, the moment is zero even when OP is nonzero."};
 }

 if(mode==="beam"){const b=beamReactions(v.weight,v.load,v.position),x=(n:number)=>30+n*37.5;return{drawing:<>{line(30,150,330,150)}{arrow(180,150,180,220,"#b74a24")}{label(180,245,"W")}{arrow(x(v.position),150,x(v.position),205,"#b74a24")}{label(x(v.position),225,"P")}{[2,6].map((n,i)=><g key={n}>{dot(x(n),155)}{label(x(n),185,(i?"B":"A")+" ("+n+" m)")}{(i?b.rb:b.ra)>=0?arrow(x(n),150,x(n),80):label(x(n),100,"No contact")}</g>)}{label(180,25,"8 m beam; unilateral supports")}</>,metrics:[["Left algebraic reaction",number(b.ra)+" N"],["Right algebraic reaction",number(b.rb)+" N"],["Combined centre from left",number(b.gx)+" m"],["State",b.valid?"Equilibrium possible":"Contact impossible"]],tex:String.raw`4R_B=2W+P(s-2),\quad R_A=W+P-R_B`,message:b.valid?"Both supports can push upwards. A zero reaction is the boundary of contact.":"A negative computed normal would require a support to pull. That static contact is impossible."};}
 throw Error("Unknown exploration.");
}
export default function EquilibriumExplorer({exploration}:{exploration:EquilibriumExploration}){
 const id="equilibrium-"+useId(),spec=controls[exploration],initial=()=>Object.fromEntries(spec.map(c=>[c[0],String(c[5])])),[values,setValues]=useState(initial);
 const change=(key:string,value:string)=>setValues(s=>({...s,[key]:value}));let result:Visual|undefined,error="";
 try{const v:Record<string,number>={};for(const [key,label,min,max]of spec){const n=Number(values[key]);if(!values[key]?.trim()||!Number.isFinite(n)||n<min||n>max)throw Error(label+": use a value from "+min+" to "+max+".");v[key]=n;}result=model(exploration,v,id);}catch(e){error=e instanceof Error?e.message:"Check the model values.";}
 return <section className={styles.explorer} data-mechanics-explorer={exploration} aria-labelledby={id+"title"}><h3 id={id+"title"}>Explore: {exploration}</h3><p>Predict the change, then adjust one value. The diagram and results use the same static model.</p><div className={styles.controls}>{spec.map(([key,label,min,max,step])=><div className={styles.control} key={key}><label htmlFor={id+key}>{label}</label><Input id={id+key} type="number" min={min} max={max} step={step} value={values[key]??""} onChange={e=>change(key,e.target.value)}/><input type="range" aria-label={label+" slider"} min={min} max={max} step={step} value={values[key]||min} onChange={e=>change(key,e.target.value)}/></div>)}</div><Button type="button" onClick={()=>setValues(initial())}>Reset explorer</Button>{error?<p role="alert">{error}</p>:result?<><svg className={styles.diagram} viewBox="0 0 360 280" role="img" aria-labelledby={id+"diagram-title "+id+"diagram-desc"}><title id={id+"diagram-title"}>{exploration} geometry</title><desc id={id+"diagram-desc"}>{result.message}</desc><defs><marker id={id+"arrow"} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path d="M0 0L7 3.5L0 7Z" fill="#087f85"/></marker></defs>{result.drawing}</svg><div className={styles.readouts} aria-live="polite">{result.metrics.map(([key,value])=><p key={key}>{key}: <strong>{value}</strong></p>)}</div><div className={styles.formula} dangerouslySetInnerHTML={{__html:katex.renderToString(result.tex,{displayMode:true,throwOnError:true,trust:false})}}/><p>{result.message}</p></>:null}</section>;
}
