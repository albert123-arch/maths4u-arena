import type {Activity} from "./public-activities";
import {describeLine,systemData} from "./public-am-straight-lines-tools";
import {frac} from "./public-lines-tools";
import type {Limit} from "./public-number-tools";
import {add,subtract,times,turn,type Point} from "./public-simple-plane-transformations-tools";

export type AmParallelsModel="amLineFamily"|"amDirectionTurn"|"amConstructLine"|"amRightBisector";
const coefficient=(name:string):Limit=>[name,-6,6,1];
const constant=(name:string):Limit=>[name,-12,12,1];
const pointFields=(name:string):Limit[]=>[[name+" x",-6,6,1],[name+" y",-6,6,1]];
const origin:Point=[0,0];
const slope=(x:number,y:number)=>x?frac(y,x):y?"Vertical":"No direction";

export function familyData([a,b,c,u,v,w,mode]:number[]){
  const [d,e]=mode===2?[-v,u]:[u,v];
  const result=systemData([a,b,mode===1?0:c,d,e,mode===1?0:w]);
  const {valid,same,point}=result;
  const perpendicular=valid&&a*d+b*e===0;
  const relation=!valid?"Invalid line":same?"Same line":!point?"Distinct parallel lines":
    perpendicular?"Perpendicular lines":"Other intersection";
  const product=b&&e?frac(a*d,b*e):null;
  const report=!valid?result.report:relation+". "+(product===null?"A vertical line has no finite gradient.":
    "Gradient product "+product+".");
  return {...result,mode,perpendicular,relation,product,report};
}

export function directionData([run,rise,quarters]:number[]){
  const start:Point=[run,rise],end=turn(start,origin,quarters);
  const [dx,dy]=end;
  const valid=!!(run||rise),right=valid&&quarters%2===1;
  const before=slope(run,rise),after=slope(dx,dy);
  const report=!valid?"The zero step has no direction. Change the run or the rise.":
    "New run "+dx+", new rise "+dy+". "+(dx?"Gradient "+after+".":"Vertical direction.")+
    (right?" A right angle.":" Same line direction, allowing reversal.");
  return {start,end,valid,right,quarters,before,after,report};
}

export function constructData([a,b,c,x,y,normal]:number[]){
  const [d,e]=normal?[b,-a]:[a,b];
  const k=d*x+e*y;
  const result=systemData([a,b,c,d,e,k]),anchor:Point=[x,y];
  const report=!result.valid?"Choose a line with a non-zero coefficient.":
    result.same?"The point is on the given line. No distinct parallel through this point.":
    (normal?"Perpendicular":"Parallel")+" through ("+x+", "+y+"). "+
    (e?"Gradient "+result.second.m+". Vertical intercept "+result.second.iy+".":"Vertical line x = "+x+".");
  return {...result,anchor,normal,report};
}

export function bisectorData([x,y,u,v,step,height]:number[]){
  const a:Point=[x,y],b:Point=[u,v],motion=subtract(b,a);
  const [dx,dy]=motion,valid=!!(dx||dy);
  const foot=add(a,times(motion,step/4));
  const probe=add(foot,times(turn(motion,origin,1),height/4));
  const bisects=valid&&step===2;
  const line=describeLine(4*dx,4*dy,4*(dx*foot[0]+dy*foot[1]));
  const length2=dx*dx+dy*dy;
  const left=frac((step*step+height*height)*length2,16);
  const right=frac(((4-step)**2+height*height)*length2,16);
  const report=!valid?"The endpoints coincide. Choose two distinct points.":
    (bisects?"Perpendicular bisector.":"Perpendicular away from the midpoint.")+
    " PA squared = "+left+", PB squared = "+right+".";
  return {a,b,valid,motion,foot,probe,bisects,line,left,right,report};
}

export const amParallelsLabs:Record<AmParallelsModel,Activity>={
  amLineFamily:{
    title:"Compare two equations",
    fields:[coefficient("First x coefficient"),coefficient("First y coefficient"),constant("First constant"),
      coefficient("Second x coefficient"),coefficient("Second y coefficient"),constant("Second constant"),["Experiment",0,2,1]],
    guide:["Compare the two gradients. Do the equations describe different lines? Check their intercepts as well.",
      "Move both lines through the origin. Return to the original equations, then rotate just the dashed line anticlockwise through 90° about the origin.",
      "Which relationships depend on direction alone? When do two equations with different coefficients describe the same line?"],
    result:v=>familyData(v).report
  },
  amDirectionTurn:{
    title:"Turn a signed step",
    fields:[coefficient("Horizontal run"),coefficient("Vertical rise"),["Quarter turns",0,3,1]],
    guide:["Predict the new run and rise after a quarter turn anticlockwise. The start of the step stays at the origin.",
      "Compare the solid step with its dashed image after one, two or three turns. Try a horizontal step.",
      "How does the ratio of rise to run change? Why does a quarter turn also work when one gradient cannot be written as a number?"],
    result:v=>directionData(v).report
  },
  amConstructLine:{
    title:"Build a line through a point",
    fields:[coefficient("Given x coefficient"),coefficient("Given y coefficient"),constant("Given constant"),
      ...pointFields("Point"),["Perpendicular",0,1,1]],
    guide:["Choose a direction for the dashed line through the marked point. Predict the gradient or whether the line will be vertical.",
      "Switch between the two constructions. Move the point, then put it on the given line. Watch the behaviour of the right angle.",
      "How does the point determine the constant? When is it impossible to draw a distinct parallel through it?"],
    result:v=>constructData(v).report
  },
  amRightBisector:{
    title:"Slide a perpendicular along AB",
    fields:[...pointFields("A"),...pointFields("B"),["Quarters along AB",0,4,1],["Steps along perpendicular",-4,4,1]],
    guide:["The dashed line is perpendicular to AB at F. Predict where to put F so that P stays equally far from A and B.",
      "Slide F along AB in quarter steps. Move P along the dashed line. Compare the squared distances from P to the endpoints.",
      "Why is a right angle alone insufficient? Which position of F gives equal distances for every P on the dashed line?"],
    result:v=>bisectorData(v).report
  }
};
export const isAmParallelsModel=(key:string):key is AmParallelsModel=>Object.hasOwn(amParallelsLabs,key);
