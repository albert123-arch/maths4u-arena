import type {Activity} from "./public-activities";
import {lineForms,ratio,standardLine,type Coordinate} from "./public-p1-straights-tools";
import {length2,rootForm} from "./public-p1-distances-tools";
import {circleForms} from "./public-p1-circles-tools";

export type P1ChordsModel="p1CutAxes"|"p1CutSlopes"|"p1CutCount"|"p1ChordHalf"|"p1CutTangent"|"p1DiameterSecant";
const circles:[Coordinate,number][]=[[[0,0],25],[[2,-1],25],[[-2,3],13],[[0,0],10],[[1,2],20]];
const shifts:Coordinate[]=[[0,1],[1,0],[-1,1],[1,1]];
const normals:Coordinate[]=[[3,4],[4,-3],[0,1],[1,0]];
const diameters:[number,Coordinate][]=[[1,[-5,0]],[2,[2,-6]],[1,[-3,-4]],[5,[-1,-2]]];
const signed=(x:number)=>x>0?"+"+x:x===0?"":String(x);
function exact(z:number,k:number,w:number,n:number){
  if(!k||Number.isInteger(Math.sqrt(w)))return ratio(z+k*Math.sqrt(w),n);
  const radical=(z?String(z):"")+(k<0?"-":z?"+":"")+rootForm(k*k*w);
  return n===1?radical:"\\frac{"+radical+"}{"+n+"}";
}

// Project the centre onto Ax + By = d, then move along the line in opposite directions.
export function cutCircle([a,b]:Coordinate,r2:number,[A,B]:Coordinate,d:number){
  const n=A*A+B*B,h=d-A*a-B*b,w=n*r2-h*h;
  const u=n*a+A*h,v=n*b+B*h;
  const foot:Coordinate=[u/n,v/n];
  const signs=w<0?[]:w===0?[0]:[-1,1];
  const points=signs.map((s):Coordinate=>[(u+s*B*Math.sqrt(w))/n,(v-s*A*Math.sqrt(w))/n]);
  const labels=signs.map(s=>"("+exact(u,s*B,w,n)+",\\,"+exact(v,-s*A,w,n)+")");
  return {n,h,w,foot,points,labels,midpoint:"("+ratio(u,n)+", "+ratio(v,n)+")"};
}

export function chordTrial(model:P1ChordsModel,[step,i,j,view]:number[]){
  const axis=model==="p1CutAxes",count=model==="p1CutCount",half=model==="p1ChordHalf";
  const tangent=model==="p1CutTangent",diameter=model==="p1DiameterSecant";
  const [centre,r2]=circles[(diameter?diameters[i-1][0]:i)-1],[a,b]=centre;
  let normal:Coordinate=[-j,1],d=step;
  let title="Substitute the line",caption="Intercept = "+step;
  let hint="A root gives one x-coordinate. Put it back into the line to find the matching y-coordinate.";
  let ends:Coordinate[]=[];
  if(axis){
    normal=shifts[j];title="Fix one coordinate";caption=(j?"x":"y")+" = "+step;
    hint="Keep the fixed coordinate. Isolate the other square and compare its value with zero.";
  }else if(count){
    title="Count the real roots";
    hint="Watch the sign of the discriminant. Two crossings merge at zero, then disappear when it is negative.";
  }else if(half){
    normal=shifts[j];d=normal[0]*a+normal[1]*b+step;
    title="Bisect a chord";caption="Offset in the line equation = "+step;
    hint="The foot from the centre bisects the chord. Use a right triangle to find half its length, then double.";
  }else if(tangent){
    normal=normals[j];
    d=normal[0]*a+normal[1]*b+step*Math.hypot(...normal);
    title="Slide a line parallel to itself";caption="Distance to centre = "+Math.abs(step);
    hint="Compare the perpendicular distance with the radius. At equality the foot is the single point of contact.";
  }else if(diameter){
    const p=diameters[i-1][1],q:Coordinate=[2*a-p[0],2*b-p[1]];
    ends=[p,q];normal=[-step,1];d=ends[j][1]-step*ends[j][0];
    title="A ("+p.join(", ")+") · B ("+q.join(", ")+")";
    caption="Through "+(j?"B":"A")+" · gradient = "+step;
    hint="Keep the diameter fixed. A third point on the circle makes a right angle at that point. Check whether you really have a third point.";
  }
  const [A,B]=normal,cut=cutCircle(centre,r2,normal,d);
  const {n,h,w,points,foot,midpoint}=cut;
  const forms=lineForms(standardLine(A,B,-d),foot);
  const line=tangent?forms.general:forms.explicit,circle=circleForms(centre,r2).standard;
  const variable=B?"x":"y",linear=B?-2*(a+A*(d-b)):-2*b;
  const constant=B?a*a+(d-b)**2-r2:b*b+(d-a)**2-r2;
  const polynomial=tangent?"":(n===1?"":String(n))+variable+"^2"+(linear?signed(linear)+variable:"")+signed(constant)+"=0";
  const kind=w<0?"No intersection":w===0?"Tangent":"Two intersections";
  const other=diameter?points.find(p=>ends.every(q=>length2(p,q)>1e-10)):undefined;
  let detail=axis||tangent?"":count?" Discriminant "+(4*w)+".":" Pair each root with its other coordinate.";
  if(half||tangent)detail=" Distance squared "+ratio(h*h,n)+"."+
    (w>0?" Midpoint "+midpoint+". Chord length squared "+ratio(4*w,n)+".":w===0?" Contact "+midpoint+".":"");
  if(diameter)detail=other?" A third point P gives angle APB = 90°.":w===0?" Only the chosen endpoint lies on this line and circle.":" The line contains the diameter. No third point.";
  const span=Math.max(6,Math.ceil(Math.max(Math.abs(a),Math.abs(b))+Math.sqrt(r2)),Math.ceil(Math.max(...foot.map(Math.abs)))+1);
  return {...cut,centre,r2,normal,d,step,i,j,view,axis,count,half,tangent,diameter,ends,other,polynomial,linear,constant,
    title,caption,hint,span,circle,line,report:kind+"."+detail};
}

