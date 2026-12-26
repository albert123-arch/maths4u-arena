import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";

export type AmCircleEquationsModel="amOrbitLocus"|"amDiscTest"|"amOpenSquares"|"amCloseSquares"|"amCircleThreshold";
const field=(label:string,lo:number,hi:number):Limit=>[label,lo,hi,1];
const horizontal=field("Centre x",-5,5),vertical=field("Centre y",-5,5),view=field("View",0,2);
export const testCircles=[[2,-1,25],[-3,2,20],[0,3,13],[1,1,10],[-2,-3,17],[3,0,16]];
// Coefficients after making the coefficients of x² and y² equal to one.
export const squareCases=[
  [-6,8,9],[10,-2,13],[0,12,11],[-3,5,2],[4,-8,-5],[-2,-6,6],
  [7,-1,0],[8,6,1],[-10,0,24],[2,4,6],[5,3,8],[0,0,-16],[-4,10,4]
];
export const centreCards=[[3,-2],[-1,4],[0,0],[2,2],[-4,-3],[0,-3],[1,-2]];
export function circleCoefficients(a:number,b:number,square:number){
  return {D:-2*a||0,E:-2*b||0,F:a*a+b*b-square};
}
export function circleCentre(D:number,E:number,F:number){
  return {a:-D/2||0,b:-E/2||0,square:(D*D+E*E)/4-F};
}
function term(n:number,letter=""){
  return n===0?"":(n>0?"+":"-")+(letter&&Math.abs(n)===1?"":Math.abs(n))+letter;
}
export function standardForm(a:number,b:number,square:number){
  const block=(s:string,n:number)=>(n?"("+s+term(-n)+")":s)+"²";
  return block("x",a)+"+"+block("y",b)+"="+square;
}
export function generalForm(D:number,E:number,F:number,k=1){
  const lead=k===1?"":k===-1?"-":String(k);
  return lead+"x²"+(k>0?"+":"")+lead+"y²"+term(k*D,"x")+term(k*E,"y")+term(k*F)+"=0";
}
export function orbitMark(x:number,y:number){
  return (Math.round(Math.atan2(y,x)*6/Math.PI)+12)%12;
}
export function circleTrial(model:AmCircleEquationsModel,values:number[]){
  const orbit=model==="amOrbitLocus",point=model==="amDiscTest",expand=model==="amOpenSquares";
  const complete=model==="amCloseSquares",family=model==="amCircleThreshold";
  const [u,v,w,z]=values,mode=values.at(-1)!;
  let a=u,b=v,square=orbit?w*w:w;
  if(point)[a,b,square]=testCircles[u-1];
  if(complete){
    const [D,E,F]=squareCases[u-1];
    ({a,b,square}=circleCentre(D,E,F));
  }
  if(family){
    [a,b]=centreCards[u-1];
    square=a*a+b*b-v;
  }
  const {D,E,F}=circleCoefficients(a,b,square),k=complete?[1,2,-3][v]:1;
  const radius=Math.sqrt(Math.max(0,square)),threshold=a*a+b*b;
  const angle=orbit?z*Math.PI/6:0;
  const x=point?v:a+radius*Math.cos(angle),y=point?w:b+radius*Math.sin(angle);
  const distance=point?(x-a)**2+(y-b)**2:square;
  const relation=distance===square?"on":distance<square?"inside":"outside";
  const kind=square>0?"circle":square===0?"one point":"empty set";
  const standard=standardForm(a,b,square),expanded=generalForm(D,E,F,k),centre="("+a+", "+b+")";
  const radiusLabel=Number.isInteger(radius)?String(radius):"√"+square;
  const result=square>0?"Centre "+centre+". Radius "+radiusLabel+".":square===0?"One point "+centre+".":"No real points.";
  const given=complete||family?expanded:expand||point?standard:"Centre "+centre+" · radius "+radius;
  const prompt=orbit?"What stays fixed as P turns?":point?"Inside, on or outside?":expand?"Predict the three coefficients":
    complete?"Which points fit this equation?":"When does the circle disappear?";
  const checks=orbit?standard:point?"CP² = "+distance+" · "+relation:expand?"D = "+D+" · E = "+E+" · F = "+F:
    family?"Target = "+square+" · "+kind:standard;
  const reason:string[]=[];
  if(orbit||point){
    reason.push("CP^2=(x-a)^2+(y-b)^2");
    if(point)reason.push("CP^2=("+ (x-a) +")^2+("+ (y-b) +")^2");
    else reason.push("(x-a)^2+(y-b)^2="+square);
  }else if(expand){
    reason.push("D=-2a,\\quad E=-2b","F=a^2+b^2-r^2");
  }else{
    if(k!==1)reason.push("\\text{Divide every term by }"+k);
    reason.push("a=-D/2,\\quad b=-E/2","r^2=a^2+b^2-F");
    if(complete)reason.push("r^2=("+a+")^2+("+b+")^2-("+F+")");
    else reason.push("r^2="+threshold+"-F");
  }
  const report=orbit?"Equation "+standard+". CP² = "+square+" at every turn.":
    point?"CP² = "+distance+", r² = "+square+". P is "+relation+" the circle.":
    expand?expanded+". Coefficients "+D+", "+E+", "+F+".":
    family?"Critical F = "+threshold+". Squared distance required = "+square+". "+result:
    standard+". "+result;
  return {orbit,point,expand,complete,family,mode,a,b,square,radius,x,y,distance,relation,D,E,F,k,threshold,kind,
    standard,expanded,given,prompt,checks,reason,report};
}

