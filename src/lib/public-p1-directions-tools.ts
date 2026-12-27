import type {Activity} from "./public-activities";
import {lineForms,lineMeeting,standardLine,type Coefficients,type Coordinate} from "./public-p1-straights-tools";
import {between} from "./public-p1-distances-tools";

export type P1DirectionsModel="p1SlopePair"|"p1QuarterStep"|"p1DirectionThrough"|"p1AxisLines"|"p1SegmentBisector";
const slopes:Coordinate[]=[[2,1],[-1,2],[2,3],[-3,2],[-2,1],[1,2]];
const references:Coefficients[]=[[2,-3,-1],[2,1,-4],[1,0,-2],[0,1,1],[3,2,-2],[1,-1,0]];
const axes:Coefficients[]=[[1,0,-2],[0,1,1],[1,0,3],[0,1,-4]];
const anchors:Coordinate[]=[[-4,1],[-1,-2],[2,3],[0,0]];
const pair=(u:Coordinate)=>"("+u.join(", ")+")";
const slopeLine=([dy,dx]:Coordinate,c:number)=>standardLine(dy,-dx,c*dx);
function through([a,b]:Coefficients,[x,y]:Coordinate,perpendicular:boolean){
  const [u,v]=perpendicular?[-b,a]:[a,b];
  return standardLine(2*u,2*v,-2*(u*x+v*y));
}
function classify(first:Coefficients,second:Coefficients){
  const meet=lineMeeting(first,second);
  const square=first[0]*second[0]+first[1]*second[1]===0;
  return {kind:!meet.point?meet.label:square?"Perpendicular":"Oblique intersection",square,crossing:meet.point};
}

export function directionTrial(model:P1DirectionsModel,values:number[]){
  const [step,i,j]=values,view=values[values.length-1];
  const turn=model==="p1QuarterStep",build=model==="p1DirectionThrough",axis=model==="p1AxisLines";
  const bisect=model==="p1SegmentBisector",normal=build&&values[3]===1;
  let first:Coefficients,second:Coefficients;
  let title="",caption="",hint="",detail="";
  const points:Coordinate[]=[];
  if(turn){
    const u:Coordinate=[i,step],v:Coordinate=j?[step,-i]:[-step,i];
    first=slopeLine([u[1],u[0]],0);second=slopeLine([v[1],v[0]],0);
    points.push(u,v);
    title=j?"Clockwise quarter turn":"Anticlockwise quarter turn";
    caption=pair(u)+" → "+pair(v);
    hint="A quarter turn swaps the run and rise and reverses one sign. Compare the ratios before and after.";
    detail=step?"The gradient product is −1.":"Horizontal turns to vertical. No product is needed.";
  }else if(build){
    const p:Coordinate=[step,j];points.push(p);
    first=references[i-1];second=through(first,p,normal);
    title=normal?"Perpendicular through P":"Same direction through P";
    caption="P "+pair(p);
    hint="Fix P and change the target direction. If P is already on the given line, the same direction gives that line again.";
    detail="Through P: "+lineForms(second,p).general+".";
  }else if(axis){
    first=axes[i-1];second=j?[1,0,-step]:[0,1,-step];
    title="Horizontal and vertical lines";
    caption=(j?"x":"y")+" = "+step;
    hint="Use constant coordinates directly. A vertical line has no finite gradient.";
  }else if(bisect){
    const p=anchors[i-1],q:Coordinate=[step,j],m=between(p,q),dx=q[0]-p[0],dy=q[1]-p[1];
    points.push(p,q,m);
    title="A "+pair(p)+" · B "+pair(q);caption="Midpoint "+pair(m);
    hint="A perpendicular bisector must go through the midpoint and meet the segment at right angles.";
    if(!dx&&!dy)return {step,i,j,view,title,caption,hint,points,turn,build,axis,bisect,normal,
      lines:[] as Coefficients[],forms:[] as string[],kind:"Coincident endpoints",square:false,crossing:null,span:6,
      report:"A and B coincide. Every point is equidistant and no unique bisector exists."};
    first=standardLine(dy,-dx,dx*p[1]-dy*p[0]);second=through(first,m,true);
    detail="Bisector: "+lineForms(second,m).general+".";
  }else{
    first=slopeLine(slopes[i-1],1);second=slopeLine(slopes[j-1],step);
    title="Compare two directions";caption="Second y-intercept = "+step;
    hint="Equal gradients give the same direction. Compare the intercepts to distinguish two parallel lines from a single line.";
  }
  const {kind,square,crossing}=classify(first,second);
  const lines=[first,second],info=lines.map(line=>lineForms(line,[0,0]));
  const span=square&&crossing?Math.max(6,Math.ceil(Math.max(...crossing.map(Math.abs)))+1):6;
  const report=kind+". Gradients: "+info.map(f=>f.slope==="Vertical"?"no finite gradient":f.slope).join(" and ")+".";
  return {step,i,j,view,title,caption,hint,points,turn,build,axis,bisect,normal,lines,kind,square,crossing,span,
    forms:info.map(f=>f.explicit),report:detail?report+" "+detail:report};
}
function lab(model:P1DirectionsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>directionTrial(model,v).report};
}
export const p1DirectionsLabs:Record<P1DirectionsModel,Activity>={
  p1SlopePair:lab("p1SlopePair","Distinguish parallel and coincident lines",[["Intercept",-3,3,1],["First slope",1,6,1],["Second slope",1,6,1]],[
    "Match the gradients and move one intercept.","Make two lines coincide, then separate them.","Find two different gradients that give a right angle."
  ]),
  p1QuarterStep:lab("p1QuarterStep","Turn a run and rise",[["Rise",-4,4,1],["Run",1,4,1],["Clockwise",0,1,1]],[
    "Move the endpoint to change the original rise.","Rotate the move a quarter turn in either direction.","Explain what happens when the original rise is zero."
  ]),
  p1DirectionThrough:lab("p1DirectionThrough","Construct a line through P",[["P x",-4,4,1],["Reference",1,6,1],["P y",-4,4,1],["Perpendicular",0,1,1]],[
    "Set P and the reference line.","Switch from the same direction to a right angle.","Substitute P into the new equation to check the constant."
  ]),
  p1AxisLines:lab("p1AxisLines","Compare exceptional lines",[["Constant",-5,5,1],["Reference",1,4,1],["Vertical",0,1,1]],[
    "Read which coordinate is fixed.","Move the second line, then change its orientation.","Show why horizontal and vertical lines do not need the gradient product test."
  ]),
  p1SegmentBisector:lab("p1SegmentBisector","Build a perpendicular bisector",[["B x",-4,4,1],["Anchor",1,4,1],["B y",-4,4,1]],[
    "Predict the midpoint before checking.","Move B past A and watch the direction change.","Test a horizontal segment, a vertical segment and repeated endpoints."
  ])
};
export const isP1DirectionsModel=(key:string):key is P1DirectionsModel=>Object.hasOwn(p1DirectionsLabs,key);
