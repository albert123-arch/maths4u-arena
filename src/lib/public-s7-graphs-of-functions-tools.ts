import type {Activity} from "./public-activities";
import {value} from "./public-fractions-tools";

export type FunctionGraphsModel="s7BuildLine"|"s7PointGap"|"s7LineFamily"|"s7GraphDomain";
export type Rule={m:number;c:number};
export const linear=(k:number,multiply:number):Rule=>multiply?{m:k,c:0}:{m:1,c:k};
export const imageAt=({m,c}:Rule,x:number)=>m*x+c;
export function compareLines(a:Rule,b:Rule){
  if(a.m===b.m)return a.c===b.c?"Same line":"Parallel lines";
  const top=b.c-a.c,bottom=a.m-b.m,sign=Math.sign(bottom);
  return "Meet at ("+value(sign*top,Math.abs(bottom))+", "+value(sign*(a.m*top+a.c*bottom),Math.abs(bottom))+")";
}
export function lineFamily([kind,k,l]:number[]){
  return [linear(k,kind===1?0:1),linear(l,kind===2?1:0)];
}
export function windowSegment(line:Rule,step:number){
  const bound=5*step;
  if(!line.m)return [-5,5];
  const x1=(-bound-line.c)/line.m,x2=(bound-line.c)/line.m;
  return [Math.max(-5,Math.min(x1,x2)),Math.min(5,Math.max(x1,x2))];
}
export const functionGraphsLabs:Record<FunctionGraphsModel,Activity>={
  s7BuildLine:{title:"From rows to a straight line",
    fields:[["Number in the rule",-5,5,1],["Add (0) or multiply (1)",0,1,1],["Middle x",-4,4,1],["Vertical units per square",1,5,1],["Draw the line",0,1,1]],
    guide:["Read the three consecutive inputs across the table. Calculate their outputs. Place the three points before drawing a line.",
      "If any point is outside the grid, increase the vertical units per square. Reveal the line and move the middle input. Predict the next point.",
      "Try doubling, then trebling. What changes? Now repeat with two different additions. Which features stay the same when you change the vertical scale?"],
    result:([k,m,x])=>[-1,0,1].map(i=>"("+(x+i)+", "+imageAt(linear(k,m),x+i)+")").join(" · ")},
  s7PointGap:{title:"Above, below or on?",
    fields:[["Number in the rule",-5,5,1],["Add (0) or multiply (1)",0,1,1],["Trial x",-5,5,1],["Trial y",-25,25,1],["Show vertical gap",0,1,1]],
    guide:["The solid dot marks a trial point. Substitute its x-coordinate into the rule. Predict where the point lies relative to the line.",
      "Reveal the gap. Keep x fixed and move the trial point by changing y. Find a point above the line and one below it.",
      "Why must you use the same x-coordinate for both readings? Explain how a negative number can be above another negative number."],
    result:([k,m,x,y])=>{const target=imageAt(linear(k,m),x),gap=y-target;return "Line y = "+target+" · "+(!gap?"on the line":Math.abs(gap)+(gap>0?" above":" below"));}},
  s7LineFamily:{title:"Compare two rules",
    fields:[["Two additions, two products or one of each",1,3,1],["Number for A",-5,5,1],["Number for B",-5,5,1],["Trial x",-5,5,1],["Mark both readings",0,1,1]],
    guide:["Graph A is solid and B is dashed. Make a prediction before changing a number. Compare both outputs at zero.",
      "Try a negative and a positive input. Move the trial input until the two readings coincide, if possible. A meeting may lie between whole inputs or outside the window.",
      "When are the two lines parallel? What happens when both rules describe the same line? Which changes keep both lines through the origin?"],
    result:v=>{const [a,b]=lineFamily(v);return "A "+imageAt(a,v[3])+" · B "+imageAt(b,v[3])+" · "+compareLines(a,b);}},
  s7GraphDomain:{title:"Whole items or a continuous measure?",
    fields:[["Rate per unit",1,10,1],["Input in half units",0,5,.5],["Allow parts of a unit",0,1,1]],
    guide:["Choose the rate and decide if the input can be a fraction. Counting whole items gives separate points. A length cut to size allows values between them.",
      "Test an input halfway between two whole numbers. Change the context while keeping the same rate. Check whether that input is allowed.",
      "When would the point at zero be meaningful? Could a negative value make sense in either of these purchasing stories?"],
    result:([k,x,c])=>!c&&!Number.isInteger(x)?"Choose a whole number of items":"Input "+x+" · total "+k*x}
};
export const isFunctionGraphsModel=(m:string):m is FunctionGraphsModel=>Object.hasOwn(functionGraphsLabs,m);
