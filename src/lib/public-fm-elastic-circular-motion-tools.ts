import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";

function orbit(kind:"given"|"inverse"|"smooth"|"rough"|"ring",i:number,j:number){
  const cone=kind==="given"||kind==="inverse",rough=kind==="rough",ring=kind==="ring";
  const l=ring?4:2,k=kind==="inverse"?(j?15:10):rough?12:kind==="smooth"&&j?40:20;
  const m=kind==="given"?(j?2.4:1.2):rough?1.5:1,weight=m*10;
  const hanger=ring?(i?3:2):0,rate=i?5:4;
  const L=kind==="given"?l+weight/(i?.6:.8)/k:kind==="inverse"?k*l/(k-m*rate):
    ring?l+10*hanger/k:rough?3:i?3:2.5;
  const T=k*(L-l),c=cone?weight/T:0,s=Math.sqrt(1-c*c);
  const r=ring?(j?3:2):L*s,h=ring?L-r:L*c;
  const limit=rough?(j?.4:.2)*weight:0,friction=rough?(i?limit:-limit):0;
  const radial=T*s+friction,w2=radial/(m*r),w=Math.sqrt(w2);
  const at=(n:number)=>{
    const angle=n*Math.PI/8;
    return {angle,x:r*Math.cos(angle),z:r*Math.sin(angle),time:angle/w};
  };
  const title={given:"Set the cone angle",inverse:"Specify the rotation rate",smooth:"Smooth rotating surface",rough:"Limiting disc speeds",ring:"Through a smooth hole"}[kind];
  const input=kind==="given"?"Use cosine "+(i?.6:.8)+" from the vertical. Recover the stretched length.":
    kind==="inverse"?"Squared angular speed "+rate+" in SI units. Solve for length and check the vertical drop.":
    ring?"The cord passes through the smooth centre of the table to a stationary "+hanger+" kg mass. Radius "+r+" m. Use the total length.":
    rough?"Radius 3 m. Coefficient "+(j?.4:.2)+". Static friction acts "+(i?"inward at the upper":"outward at the lower")+" speed limit.":
    "A horizontal string pulls towards the centre on a smooth disc. Set radius "+r+" m.";
  const guide=input+" Moving mass "+m+" kg, natural length "+l+" m, modulus "+k*l+" N. Take g = 10 m/s². The arrow shows the resultant inward force.";
  const tip=cone?"Resolve the tension vertically and inwards. A real orbit needs stretched length greater than the drop.":
    ring?"Hanger weight fixes tension throughout. Subtract the orbit radius from the stretched length to find the hanging part.":
    "Only the horizontal resultant supplies the radial acceleration. A smaller required force may demand outward friction.";
  const report="Length = "+f(L)+" m. Tension = "+f(T)+" N. Squared angular speed = "+f(w2)+". Speed = "+f(r*w)+" m/s.";
  const rows=[0,4,8,12].map(n=>{
    const p=at(n);return [f(p.time),f(p.x),f(p.z),f(r*w)];
  });
  return {cone,rough,ring,l,k,m,weight,hanger,L,T,c,s,r,h,limit,friction,radial,w2,w,at,title,guide,tip,report,rows,
    formula:cone?"T\\cos\\theta=mg,\\quad T=mL\\omega^2":rough?"\\lvert mr\\omega^2-T\\rvert\\le\\mu mg":"T=mr\\omega^2",
    columns:["Time (s)","X (m)","Z (m)","Speed (m/s)"],caption:"A steady orbit changes direction at constant speed"};
}

export type FMElasticOrbitModel="fmElasticOrbitCone"|"fmElasticOrbitInverse"|"fmElasticOrbitDisc"|"fmElasticOrbitRough"|"fmElasticOrbitRing";
export function elasticOrbit(model:FMElasticOrbitModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmElasticOrbitCone")return orbit("given",i,j);
  if(model==="fmElasticOrbitInverse")return orbit("inverse",i,j);
  if(model==="fmElasticOrbitDisc")return orbit("smooth",i,j);
  if(model==="fmElasticOrbitRough")return orbit("rough",i,j);
  return orbit("ring",i,j);
}

const lab=storyLabs(elasticOrbit,"Revolution step");
export const fmElasticOrbitLabs={
  fmElasticOrbitCone:lab("fmElasticOrbitCone","Find a conical orbit","Use cosine 0.6","Double moving mass"),
  fmElasticOrbitInverse:lab("fmElasticOrbitInverse","Solve the inverse cone","Set squared rate to 5","Use modulus 30 N"),
  fmElasticOrbitDisc:lab("fmElasticOrbitDisc","Spin on a smooth disc","Use radius 3 m","Double the modulus"),
  fmElasticOrbitRough:lab("fmElasticOrbitRough","Set the rough disc limit","Choose upper limit","Use coefficient 0.4"),
  fmElasticOrbitRing:lab("fmElasticOrbitRing","Thread a hanging mass","Hang 3 kg","Use radius 3 m")
};
export const isFMElasticOrbitModel=(key:string):key is FMElasticOrbitModel=>Object.hasOwn(fmElasticOrbitLabs,key);
