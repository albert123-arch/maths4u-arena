import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";
import {camera,type Point3} from "./public-solid-view";

type Ring=readonly [radius:number,height:number];
type Surface={profile:Ring[];void?:boolean;open?:boolean};
// Slice holds the name, signed mass divided by pi, and signed centre height.
type Slice=readonly [string,number,number];

function assembly(parts:Slice[],skins:Surface[],control:string,guide:string,tip:string){
  const mass=parts.reduce((v,[,m])=>v+m,0);
  const moment=parts.reduce((v,[,m,y])=>v+m*y,0);
  const y=moment/mass;
  const profile=skins.flatMap(s=>s.profile);
  const low=Math.min(0,...profile.map(p=>p[1])),high=Math.max(0,...profile.map(p=>p[1]));
  const report="Total mass = "+f(mass*Math.PI)+" kg. G at y = "+f(y)+" m.";
  return {parts,skins,y,mass,moment,low,high,control,guide,tip,report,
    formula:"\\bar y=\\frac{\\sum m_i y_i}{\\sum m_i}",
    columns:["Part","Mass","y","Moment"],caption:"Mass (kg), signed centre (m) and first moment (kg m), to 3 d.p. where needed",
    rows:[...parts.map(([name,m,z])=>[name,f(m*Math.PI),f(z),f(m*z*Math.PI)]),
      ["Total at G",f(mass*Math.PI),f(y),f(moment*Math.PI)]]};
}

export type AxialAssembly=ReturnType<typeof assembly>;

// Revolve each profile around its y axis. Depth sorting keeps the nearer face on top.
export function solidView(d:AxialAssembly,tilt:number){
  const turn=camera(0,tilt),levels=d.skins.flatMap(s=>s.profile),mid=(d.high+d.low)/2;
  const scale=Math.min(84,97/Math.max(...levels.map(([r,y])=>Math.hypot(r,y-mid))));
  const place=(p:Point3):Point3=>{
    const [x,y,z]=turn([p[0],p[1]-mid,p[2]]);
    return [220+scale*x,163-scale*y,z];
  };
  const level=(y:number)=>place([0,y,0])[1];
  const ring=([r,y]:Ring)=>Array.from({length:32},(_,i)=>{
    const a=i*Math.PI/16;
    return place([r*Math.cos(a),y,r*Math.sin(a)]);
  });
  const surfaces=d.skins.map(s=>{
    const lines=s.profile.map(ring);
    const faces=lines.slice(1).flatMap((row,j)=>row.map((v,i)=>{
      const next=(i+1)%row.length;
      const vertices=[lines[j][i],lines[j][next],row[next],v];
      const depth=vertices.reduce((a,p)=>a+p[2],0)/4;
      const light=(1+Math.cos((i+0.5)*Math.PI/16-2.3))/2;
      return {vertices,depth,light};
    })).sort((a,b)=>a.depth-b.depth);
    const side=(sign:number)=>s.profile.map(([r,y])=>place([sign*r,y,0]));
    const axial=[...side(1),...side(-1).reverse()];
    return {lines,faces,axial,open:s.open,void:s.void};
  });
  return {surfaces,level};
}

