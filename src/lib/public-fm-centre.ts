import {motionValue as f} from "./public-m1-motion";

export type Point=readonly [number,number];
export type Part={name:string;mass:number;x:number;y:number;path:Point[];filled?:boolean};

export function centre(parts:Part[],control:string,guide:string,tip:string){
  const mass=parts.reduce((m,p)=>m+p.mass,0);
  if(mass<=0)throw Error("Expected a positive total mass");
  const mean=(key:"x"|"y")=>parts.reduce((n,p)=>n+p.mass*p[key],0)/mass;
  const x=mean("x"),y=mean("y");
  const points:Point[]=[[0,0],[x,y],...parts.flatMap(p=>p.path)];
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
  const lo=Math.floor(Math.min(...xs)),hi=Math.ceil(Math.max(...xs));
  const low=Math.floor(Math.min(...ys)),high=Math.ceil(Math.max(...ys));
  const scale=Math.min(44,324/Math.max(hi-lo,1),166/Math.max(high-low,1));
  const X=(t:number)=>220+(t-(lo+hi)/2)*scale;
  const Y=(t:number)=>159-(t-(low+high)/2)*scale;
  const report="Total mass = "+f(mass)+" kg. G = ("+f(x)+", "+f(y)+") m.";
  return {x,y,mass,parts,control,guide,tip,report,X,Y,lo,hi,low,high,scale,
    formula:"\\bar x=\\frac{\\sum m_i x_i}{\\sum m_i},\\quad \\bar y=\\frac{\\sum m_i y_i}{\\sum m_i}",
    columns:["Part","kg","x (m)","y (m)"],caption:"Signed contributions and component centres to 3 d.p. where needed",
    rows:[...parts.map(p=>[p.name,f(p.mass),f(p.x),f(p.y)]),["Total at G",f(mass),f(x),f(y)]]};
}
export type Centre=ReturnType<typeof centre>;
