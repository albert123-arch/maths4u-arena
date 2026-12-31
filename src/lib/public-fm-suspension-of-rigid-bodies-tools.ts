import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";
import type {Point} from "./public-fm-centre";
import {camera,type Point3} from "./public-solid-view";

type Form={edge:Point[];pin:Point;G:Point;offset?:number;weight?:number;radius?:number;height?:number};
const rect=(x:number,y:number):Point[]=>[[0,0],[x,0],[x,y],[0,y]];
const deg=180/Math.PI;
function hang(form:Form,control:string,guide:string,tip:string){
  const {G,pin,edge,radius,height,offset=0,weight=10}=form;
  const dx=G[0]-pin[0],dy=G[1]-pin[1],length=Math.hypot(dx,dy);
  const turn=length?Math.atan2(-dx,-dy):0;
  const angle=turn+offset/deg;
  const transform=(p:Point,a=angle):Point=>{
    const x=p[0]-pin[0],y=p[1]-pin[1];
    return [x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)];
  };
  const [gx,gy]=transform(G),moment=-weight*gx;
  const status=!length?"Neutral":Math.abs(gx)>1e-8?(gx>0?"Clockwise moment":"Anticlockwise moment"):gy<0?"Stable":"Unstable";
  const acute=Math.atan2(Math.abs(dx),Math.abs(dy))*deg;
  const plane=90-acute;
  const view=(original:boolean,azimuth:number)=>{
    const a=original?0:angle;
    const project=camera(azimuth,0);
    const turnPoint=([x,y,z]:Point3):Point3=>{
      const [u,v]=transform([x,y],a);
      return project([u,v,z]);
    };
    const ring=(y:number)=>Array.from({length:36},(_,k):Point3=>[(radius??0)*Math.cos(k*Math.PI/18),y,(radius??0)*Math.sin(k*Math.PI/18)]);
    const solid=radius&&height?[ring(0),ring(height)]:[];
    const all:Point3[]=[[...pin,0],[...G,0],...edge.map(([x,y]):Point3=>[x,y,0]),...solid.flat()];
    const extent=all.map(turnPoint),xs=extent.map(p=>p[0]),ys=extent.map(p=>p[1]);
    const left=Math.min(...xs),right=Math.max(...xs),bottom=Math.min(...ys),top=Math.max(...ys);
    const scale=Math.min(310/(right-left),151/(top-bottom),85);
    const map=(p:Point3):Point=>{
      const [x,y]=turnPoint(p);
      return [220+scale*(x-(left+right)/2),146-scale*(y-(bottom+top)/2)];
    };
    return {P:map([...pin,0]),C:map([...G,0]),shape:edge.map(p=>map([...p,0])),solid:solid.map(row=>row.map(map)),
      axis:height?[map([0,0,0]),map([0,height,0])]:[],scale};
  };
  const location=(p:Point)=>"("+f(p[0])+", "+f(p[1])+")";
  const report="Pin at "+location(pin)+" m. G at "+location(G)+" m. "+status+". "+
    (form.offset!==undefined?"Signed moment = "+f(moment)+" N m.":radius?"Axis to vertical = "+f(acute)+"°. Base plane to vertical = "+f(plane)+"°.":"Original upright to vertical = "+f(acute)+"°.");
  return {pin,G,edge,dx,dy,gx,gy,length,turn,angle,acute,plane,weight,moment,status,view,control,guide,tip,report,
    formula:"M_P=-W(x_G-x_P)\\quad\\text{in fixed axes}",
    columns:["From pin","Right (m)","Up (m)"],caption:"Position of G relative to the pin, to 3 d.p. where needed",
    rows:[["Original",f(dx),f(dy)],["Trial",f(gx),f(gy)],["Lowest",f(0),f(-length)]]};
}

