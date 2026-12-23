import type {Activity} from "./public-activities";
type Point=[number,number];
export function position(p:Point[],degrees:number,mirror=0){
  const co=Math.cos(degrees*Math.PI/180),si=Math.sin(degrees*Math.PI/180);
  return p.map(([x,y]):Point=>[(mirror?-x:x)*co-y*si,(mirror?-x:x)*si+y*co]);
}
export function diamond(side:number,angle:number){
  const a=angle*Math.PI/180,h=side*Math.sin(a)/2,k=side*Math.cos(a)/2;
  const points:Point[]=[[-side/2-k,h],[side/2-k,h],[side/2+k,-h],[-side/2+k,-h]];
  return points;
}
export const pairs=["MNP","MPN","NMP","NPM","PMN","PNM"];
export const rightTriangles=[
  {a:3,b:4,c:5},{a:5,b:12,c:13},{a:4,b:4*Math.sqrt(3),c:8},{a:5,b:5,c:5*Math.sqrt(2)}
];
export function labelledTriangle([id,order,t,m,focus]:number[]){
  const {a,b}=rightTriangles[id-1];
  const first:Point[]=[[-a/2,b/2],[a/2,b/2],[-a/2,-b/2]];
  const letters=pairs[order-1],i=focus-1;
  return {first,second:position(first,t,m),letters,vertex:letters[i],edge:letters[i]+letters[(i+1)%3]};
}
export type RecognisingCongruentModel="s7SquarePair"|"s7CornerPartners";
export const recognisingCongruentLabs:Record<RecognisingCongruentModel,Activity>={
  s7SquarePair:{title:"Can the cut-outs coincide?",
    fields:[["Square side",2,9,1],["Second side length",2,9,1],["Second corner (°)",45,135,5],["Turn copy (°)",0,180,5],["Overlay",0,1,1]],
    guide:["The first cut-out is square. All four sides of the second cut-out have the same length. Check the size and one angle before moving it.",
      "Slide the second outline over the first and turn it. Try equal lengths with a sloping side, then four right angles with unequal lengths.",
      "When does a failure to overlap mean only that you need a different turn? Which measurements prove a match is impossible?"],
    result:([a,b,x,turn,over])=>a===b&&x===90?"Congruent · "+(over&&turn%90===0?"coincide now":"a turn or slide gives an exact fit"):
      "Different "+(a!==b&&x!==90?"lengths and angles":a!==b?"lengths":"angles")},
  s7CornerPartners:{title:"Follow corresponding vertices",
    fields:[["Triangle",1,4,1],["Letter arrangement",1,6,1],["Turn (°)",0,360,1],["Flip",0,1,1],["Start at A, B or C",1,3,1],["Mark partners",0,1,1]],
    guide:["Trace ABC. A is the right angle. Keep the short and long legs distinct. The second triangle is a copy with a new set of labels.",
      "Turn or flip the copy. Select a starting vertex and follow the next edge in the order A, B, C, A. Mark the matching pair.",
      "Which two letters give the corresponding side? How does a flip change the direction in which the labels are read?"],
    result:v=>{
      const {vertex,edge}=labelledTriangle(v);
      return "Angle "+"ABC"[v[4]-1]+" matches "+vertex+" · side "+"ABCA".slice(v[4]-1,v[4]+1)+" matches "+edge;
    }}
};
export const isRecognisingCongruentModel=(m:string):m is RecognisingCongruentModel=>Object.hasOwn(recognisingCongruentLabs,m);
