import type {Activity} from "./public-activities";
import {cross,planePatch} from "./public-fp1-space";
import {origin as O,dot,from,walk,plus,times,length3,point,display as f,type V,type Scene} from "./public-p3-space";

export type FP1ProjectionFeetModel="fp1LineFoot"|"fp1HeightByArea"|"fp1PlaneFoot"|"fp1PlaneGap"|"fp1MirrorPlane";
export function projectionTrial(model:FP1ProjectionFeetModel,values:number[]){
  const [,k,flag]=values,line=model==="fp1LineFoot",area=model==="fp1HeightByArea",
    trace=model==="fp1PlaneFoot",gap=model==="fp1PlaneGap",mirror=model==="fp1MirrorPlane";
  const a:V=line?[1,0,-1]:O,u:V=line?[1,2,2]:[flag?4:2,0,0];
  const n:V=trace?times(flag?-1:1,[1,2,2]):gap?times(flag?-2:1,[2,1,-2]):[1,-1,0];
  const d=trace?(flag?-3:3):gap?(flag?-6:3):flag?3:1;
  const p:V=line?walk([4,1,1],u,flag?-2:0):area?[1,k,2]:trace?[2,1,4]:gap?[k,1,-1]:[2+k,1-k,1];
  const residual=dot(n,p)-d,component=residual/length3(n);
  const foot=line||area?walk(a,u,dot(from(a,p),u)/dot(u,u)):walk(p,n,-residual/dot(n,n));
  const q=line?walk(a,u,k):trace?walk(p,n,k):mirror?walk(p,from(p,foot),2):foot;
  const height=length3(from(p,foot)),base=length3(u),measure=length3(cross(from(a,p),u));
  const scene:Scene=line||area?{points:[],segments:[]}:planePatch(foot,n,trace?3.5:2.8);
  const title=line?"Find the line foot":area?"Area and height":trace?"Intersect the normal":gap?"Distance to a plane":"A mirror in space";
  const caption=line?"s = "+k+" · Q = "+point(q):area?"Base = "+base+" · P = "+point(p):
    trace?"t = "+k+" · Q = "+point(q):gap?"x = "+k+" · P = "+point(p):"k = "+k+" · plane x − y = "+d;
  const formula=line?"\\overrightarrow{PQ}\\cdot\\mathbf u=0":area?"h=\\frac{|\\overrightarrow{AP}\\times\\mathbf u|}{|\\mathbf u|}":
    trace?"\\mathbf r=\\mathbf p+t\\mathbf n":gap?"h=\\frac{|\\mathbf p\\cdot\\mathbf n-d|}{|\\mathbf n|}":
    "\\overrightarrow{OQ}=2\\overrightarrow{OH}-\\overrightarrow{OP}";
  scene.points.push(["P",p]);
  if(line){
    if(k)scene.points.push(["A",a]);
    scene.points.push(["Q",q]);
    scene.segments.push([walk(a,u,-3.3),walk(a,u,3.3),"line"],[a,plus(a,u),"arrow"],[p,q,"second"]);
  }else if(area){
    const end=plus(p,u);
    scene.points.push(["A",a],["B",u],["H",foot]);
    scene.faces=[[a,u,end,p]];
    scene.segments.push([a,u,"arrow"],[a,p,"edge"],[u,end,"edge"],[p,end,"edge"],[p,foot,"second"]);
  }else if(trace){
    if(k)scene.points.push(["Q",q]);
    scene.segments.push([p,foot,"guide"],[p,q,"second"]);
  }else if(height){
    scene.points.push(["H",foot]);
    scene.segments.push([p,foot,"line"]);
    if(mirror){
      scene.points.push(["Q",q]);
      scene.segments.push([foot,q,"second"]);
    }
  }
  const guide=line?"Start at A = "+point(a)+" along u = "+point(u)+". Move Q by changing s. P = "+point(p)+". "+(!k?"Q is at A.":""):
    area?"A is the origin. AB is the base vector u = "+point(u)+". H is the foot from P to the line AB.":
    trace?"From P = "+point(p)+", move Q along n = "+point(n)+". The plane is x + 2y + 2z = 3. "+(!k?"Q is at P.":""):
    gap?"H is the foot from P. The plane equation has normal n = "+point(n)+" and constant d = "+d+". "+(!height?"P is H.":""):
    "P = "+point(p)+". Q is its reflection. H is the perpendicular foot on the mirror. "+(!height?"All three points coincide.":"");
  const hint=line?"Use the same s in all coordinates. At the shortest length the scalar product is zero.":
    area?"Divide the area of the whole parallelogram by its base length. Values use up to four decimal places.":
    trace?"The path of Q is perpendicular to the plane. Substitute its coordinates into the original plane equation to check arrival.":
    gap?"Divide the residual by the normal length. Only the signed component depends on orientation. Values use up to four decimal places.":
    "Move as far beyond H as you came to reach it. Check that the midpoint of P and Q lies on the plane.";
  const report=line?"PQ · u = "+dot(from(p,q),u)+". Length PQ = "+f(length3(from(p,q)))+".":
    area?"Area = "+f(measure)+". Height = "+f(height)+".":
    trace?"x + 2y + 2z = "+dot([1,2,2],q)+". "+(dot(n,q)===d?"Q is the foot.":"Q is off the plane."):
    gap?"Signed component = "+f(component)+". Distance = "+f(height)+". H = "+point(foot)+".":
    "H = "+point(foot)+". Reflection Q = "+point(q)+".";
  return {line,area,trace,gap,mirror,a,u,n,d,p,foot,q,height,base,measure,component,scene,title,caption,formula,guide,hint,report};
}
function lab(key:FP1ProjectionFeetModel,title:string,step:string,flag:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Turn",0,12,1],[step,-3,3,1],[flag,0,1,1],["View",0,2,1]],guide,
    result:v=>projectionTrial(key,v).report};
}
export const fp1ProjectionFeetLabs:Record<FP1ProjectionFeetModel,Activity>={
  fp1LineFoot:lab("fp1LineFoot","Find the nearest point on a line","s","Shift P back two steps",[
    "Follow Q on the line.","Make PQ perpendicular to the line.","Shift P parallel to the line and find the new foot."
  ]),
  fp1HeightByArea:lab("fp1HeightByArea","Use area to measure height","sideways offset","Double the base",[
    "Measure the base and area.","Double the base while leaving P fixed.","Move P and compare the new height."
  ]),
  fp1PlaneFoot:lab("fp1PlaneFoot","Follow the normal","t","Reverse normal",[
    "Start at P with parameter zero.","Move Q onto the sheet.","Reverse the normal and reach the same foot."
  ]),
  fp1PlaneGap:lab("fp1PlaneGap","Compare signed and absolute distances","x","Multiply equation by −2",[
    "Move P across the plane.","Compare the signed component and distance.","Rescale both sides and check the foot."
  ]),
  fp1MirrorPlane:lab("fp1MirrorPlane","Reflect a point in a plane","offset","Use x − y = 3",[
    "Locate the midpoint H.","Move the point through the mirror.","Shift the plane and test the new midpoint."
  ])
};
export const isFP1ProjectionFeetModel=(key:string):key is FP1ProjectionFeetModel=>Object.hasOwn(fp1ProjectionFeetLabs,key);