export const amCircleEquationsLabs:Record<AmCircleEquationsModel,Activity>={
  amOrbitLocus:{
    title:"Turn a fixed length",fields:[horizontal,vertical,field("Radius",1,7),field("Turn in steps of 30°",0,11),view],
    guide:["The dark dot is C. Drag the orange point P around C. Each grid interval is one unit.",
      "Turn the radius. The dashed sides of the right triangle change, but the sum of their squares stays fixed.",
      "Move the centre from x = 1 to x = −1. Which sign changes in the equation?"],
    result:v=>circleTrial("amOrbitLocus",v).report
  },
  amDiscTest:{
    title:"Move a test point",fields:[field("Circle card",1,testCircles.length),field("Point x",-8,8),field("Point y",-8,8),view],
    guide:["Read the centre C from the equation. Slide P horizontally on the diagram or use both coordinate controls.",
      "Compare CP squared with the right side. Look for two points on the same horizontal line that pass the test.",
      "Can a point be in the disc without being on its circular boundary?"],
    result:v=>circleTrial("amDiscTest",v).report
  },
  amOpenSquares:{
    title:"From brackets to coefficients",fields:[horizontal,vertical,field("Radius squared",1,41),view],
    guide:["Predict the coefficients of x and y and the constant after bringing all terms to the left.",
      "Reflect the centre in an axis. Which of the coefficients stay unchanged?",
      "Vary only the squared radius. When will the circle contain the origin on its boundary?"],
    result:v=>circleTrial("amOpenSquares",v).report
  },
  amCloseSquares:{
    title:"Recover the hidden centre",fields:[field("Equation card",1,squareCases.length),field("Scale choice",0,2),view],
    guide:["Choose an equation. Read its two linear coefficients after dividing by the common coefficient of the squares.",
      "Change the scale between 1, 2 and −3. Look for the unchanged curve.",
      "Complete both squares. What does a negative right side mean?"],
    result:v=>circleTrial("amCloseSquares",v).report
  },
  amCircleThreshold:{
    title:"Watch a circle shrink",fields:[field("Family",1,centreCards.length),field("Constant F",-16,30),view],
    guide:["The coefficients of x and y are fixed within each family. Predict where the radius will reach zero.",
      "Increase F through the critical value. Distinguish a circle, a single point and no real points.",
      "At which F does a circle with a non-zero centre pass through the origin?"],
    result:v=>circleTrial("amCircleThreshold",v).report
  }
};
export const isAmCircleEquationsModel=(key:string):key is AmCircleEquationsModel=>Object.hasOwn(amCircleEquationsLabs,key);
