import type {Activity} from "./public-activities";
import type {Point3} from "./public-solid-view";
type XY=[number,number];
const patterns:{name:string;shape:XY[]}[]=[
  {name:"A · Rectangle",shape:[[-4,-3],[4,-3],[4,3],[-4,3]]},
  {name:"B · Right triangle",shape:[[-4,-3],[4,-3],[-4,3]]},
  {name:"C · Isosceles triangle",shape:[[-5,-6],[5,-6],[0,6]]},
  {name:"D · Square",shape:[[-3,-3],[3,-3],[3,3],[-3,3]]},
  {name:"E · Rhombus",shape:[[0,-3],[4,0],[0,3],[-4,0]]},
  {name:"F · Cross",shape:[[-1,-3],[1,-3],[1,-1],[3,-1],[3,1],[1,1],[1,3],[-1,3],[-1,1],[-3,1],[-3,-1],[-1,-1]]}
];
export const mirrorNames9=["Halfway through the thickness","Vertical centre","Horizontal centre","Rising diagonal at 45°","Falling diagonal at 45°"];
export function pendant9([design,scale,depth,,choice]:number[]){
  const {name,shape}=patterns[design-1],n=shape.length,z=depth/2;
  const outline=shape.map(([x,y]):XY=>[scale*x,scale*y]);
  const next=(i:number)=>outline[(i+1)%n];
  const sides=outline.map(([x,y],i)=>Math.hypot(next(i)[0]-x,next(i)[1]-y));
  const face=outline.reduce((s,[x,y],i)=>s+x*next(i)[1]-y*next(i)[0],0)/2;
  const perimeter=sides.reduce((s,w)=>s+w,0);
  const [a,b]=outline[0],u=(outline[1][0]-a)/sides[0],v=(outline[1][1]-b)/sides[0];
  const net=outline.map(([x,y]):XY=>[(x-a)*u+(y-b)*v,(y-b)*u-(x-a)*v]);
  const rings=[z,-z].map(w=>outline.map(([x,y]):Point3=>[x,y,w]));
  const points=rings.flat();
  const normal=[[0,0,1],[1,0,0],[0,1,0],[1,-1,0],[1,1,0]][choice];
  const reflected=points.map(p=>{
    const distance=2*p.reduce((sum,x,i)=>sum+x*normal[i],0)/normal.reduce((sum,x)=>sum+x*x,0);
    return p.map((x,i)=>x-distance*normal[i]) as Point3;
  });
  const misses=reflected.filter(p=>!points.some(q=>p.every((x,j)=>x===q[j])));
  const radius=Math.max(...outline.map(p=>Math.hypot(...p)));
  const plane=([[-1,-1],[1,-1],[1,1],[-1,1]]).map(([i,j]):Point3=>{
    if(!choice)return [i*radius,j*radius,0];
    const k=i*radius/Math.hypot(normal[0],normal[1]);
    return [-k*normal[1],k*normal[0],j*(z+1)];
  });
  return {name,sides,face,perimeter,net,rings,misses,plane,volume:face*depth,paint:2*face+perimeter*depth};
}
export type Pendants9Model="s9Pendant";
export const pendants9Labs:Record<Pendants9Model,Activity>={
  s9Pendant:{
    title:"Design bench · solid, net and mirror",
    fields:[["Design A to F",1,6,1],["Face scale",1,3,1],["Thickness (mm)",1,4,1],["Turn (degrees)",0,359,1],["Mirror plane",0,4,1],["Test reflection",0,1,1],["Open net",0,1,1],["Measure",0,1,1]],
    guide:["Select a design. Scale 1 is the cut piece. Scale 2 shows the original drawing at twice its width and height. Thickness is controlled separately.",
      "Sketch a strip with one rectangle per edge, then add two end pieces. Open the net to compare. Dimensions are in millimetres.",
      "Choose a plane in the solid. Predict, then test. A reflected vertex off the solid rules out that plane. Check that the edges and faces match too."],
    result:v=>{const p=pendant9(v);return "Volume "+p.volume+" mm³ · paint "+p.paint+" mm² · "+(p.misses.length?"no match":"mirror match")}
  }
};
export const isPendants9Model=(m:string):m is Pendants9Model=>Object.hasOwn(pendants9Labs,m);
