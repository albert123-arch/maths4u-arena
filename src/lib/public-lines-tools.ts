import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import {value} from "./public-fractions-tools";

export type LinesModel="lnPoint"|"lnTable"|"lnCompare"|"lnAxis"|"lnStep"|"lnPair"|"lnGeneral"|"lnParallel"|"lnNormal"|"lnChord"|"lnBisect";
const field=(s:string,min=-8,max=8):Limit=>[s,min,max,1];
const pair=[field("First x"),field("First y"),field("Second x"),field("Second y")];
const rule=[field("Gradient",-4,4),field("Intercept")];
const direction=[field("Run",1,8),field("Rise"),field("Through x"),field("Through y")];
export const frac=(n:number,d=1)=>d<0?value(-n,-d):value(n,d);
export function linear(m:string,c:string){
  if(m==="0")return c;
  return (m==="1"?"":m==="-1"?"-":m.includes("/")?"("+m+")":m)+"x"+(c==="0"?"":c.startsWith("-")?c:"+"+c);
}
export function through([x,y,u,v]:number[]){
  const dx=u-x,dy=v-y;
  if(!dx)return dy?"x = "+x:"One point needs another distinct point.";
  return "y = "+linear(frac(dy,dx),frac(y*u-x*v,dx));
}
export function compare([m,c,n,d]:number[]){
  if(m===n)return c===d?"The lines coincide.":"Parallel lines with no common point.";
  return "Meet at ("+frac(d-c,m-n)+", "+frac(m*d-n*c,m-n)+").";
}
export function across([a,b,c]:number[]){
  const cross=a?frac(c,a):c?"none":"whole axis";
  return "y = "+linear(frac(-a,b),frac(c,b))+" · x-intercept "+cross+" · y-intercept "+frac(c,b);
}
export function segment([x,y,u,v]:number[]){
  const sq=(u-x)**2+(v-y)**2;
  return "Midpoint ("+(x+u)/2+", "+(y+v)/2+") · length "+(Number.isInteger(Math.sqrt(sq))?Math.sqrt(sq):"√"+sq);
}
export function bisector([x,y,u,v]:number[]){
  if(x===u&&y===v)return "Separate the endpoints to get a unique bisector.";
  return through([(x+u)/2,(y+v)/2,(x+u)/2+y-v,(y+v)/2+u-x]);
}
const relation=(normal:boolean)=>([r,s,x,y]:number[])=>through([x,y,x+(normal?-s:r),y+(normal?r:s)]);
export const linesLabs:Record<LinesModel,Activity>={
  lnPoint:{title:"Find a grid reference",fields:[field("Point x"),field("Point y")],
    guide:["Choose a position before moving either slider.","Trace across first and then move vertically.","Reflect in each axis. Which coordinate changes sign?"],
    result:([x,y])=>"("+x+", "+y+") · "+(!x&&!y?"origin":!x?"y-axis":!y?"x-axis":"quadrant "+(x>0?y>0?"I":"IV":y>0?"II":"III"))},
  lnTable:{title:"Plot a rule",fields:[...rule,field("Probe x")],
    guide:["Predict the height of the probe.","Choose a column to see the point. Some heights lie outside the grid.","Change the intercept only. What happens to every entry?"],
    result:([m,c,x])=>"y = "+linear(String(m),String(c))+" · probe ("+x+", "+(m*x+c)+")"},
  lnCompare:{title:"Where do the lines meet?",fields:[...rule,field("Other gradient",-4,4),field("Other intercept")],
    guide:["Compare solid and dashed slopes.","Match the gradients and then the intercepts.","Could the crossing lie beyond this window? Check algebraically."],result:compare},
  lnAxis:{title:"Lock one coordinate",fields:[field("Vertical",0,1),field("Constant"),field("Free coordinate")],
    guide:["Pick a direction.","Slide the free coordinate and watch the moving point.","Explain why a vertical line has no finite gradient."],
    result:([v,k,t])=>v?"x = "+k+" · ("+k+", "+t+") · vertical":"y = "+k+" · ("+t+", "+k+") · gradient 0"},
  lnStep:{title:"Rise over run",fields:[field("Run",1,8),field("Rise"),field("Start height")],
    guide:["Count squares across and up from the first point.","Reverse the sign of the rise.","Double both changes where possible. Does the slope change?"],
    result:([r,s,h])=>"Gradient "+frac(s,r)+" · "+through([0,h,r,h+s])},
  lnPair:{title:"Join two points",fields:pair,
    guide:["Locate the circle and the square.","Compare the signed horizontal and vertical changes.","What fails when the two x-values agree?"],
    result:([x,y,u,v])=>"Run "+(u-x)+" · rise "+(v-y)+" · "+through([x,y,u,v])},
  lnGeneral:{title:"Intercept explorer",fields:[field("x coefficient"),field("y coefficient",1,8),field("Total",-32,32)],
    guide:["Set y to zero to predict the x-crossing.","Set x to zero to predict the y-crossing.","Change only the total. Explain what stays fixed."],result:across},
  lnParallel:{title:"Translate a line",fields:direction,
    guide:["The dashed guide goes through the origin.","Move the marked point. Compare both gradients.","Place the point on the guide. How many distinct lines remain?"],result:relation(false)},
  lnNormal:{title:"Turn through a right angle",fields:direction,
    guide:["The dashed guide has the given run and rise.","Swap those steps and reverse one sign.","Check the horizontal case without multiplying gradients."],result:relation(true)},
  lnChord:{title:"Split a segment",fields:pair,
    guide:["The circle and square mark the endpoints.","Compare the two legs with the segment.","Move both ends by opposite steps. What stays fixed?"],result:segment},
  lnBisect:{title:"Build a perpendicular bisector",fields:pair,
    guide:["Find the midpoint marked by the ring.","Check the dashed line passes through the midpoint at a right angle.","Try vertical and horizontal segments."],
    result:v=>segment(v)+" · "+bisector(v)}
};
export const isLinesModel=(m:string):m is LinesModel=>Object.hasOwn(linesLabs,m);
