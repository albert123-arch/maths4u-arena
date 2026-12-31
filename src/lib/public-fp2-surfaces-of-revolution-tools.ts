import type {Activity} from "./public-activities";
import {display} from "./public-fp1-rational";
import type {Point3} from "./public-solid-view";
export type FP2SurfacesOfRevolutionModel="fp2SurfacesOfRevolutionCone"|"fp2SurfacesOfRevolutionBowl"|"fp2SurfacesOfRevolutionZone"|"fp2SurfacesOfRevolutionArch"|"fp2SurfacesOfRevolutionRing";

type Profile={
  title:string;axis:"x"|"y";formula:string;measure:string;
  area:number;exact:string;guide:string;hint:string;
  // The two coordinates are distance along the axis (signed) and radius.
  point:(s:number)=>[number,number];
};

function profile(model:FP2SurfacesOfRevolutionModel,extend:boolean):Profile{
  const {PI:pi,sqrt,sin,cos}=Math;
  if(model==="fp2SurfacesOfRevolutionCone"){
    return {title:extend?"Frustum":"Cone",axis:"x",formula:extend?"y=3x/4,\\ 2\\le x\\le4":"y=3x/4,\\ 0\\le x\\le4",
      point:s=>{const x=extend?2+2*s:4*s;return [x,3*x/4]},
      measure:"dS=2\\pi(3x/4)(5/4)\\,dx",area:(extend?45/4:15)*pi,exact:extend?"45π/4":"15π",
      guide:"Remove the tip. Compare the new slant length and the two rim radii.",
      hint:"The small cone has half the slant length and half the radius. Removing it cuts away a quarter of the curved area."};
  }
  if(model==="fp2SurfacesOfRevolutionBowl"){
    const limit=sqrt(extend?8:3);
    return {title:"Parabolic bowl",axis:"y",formula:extend?"y=x^2/2,\\ 0\\le x\\le\\sqrt8":"y=x^2/2,\\ 0\\le x\\le\\sqrt3",
      point:s=>{const x=s*limit;return [x*x/2,x]},
      measure:"dS=2\\pi x\\sqrt{1+x^2}\\,dx",area:(extend?52:14)*pi/3,exact:extend?"52π/3":"14π/3",
      guide:"Move the band towards the rim. The radius grows as the profile gets steeper.",
      hint:"Use x for the radius and set u equal to one plus x squared. The integral becomes a power of u."};
  }
  if(model==="fp2SurfacesOfRevolutionZone"){
    return {title:"Zone of a sphere",axis:"x",formula:extend?"y=\\sqrt{16-x^2},\\ -2\\le x\\le2":"y=\\sqrt{16-x^2},\\ 0\\le x\\le2",
      point:s=>{const x=extend?4*s-2:2*s;return [x,sqrt(16-x*x)]},
      measure:"dS=2\\pi y(4/y)\\,dx=8\\pi\\,dx",area:(extend?32:16)*pi,exact:extend?"32π":"16π",
      guide:"Compare the bands near the equator and near a rim. Double the axial width by adding the reflected half.",
      hint:"The smaller circumference away from the equator is offset by a larger slant factor. Equal axial widths give equal areas."};
  }
  if(model==="fp2SurfacesOfRevolutionArch"){
    return {title:"A cycloid shell",axis:"x",formula:"x=t-\\sin t,\\ y=1-\\cos t",
      point:s=>{const t=pi*s*(extend?2:1);return [t-sin(t),1-cos(t)]},
      measure:"dS=8\\pi\\sin^3(t/2)\\,dt",area:(extend?64:32)*pi/3,exact:extend?"64π/3":"32π/3",
      guide:extend?"Follow a whole arch from zero to two pi. Move the band past the widest part.":"Follow the rising half from zero to pi. Add the falling half to close the shell.",
      hint:"Multiply the radius by the speed along the cycloid. Both factors approach zero at ground contact."};
  }
  return {title:extend?"A complete torus":"Outer wall of a torus",axis:"y",formula:"x=3+\\cos t,\\ y=\\sin t",
    point:s=>{const t=pi*(s*(extend?2:1)-.5);return [sin(t),3+cos(t)]},
    measure:"dS=2\\pi(3+\\cos t)\\,dt",area:extend?12*pi*pi:2*pi*(3*pi+2),exact:extend?"12π²":"2π(3π + 2)",
    guide:extend?"Trace from minus pi over two to three pi over two. Compare the widest band with a band inside the hole.":"Trace the outer semicircle from minus pi over two to pi over two. Add the inner wall and inspect the opening.",
    hint:"The generating circle has radius one, but its distance from the vertical axis ranges from two to four. The outer wall has the larger area."};
}

export function onRing(axis:Profile["axis"],position:[number,number],angle:number):Point3{
  const [h,r]=position,u=r*Math.cos(angle),v=r*Math.sin(angle);
  return axis==="x"?[h,u,v]:[u,h,v];
}

export function surfaceTrial(model:FP2SurfacesOfRevolutionModel,values:number[]){
  const p=profile(model,!!values[2]),[h,r]=p.point(values[1]/8);
  return {...p,h,r,rate:2*Math.PI*r,report:"Curved area "+p.exact+" ≈ "+display(p.area)+" square units."};
}
function lab(key:FP2SurfacesOfRevolutionModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields,guide,result:v=>surfaceTrial(key,v).report};
}
export const fp2SurfacesOfRevolutionLabs:Record<FP2SurfacesOfRevolutionModel,Activity>={
  fp2SurfacesOfRevolutionCone:lab("fp2SurfacesOfRevolutionCone","Cone and frustum",[["camera",0,12,1],["band",1,7,1],["Remove the tip",0,1,1],["View",0,2,1]],[
    "Drag to rotate the view. Move the band along the profile.","Identify the perpendicular radius and the arc element.","Compare the radius with the surface area per unit arc length."
  ]),
  fp2SurfacesOfRevolutionBowl:lab("fp2SurfacesOfRevolutionBowl","Paraboloid",[["camera",0,12,1],["band",1,7,1],["Widen the rim",0,1,1],["View",0,2,1]],[
    "Drag to rotate the view. Move the band along the profile.","Identify the perpendicular radius and the arc element.","Compare the radius with the surface area per unit arc length."
  ]),
  fp2SurfacesOfRevolutionZone:lab("fp2SurfacesOfRevolutionZone","Spherical zone",[["camera",0,12,1],["band",1,7,1],["Add the left half",0,1,1],["View",0,2,1]],[
    "Drag to rotate the view. Move the band along the profile.","Identify the perpendicular radius and the arc element.","Compare the radius with the surface area per unit arc length."
  ]),
  fp2SurfacesOfRevolutionArch:lab("fp2SurfacesOfRevolutionArch","Cycloid shell",[["camera",0,12,1],["band",1,7,1],["Use the whole arch",0,1,1],["View",0,2,1]],[
    "Drag to rotate the view. Move the band along the profile.","Identify the perpendicular radius and the arc element.","Compare the radius with the surface area per unit arc length."
  ]),
  fp2SurfacesOfRevolutionRing:lab("fp2SurfacesOfRevolutionRing","Ring surface",[["camera",0,12,1],["band",1,7,1],["Include the inner wall",0,1,1],["View",0,2,1]],[
    "Drag to rotate the view. Move the band along the profile.","Identify the perpendicular radius and the arc element.","Compare the radius with the surface area per unit arc length."
  ])
};
export const isFP2SurfacesOfRevolutionModel=(key:string):key is FP2SurfacesOfRevolutionModel=>Object.hasOwn(fp2SurfacesOfRevolutionLabs,key);
