import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type PlaneSymmetryModel="syMirror"|"sySpin"|"syBadge"|"syFold"|"syPlane";
type Pt=[number,number];
type Tile={name:string;vertices:Pt[]};
const rad=Math.PI/180;
const tile=(name:string,raw:Pt[]):Tile=>{
  // A symmetry permutes the vertices, so it must preserve their mean.
  const mean=(j:number)=>raw.reduce((s,p)=>s+p[j],0)/raw.length;
  const u=mean(0),v=mean(1);
  const r=103/Math.max(...raw.map(([x,y])=>Math.hypot(x-u,y-v)));
  return {name,vertices:raw.map(([x,y])=>[(x-u)*r,(y-v)*r])};
};
function regular(name:string,n:number,angle=90){
  return tile(name,Array.from({length:n},(_,i)=>[Math.cos((angle+360*i/n)*rad),Math.sin((angle+360*i/n)*rad)]));
}
const pinwheel=(n:number)=>tile(n+"-blade pinwheel",Array.from({length:3*n},(_,i)=>{
  const a=(Math.floor(i/3)+[0,0.14,0.54][i%3])*360*rad/n,r=[0.44,1,0.7][i%3];
  return [r*Math.cos(a),r*Math.sin(a)];
}));
export const tiles=[
  tile("Gallery entrance",[[-4,-3],[4,-3],[4,1],[0,4],[-4,1]]),
  tile("Unequal rectangle",[[-4,-2],[4,-2],[4,2],[-4,2]]),
  regular("Square",4,45),
  tile("Non-square rhombus",[[-4,0],[0,-2],[4,0],[0,2]]),
  tile("Oblique parallelogram",[[-4,-2],[2,-2],[4,2],[-2,2]]),
  tile("Kite",[[0,5],[-3,0],[0,-2],[3,0]]),
  tile("Isosceles trapezium",[[-4,-2],[4,-2],[2,2],[-2,2]]),
  tile("Scalene triangle",[[-4,-2],[4,-2],[-1,3]]),
  tile("Isosceles triangle",[[-3,-2],[3,-2],[0,3]]),
  regular("Equilateral triangle",3),regular("Regular pentagon",5),regular("Regular hexagon",6,0),
  regular("Regular octagon",8),regular("Regular nonagon",9),regular("Regular decagon",10),regular("Regular dodecagon",12),
  pinwheel(3),pinwheel(4),
  tile("Right arrow",[[-4,-1],[1,-1],[1,-3],[4,0],[1,3],[1,1],[-4,1]]),
  tile("Cross with equal arms",[[-1,3],[1,3],[1,1],[3,1],[3,-1],[1,-1],[1,-3],[-1,-3],[-1,-1],[-3,-1],[-3,1],[-1,1]]),
  tile("Stepped strip",[[-3,-2],[1,-2],[1,0],[3,0],[3,2],[-1,2],[-1,0],[-3,0]])
];
export function transform(vertices:Pt[],angle:number,mirror:boolean,shift=0){
  const c=Math.cos(angle*rad),s=Math.sin(angle*rad);
  return vertices.map(([x,y]):Pt=>{
    if(!mirror)return [x*c-y*s,x*s+y*c];
    const dist=-s*x+c*y-shift;
    return [x+2*s*dist,y-2*c*dist];
  });
}
export function matches(vertices:Pt[],image:Pt[]){
  return vertices.length===image.length&&vertices.some((_,i)=>[1,-1].some(dir=>
    image.every(([x,y],j)=>{
      const p=vertices[(i+dir*j+vertices.length)%vertices.length];
      return Math.hypot(p[0]-x,p[1]-y)<1e-6;
    })));
}
export function symmetries(vertices:Pt[]){
  // Every possible symmetry sends the first vertex onto another vertex at the same radius.
  const direction=([x,y]:Pt)=>Math.atan2(y,x)/rad;
  const start=direction(vertices[0]);
  const find=(mirror:boolean)=>vertices.flatMap(p=>{
    const a=mirror?((direction(p)+start)/2+180)%180:(direction(p)-start+360)%360;
    if(!matches(vertices,transform(vertices,a,mirror)))return [];
    const angle=Number(a.toFixed(6))%(mirror?180:360);
    return [!mirror&&angle===0?360:angle];
  }).sort((a,b)=>a-b);
  return {axes:find(true),turns:find(false)};
}
export function unfold([x,y,mode]:number[]){
  const centres:Pt[]=[[x,y]];
  const reflect=(f:(p:Pt)=>Pt)=>centres.push(...centres.map(f));
  if(mode===4)reflect(([u,v])=>[v,u]);
  if(mode!==2)reflect(([u,v])=>[-u,v]);
  if(mode!==1)reflect(([u,v])=>[u,-v]);
  return centres.filter(([u,v],i)=>centres.findIndex(p=>p[0]===u&&p[1]===v)===i);
}
const shape:Limit=["Outline",1,tiles.length,1];
const result=(mirror:boolean,[id,angle,offset]:number[])=>{
  const {vertices}=tiles[id-1],{axes,turns}=symmetries(vertices);
  const hit=matches(vertices,transform(vertices,angle,mirror,mirror?offset:0));
  return (hit?"Match":"No match")+" · "+axes.length+(axes.length===1?" mirror line":" mirror lines")+" · order "+turns.length+" · first turn "+turns[0]+"°";
};
export const planeSymmetryLabs:Record<PlaneSymmetryModel,Activity>={
  syMirror:{
    title:"Test a mirror line",fields:[shape,["Line angle (°)",0,179.5,0.5],["Offset",-20,20,1],["Reflect",0,1,1],["All mirrors",0,1,1]],
    guide:["Measure the line anticlockwise from horizontal. Its offset is measured perpendicular to it, in drawing units. The dot is the mean of the vertices.","Set the angle and reflect. The dashed copy must coincide edge for edge. Try sliding a correct mirror off the centre before showing all the mirrors.","Can a line divide an outline into equal areas without being a mirror line?"],
    result:v=>result(true,v)
  },
  sySpin:{
    title:"Find the first matching turn",fields:[shape,["Turn (°)",0,360,1],["Show matches",0,1,1]],
    guide:["Compare the solid original with the dashed copy after an anticlockwise turn about the marked centre.","Start at zero. Try a turn, then check the match. Count matching angles above zero up to and including 360°.","How can the smallest positive matching angle tell you the order?"],
    result:v=>result(false,v)
  },
  syBadge:{
    title:"Track marked corners",fields:[["Line or turn (°)",0,360,1],["Reflection",0,1,1],["Overlay",0,1,1]],
    guide:["Two opposite corners carry dots. Both the boundary and the dots must match.","Switch between a turn and a reflection. Choose a line angle measured from horizontal or a turn angle and overlay the copy.","Why is a quarter-turn a symmetry of the plain square but not of this badge?"],
    result:([a,r])=>((r?(a-45)%90===0:a%180===0)?"Match":"No match")+" · two mirrors · order 2"
  },
  syFold:{
    title:"Unfold a paper punch",fields:[["Punch x",0,3,1],["Punch y",0,3,1],["Fold pattern",1,4,1],["Open sheet",0,1,1]],
    guide:["Imagine a square sheet from −4 to 4 on each axis. A small round punch can be centred on a fold. It makes a single centre there.","Start with the indicated punch. Reflect in the fold lines in the stated order. Open the sheet to compare the centres. Each grid interval is one unit.","When does a fold create a second copy and when does it leave the centre fixed?"],
    result:v=>{const p=unfold(v);return p.length+(p.length===1?" distinct centre · ":" distinct centres · ")+p.map(a=>"("+a.join(", ")+")").join(" ");}
  },
  syPlane:{
    title:"Slice a rectangular block",fields:[["Plane height",1,5,0.5],["Turn (degrees)",0,359,1],["Show plane",0,1,1]],
    guide:["The block is 8 by 4 by 6 units high. The plane is horizontal and measured from the base.","Drag to turn the block. Slide the plane up or down until the top and bottom faces reflect onto each other.","Why must a horizontal mirror plane be halfway between the parallel faces?"],
    result:([h])=>"Below "+h+" · above "+(6-h)+(h===3?" · mirror plane":" · unequal heights")
  }
};
export const isPlaneSymmetryModel=(m:string):m is PlaneSymmetryModel=>Object.hasOwn(planeSymmetryLabs,m);
