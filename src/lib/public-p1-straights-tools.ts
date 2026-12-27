import type {Activity} from "./public-activities";

export type P1StraightsModel="p1TwoPoints"|"p1PivotLine"|"p1ThreeForms"|"p1AxisCuts"|"p1FindCross";
export type Coefficients=[number,number,number];
export type Coordinate=[number,number];
const gcd=(a:number,b:number):number=>b?gcd(b,a%b):Math.abs(a);
export function ratio(n:number,d:number){
  if(!d)throw Error("Zero divisor");
  const g=gcd(n,d)*Math.sign(d);
  return d===g?String(n/g):n/g+"/"+(d/g);
}
const term=(a:number,s:string)=>a===0?"":(a===1?"":a===-1?"-":String(a))+s;
const plus=(v:number)=>v===0?"":v>0?"+"+v:String(v);
export function standardLine(a:number,b:number,c:number):Coefficients{
  const g=gcd(gcd(a,b),c)*(Math.sign(a||b||c)||1)||1;
  return [a/g||0,b/g||0,c/g||0];
}
export function lineForms([a,b,c]:Coefficients,[x,y]:Coordinate){
  const general=term(a,"x")+(a&&b>0?"+":"")+term(b,"y")+plus(c)+"=0";
  if(!b)return {general,slope:"Vertical",explicit:"x="+ratio(-c,a),point:"x="+x};
  const slope=ratio(-a,b),m=slope==="1"?"":slope==="-1"?"-":slope.includes("/")?"("+slope+")":slope;
  const intercept=ratio(-c,b);
  return {general,slope,explicit:"y="+(a?m+"x"+(c?(Number(-c/b)>0?"+":"")+intercept:""):intercept),
    point:a?"y"+plus(-y)+"="+m+"(x"+plus(-x)+")":"y="+intercept};
}
function cuts([a,b,c]:Coefficients){
  const points:Coordinate[]=[];
  if(a)points.push([-c/a,0]);
  if(b)points.push([0,-c/b]);
  const first=a?ratio(-c,a):c?"none":"whole axis",second=b?ratio(-c,b):c?"none":"whole axis";
  return {points,first,second};
}
export function lineMeeting([a,b,c]:Coefficients,[d,e,f]:Coefficients){
  const det=a*e-b*d,dx=b*f-c*e,dy=c*d-a*f;
  if(!det)return {point:null,label:dx||dy?"Parallel and distinct":"Coincident"};
  return {point:[dx/det,dy/det] as Coordinate,label:"Intersection: ("+ratio(dx,det)+", "+ratio(dy,det)+")"};
}
const anchors:Coordinate[]=[[-2,1],[1,-2],[0,0]];
const examples:[Coefficients,Coordinate][]=[
  [[2,-3,6],[3,4]],[[3,2,-6],[0,3]],[[1,-2,-1],[3,1]],[[1,0,-2],[2,-1]],[[0,1,3],[-1,-3]]
];
const base:Coefficients[]=[[2,-1,-1],[1,1,-2],[1,0,-1],[0,1,-3],[2,1,-4]];
export function straightTrial(model:P1StraightsModel,[step,i,j,view]:number[]){
  const points:Coordinate[]=[],lines:Coefficients[]=[];
  let title="",hint="",report="",caption="",tex="",extra="",triangle=false;
  if(model==="p1TwoPoints"||model==="p1PivotLine"){
    const pair=model==="p1TwoPoints";
    const p:Coordinate=pair?anchors[i-1]:[step,j],q:Coordinate=pair?[step,j]:[step+1,j+i];
    const dx=q[0]-p[0],dy=q[1]-p[1];
    points.push(p,q);
    title=pair?"Two points":"Point and gradient";
    caption=pair?"A ("+p.join(", ")+") · B ("+q.join(", ")+")":"Through ("+p.join(", ")+") · m = "+i;
    hint=pair?"Subtract in the same order. Zero run needs a separate check.":"Take one step to the right. The gradient tells you how far up or down to go.";
    if(!dx&&!dy)report="One repeated point. Infinitely many lines pass through it.";
    else{
      const line=standardLine(dy,-dx,dx*p[1]-dy*p[0]),forms=lineForms(line,p);
      triangle=true;lines.push(line);tex=forms.explicit;extra=forms.point;
      report="Run "+dx+", rise "+dy+". Gradient: "+forms.slope+". Line: "+forms.general+".";
    }
  }else if(model==="p1ThreeForms"){
    const [line,p]=examples[i-1],[a,b,c]=line,forms=lineForms(line,p);
    lines.push(line);points.push(p);
    title=["Point and direction","Gradient and intercept","General form"][j-1];
    tex=[forms.point,forms.explicit,forms.general][j-1];
    if(b)points.push([step,(-a*step-c)/b]);
    const value=b?"y = "+ratio(-a*step-c,b):a*step+c?"No point":"Every y";
    caption="At x = "+step+" · "+value;
    hint="Change the form without moving the line. A vertical line has no gradient-intercept form.";
    report=forms.general+". "+forms.explicit+". "+caption+".";
  }else if(model==="p1AxisCuts"){
    title="Set one coordinate to zero";caption="Constant = "+step;
    hint="Set y to zero for the x-intercept. If its coefficient vanishes, test whether an entire axis works.";
    if(i||j){
      const line=standardLine(i,j,step),d=cuts(line);
      lines.push(line);points.push(...d.points);tex=lineForms(line,[0,0]).general;
      report="x-intercept: "+d.first+". y-intercept: "+d.second+".";
    }else{
      tex=step+"=0";report=step?"No solutions. This is not a line.":"Every point works. This is not a single line.";
    }
  }else{
    const one=base[i-1],two=standardLine(j,-1,step),hit=lineMeeting(one,two);
    lines.push(one,two);
    if(hit.point)points.push(hit.point);
    title="Common solutions";caption="Second y-intercept = "+step;
    tex=lineForms(one,[0,0]).explicit;extra=lineForms(two,[0,0]).explicit;
    hint="Compare the directions, then solve both equations together. Check each coordinate in both lines.";
    report=hit.label+".";
  }
  const span=Math.max(6,Math.ceil(Math.max(...points.flat().map(Math.abs))));
  return {step,i,j,view,title,hint,caption,report,points,lines,triangle,tex,extra,span};
}
function lab(model:P1StraightsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>straightTrial(model,v).report};
}
export const p1StraightsLabs:Record<P1StraightsModel,Activity>={
  p1TwoPoints:lab("p1TwoPoints","Join two points",[["Second x",-4,4,1],["Anchor",1,3,1],["Second y",-4,4,1]],[
    "Trace the run and rise.","Place the second point directly above the first.","Compare a vertical line with two coincident points."
  ]),
  p1PivotLine:lab("p1PivotLine","Rotate through a fixed point",[["Point x",-4,4,1],["Gradient",-3,3,1],["Point y",-4,4,1]],[
    "Set the starting point.","Change the gradient while keeping that point.","Compare the height at x = 0 with your calculated intercept."
  ]),
  p1ThreeForms:lab("p1ThreeForms","Change the equation, keep the line",[["Test x",-4,4,1],["Example",1,5,1],["Form",1,3,1]],[
    "Record a point from the graph.","Change the displayed equation and test that point again.","Explain the special case of a vertical line."
  ]),
  p1AxisCuts:lab("p1AxisCuts","Locate intercepts",[["Constant",-6,6,1],["x coefficient",-3,3,1],["y coefficient",-3,3,1]],[
    "Predict the two axis crossings.","Move the constant through zero and try zero coefficients.","Describe what happens if both variable terms vanish."
  ]),
  p1FindCross:lab("p1FindCross","Count common points",[["Second intercept",-4,4,1],["First line",1,5,1],["Second slope",-2,2,1]],[
    "Read both rules on the same pair of axes.","Slide the second line and inspect the intersection.","Find examples with zero, one and infinitely many solutions."
  ])
};
export const isP1StraightsModel=(key:string):key is P1StraightsModel=>Object.hasOwn(p1StraightsLabs,key);
