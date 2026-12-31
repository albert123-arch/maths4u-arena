import {storyLabs} from "./public-fm-story";
import {centre,type Part,type Point} from "./public-fm-centre";
import {motionValue as f} from "./public-m1-motion";

function plate(name:string,x:number,y:number,w:number,h:number,density=1):Part{
  return {name,x:x+w/2,y:y+h/2,mass:w*h*density,filled:true,
    path:[[x,y],[x+w,y],[x+w,y+h],[x,y+h],[x,y]]};
}

function triangle(x:number,h:number,base:boolean){
  const roof:Part={name:"Triangle",mass:3*h,x:(6+x)/3,y:h/3,filled:true,
    path:[[0,0],[6,0],[x,h],[0,0]]};
  return centre(base?[plate("Base",0,-2,6,2),roof]:[roof],"Apex x = "+f(x)+" m",
    "The triangular lamina has vertices (0, 0), (6, 0) and ("+f(x)+", "+h+") m. The optional rectangle is 2 m deep below the base. Use 1 kg/m² throughout. Predict which coordinate changes as you move the apex.",
    "Average the triangle vertices, then weight this centre and the rectangle centre by their areas. Moving the apex sideways changes neither the areas nor the centre heights.");
}

function angle(w:number,h:number,cut:boolean){
  const parts=cut?[plate("Outer",0,0,8,6),plate("Cut",w,h,8-w,6-h,-1)]:
    [plate("Foot",0,0,8,h),plate("Upright",0,h,w,6-h)];
  return centre(parts,"Upright width = "+f(w)+" m",
    "The L fits an 8 m by 6 m rectangle at the origin. The foot is "+h+" m high and the left upright is "+f(w)+" m wide. Density is 1 kg/m². Switch between a split and a corner cut. Should G move?",
    "The split uses disjoint areas. The cut uses the full rectangle and one negative rectangle. Their mass and first moments must match.");
}

function hole(x:number,y:number,double:boolean){
  const parts=[plate("Plate",0,0,10,6),plate("Hole",x-1,y-1,2,2,-1)];
  if(double)parts.push(plate("Mirror",9-x,5-y,2,2,-1));
  return centre(parts,"First hole x = "+f(x)+" m",
    "A 10 m by 6 m lamina of density 1 kg/m² has a 2 m square removed at centre ("+f(x)+", "+y+") m. The optional second hole is opposite it through (5, 3). Predict the direction in which G shifts.",
    "Subtract a first moment as well as the mass of a cut. Opposite equal holes preserve central symmetry. The excluded squares have disjoint interiors.");
}

function sector(angle:number,r:number,base:boolean){
  const a=angle*Math.PI/360,O:Point=[0,0];
  const outline:Point[]=Array.from({length:97},(_,i)=>{
    const u=a*(i/48-1);return [r*Math.sin(u),r*Math.cos(u)];
  });
  const parts:Part[]=[{name:"Sector",mass:r*r*a,x:0,y:2*r*Math.sin(a)/(3*a),filled:true,path:[O,...outline,O]}];
  if(base)parts.push(plate("Base",-r,-1,2*r,1));
  return centre(parts,"Total angle = "+f(angle)+"°",
    "The filled sector of radius "+r+" m has its centre at the origin and its bisector points up. Use 1 kg/m². An optional rectangle runs from x = −"+r+" to "+r+" m and from y = −1 to 0 m. The parts are fixed together at the origin. Compare their centres.",
    "Use half the sector angle in radians. The area is radius squared times the half-angle. The filled sector centre lies two thirds as far from O as the centre of the corresponding thin arc.");
}

function join(w:number,p:number,q:number){
  return centre([plate("Left",0,0,w,4,p),plate("Right",w,0,8-w,4,q)],"Interface x = "+f(w)+" m",
    "An 8 m by 4 m plate has left density "+p+" kg/m² and right density "+q+" kg/m². Slide the vertical join. When does G coincide with the geometric centre?",
    "For equal densities the join cannot change G. With unequal densities the denser part pulls G towards its side. Both centres remain on the horizontal midline.");
}

export type FMLaminasModel="fmLaminasRoof"|"fmLaminasAngle"|"fmLaminasHole"|"fmLaminasSector"|"fmLaminasDensity";
export function laminaTrial(model:FMLaminasModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmLaminasRoof")return triangle(values[0]*3/8,i?6:3,!!j);
  if(model==="fmLaminasAngle")return angle(1+values[0]/4,i?3:2,!!j);
  if(model==="fmLaminasHole")return hole(2+3*values[0]/8,i?1.75:4.25,!!j);
  if(model==="fmLaminasSector")return sector(60+7.5*values[0],i?4:3,!!j);
  return join(1+3*values[0]/8,i?2:1,j?1:2);
}

const lab=storyLabs(laminaTrial,"Lamina setting");
export const fmLaminasLabs={
  fmLaminasRoof:lab("fmLaminasRoof","Move the triangle apex","Raise the apex to 6 m","Add the base"),
  fmLaminasAngle:lab("fmLaminasAngle","Build an L two ways","Raise the foot to 3 m","Use a corner cut"),
  fmLaminasHole:lab("fmLaminasHole","Cut a square aperture","Lower the first hole","Add the opposite cut"),
  fmLaminasSector:lab("fmLaminasSector","Fill a circular sector","Increase radius to 4 m","Attach the rectangle"),
  fmLaminasDensity:lab("fmLaminasDensity","Slide a density boundary","Double left density","Halve right density")
};
export const isFMLaminasModel=(key:string):key is FMLaminasModel=>Object.hasOwn(fmLaminasLabs,key);
