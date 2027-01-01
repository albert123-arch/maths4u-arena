import {storyLabs} from "./public-fm-story";
import {motionValue as f} from "./public-m1-motion";

const all=(form:string,step:number,i:boolean,j:boolean)=>{
  const w=i?4:2,q=j&&form==="pin"?4:2;
  const area=48-w*q,cx=(192-w*q*(8-w/2))/area,cy=(144-w*q*(6-q/2))/area;
  const pin=step/4,tangent=(cx-pin)/(6-cy),turn=Math.atan(tangent);
  const density=(step+1)/4,L=j?2:1;
  const mass=16*L+4*w*density,middle=(32*L+4*w*density*(4+w/2))/mass;
  const rise=i?4.5:8,weight=j?100:60,loadAt=6*step/16;
  const vertical=(3*weight+120*loadAt)/6,horizontal=6*vertical/rise;
  const tension=Math.hypot(vertical,horizontal),pinY=weight+120-vertical;
  const left=i?1:2,right=8-left,load=j?240:120,p=step/2;
  const B=(80*(4-left)+load*(p-left))/(right-left),A=80+load-B;
  const half=(4-left)*(1+80/load),lo=Math.max(0,4-half),hi=Math.min(8,4+half);
  const mu=j?.75:.5,P=5*step,tipForce=100*(7-cx)/6,slide=mu*100,contact=cx+6*P/100;
  const data={form,w,q,cx,cy,area,pin,tangent,turn,density,L,mass,middle,rise,weight,loadAt,vertical,horizontal,tension,pinY,
    left,right,load,p,A,B,lo,hi,mu,P,tipForce,slide,contact};
  const notes=(control:string,guide:string,formula:string,tip:string,report:string,rows:string[][])=>({
    ...data,control,guide:guide+" Arrows show directions, with lengths adjusted for clarity.",formula,tip,report,rows,columns:["Quantity","Value"],caption:"Model values"
  });
  const centre="G = ("+f(cx)+", "+f(cy)+") m. ";
  const cut="An 8 m by 6 m uniform plate has a "+w+" m wide, "+q+" m high notch removed at the top right. Measure from bottom left. ";
  if(form==="pin")return notes("Pin at x = "+f(pin)+" m",cut+"Suspend the plate from the remaining top edge. The rail covers its first 4 m.",
    "\\tan\\theta=\\dfrac{x_G-x_P}{6-y_G}",
    "Count a turn clockwise as positive. In stable equilibrium G must be directly below the ring. Compare the two views.",
    centre+"Clockwise turn = "+f(turn*180/Math.PI)+"°.",
    [["Area (m²)",f(area)],["Horizontal gap (m)",f(cx-pin)],["Drop before turn (m)",f(6-cy)],["Signed tangent",f(tangent)]]);
  if(form==="join")return notes("Right density = "+f(density)+" kg/m²",
    "Two 4 m high sheets meet at x = 4 m. The left one is 4 m wide with density "+L+" kg/m². The right one is "+w+" m wide. Adjust its density. Try to put the combined centre on the seam.",
    "\\bar x=\\dfrac{m_1x_1+m_2x_2}{m_1+m_2}",
    "A positive weighted mean lies between the two centre lines. Balance moments of mass about the seam to solve for a density.",
    "Total mass = "+f(mass)+" kg. Centre at x = "+f(middle)+" m.",
    [["Left mass (kg)",f(16*L)],["Right mass (kg)",f(4*w*density)],["Offset from seam (m)",f(middle-4)]]);
  if(form==="cable")return notes("Load at "+f(loadAt)+" m",
    "A uniform "+weight+" N beam is pinned on the left. Its right end, 6 m away, is tied to a point "+rise+" m above the pin. Move a 120 N load along the beam.",
    "6T_y=3W+120s,\\quad T_x=6T_y/"+rise,
    "Use positive magnitudes for the cable components. Only the upward component has a moment about the pin. The pin pushes right.",
    "Tension = "+f(tension)+" N. Pin force = ("+f(horizontal)+", "+f(pinY)+") N.",
    [["Cable left (N)",f(horizontal)],["Cable up (N)",f(vertical)],["Pin up (N)",f(pinY)]]);
  if(form==="feet")return notes("Load at "+f(p)+" m",
    "An 8 m uniform beam weighs 80 N. Its supports at "+left+" m and "+right+" m can only push up. Move a "+load+" N weight. A downward support arrow means the proposed balance fails.",
    "A+B=80+"+load+",\\quad "+(right-left)+"B=80("+ (4-left)+")+"+load+"(s-"+left+")",
    "Find where each reaction reaches zero. Intersect those bounds with the physical beam.",
    "Left = "+f(A)+" N. Right = "+f(B)+" N. "+(Math.min(A,B)<0?"Outside support range.":"Balance possible."),
    [["Left (N)",f(A)],["Right (N)",f(B)],["Least s (m)",f(lo)],["Greatest s (m)",f(hi)]]);
  return notes("Push = "+P+" N",cut+"The plate weighs 100 N and stands on a ledge from x = 1 to 7 m. Push right at the top left. The coefficient is "+mu+".",
    "100x=100x_G+6P,\\quad P\\le100\\mu",
    "Check friction as well as x. The ring gives the required normal position and the heavy line is the actual support.",
    centre+"Contact x = "+f(contact)+" m. "+(P>Math.min(slide,tipForce)+1e-8?"Cannot balance.":"Balance possible."),
    [["Slide (N)",f(slide)],["Tip (N)",f(tipForce)],["First limit",slide<tipForce?"Sliding":"Toppling"]]);
};

export type FMEquilibriumReviewModel="fmEquilibriumReviewHang"|"fmEquilibriumReviewRatio"|"fmEquilibriumReviewCable"|"fmEquilibriumReviewRange"|"fmEquilibriumReviewSign";
export function designTrial(model:FMEquilibriumReviewModel,values:number[]){
  const [,i,j]=values;
  if(model==="fmEquilibriumReviewHang")return all("pin",values[0],!!i,!!j);
  if(model==="fmEquilibriumReviewRatio")return all("join",values[0],!!i,!!j);
  if(model==="fmEquilibriumReviewCable")return all("cable",values[0],!!i,!!j);
  if(model==="fmEquilibriumReviewRange")return all("feet",values[0],!!i,!!j);
  return all("ledge",values[0],!!i,!!j);
}

const lab=storyLabs(designTrial,"Design step");
export const fmEquilibriumReviewLabs={
  fmEquilibriumReviewHang:lab("fmEquilibriumReviewHang","Cut and suspend a sign","Widen cut to 4 m","Deepen cut to 4 m"),
  fmEquilibriumReviewRatio:lab("fmEquilibriumReviewRatio","Recover a density","Widen right panel to 4 m","Double left density"),
  fmEquilibriumReviewCable:lab("fmEquilibriumReviewCable","Test a cable and a pin","Lower anchor to 4.5 m","Use a 100 N beam"),
  fmEquilibriumReviewRange:lab("fmEquilibriumReviewRange","Find the supported interval","Move supports out by 1 m","Double load to 240 N"),
  fmEquilibriumReviewSign:lab("fmEquilibriumReviewSign","Balance on a short ledge","Remove a 4 m wide corner","Increase coefficient to 0.75")
};
export const isFMEquilibriumReviewModel=(key:string):key is FMEquilibriumReviewModel=>Object.hasOwn(fmEquilibriumReviewLabs,key);
