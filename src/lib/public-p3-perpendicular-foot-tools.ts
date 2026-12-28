import type {Activity} from "./public-activities";
import {col,display,dot,from,length3,origin as O,plus,point,times,walk,type Scene,type V} from "./public-p3-space";

export type P3FootModel="p3DropTest"|"p3FootScale"|"p3MinimumSquare"|"p3FootLimits"|"p3FootSolid";

export function footTrial(model:P3FootModel,values:number[]){
  const [turn,i,j,view]=values,trial=model==="p3DropTest",scale=model==="p3FootScale",proof=model==="p3MinimumSquare",
    segment=model==="p3FootLimits",solid=model==="p3FootSolid",height=j?6:3;
  const a:V=trial?[1,-1,1]:scale?[1,1,-1]:segment?[1,0,0]:O;
  const d:V=trial?[2,1,0]:scale?times((i?-1:1)*(j?2:1),[1,-2,2]):proof?[1,2,2]:segment?[2,-2,1]:[4,3,height];
  const b=plus(a,d);
  const p:V=trial?[2,2,3+2*j]:scale?[4,0,1]:proof?plus(times(2,d),times(1-j,[2,-2,1])):
    segment?plus(walk(a,d,i-.5),times(j?1.5:1,[2,1,-2])):[4,0,0];
  const t=dot(from(a,p),d)/dot(d,d),f=walk(a,d,t),fp=from(f,p),dist=length3(fp);
  const u=trial?2-i:proof?1+i/2:t,q=walk(a,d,u),qp=from(q,p),fq=from(f,q),product=dot(qp,d);
  const nearest=t<0?"A":t>1?"B":"F",endDist=length3(from(walk(a,d,Math.max(0,Math.min(1,t))),p));
  const scene:Scene={points:[["A",a],["P",p]],segments:[]};
  if(segment||solid)scene.points.push(["B",b]);
  if(solid){
    const y:V=[0,3,0],z:V=[0,0,height];
    if(i){
      scene.points.push(["C",y]);
      scene.faces=[[a,p,y],[b,y,p]];
      scene.segments.push([a,p,"edge"],[a,y,"edge"],[p,y,"edge"],[p,b,"edge"],[y,b,"edge"]);
    }else{
      const base=[O,p,plus(p,y),y],top=base.map(v=>plus(v,z));
      scene.faces=[base,top];
      base.forEach((v,n)=>scene.segments.push([v,base[(n+1)%4],"edge"],[top[n],top[(n+1)%4],"edge"],[v,top[n],"edge"]));
    }
    scene.segments.push([a,b,"line"]);
  }else if(segment){
    scene.segments.push([walk(a,d,-.8),a,"guide"],[a,b,"line"],[b,walk(a,d,1.8),"guide"]);
    if(nearest!=="F")scene.segments.push([p,nearest==="A"?a:b,"second"]);
  }else{
    const size=scale?1/Math.abs(d[0]):1;
    const lo=scale?-1.6*size:-.4,hi=scale?1.6*size:proof?3.4:2.5;
    scene.segments.push([walk(a,d,lo),walk(a,d,hi),"line"],[a,walk(a,d,size*.55),"arrow"]);
  }
  if(dist>0){
    scene.points.push(["F",f]);
    scene.segments.push([p,f,"guide"]);
    // Both edges of the square lie in the true plane of P and the line.
    const size=Math.min(.46,.2*dist),v=times((t>.75&&segment?-1:1)*size/length3(d),d),w=times(size/dist,fp);
    const corner=plus(plus(f,v),w);
    scene.segments.push([plus(f,v),corner,"edge"],[corner,plus(f,w),"edge"]);
  }
  if(Math.abs(u-t)>1e-9){
    scene.points.push(["Q",q]);
    scene.segments.push([p,q,"second"]);
  }
  const title=trial?"Test a point on the line":scale?"Same foot, different parameter":proof?"Compare squared distances":
    segment?"A line or a segment?":i?"An edge of a tetrahedron":"A body diagonal";
  const formula="\\mathbf r="+col(a)+"+t"+col(d);
  const data="P"+point(p)+(segment||solid?" and B"+point(b):trial||proof?" and Q"+point(q):"");
  const hint=trial?"Compare QP with the direction using a scalar product. When Q reaches F the two labels refer to one point.":
    scale?"The parameter compensates for a change in step length or sign. Compare the coordinates of F.":
    proof?"Slide Q along the line. At the minimum Q is F. If P lies on the line then P itself is F.":
    segment?"AB is solid and its extensions are dashed. If F lies outside AB, compare the nearer endpoint with F.":
    "The diagonal AB becomes an edge of the tetrahedron. Both models keep A, B and P when you change the solid.";
  const report="t at F = "+display(t)+". F = "+point(f)+". PF = "+display(dist)+". "+
    (trial?"QP dot d = "+display(product)+". "+(product===0?"Q is F.":"Move Q towards F."):
    scale?"A change of direction scale leaves F fixed.":
    proof?"PQ² = PF² + FQ² = "+display(dot(fp,fp))+" + "+display(dot(fq,fq))+" = "+display(dot(qp,qp))+".":
    segment?"Nearest on AB = "+nearest+". Distance to segment = "+display(endDist)+".":
    "AB² = "+display(dot(d,d))+". PF² = "+display(dot(fp,fp))+".");
  const caption=view===2?"PF = "+display(dist):trial||proof?"Compare P to points on the line":solid||segment?"Find the foot F on line AB":"Turn and inspect the right angle";
  return {turn,i,j,view,a,b,d,p,t,f,u,q,dist,nearest,endDist,product,scene,formula,data,title,hint,report,caption};
}
function lab(model:P3FootModel,title:string,first:string,limit:number,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[["Turn",0,12,1],[first,0,limit,1],[second,0,1,1],["View",0,2,1]],guide,
    result:v=>footTrial(model,v).report};
}
export const p3FootLabs:Record<P3FootModel,Activity>={
  p3DropTest:lab("p3DropTest","Test perpendicularity","Move Q to F",1,"Lift P",[
    "Inspect the direction column.","Test the scalar product at Q.","Move Q to F and lift P. Which coordinate of F changes?"
  ]),
  p3FootScale:lab("p3FootScale","Change the step","Reverse step",1,"Double step",[
    "Read the coordinates of P.","Predict the parameter when the step doubles.","Reverse the step and check the foot."
  ]),
  p3MinimumSquare:lab("p3MinimumSquare","Prove the minimum","Position of Q",4,"Put P on line",[
    "Compare the two distances.","Slide Q until the extra term vanishes.","Place P on the line and check the smallest possible distance."
  ]),
  p3FootLimits:lab("p3FootLimits","Restrict the line","Position of P",2,"Longer offset",[
    "Move P from one side to the other.","Compare the parameter with zero and one.","Identify the closest point on the segment."
  ]),
  p3FootSolid:lab("p3FootSolid","Drop a perpendicular in space","Tetrahedron",1,"Taller solid",[
    "Find the full direction from A to B.","Change the solid while keeping the three points fixed.","Increase the height and compare both the foot and the distance."
  ])
};
export const isP3FootModel=(key:string):key is P3FootModel=>Object.hasOwn(p3FootLabs,key);
