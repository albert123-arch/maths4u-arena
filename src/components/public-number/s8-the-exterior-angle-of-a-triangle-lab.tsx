import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {starPath,type TriangleTurnsModel} from "@/lib/public-s8-the-exterior-angle-of-a-triangle-tools";
import {fitTriangle} from "@/lib/public-triangles-tools";

function point(angle:number,r:number){
  const t=angle*Math.PI/180;
  return [r*Math.cos(t),-r*Math.sin(t)];
}
function arc(p:number[],start:number,end:number,r:number,warm=false){
  return <path className={warm?s.span:s.line} transform={"translate("+p+")"}
    d={"M"+point(start,r)+"A"+r+" "+r+" 0 0 0 "+point(end,r)}/>;
}

export default function TriangleTurnsLab({model,values:v,change}:ActivityProps<TriangleTurnsModel>){
  if(model==="s8TipWalk"){
    const {positions,order,tips,turned}=starPath(v),count=v[2];
    const vertices=positions.map(a=>point(90-a,145));
    const path=order.concat(0).map(i=>vertices[i]),letters="ABCDE";
    const end=order[(count+4)%5];
    const [A,B,C,D]=vertices;
    const cut=(p:number[])=>[p[0]*(B[1]-A[1])/(p[1]-A[1]),B[1]];
    const L=cut(D),R=cut(C);
    return <div className={s.lab}>
      <svg viewBox="-192 -192 384 384" role="img" aria-label={"Five-point star A, C, E, B, D. Travel clockwise. "+count+" turns completed, total "+turned+"°."+(v[3]?" EB meets AD at L and AC at R.":"")}>
        <circle r="145" className={s.grid}/>
        <polyline className={s.axis} points={path.join(" ")}/>
        {count>0&&<polyline className={s.line} style={{strokeWidth:6}} points={path.slice(0,count+1).join(" ")}/>}
        {v[3]===1&&<g>
          <polygon className={s.span} points={[A,L,R].join(" ")}/>
          <text x={L[0]-19} y={L[1]-9}>L</text>
          <text x={R[0]+8} y={R[1]-9}>R</text>
        </g>}
        {vertices.map(([x,y],i)=>{
          const [u,w]=point(90-positions[i],171);
          return <g key={i}>
            <circle cx={x} cy={y} r={count&&end===i?8:5} className={count&&end===i?s.point:s.dot}/>
            <text x={u} y={w+6} textAnchor="middle">{letters[i]}</text>
          </g>;
        })}
      </svg>
      <p>A → C → E → B → D → A</p>
      <button type="button" aria-pressed={!!v[3]} onClick={()=>change(3,1-v[3])}>Triangle ALR</button>
      <p aria-live="polite">{count?letters[end]+" · tip "+tips[end]+"° · turn "+(180-tips[end])+"° · total turn "+turned+"°":"Arrive at A from D. Turn towards C."}</p>
      <button type="button" onClick={()=>change(2,count===5?0:count+1)}>{count===5?"Start again":"Next turn"}</button>
    </div>;
  }
  if(model==="s8ParallelCut"){
    const [a,b,h,second]=v;
    const [A,B,C]=fitTriangle({a,b,c:180-a-b},false);
    const along=(p:number[],t:number)=>p.map((n,i)=>n+(C[i]-n)*t);
    const D=along(A,h/100),E=along(B,h/100);
    return <div className={s.lab}>
      <svg viewBox="0 0 520 315" role="img" aria-label={"Base AB, D on AC, E on BC. DE is parallel to AB."+(second?" A second parallel crosses above DE.":"")}>
        <polygon points={[A,B,C].join(" ")} className={s.axis}/>
        <path className={s.line} d={"M22 "+D[1]+"H498"}/>
        {second===1&&<path className={s.other} d={"M22 "+along(A,.8)[1]+"H498"}/>}
        {arc(D,0,a,18,true)}{arc(E,0,180-b,24,true)}
        <text x={A[0]} y={A[1]+26}>A</text><text x={B[0]} y={B[1]+26}>B</text>
        <text x={C[0]} y={C[1]-17}>C</text>
        <text x={D[0]-54} y={D[1]+22}>D</text><text x={E[0]+43} y={E[1]+22}>E</text>
      </svg>
      <button type="button" aria-pressed={!!second} onClick={()=>change(3,1-second)}>Second parallel cut</button>
    </div>;
  }
  const [a,b,parallel,match]=v,c=180-a-b;
  if(c<=0)return <div className={s.lab}>
    <svg viewBox="0 0 420 105" role="img" aria-label="No third angle is possible">
      <text textAnchor="middle" x="210" y="43">A + B = {a+b}°</text>
      <text textAnchor="middle" x="210" y="76">Reduce A or B to leave room for C.</text>
    </svg>
  </div>;
  const [B,C,A]=fitTriangle({a:b,b:c,c:a},true);
  const r=Math.min(34,(B[1]-A[1])*.38,(C[0]-B[0])*.36);
  return <div className={s.lab}>
    <svg viewBox="0 0 500 326" role="img" aria-label={"Triangle ABC with BC extended through C to D. A = "+a+"°, B = "+b+"°. Exterior ACD marked."+(parallel?" A line through A is parallel to BC.":"")}>
      {parallel===1&&<path className={s.guide} d={"M16 "+A[1]+"H481"}/>}
      <polygon points={[A,B,C].join(" ")} className={s.axis}/>
      <path className={s.axis} d={"M"+C+"H458"}/>
      {arc(C,0,180-c,32,true)}
      {match===1&&<>
        {arc(A,180+b,360-c,r,true)}{arc(B,0,b,r,true)}
        {parallel===1&&arc(A,180,180+b,r,true)}
        {arc(C,180-c,180,r*.73)}
        {parallel===1&&arc(A,360-c,360,r*.73)}
      </>}
      <text x={A[0]} y={A[1]-18} textAnchor="middle">A</text>
      <text x={B[0]-12} y={B[1]+28}>B</text>
      <text x={C[0]+3} y={C[1]+28}>C</text>
      <text x="468" y={B[1]+6}>D</text>
    </svg>
    <button type="button" aria-pressed={!!parallel} onClick={()=>change(2,1-parallel)}>Parallel through A</button>
    <button type="button" aria-pressed={!!match} onClick={()=>change(3,1-match)}>Mark the arcs</button>
    <p>{parallel?"Below the parallel, read the three angles from left to right.":"Which two angles are away from C?"}</p>
  </div>;
}
