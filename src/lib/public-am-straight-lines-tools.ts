import type {Activity} from "./public-activities";
import {frac} from "./public-lines-tools";
import type {Limit} from "./public-number-tools";
import type {Point} from "./public-simple-plane-transformations-tools";

export type AmStraightLinesModel="amLineForms"|"amPointLine"|"amTankLine"|"amLineSystem";
const term=(n:number,v:string)=>n===0?"":(n===1?"":n===-1?"-":String(n))+v;
const raw=(a:number,b:number,c:number)=>((term(a,"x")+(a&&b>0?"+":"")+term(b,"y"))||"0")+"="+c;
const intercept=(a:number,c:number)=>a?frac(c,a):c?"None":"Whole axis";
const fraction=(n:number,d:number)=>{
  const [p,q]=frac(n,d).split("/");
  return q?(Number(p)<0?"-":"")+"\\frac{"+Math.abs(Number(p))+"}{"+q+"}":p;
};
function asLine(a:number,b:number,c:number){
  if(!b)return a?"x="+fraction(c,a):null;
  if(!a)return "y="+fraction(c,b);
  const gradient=fraction(-a,b);
  return "y="+(gradient==="1"?"":gradient==="-1"?"-":gradient)+"x"+(c?((c/b>0?"+":"")+fraction(c,b)):"");
}
export function describeLine(a:number,b:number,c:number){
  const tex=raw(a,b,c),form=asLine(a,b,c);
  const points:Point[]=[];
  if(a)points.push([c/a,0]);
  if(b)points.push([0,c/b]);
  return {a,b,c,tex,form,points,m:b?frac(-a,b):null,ix:intercept(a,c),iy:intercept(b,c)};
}

export function formData([a,b,c,x,y]:number[]){
  const line=describeLine(a,b,c),lhs=a*x+b*y,on=lhs===c;
  const report=line.form===null?(c?"No point satisfies this equation.":"Every point satisfies this equation."):
    (b?"Gradient "+line.m+".":"Vertical line. No finite gradient.")+
    " The test point gives "+lhs+(on?", so it lies on the line.":", so it misses the line.");
  return {line,x,y,lhs,on,report};
}

export function pairData([x,y,u,v,back]:number[]){
  const [x1,y1,x2,y2]=back?[u,v,x,y]:[x,y,u,v];
  const dx=x2-x1,dy=y2-y1;
  const line=describeLine(dy,-dx,x1*dy-y1*dx);
  const report=line.form===null?"One distinct point. A second point is needed to fix a unique line.":
    !dx?"Vertical line. Both points have x = "+x1+". No finite gradient.":
    "Run "+dx+", rise "+dy+". Gradient "+line.m+". Vertical intercept "+line.iy+".";
  return {x1,y1,x2,y2,dx,dy,line,report};
}

export function tankData([start,rate,t,target]:number[]){
  const end=rate<0?Math.min(12,-start/rate):12;
  const trial=start+rate*t,valid=trial>=0;
  const all=!rate&&start===target;
  const time=rate?(target-start)/rate:null;
  const reaches=all||time!==null&&time>=0&&time<=end;
  const tex="V="+(start||!rate?start:"")+(start&&rate>0?"+":"")+term(rate,"t");
  const report=(valid?"Trial volume "+trial+" L.":"Trial after emptying. The model has stopped.")+" "+
    (all?"Target holds throughout.":reaches?"Target reached at t = "+frac(target-start,rate)+" min.":"Target outside the run.");
  return {start,rate,t,target,end,trial,valid,all,time,reaches,tex,report};
}

export function systemData([a,b,c,d,e,f]:number[]){
  const first=describeLine(a,b,c),second=describeLine(d,e,f);
  const det=a*e-b*d,nx=c*e-b*f,ny=a*f-c*d;
  const valid=first.form!==null&&second.form!==null;
  const point:Point|null=det?[nx/det,ny/det]:null;
  const exact=det?"("+frac(nx,det)+", "+frac(ny,det)+")":null;
  const same=valid&&!det&&!nx&&!ny;
  const report=!valid?"Each equation needs a non-zero x or y coefficient to describe a line.":
    same?"Both equations describe the same line.":point?"Intersection "+exact+". Both equations hold there.":"No common point. The lines are parallel.";
  return {first,second,point,exact,valid,same,report};
}

const coord=(name:string):Limit=>[name,-9,9,1];
const coefficient=(name:string):Limit=>[name,-5,5,1];
const constant=(name:string):Limit=>[name,-12,12,1];
export const amStraightLinesLabs:Record<AmStraightLinesModel,Activity>={
  amLineForms:{
    title:"Move a line and test a point",
    fields:[coefficient("Coefficient A"),coefficient("Coefficient B"),["Constant C",-18,18,1],coord("Test x"),coord("Test y")],
    guide:["Read Ax + By = C. Predict which axis the line meets when you set x equal to zero.",
      "Move the test point and compare Ax + By with C. Set a coefficient to zero. Try C equal to zero as well.",
      "How does the equation tell you when a line is vertical? Why do two zero coefficients fail to specify a line?"],
    result:v=>formData(v).report
  },
  amPointLine:{
    title:"Build a line through two points",
    fields:[coord("First x"),coord("First y"),coord("Second x"),coord("Second y"),["Reverse order",0,1,1]],
    guide:["Starting at the circle, predict the horizontal and vertical changes needed to reach the square.",
      "Reverse the points. Compare the signed rise and run. Match just one coordinate, then both.",
      "Why does the gradient stay the same when you reverse the order? Distinguish a vertical line from two copies of the same point."],
    result:v=>pairData(v).report
  },
  amTankLine:{
    title:"Run a tank experiment",
    fields:[["Starting litres",0,72,1],["Litres per minute",-8,8,1],["Trial minute",0,12,0.25],["Target litres",0,100,1]],
    guide:["The pump runs for up to 12 minutes and stops if it drains the tank. Assume enough capacity for filling. Predict the first and last possible volumes.",
      "Move the trial time and watch the tank. Reverse the pump, set a target and check whether the dashed level meets the model.",
      "Which number has units of litres per minute? When does a solution of the algebraic equation fall outside the experiment?"],
    result:v=>tankData(v).report
  },
  amLineSystem:{
    title:"Locate a common point",
    fields:[coefficient("First x coefficient"),coefficient("First y coefficient"),constant("First constant"),
      coefficient("Second x coefficient"),coefficient("Second y coefficient"),constant("Second constant")],
    guide:["Choose a variable to eliminate. Predict the sign of each coordinate at the crossing.",
      "Move the dashed line by changing the second constant. Make one line vertical or horizontal. Test both equations at the marked point.",
      "Why does a point on just one of the lines fail? What does the algebra tell you when there is no unique crossing?"],
    result:v=>systemData(v).report
  }
};
export const isAmStraightLinesModel=(key:string):key is AmStraightLinesModel=>Object.hasOwn(amStraightLinesLabs,key);