function lab(model:P1ChordsModel,title:string,fields:Activity["fields"],guide:Activity["guide"]):Activity{
  return {title,fields:[...fields,["View",0,2,1]],guide,result:v=>chordTrial(model,v).report};
}
const selectCircle:Activity["fields"][number]=["Circle",1,5,1];
const sloping:Activity["fields"]=[["Intercept",-10,10,1],selectCircle,["Gradient",-2,2,1]];
export const p1ChordsLabs:Record<P1ChordsModel,Activity>={
  p1CutAxes:lab("p1CutAxes","Slice a circle horizontally or vertically",[["Constant",-7,7,1],selectCircle,["Vertical",0,1,1]],[
    "Fix one coordinate and predict the other two values.","Slide to a tangent and then beyond it.","Turn the line vertically and check which coordinate you must solve for."
  ]),
  p1CutSlopes:lab("p1CutSlopes","Pair the coordinates after substitution",sloping,[
    "Choose the circle and line gradient.","Move the intercept to create two crossings.","Check each coordinate pair against both equations."
  ]),
  p1CutCount:lab("p1CutCount","Watch the discriminant change sign",sloping,[
    "Form the quadratic without dividing through.","Compare the sign of its discriminant with the graph.","Keep the gradient fixed and find the full interval with two intersections."
  ]),
  p1ChordHalf:lab("p1ChordHalf","Measure the half-chord",[["Offset",-6,6,1],selectCircle,["Direction",0,3,1]],[
    "Use zero offset to draw a diameter.","Slide the chord and track its midpoint.","Compare the lengths of opposite chords at equal distances from the centre."
  ]),
  p1CutTangent:lab("p1CutTangent","Find the two supporting tangents",[["Signed distance",-7,7,1],selectCircle,["Direction",0,3,1]],[
    "Fix the direction and move the line across the centre.","Predict the two signed distances that give tangency.","Read the point of contact and check the perpendicular radius."
  ]),
  p1DiameterSecant:lab("p1DiameterSecant","Make a right angle on a diameter",[["Gradient",-5,5,1],["Diameter",1,4,1],["Through B",0,1,1]],[
    "Keep one endpoint on the moving line.","Find the other intersection and join it to the far endpoint.","Identify the cases where the triangle disappears."
  ])
};
export const isP1ChordsModel=(key:string):key is P1ChordsModel=>Object.hasOwn(p1ChordsLabs,key);