const dome=(r:number,base=0,sign=1):Ring[]=>Array.from({length:13},(_,i)=>{
  const a=Math.PI*i/24;
  return [i===12?0:r*Math.cos(a),base+sign*r*Math.sin(a)];
});
function hemisphere(r:number,shell:boolean,reverse:boolean){
  const sign=reverse?-1:1;
  const mass=shell?2*r*r:2*r**3/3,y=sign*r*(shell?1/2:3/8);
  return assembly([[shell?"Shell":"Solid",mass,y]],[{profile:dome(r,0,sign),open:shell}],"Radius = "+f(r)+" m",
    "Compare a solid hemisphere at 1 kg/m³ with a thin curved shell at 1 kg/m². The equatorial plane is y = 0. The shell has no flat disk. Which centre is farther from this plane?",
    "Measure from the flat face. The solid centre is three eighths of a radius away. The curved shell centre is half a radius away. Flipping the body reverses the sign.");
}
function joined(h:number,r:number,density:number,cap:boolean){
  const base:Slice=cap?["Cylinder",r*r*h,h/2]:["Cone",r*r*h/3,h/4];
  const head:Slice=["Dome",density*2*r**3/3,cap?h+3*r/8:-3*r/8];
  const surface:Ring[]=[[r,0],[cap?r:0,h]];
  const geometry=cap?"A cylinder extends upwards from y = 0. A solid hemisphere sits on its top.":
    "The cone base is at y = 0 with apex above it. A solid hemisphere extends below the common base.";
  return assembly([base,head],[{profile:surface},{profile:dome(r,cap?h:0,cap?1:-1)}],
    (cap?"Cylinder":"Cone")+" height = "+f(h)+" m",geometry+" Radius "+r+" m. The "+(cap?"cylinder":"cone")+
    " has density 1 kg/m³. The hemisphere has density "+density+" kg/m³. Predict where G lies relative to the join.",
    "The cone centre is one quarter of its height above its base. The cylinder centre is halfway up. Give the hemisphere centre its own signed coordinate before weighting.");
}
function cavity(h:number,r:number,bottom:boolean){
  const y=bottom?h/4:6-h/4;
  return assembly([["Cylinder",54,3],["Void",-r*r*h/3,y]],
    [{profile:[[3,0],[3,6]]},{profile:[[r,bottom?0:6],[0,bottom?h:6-h]],void:true}],
    "Depth = "+f(h)+" m",
    "A cylinder of radius 3 m and height 6 m has density 1 kg/m³. A coaxial conical hole of base radius "+r+
    " m opens at the "+(bottom?"bottom":"top")+". The base of the cylinder is y = 0. Check the cavity in axial section.",
    "The dashed boundary is removed material. Its centre is one quarter of the depth from the opening. Subtract the mass and its first moment once each.");
}
function frustum(h:number,R:number,flip:boolean){
  const a=8-h,r=R*a/8;
  const pos=(y:number)=>flip?h-y:y;
  return assembly([["Whole",8*R*R/3,pos(2)],["Tip",-a*r*r/3,pos(h+a/4)]],
    [{profile:[[R,pos(0)],[r,pos(h)]]}],"Remaining height = "+f(h)+" m",
    "A solid cone of height 8 m and base radius "+R+" m has its tip cut off parallel to the base. Density 1 kg/m³. The lower end of the remaining frustum is y = 0. Compare the centre before and after inversion.",
    "Use similar triangles to find the missing radius. The table includes the removed tip for subtraction. Its centre lies outside the remaining frustum. Inverting replaces every ordinate y by the remaining height minus y.");
}

export type FMSolidCentresModel="fmSolidCentresShell"|"fmSolidCentresCap"|"fmSolidCentresJoin"|"fmSolidCentresVoid"|"fmSolidCentresFrustum";
export function solidTrial(model:FMSolidCentresModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmSolidCentresShell")return hemisphere(1+values[0]/4,!!i,!!j);
  if(model==="fmSolidCentresCap")return joined(1+values[0]/2,i?3:2,1+j,true);
  if(model==="fmSolidCentresJoin")return joined(1+values[0]/2,i?3:2,1+j,false);
  if(model==="fmSolidCentresVoid")return cavity(1+values[0]/4,i?2.5:1.5,!!j);
  return frustum(2+values[0]/4,i?4:3,!!j);
}

const lab=storyLabs(solidTrial,"Dimension step");
export const fmSolidCentresLabs={
  fmSolidCentresShell:lab("fmSolidCentresShell","Compare shell and solid","Use a thin shell","Flip the hemisphere"),
  fmSolidCentresCap:lab("fmSolidCentresCap","Move the dome higher","Use radius 3 m","Double dome density"),
  fmSolidCentresJoin:lab("fmSolidCentresJoin","Balance about a join","Use radius 3 m","Double dome density"),
  fmSolidCentresVoid:lab("fmSolidCentresVoid","Remove a conical core","Widen the hole to 2.5 m","Drill from below"),
  fmSolidCentresFrustum:lab("fmSolidCentresFrustum","Vary the parallel cut","Use base radius 4 m","Stand on the smaller end")
};
export const isFMSolidCentresModel=(key:string):key is FMSolidCentresModel=>Object.hasOwn(fmSolidCentresLabs,key);
