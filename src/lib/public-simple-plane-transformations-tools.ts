import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type Point=[number,number];
export type PlaneMovesModel="pmReflect"|"pmTurn"|"pmShift"|"pmScale"|"pmRoom"|"pmPrint";
export const showPoint=([x,y]:Point)=>"("+x+", "+y+")";
export const add=([x,y]:Point,[a,b]:Point):Point=>[x+a,y+b];
export const subtract=([x,y]:Point,[a,b]:Point):Point=>[x-a,y-b];
export const times=([x,y]:Point,k:number):Point=>[x*k,y*k];
export function turn(p:Point,centre:Point,quarters:number):Point{
  const [x,y]=subtract(p,centre);
  return add(centre,([[x,y],[-y,x],[-x,-y],[y,-x]] as Point[])[(quarters%4+4)%4]);
}
export function reflect([x,y]:Point,axis:number,k:number):Point{
  if(!axis)return [2*k-x,y];
  if(axis===1)return [x,2*k-y];
  return axis===2?[y-k,x+k]:[k-y,k-x];
}
export const enlarge=(p:Point,o:Point,k:number)=>add(o,times(subtract(p,o),k));
export function mirror(axis:number,k:number){
  if(axis<2)return (axis?"y":"x")+" = "+k;
  return "y = "+(axis===2?"x":"−x")+(k<0?" − "+Math.abs(k):k?" + "+k:"");
}
export function shapeAt(x:number,y:number,shape:number):Point[]{
  const offsets:Point[][]=[[[0,0]],[[0,0],[4,0],[0,2]],[[0,0],[3,0],[3,2],[0,2]],
    [[0,0],[3,0],[3,-1],[5,1],[3,3],[3,2],[0,2]]];
  return offsets[shape].map(p=>add(p,[x,y]));
}
export const turnName=(q:number)=>["0°","90° anticlockwise","180°","90° clockwise"][q];
export function scene(model:Exclude<PlaneMovesModel,"pmPrint">,v:number[]){
  const [x,y,a,b,k]=v,centre:Point=model==="pmRoom"?[x,y]:[a,b];
  const original:Point[]=model==="pmRoom"?[[x,y],[x+a,y],[x+a,y+b],[x,y+b]]:shapeAt(x,y,v[v.length-2]);
  const transform=(p:Point)=>model==="pmReflect"?reflect(p,a,b):model==="pmShift"?add(p,centre):
    model==="pmScale"?enlarge(p,centre,k):turn(p,centre,k);
  const image=original.map(transform),fits=image.every(([u,w])=>0<=u&&u<=10&&0<=w&&w<=8);
  const name=model==="pmReflect"?"Reflect in "+mirror(a,b):model==="pmShift"?"Translation · horizontal "+a+" · vertical "+b:
    (model==="pmScale"?"Scale by "+k+" from ":turnName(k)+" about ")+showPoint(centre);
  return {original,image,centre,name,fits};
}
function result(m:Exclude<PlaneMovesModel,"pmPrint">,v:number[]){
  const {image,fits}=scene(m,v);
  return image.map((p,i)=>"ABCDEFG"[i]+"′ "+showPoint(p)).join(" · ")+(m==="pmRoom"?(fits?" · fits":" · outside room"):"");
}
const pos=(title:string):Limit=>[title,-12,12,.5];
const point=[pos("A horizontal"),pos("A vertical")],pivot=[pos("Centre x"),pos("Centre y")];
const angle:Limit=["Quarter turns anticlockwise",0,3,1];
const guides:Limit=["Construction lines",0,1,1];
const options:Limit[]=[["Shape",0,3,1],guides];
export const planeMovesLabs:Record<PlaneMovesModel,Activity>={
  pmReflect:{title:"Equal distances",fields:[...point,["Mirror type",0,3,1],pos("Mirror constant"),...options],
    guide:["Predict the perpendicular through A.","Switch the mirror from vertical to horizontal or diagonal. Try to make A coincide with its image.","Which points stay fixed?"],
    result:v=>result("pmReflect",v)},
  pmTurn:{title:"Pin and turn",fields:[...point,...pivot,angle,...options],
    guide:["Mark the centre before moving the shape.","Compare a quarter turn with three quarters anticlockwise. Put the centre on A, then on the midpoint of AB.","What happens to the distance from each point to the centre?"],
    result:v=>result("pmTurn",v)},
  pmShift:{title:"Compare matching corners",fields:[...point,pos("Horizontal step"),pos("Vertical step"),...options],
    guide:["Pick one pair of corresponding vertices.","Vary one signed component at a time. Compare the joining segments of every matching pair.","Which translation moves the image back?"],
    result:v=>result("pmShift",v)},
  pmScale:{title:"Follow the rays",fields:[...point,...pivot,["Scale factor",.25,4,.25],...options],
    guide:["Predict the image on each ray from the centre.","Compare factors 2, 1 and 0.5. Then move the centre without changing the factor.","Which sides remain parallel and which distances are multiplied?"],
    result:v=>result("pmScale",v)},
  pmRoom:{title:"Plan view · 10 m by 8 m",fields:[["Pivot x",0,10,1],["Pivot y",0,8,1],["Width",1,6,1],["Depth",1,6,1],angle,guides],
    guide:["The table is pinned at A. One square is one metre.","Compare the four corners after the turn with all four room boundaries. A corner on a boundary is allowed.","Does a final position that fits guarantee clearance during the turn?"],
    result:v=>result("pmRoom",v)},
  pmPrint:{title:"Resize without stretching",fields:[["Width",1,60,1],["Height",1,60,.5],["Scale (%)",10,300,5]],
    guide:["Predict the aspect ratio.","Change the scale percentage while watching both dimensions. Compare the new area to the old area.","What percentage of the area remains when both dimensions are halved?"],
    result:([w,h,p])=>"Image "+w*p/100+" by "+h*p/100+" · area "+w*h*p*p/10000+" · area factor "+p*p/10000}
};
export const isPlaneMovesModel=(m:string):m is PlaneMovesModel=>Object.hasOwn(planeMovesLabs,m);
