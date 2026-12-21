import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type PolygonsModel="polyShape"|"polyFan"|"polyWalk"|"polyChart"|"polyTile"|"polyMix";
export type Vertex=[number,number];
const terms=["","","","triangle","quadrilateral","pentagon","hexagon","heptagon","octagon","nonagon","decagon","undecagon","dodecagon"];
export const polygonName=(n:number)=>terms[n]??n+"-gon";
export const interiorTotal=(n:number)=>180*(n-2);
export const exterior=(n:number)=>360/n;
export const interior=(n:number)=>interiorTotal(n)/n;
const rad=Math.PI/180;
export const polar=(r:number,d:number):Vertex=>[r*Math.cos(d*rad),r*Math.sin(d*rad)];
const gcd=(a:number,b:number):number=>b===0?a:gcd(b,a%b);
export function deg(num:number,den=1){
  const g=gcd(Math.abs(num),den),d=den/g;
  if(100%d===0)return (num/den)+"°";
  return num/g+"/"+d+"°";
}

// For a dent, move vertex A across the chord joining its neighbours. In the convex case keep it above that chord.
export function outline(n:number,kind:number):Vertex[]{
  const chord=Math.cos(2*Math.PI/n);
  const atA=kind===2?(1+chord)/2:kind===3?chord-.32:1;
  return Array.from({length:n},(_,i)=>polar(i?1:atA,exterior(n)*i-90));
}
export function fan(n:number,kind:number){
  const pts=outline(n,kind===2?2:1);
  return Array.from({length:n-2},(_,k)=>[pts[0],pts[k+1],pts[k+2]]);
}
export function tiling(ns:number[]){
  let heading=0;
  const tiles=ns.map(n=>{
    let p:Vertex=[0,0];
    const ring:Vertex[]=[p];
    for(let k=0;k<n-1;k++){
      const [x,y]=polar(1,heading+k*exterior(n));
      p=[p[0]+x,p[1]+y];
      ring.push(p);
    }
    heading+=interior(n);
    return ring;
  });
  // Keep the comparison exact even for heptagons.
  const den=ns.reduce((v,n)=>v*n/gcd(v,n),1);
  const sum=ns.reduce((v,n)=>v+interiorTotal(n)*(den/n),0);
  const rest=360*den-sum;
  return {tiles,den,sum,rest,text:rest===0?"Exact fit at this point":(rest>0?"Gap ":"Overlap ")+deg(Math.abs(rest),den)};
}
export const shapes=["Regular and convex","Irregular and convex","Concave"];
export const pieces=(model:PolygonsModel,v:number[]):number[]=>model==="polyTile"?Array(v[1]).fill(v[0]):v;
function result(model:PolygonsModel,v:number[]){
  const [n,b]=v;
  if(model==="polyShape")return shapes[b-1]+" · "+polygonName(n)+" · "+n+" sides";
  if(model==="polyFan")return (n-2)+" "+(n===3?"triangle":"triangles")+" · total "+deg(interiorTotal(n));
  if(model==="polyChart")return n+" sides · each exterior "+deg(360,n)+" · each interior "+deg(interiorTotal(n),n);
  if(model==="polyWalk")return "Turn "+deg(360,n)+" · "+b+" turns total "+deg(360*b,n)+(b===n?" · one full lap":"");
  const t=tiling(pieces(model,v));
  return deg(t.sum,t.den)+" · "+t.text;
}
const count=(text:string):Limit=>[text,3,12,1];
function lab(model:PolygonsModel,title:string,fields:Limit[],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>result(model,v)};
}
export const polygonsLabs:Record<PolygonsModel,Activity>={
  polyShape:lab("polyShape","Move one vertex",[["Sides",4,12,1],["Position of A",1,3,1]],
    ["Does a shorter radius make the polygon concave straight away?","Pull A in towards the centre. Watch the dashed chord between its neighbours. Try each of the three positions.","Which position creates a reflex interior angle?"]),
  polyFan:lab("polyFan","A fan of triangles",[["Sides",3,16,1],["Shape",1,2,1],["Show fan",0,1,1]],
    ["How many triangles will you see?","Join the first vertex to each non-neighbour. Change the number of sides, then repeat with a shorter radius at A.","Why does the number of triangles stay two below the number of sides?"]),
  polyWalk:lab("polyWalk","Walk the perimeter",[count("Sides"),["Turns taken",0,12,1]],
    ["How much do you turn at each corner?","Move forward one edge at a time. The dotted ray shows the old direction and the arrow shows the new direction. Stop after one lap.","How much have you turned when you face the starting direction again?"]),
  polyChart:lab("polyChart","Compare regular polygons",[["Sides",3,120,1]],
    ["Which angle shrinks as the number of sides increases?","Compare nearby rows. Try 8, 12 and 24 sides. Each row describes a regular polygon.","What changes when you double the number of sides?"]),
  polyTile:lab("polyTile","Fit equal tiles",[count("Sides per tile"),["Copies",1,6,1]],
    ["How many identical corners can meet without a gap?","Place one more tile around the marked point. Compare pentagons and hexagons. All edges have the same length.","Why must the number of copies that fill a turn be a whole number?"]),
  polyMix:lab("polyMix","Three tiles, one point",[count("First tile"),count("Second tile"),count("Third tile")],
    ["Can three different regular tiles meet here?","Keep two tile types fixed and change the third. An exact fit checks just this vertex.","What else would you need to show before claiming a complete tiling?"])
};
export const isPolygonsModel=(m:string):m is PolygonsModel=>Object.hasOwn(polygonsLabs,m);
