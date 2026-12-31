import {cross,planePatch} from "./public-fp1-space";
import {dot,length3,plus,point,times,walk,type Scene,type V} from "./public-p3-space";

export type System={rows:[V,V,V];rhs:V;sample?:V};
type Line={p:V;d:V};
const zero=(v:V)=>v.every(x=>x===0);

// The inputs are small integers. Distinct parallel planes can share a normal.
export function planeSystem({rows,rhs,sample}:System){
  const [a,b,c]=rows,det=dot(a,cross(b,c));
  const patches:V[][]=[],scene:Scene={points:[],segments:[],faces:patches};
  const lines:Line[]=[];
  const projections=rows.map((v,i)=>times(rhs[i]/dot(v,v),v));
  const covers=(p:V,i:number)=>Math.abs(dot(rows[i],p)-rhs[i])<1e-8;
  const common=(p:V)=>rows.every((_,i)=>covers(p,i));
  for(let i=0;i<3;i++){
    const j=(i+1)%3,n=rows[i],m=rows[j],d=cross(n,m);
    if(zero(d))continue;
    // Closest point of this pair's intersection to the origin.
    const p=times(1/dot(d,d),plus(times(rhs[i],cross(m,d)),times(rhs[j],cross(d,n))));
    lines.push({p,d});
  }
  const first=lines[0];
  const answer=det?walk(first.p,first.d,(rhs[2]-dot(c,first.p))/det):first?.p??projections[0];
  const kind=det?"point":!common(answer)?"none":first?"line":"plane";
  const marker=kind==="none"?undefined:kind==="point"?answer:sample??answer;
  if(marker){
    if(!common(marker))throw new RangeError("Point is outside the solution set");
    scene.points.push(["P",marker]);
  }
  const radius=Math.max(3.5,...[...projections,...lines.map(l=>l.p),...(marker?[marker]:[])].map(v=>length3(v)+.8));
  for(const [i,v] of rows.entries()){
    if(rows.slice(0,i).some((w,j)=>zero(cross(v,w))&&covers(projections[j],i)))continue;
    const patch=planePatch(projections[i],v,radius);
    patches.push(patch.faces![0]);scene.segments.push(...patch.segments);
  }
  for(const {p,d} of kind==="line"?lines.slice(0,1):lines){
    const size=Math.sqrt(radius**2-dot(p,p))/length3(d);
    scene.segments.push([walk(p,d,-size),walk(p,d,size),"line"]);
  }
  const caption=marker?"P = "+point(marker):"No common point";
  const description=kind==="point"?"One point.":kind==="line"?"Common line.":
    kind==="plane"?"Common plane.":"No solution.";
  const report="det A = "+det+". "+description+(marker?" "+caption+".":"");
  return {det,kind,marker,scene,caption,report,lines};
}
