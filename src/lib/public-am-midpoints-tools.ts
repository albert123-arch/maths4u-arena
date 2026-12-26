import type {Activity} from "./public-activities";
import {bisectorData} from "./public-am-parallels-tools";
import type {Limit} from "./public-number-tools";
import {add,showPoint,subtract,times,type Point} from "./public-simple-plane-transformations-tools";

export type AmMidpointsModel="amSegmentMeasure"|"amEndpointMirror"|"amFixedReach"|"amTriangleAxis";
const pointFields=(name:string,n=9,step=1):Limit[]=>[[name+" x",-n,n,step],[name+" y",-n,n,step]];
const half=(a:Point,b:Point)=>times(add(a,b),0.5);
const squared=([x,y]:Point)=>x*x+y*y;

export function lengthTex(n:number){
  const root=Math.sqrt(n);
  if(Number.isInteger(root))return String(root);
  for(let k=Math.floor(root);k>=1;k--){
    if(n%(k*k)===0)return (k===1?"":String(k))+"\\sqrt{"+n/(k*k)+"}";
  }
  throw new Error("Expected a non-negative squared length");
}

export function segmentMeasure([x,y,u,v,flip,mark]:number[]){
  const a:Point=[x,y],b:Point=[u,v],corner:Point=flip?[x,v]:[u,y];
  const delta=subtract(b,a),mid=half(a,b),square=squared(delta);
  const tex=lengthTex(square);
  const report="Signed changes "+showPoint(delta)+". AB squared = "+square+". Midpoint "+showPoint(mid)+".";
  return {a,b,corner,delta,mid,square,tex,mark,report};
}

export function endpointTrial([x,y,h,k,t]:number[]){
  const a:Point=[x,y],m:Point=[h,k],step=subtract(m,a);
  const end=add(m,step),candidate=add(a,times(step,t)),actual=half(a,candidate);
  const fixed=x===h&&y===k;
  const correct=fixed||t===2;
  const report=fixed?"A and M coincide. The only possible endpoint is A itself.":
    "Required endpoint "+showPoint(end)+". Trial midpoint "+showPoint(actual)+". "+(correct?"It matches M.":"It misses M.");
  return {a,m,step,t,end,candidate,actual,fixed,correct,report};
}

export function fixedReach([x,y,r,vertical,gap]:number[]){
  const centre:Point=[x,y],h=vertical?y:x,k=(vertical?x:y)+gap;
  const axis=vertical?"x":"y",variable=vertical?"y":"x";
  const remaining=r*r-gap*gap;
  const offsets=remaining<0?[]:remaining===0?[0]:[-Math.sqrt(remaining),Math.sqrt(remaining)];
  const points:Point[]=offsets.map(t=>vertical?[k,h+t]:[h+t,k]);
  const term=h===0?variable:"("+variable+(h>0?"-":"+")+Math.abs(h)+")";
  const tex=term+"^2="+remaining;
  const solution=remaining<0?null:variable+"="+(remaining===0?String(h):(h?String(h):"")+"\\pm "+lengthTex(remaining));
  const report=axis+" = "+k+". "+(remaining<0?"The fixed gap exceeds the radius. No point.":
    remaining===0?"One point. The line touches the circle.":"Two points. The two offsets have opposite signs.");
  return {centre,r,vertical,gap,k,axis,variable,remaining,points,tex,solution,report};
}

export function triangleAxis([x,y,u,v,h,k,side,reflect]:number[]){
  const vertices:Point[]=[[x,y],[u,v],[h,k]];
  const base=["AB","BC","CA"][side],name="CAB"[side];
  const a=vertices[side],b=vertices[(side+1)%3],p=vertices[(side+2)%3];
  const {valid,motion,foot:mid,line}=bisectorData([...a,...b,2,0]);
  const [dx,dy]=motion,fromA=subtract(p,a),offset=subtract(p,mid);
  const left=squared(fromA),right=squared(subtract(p,b));
  const area2=Math.abs(dx*fromA[1]-dy*fromA[0]);
  const symmetry=area2>0&&left===right;
  const image=valid?subtract(p,times(motion,2*(offset[0]*dx+offset[1]*dy)/squared(motion))):null;
  const report=!valid?"The base endpoints coincide. There is no unique perpendicular bisector.":
    "Squared distances from "+name+" are "+left+" and "+right+". "+
    (!area2?"No triangle. The three points are collinear.":symmetry?"The bisector is a symmetry axis.":"The bisector is not a symmetry axis.");
  return {a,b,p,base,name,mid,valid,motion,line,left,right,area2,symmetry,reflect,image,report};
}

export const amMidpointsLabs:Record<AmMidpointsModel,Activity>={
  amSegmentMeasure:{
    title:"Two right triangles, one length",
    fields:[...pointFields("A"),...pointFields("B"),["Other corner",0,1,1],["Mark midpoint",0,1,1]],
    guide:["Predict the signs of the changes from A to B. Which lengths belong to the two perpendicular sides?",
      "Move B and compare the squared changes with the length. Swap the corner and mark the midpoint. Try a vertical segment.",
      "Why can the signed changes be negative? Which measurements stay the same when you use the other corner?"],
    result:v=>segmentMeasure(v).report
  },
  amEndpointMirror:{
    title:"Continue through the midpoint",
    fields:[...pointFields("A"),...pointFields("M",6,0.5),["Number of AM steps",0,3,0.25]],
    guide:["A is one endpoint and M must be the midpoint. Predict the signed step from A to M.",
      "Move the trial endpoint in steps of AM. Watch the midpoint of the trial segment. Try a half-integer coordinate for M.",
      "When does the trial midpoint land on M? Explain how doubling each coordinate of M and subtracting A recovers the other endpoint."],
    result:v=>endpointTrial(v).report
  },
  amFixedReach:{
    title:"Find all points at a fixed distance",
    fields:[...pointFields("Centre",6),["Distance",1,13,1],["Vertical line",0,1,1],["Signed gap from centre",-14,14,1]],
    guide:["Every point on the circle is the same distance from its centre. How many lie on the dashed line?",
      "Move the line through the centre, just touch the circle, then move beyond it. Change between a horizontal and a vertical line.",
      "How does the remaining square tell you whether there are two answers, one answer or no real answer?"],
    result:v=>fixedReach(v).report
  },
  amTriangleAxis:{
    title:"Test a symmetry axis",
    fields:[...pointFields("A",8),...pointFields("B",8),...pointFields("C",8),["Base choice",0,2,1],["Show reflection",0,1,1]],
    guide:["The dashed line bisects the chosen base at right angles. Predict whether the opposite vertex lies on it.",
      "Compare the squared lengths from the opposite vertex to the base endpoints. Show the reflected vertex, then try another base.",
      "A symmetry axis exchanges the base endpoints and fixes the third vertex. Why do equal distances alone fail to guarantee a triangle?"],
    result:v=>triangleAxis(v).report
  }
};
export const isAmMidpointsModel=(key:string):key is AmMidpointsModel=>Object.hasOwn(amMidpointsLabs,key);