function swings(n:number,centre:boolean,weight:number){
  const offset=(n-8)*22.5;
  return hang({edge:rect(4,6),pin:[2,centre?3:6],G:[2,3],offset,weight},"Rotation = "+f(offset)+"°",
    "A 4 m by 6 m uniform plate weighs "+weight+" N. Pin it at the "+(centre?"centre":"top midpoint")+". Turn it from upright. Compare the weight moment at 0° and 180°. Use Middle for 0°.",
    "A weight line through the pin gives zero moment. Compare the height of G after a small turn. If G coincides with the pin every orientation has the same potential energy.");
}
function rectangle(n:number,w:number,h:number){
  const s=w*n/16;
  return hang({edge:rect(w,h),pin:[s,h],G:[w/2,h/2]},"Pin x = "+f(s)+" m",
    "A uniform "+w+" m by "+h+" m plate has its lower left corner at the origin. Slide the pin along its top edge. Compare the original position and the stable hanging position.",
    "The angle between the original upright and the new vertical comes from the horizontal offset divided by half the height. Moving the pin to the opposite side reverses the turn.");
}
function elbow(n:number,w:number,h:number){
  const s=w*n/16,A=8*h,B=w*(6-h);
  const G:Point=[(4*A+w*B/2)/(A+B),(h*A+(h+6)*B)/(2*(A+B))];
  return hang({edge:[[0,0],[8,0],[8,h],[w,h],[w,6],[0,6]],pin:[s,6],G},"Pin x = "+f(s)+" m",
    "A uniform L has an 8 m wide foot of height "+h+" m at the origin. The left upright is "+w+" m wide and reaches y = 6 m. Move the pin on its upper edge and predict the angle of the long upright to the vertical.",
    "Use disjoint rectangles. G is the area-weighted mean of their two centres. Subtract the pin coordinates before resolving the angle.");
}
function cylinder(n:number,r:number,opposite:boolean){
  const h=2+n/2;
  return hang({edge:[],pin:[opposite?-r:r,h],G:[0,h/2],radius:r,height:h},"Cylinder height = "+f(h)+" m",
    "A solid uniform cylinder has radius "+r+" m. Pin it at the "+(opposite?"left":"right")+" rim of its upper end face. Find the angle between its base plane and the vertical. Use the side view for true angles.",
    "The vertical contains the rim point and G. The cylinder axis is normal to the base plane. The angle of that plane to the vertical is the complement of the axis angle.");
}
function triangle(n:number,x:number,h:number){
  const s=8*n/16;
  return hang({edge:[[0,0],[8,0],[x,h]],pin:[s,0],G:[(8+x)/3,h/3]},"Pin x = "+f(s)+" m",
    "The uniform triangle has corners (0, 0), (8, 0), ("+x+", "+h+") m. Find a pin on the original lower edge that makes the edge hang horizontally in stable equilibrium.",
    "Choose the pin directly below the original G. The body then turns through 180° to hang stably. The original and hanging edges are parallel but reversed.");
}

export type FMSuspensionModel="fmSuspensionTurn"|"fmSuspensionPlate"|"fmSuspensionL"|"fmSuspensionCylinder"|"fmSuspensionInverse";
export function hangTrial(model:FMSuspensionModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmSuspensionTurn")return swings(values[0],!!i,j?20:10);
  if(model==="fmSuspensionPlate")return rectangle(values[0],i?8:6,j?8:4);
  if(model==="fmSuspensionL")return elbow(values[0],i?4:2,j?3:2);
  if(model==="fmSuspensionCylinder")return cylinder(values[0],i?3:2,!!j);
  return triangle(values[0],i?7:4,j?9:6);
}

const lab=storyLabs(hangTrial,"Pin or geometry step");
export const fmSuspensionLabs={
  fmSuspensionTurn:lab("fmSuspensionTurn","Test the weight moment","Pin through G","Double the weight"),
  fmSuspensionPlate:lab("fmSuspensionPlate","Move the pin","Increase width to 8 m","Double the height"),
  fmSuspensionL:lab("fmSuspensionL","Suspend a composite plate","Widen upright to 4 m","Raise foot to 3 m"),
  fmSuspensionCylinder:lab("fmSuspensionCylinder","Find the base plane angle","Increase radius to 3 m","Use the opposite rim point"),
  fmSuspensionInverse:lab("fmSuspensionInverse","Place the pin for a level edge","Move vertex to x = 7","Raise vertex to y = 9")
};
export const isFMSuspensionModel=(key:string):key is FMSuspensionModel=>Object.hasOwn(fmSuspensionLabs,key);
