import type {Activity} from "./public-activities";
import {cross,planePatch} from "./public-fp1-space";
import {dot,times,walk,length3,point,display as f,type V,type Scene} from "./public-p3-space";

export type FP1IntersectionsModel="fp1PlanePierce"|"fp1PlaneContain"|"fp1CompareSheets"|"fp1JointDirection"|"fp1PlanePencil";
export function intersectionTrial(model:FP1IntersectionsModel,values:number[]){
  const [,k,flag]=values,sign=flag?-1:1,pierce=model==="fp1PlanePierce",contain=model==="fp1PlaneContain",
    compare=model==="fp1CompareSheets",joint=model==="fp1JointDirection",line=pierce||contain;
  const n:V=pierce?[1,1,1]:contain?[0,0,1]:compare?[1,0,1]:[1,1,0];
  const d=pierce?4:contain?1:compare?2:3;
  const m:V=compare?times(2*sign,n):joint?[0,1,1]:[1,1,k];
  const e=compare?2*sign*d+k:joint?4:d+flag;
  const a:V=pierce?[1,0,1]:contain?[1,0,1+k]:compare?[1,0,1]:joint?[1,2,2]:[1,2,k?flag/k:0];
  const u:V=pierce?times(sign,[1,-1,1]):contain?[1,1,flag]:joint&&flag?cross(m,n):cross(n,m);
  const coefficient=dot(n,u);
  const root=coefficient?(d-dot(n,a))/coefficient:null;
  const p=walk(a,u,pierce||joint?k:root??0);
  const atPlane=dot(n,p)===d;
  const distinct=length3(u)>0;
  const kind=line?(root!==null?"one point":atPlane?"contained":"parallel and disjoint"):
    distinct?"one line":dot(m,a)===e?"coincident":"parallel and distinct";
  const centre=line?walk(a,u,root??0):a;
  const base:V=contain&&root===null?[1,0,1]:centre;
  const scene:Scene=planePatch(base,n,pierce?3.3:joint?5.3:2.6);
  const addLine=(z:V,w:V,lo:number,hi:number)=>{
    scene.segments.push([walk(z,w,lo),walk(z,w,hi),"line"],[z,walk(z,w,Math.min(1,hi/2)),"second"]);
  };
  if(line){
    addLine(a,u,-3.4,3.4);
    if(pierce){
      if(k)scene.points.push(["A",a]);
      scene.points.push(["P",p]);
    }else{
      if(root!==0)scene.points.push(["A",a]);
      if(root!==null)scene.points.push(["P",p]);
    }
  }else{
    if(kind!=="coincident"){
      const second=planePatch(walk(a,m,(e-dot(m,a))/dot(m,m)),m,joint?5.3:2.6);
      scene.segments.push(...second.segments);
      scene.faces!.push(...second.faces!);
    }
    if(distinct){
      addLine(a,u,joint?-3.2:-2.9/Math.abs(k),joint?3.2:2.9/Math.abs(k));
      if(joint&&k)scene.points.push(["A",a]);
      scene.points.push(["P",p]);
    }
  }
  const title=pierce?"Reach the plane":contain?"A line and a plane":compare?"Two parallel normals":joint?"One common line":"An adjustable plane";
  const caption=pierce||joint?"s = "+k+" · P = "+point(p):contain?"Offset = "+k+" · A = "+point(a):compare?"Multiplier = "+2*sign+" · offset = "+k:"k = "+k+" · constant = "+e;
  const formula=line?"\\mathbf r=\\mathbf a+s\\mathbf u":joint?(flag?"\\mathbf u=\\mathbf m\\times\\mathbf n":"\\mathbf u=\\mathbf n\\times\\mathbf m"):
    compare?"x+z=2,\\quad "+(2*sign)+"(x+z)="+e:"x+y=3,\\quad x+y+kz="+e;
  const guide=line?"Start at A = "+point(a)+" along u = "+point(u)+". The plane is "+(pierce?"x + y + z = 4. P is the current position.":"z = 1. P labels a unique crossing when one exists.") :
    compare?"The two normals are "+point(n)+" and "+point(m)+". Each shaded square represents part of an infinite plane.":
    joint?"The equations are x + y = 3 and y + z = 4. Their normals in order are n and m. Move s steps from A = "+point(a)+" along u = "+point(u)+".":"P marks a shared point when the normals give a non-zero direction. Each plane extends beyond the shaded square.";
  const hint=pierce?"The sum of the coordinates changes by "+coefficient+" per step. Match this sum to 4.":
    contain?"Check the vertical component first. If it vanishes, compare the height of A with 1.":
    compare?"Divide both sides of the second equation by the signed multiplier. Compare the constants now.":
    joint?"A direction perpendicular to both normals keeps both left sides fixed.":
    "Subtract the equations before dividing by k. Handle zero separately.";
  const report=pierce?"Coordinate sum = "+dot(n,p)+". "+(atPlane?"On the plane.":"Off the plane.")+" Crossing at s = "+root+".":
    contain?root!==null?"They meet at one point. s = "+root+", P = "+point(p)+".":atPlane?"The line is contained in the plane.":"They are parallel and disjoint.":
    compare?"Second plane has x + z = "+f(e/(2*sign))+". Planes are "+kind+".":
    joint?"Direction = "+point(u)+". x + y = "+dot(n,p)+", y + z = "+dot(m,p)+".":
    distinct?"They meet along one line. z = "+f(p[2])+". Direction = "+point(u)+".":"Planes are "+kind+".";
  return {n,d,m,e,a,u,root,p,kind,atPlane,scene,title,caption,formula,guide,hint,report};
}
function lab(key:FP1IntersectionsModel,title:string,step:string,flag:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Turn",0,12,1],[step,-3,3,1],[flag,0,1,1],["View",0,2,1]],guide,
    result:v=>intersectionTrial(key,v).report};
}
export const fp1IntersectionsLabs:Record<FP1IntersectionsModel,Activity>={
  fp1PlanePierce:lab("fp1PlanePierce","Move along the line","s","Reverse direction",[
    "Find the value required by the plane.","Follow P along the line.","Reverse the direction and reach the same point."
  ]),
  fp1PlaneContain:lab("fp1PlaneContain","Parallel, contained or crossing","offset","Add a vertical step",[
    "Change the height of the starting point.","Test whether the whole line lies on the plane.","Add a vertical component and find the crossing."
  ]),
  fp1CompareSheets:lab("fp1CompareSheets","Compare two parallel sheets","offset","Use multiplier −2",[
    "Read the two constants.","Scale the entire second equation.","Find when the sheets coincide."
  ]),
  fp1JointDirection:lab("fp1JointDirection","Trace a shared edge","s","Swap normal order",[
    "Take a cross product of the normals.","Walk along the shared line.","Exchange the order and check both equations."
  ]),
  fp1PlanePencil:lab("fp1PlanePencil","Vary the second normal","coefficient","Raise constant by one",[
    "Slide the coefficient through zero.","Change only the right side.","Explain when the common line disappears."
  ])
};
export const isFP1IntersectionsModel=(key:string):key is FP1IntersectionsModel=>Object.hasOwn(fp1IntersectionsLabs,key);
