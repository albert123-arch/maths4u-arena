import {storyLabs} from "./public-fm-story";
import {balance,force} from "./public-fm-balance";
import {motionValue as f} from "./public-m1-motion";

function supports(step:number,W:number,P:number,a:number,b:number,inverse=false){
  const read=W/2+step*P/16;
  const s=inverse?(read*8-4*W)/P:step/2;
  const B=((4-a)*W+(s-a)*P)/(b-a),A=W+P-B;
  const possible=A>=0&&B>=0;
  const state=possible?(Math.min(A,B)===0?"At the contact limit":"Both supports loaded"):"Two supports impossible";
  const control=inverse?"B reads "+f(read)+" N":"Load position = "+f(s)+" m";
  const action=inverse?"Use the reading at B to locate the point load.":"Move the load and predict both reactions.";
  const guide="On an 8 m horizontal beam, supports A and B are at "+a+" and "+b+" m from the left end. The beam weighs "+W+
    " N at its midpoint. The load P weighs "+P+" N. "+action+" Negative values would require a pull from below.";
  const tip="Take moments about A using signed offsets from x = "+a+" m. Resolve vertically. A zero reaction marks the limit of contact.";
  const d=balance([force("A",a,A),force("B",b,B),force("W",4,-W),force("P",s,-P)],a,control,guide,tip);
  return {...d,kind:"supports" as const,W,P,a,b,s,A,B,possible,state,control,guide,tip,
    formula:"R_B(b-a)=W(4-a)+P(s-a)",
    report:"A = "+f(A)+" N. B = "+f(B)+" N. Load at "+f(s)+" m. "+state+".",
    caption:"Forces in N and signed moments in N m about A. Negative reactions are trial values."};
}

function cable(step:number,inclined:boolean,steep:boolean,P:number){
  const L=inclined?5:8,W=12,s=L*(step+8)/32;
  const x=inclined?(steep?3:4):8,y=inclined?(steep?4:3):0;
  const tx=inclined?-1:steep?-0.6:-0.8,ty=inclined?0:steep?0.8:0.6;
  const T=x*(W/2+P*s/L)/(x*ty-y*tx),hx=-tx*T,hy=W+P-ty*T;
  const H=Math.hypot(hx,hy),angle=Math.atan2(hy,hx)*180/Math.PI;
  const control="Distance along rod = "+f(s)+" m";
  const geometry=inclined?"The end is at ("+x+", "+y+") m. A horizontal cable pulls it left.":
    "A cable at the right end pulls upwards and left in the unit direction ("+tx+", "+ty+").";
  const guide="A uniform "+L+" m rod weighs 12 N. The hinge is at (0, 0). "+geometry+
    " Move the "+P+" N load P. Predict the tension and the reaction angle above the rightward horizontal.";
  const tip=inclined?"The horizontal cable uses the vertical height as its moment arm. Both weights need horizontal arms.":
    "Take moments about the hinge to find the vertical cable component. Resolve both ways to find the resultant hinge force.";
  const d=balance([force("H",0,hy,hx),force("T",x,T*ty,T*tx,y),force("W",x/2,-W,0,y/2),force("P",x*s/L,-P,0,y*s/L)],0,control,guide,tip);
  return {...d,kind:"cable" as const,L,W,P,s,x,y,T,tx,ty,hx,hy,H,angle,control,guide,tip,
    formula:"xT_y-yT_x=W x/2+P x s/L",
    report:"Tension = "+f(T)+" N. Hinge force = "+f(H)+" N at "+f(angle)+"° above horizontal.",
    caption:"Forces in N and moments in N m about the hinge, to 3 d.p. where needed"};
}

export type FMBeamsModel="fmBeamsBalance"|"fmBeamsReading"|"fmBeamsCable"|"fmBeamsIncline"|"fmBeamsLift";
export function beamTrial(model:FMBeamsModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmBeamsBalance")return supports(values[0],i?16:8,j?24:12,0,8);
  if(model==="fmBeamsReading")return supports(values[0],i?8:16,j?32:16,0,8,true);
  if(model==="fmBeamsCable")return cable(values[0],false,!!i,j?24:12);
  if(model==="fmBeamsIncline")return cable(values[0],true,!!i,j?8:16);
  return supports(values[0],8,j?8:16,2,i?5:6);
}

const lab=storyLabs(beamTrial,"Load or reading step");
export const fmBeamsLabs={
  fmBeamsBalance:lab("fmBeamsBalance","Share a moving load","Double the beam weight","Double the point load"),
  fmBeamsReading:lab("fmBeamsReading","Recover a load position","Halve the beam weight","Double the load"),
  fmBeamsCable:lab("fmBeamsCable","Resolve a supporting cable","Steepen the cable","Double P"),
  fmBeamsIncline:lab("fmBeamsIncline","Use the height of a hinge bracket","Raise the free end","Halve P"),
  fmBeamsLift:lab("fmBeamsLift","Find when contact is lost","Move B to x = 5","Halve the point load")
};
export const isFMBeamsModel=(key:string):key is FMBeamsModel=>Object.hasOwn(fmBeamsLabs,key);
