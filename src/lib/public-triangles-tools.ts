import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type TrianglesModel="triSides"|"triVertex"|"triProof"|"triOutside"|"triEqual"|"triCheck";
export type Triangle={a:number;b:number;c:number};
const rad=Math.PI/180;
const cosineAngle=(a:number,b:number,c:number)=>Math.acos((b*b+c*c-a*a)/(2*b*c))/rad;
export const whole=(t:number)=>Math.round(t*10)/10;
export function fromSides([ab,bc,ca]:number[]):Triangle|null{
  const [p,q,r]=[ab,bc,ca].sort((a,b)=>a-b);
  if(p+q<=r)return null;
  const a=cosineAngle(bc,ca,ab),b=cosineAngle(ca,ab,bc);
  return {a,b,c:180-a-b};
}
export function angleClass({a,b,c}:Triangle){
  const largest=Math.max(a,b,c);
  return Math.abs(largest-90)<1e-7?"right-angled":largest<90?"acute-angled":"obtuse-angled";
}
export function sideClass([ab,bc,ca]:number[]){
  return ["","equilateral","isosceles","scalene"][new Set([ab,bc,ca]).size];
}
export function vertexAngles([x,y]:number[]):Triangle{
  const a=Math.atan2(266-y,x-90)/rad,b=Math.atan2(266-y,430-x)/rad;
  return {a,b,c:180-a-b};
}
export function shape(model:TrianglesModel,v:number[]):Triangle|null{
  if(model==="triSides")return fromSides(v);
  if(model==="triVertex")return vertexAngles(v);
  if(model==="triEqual")return {a:(180-v[0])/2,b:(180-v[0])/2,c:v[0]};
  return v[0]+v[1]<180?{a:v[0],b:v[1],c:180-v[0]-v[1]}:null;
}
// Fit the actual rays in the drawing, including an apex outside the base.
export function fitTriangle({a,b,c}:Triangle,outside:boolean){
  const side=Math.sin(b*rad)/Math.sin(c*rad);
  const x=side*Math.cos(a*rad),h=side*Math.sin(a*rad);
  const min=Math.min(0,x),max=Math.max(1,x),scale=Math.min((outside?285:352)/(max-min),181/h);
  const start=(outside?202:260)-(min+max)*scale/2,y=163+h*scale/2;
  return [[start,y],[start+scale,y],[start+x*scale,y-h*scale]];
}
const side=(text:string):Limit=>[text,1,20,1];
const angle=(text:string):Limit=>[text,15,145,1];
const anglePair:Limit[]=[angle("Angle A"),angle("Angle B")];
const result=(model:TrianglesModel,v:number[])=>{
  const t=shape(model,v);
  if(!t)return model==="triSides"?"No triangle · check the two shorter lengths":"No triangle · A and B must total less than 180°";
  const {a,b,c}=t;
  const labels="A "+whole(a)+"° · B "+whole(b)+"° · C "+whole(c)+"°";
  if(model==="triOutside")return "Exterior "+(180-b)+"° · A + C = "+(a+c)+"°";
  if(model==="triProof")return labels+" · total 180°";
  return (model==="triSides"?sideClass(v)+" · ":"")+angleClass(t)+" · "+labels;
};
export const trianglesLabs:Record<TrianglesModel,Activity>={
  triSides:{
    title:"Build from three lengths",fields:[side("Length AB"),side("Length BC"),side("Length CA")],
    guide:["Can the lengths make a triangle?","Increase the longest side until the two shorter sides no longer meet above AB. Then try equal sides.","How do the side lengths tell you which angle is largest?"],
    result:v=>result("triSides",v)
  },
  triVertex:{
    title:"Move the top vertex",fields:[["Horizontal position",40,480,1],["Vertical position",48,230,1]],
    guide:["What stays fixed when C moves?","Drag C above A, then over the midpoint of AB. Find an obtuse triangle.","Explain why the rounded angles might appear to miss 180° by a tenth."],
    result:v=>result("triVertex",v)
  },
  triProof:{
    title:"A parallel through C",fields:[...anglePair,["Proof step",1,3,1]],
    guide:["How could you put all three angles along a straight line?","Draw the parallel. Match A, then B, to their alternate angles at C.","Which three angles now form a straight angle?"],
    result:v=>result("triProof",v)
  },
  triOutside:{
    title:"Extend AB beyond B",fields:[...anglePair,["Highlight exterior",0,1,1]],
    guide:["Which interior angle is next to the exterior angle?","Change A while holding B fixed. Compare A + C with the turn from BD to BC.","Why does this exterior angle equal the sum of the two remote interior angles?"],
    result:v=>result("triOutside",v)
  },
  triEqual:{
    title:"Two equal sides",fields:[["Vertex angle C",18,150,1]],
    guide:["Which angles face the equal sides?","Change the angle between the equal sides AC and BC. Test the case C = 60°.","Why is each base angle half the remaining turn?"],
    result:v=>result("triEqual",v)
  },
  triCheck:{
    title:"Is a third angle possible?",fields:anglePair,
    guide:["Can you choose both A and B freely?","Raise B until the angle at C would vanish. Reduce A to bring back the triangle.","Why can a triangle contain at most one obtuse angle?"],
    result:v=>result("triCheck",v)
  }
};
export const isTrianglesModel=(m:string):m is TrianglesModel=>Object.hasOwn(trianglesLabs,m);
