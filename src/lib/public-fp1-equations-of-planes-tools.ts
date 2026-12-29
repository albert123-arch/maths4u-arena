import type {Activity} from "./public-activities";
import {cross,planePatch} from "./public-fp1-space";
import {dot,plus,times,walk,length3,point,type Scene,type V} from "./public-p3-space";

export type FP1PlaneEquationsModel="fp1PlaneConstant"|"fp1PlanePoint"|"fp1PlaneSpan"|"fp1PlaneCorners"|"fp1PlaneFree";
export function planeTrial(model:FP1PlaneEquationsModel,values:number[]){
  const [,k,h]=values,constant=model==="fp1PlaneConstant",test=model==="fp1PlanePoint",
    span=model==="fp1PlaneSpan",corners=model==="fp1PlaneCorners",free=model==="fp1PlaneFree";
  const a:V=constant?[1,0,k]:test?[1,1,0]:span?[1,-1,2]:corners?[1,0,1]:[0,0,4];
  const u:V=free?[1,0,-2]:[1,1,0],v:V=free?[0,1,1]:corners?[2,2+h,k]:[0,1,1];
  const b=plus(a,u),c=plus(a,v);
  const n:V=constant?times(h?-1:1,[2,-1,2]):test?[1,2,-1]:cross(u,v);
  const d=dot(n,a),unique=length3(n)>0;
  const move=(s:number,t:number)=>walk(walk(a,u,s),v,t);
  const p:V=test?[2,1+h,k]:span||free?move(k,h):a;
  const value=dot(n,p);
  const title=constant?"A point and a normal":test?"Point and plane":span?"Two parameters":corners?"Three starting points":"Free coordinates";
  const caption=constant?"A = "+point(a)+" · n = "+point(n):test?"P = "+point(p):
    corners?"C = "+point(c):span?"s = "+k+" · t = "+h:"x = "+k+" · y = "+h;
  const formula=constant?"\\mathbf r\\cdot\\mathbf n=d":test?"x+2y-z=3":
    span?"\\mathbf r=\\mathbf a+s\\mathbf u+t\\mathbf v":corners?"\\mathbf n=\\overrightarrow{AB}\\times\\overrightarrow{AC}":"2x-y+z=4";
  const scene:Scene=unique?planePatch(corners?walk(a,v,.5):a,n,constant?2.3:test?3.5:4):{points:[],segments:[]};
  if(span||free){
    const face=[move(-3,-2),move(3,-2),move(3,2),move(-3,2)];
    scene.faces=[face];
    scene.segments=face.map((q,i)=>[q,face[(i+1)%4],"edge"]);
    scene.segments.push([move(-3,h),move(3,h),"guide"],[move(k,-2),move(k,2),"guide"],[a,b,"arrow"],[a,c,"second"]);
    if(k||h)scene.points.push(["A",a]);
    scene.points.push(["P",p]);
  }else if(test){
    const q:V=[2,1+h,1+2*h];
    scene.points.push(["P",p]);
    if(value!==d){
      scene.points.push(["H",q]);
      scene.segments.push([p,q,"guide"]);
    }
  }else{
    scene.points.push(["A",a]);
    if(corners){
      scene.points.push(["B",b],["C",c]);
      scene.segments.push([a,b,"arrow"],[a,c,"arrow"],[b,c,"edge"]);
    }
    if(unique){
      const tip=walk(a,n,constant?1:2.7/length3(n));
      scene.points.push(["N",tip]);
      scene.segments.push([a,tip,"second"]);
    }
  }
  const guide=constant?"The plane passes through A. The arrow from A to N is the normal n. The shading shows part of the plane.":
    test?"Move P vertically. "+(value===d?"P is on the plane.":"H is on the plane directly above or below P.")+" Compare the left side with 3.":
    corners?"A = "+point(a)+", B = "+point(b)+", C = "+point(c)+". "+(unique?"AN shows a normal direction.":"Test whether three points in a row define a single plane."):
    "Start at A = "+point(a)+". The arrows show u = "+point(u)+" and v = "+point(v)+". "+
    (free?"Take x steps along u and y along v.":"Take s steps along u and t along v.")+(!k&&!h?" P coincides with A.":"");
  const hint=constant?"Calculate the scalar product of the position vector of A with n. Reversing the normal also reverses the constant.":
    test?"At a fixed x and y only one height gives equality.":
    corners?"Compute the vector product. A zero result gives no normal direction.":
    free?"Rearrange to z = 4 − 2x + y. The two arrows show how z responds to each change.":
    "Both directions are perpendicular to the normal (1, −1, 1). The dot product of the position vector with the normal stays fixed.";
  const report=constant?"d = "+d+". Normal = "+point(n)+".":
    test?"x + 2y − z = "+value+". "+(value===d?"On the plane.":"Off the plane."):
    corners?"AB × AC = "+point(n)+". "+(unique?"Plane constant = "+d+".":"Collinear points. No unique plane."):
    "P = "+point(p)+". "+(span?"x − y + z":"2x − y + z")+" = "+value+".";
  return {a,u,v,b,c,n,d,unique,p,value,scene,title,caption,formula,guide,hint,report};
}
function lab(key:FP1PlaneEquationsModel,title:string,step:string,flag:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Turn",0,12,1],[step,-3,3,1],(key==="fp1PlaneSpan"||key==="fp1PlaneFree")?[flag,-2,2,1]:[flag,0,1,1],["View",0,2,1]],guide,
    result:v=>planeTrial(key,v).report};
}
export const fp1PlaneEquationsLabs:Record<FP1PlaneEquationsModel,Activity>={
  fp1PlaneConstant:lab("fp1PlaneConstant","Move the plane along z","height","Reverse normal",[
    "Read the normal and A.","Change the height of A.","Reverse the normal and compare both sides of the equation."
  ]),
  fp1PlanePoint:lab("fp1PlanePoint","Test a point on a plane","height","Increase y by one",[
    "Substitute P into the plane equation.","Change the height to put P on the plane.","Shift y and restore equality."
  ]),
  fp1PlaneSpan:lab("fp1PlaneSpan","Trace two independent steps","s","t",[
    "Move from A along the first direction.","Change the second parameter only.","Find another point with the same value of x − y + z."
  ]),
  fp1PlaneCorners:lab("fp1PlaneCorners","Build a plane from three points","height","Shift C along y",[
    "Find AB and AC.","Set the height to zero and check the product.","Move C sideways and test whether a plane is determined."
  ]),
  fp1PlaneFree:lab("fp1PlaneFree","Set two free coordinates","x","y",[
    "Choose x and y independently.","Calculate the height from the plane equation.","Change one coordinate and trace the corresponding direction."
  ])
};
export const isFP1PlaneEquationsModel=(key:string):key is FP1PlaneEquationsModel=>Object.hasOwn(fp1PlaneEquationsLabs,key);
