import {useRef,type PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {distance,display,facts,fitQuad,near,vertices,type Point,type QuadsModel} from "@/lib/public-quads-tools";
import s from "./quads-lab.module.css";

const jade="var(--jade)",copper="var(--copper)";
function Mark({from:[x,y],to:[u,v],count,arrow=false}:{from:Point;to:Point;count:number;arrow?:boolean}){
  const angle=Math.atan2(v-y,u-x)*180/Math.PI;
  return <g transform={"translate("+[(x+u)/2,(y+v)/2]+") rotate("+angle+")"} stroke="currentColor" fill="none" strokeWidth="3">
    {Array.from({length:count},(_,i)=><path key={i} transform={"translate("+(i-(count-1)/2)*8+" 0)"} d={arrow?"M-6 -8 L4 0 -6 8":"M0 -9 V9"}/>)}
  </g>;
}
function Square({at:[x,y],p,q}:{at:Point;p:Point;q:Point}){
  const ray=(a:Point)=>13/Math.hypot(a[0]-x,a[1]-y);
  const scale=ray(p),other=ray(q),dx=(p[0]-x)*scale,dy=(p[1]-y)*scale;
  return <path d={"M"+[x+dx,y+dy]+" l"+[(q[0]-x)*other,(q[1]-y)*other]+" "+[-dx,-dy]} stroke="currentColor" strokeWidth="2.5" fill="none"/>;
}
const views=["Equal sides","Parallel pairs","Diagonals"];
export default function QuadsLab({model,values,change}:ActivityProps<QuadsModel>){
  const original=vertices(model,values),pts=fitQuad(original);
  const [a,b,c,d]=pts,{o}=facts(pts),{sides,parallels,angles,perpendicular,o:centre}=facts(original);
  const pivot=useRef<Point>(a);
  const family=model==="quadFamily",split=model==="quadSum",arms=model==="quadCross",hinge=model==="quadShear";
  const [p,q,r,t,u]=values;
  const diagonals=arms||family&&q===3||hinge&&r===1;
  const equalGroups=sides.filter((x,i)=>sides.findIndex(v=>near(v,x))===i&&sides.filter(v=>near(v,x)).length>=2);
  const markSides=family&&q===1,markParallel=family&&q===2||(!diagonals&&!split&&!family);
  const pairs=parallels.flatMap((ok,i)=>ok?[i?"BC and AD":"AB and CD"]:[]);
  const sideText=equalGroups.map(g=>sides.flatMap((x,i)=>near(x,g)?[["AB","BC","CD","DA"][i]]:[]).join(" = ")).join(", ");
  const detail=markSides?(sideText||"All four sides differ"):markParallel?(pairs.join(", ")||"No pairs")+" parallel":
    split?(u?"Diagonal AC forms ABC and ACD":"AC is hidden"):"Diagonals AC and BD meet at O";
  const [oa,ob,oc,od]=original.map(v=>display(distance(v,centre)));
  const rays=pts.map(([x,y])=>Math.atan2(y-o[1],x-o[0])).sort((x,y)=>x-y);
  const space=rays.map((from,i)=>({from,gap:(rays[i+1]??rays[0]+2*Math.PI)-from})).sort((x,y)=>y.gap-x.gap)[0];
  const label=perpendicular?Math.atan2(d[1]-o[1],d[0]-o[0])+(arms||family&&p===5?Math.PI/4:-Math.PI/4):space.from+space.gap/2;
  const selected=(n:number)=>change(0,n);
  function move(e:PointerEvent<SVGSVGElement>){
    const matrix=e.currentTarget.getScreenCTM();
    if(!matrix)return;
    const point=new DOMPoint(e.clientX,e.clientY).matrixTransform(matrix.inverse());
    const [x,y]=pivot.current;
    const angle=Math.atan2(y-point.y,point.x-x)*180/Math.PI;
    if(angle>0)selected(Math.abs(angle-90)<3?90:Math.min(145,Math.max(35,Math.round(angle))));
  }
  return <div className={s.lab}>
    {family&&<div className={s.controls}>
      <button onClick={()=>selected(p===1?8:p-1)}>Previous shape</button>
      <button onClick={()=>selected(p===8?1:p+1)}>Next shape</button>
    </div>}
    <svg viewBox="0 0 520 284" role="img" data-move={hinge}
      aria-label={"Quadrilateral ABCD. "+detail+". "+(diagonals&&perpendicular?"AC is perpendicular to BD. ":"")+(hinge?"Drag D to vary angle A.":"")}
      onPointerDown={e=>{if(hinge){pivot.current=a;e.currentTarget.setPointerCapture(e.pointerId);}}}
      onPointerMove={e=>{if(hinge&&e.currentTarget.hasPointerCapture(e.pointerId))move(e);}}>
      {split&&u===1?<><polygon points={[a,b,c].join(" ")} fill={jade} fillOpacity=".18"/>
        <polygon points={[c,d,a].join(" ")} fill={copper} fillOpacity=".2"/>
        <path d={"M"+a+" L"+c} stroke="currentColor" strokeDasharray="8 6" strokeWidth="3"/></>:null}
      <polygon points={pts.join(" ")} strokeWidth="3.5" stroke="currentColor" strokeLinejoin="round" fill={jade} fillOpacity={split?0:.06}/>
      {diagonals&&<>
        <path d={"M"+a+" L"+c} stroke={jade} strokeWidth="3"/>
        <path d={"M"+b+" L"+d} stroke={copper} strokeWidth="3"/>
        {perpendicular&&<Square at={o} p={c} q={b}/>}
        <circle cx={o[0]} cy={o[1]} r="4"/>
        <text x={o[0]+24*Math.cos(label)} y={o[1]+7+24*Math.sin(label)} fontSize="19">O</text>
      </>}
      {pts.map((at,i)=>{
        const [x,y]=at,after=pts[(i+1)%4],prev=pts[(i+3)%4];
        const direction=Math.atan2(y-o[1],x-o[0]);
        const ticks=equalGroups.findIndex(v=>near(v,sides[i]))+1;
        return <g key={i}>
          {markSides&&ticks>0&&<Mark from={at} to={after} count={ticks}/>}
          {markParallel&&parallels[i%2]&&<Mark from={i<2?at:after} to={i<2?after:at} count={i%2+1} arrow/>}
          {near(angles[i],90)&&<Square at={at} p={prev} q={after}/>}
          <text x={x+26*Math.cos(direction)} y={y+8+26*Math.sin(direction)}>{"ABCD"[i]}</text>
        </g>;
      })}
      {hinge&&<circle cx={d[0]} cy={d[1]} r="10" stroke="currentColor" strokeWidth="2" fill={copper}/>}
    </svg>
    <p>{detail}</p>
    {family&&<div className={s.controls}>{views.map((title,i)=>
      <button key={title} aria-pressed={q===i+1} onClick={()=>change(1,i+1)}>{title}</button>)}</div>}
    {diagonals&&<table aria-label="Lengths along the diagonals"><thead><tr><th>First arm</th><th>Second arm</th><th>Total</th></tr></thead>
      <tbody><tr><td>OA {oa}</td><td>OC {oc}</td><td>AC {display(distance(original[0],original[2]))}</td></tr>
        <tr><td>OB {ob}</td><td>OD {od}</td><td>BD {display(distance(original[1],original[3]))}</td></tr></tbody></table>}
    {diagonals&&!arms&&<p>Lengths rounded to the nearest tenth</p>}
    {hinge&&<><p>Drag D to tilt AD. AB stays at 10 units.</p>
      <div className={s.controls}>
        <button onClick={()=>selected(90)}>Set right angle</button>
        <button onClick={()=>change(1,10)}>Match AB</button>
        <button onClick={()=>change(2,1-r)}>{r?"Hide diagonals":"Show diagonals"}</button>
      </div></>}
    {arms&&<div className={s.controls}>
      <button onClick={()=>change(1,p)}>Set OC = OA</button>
      <button onClick={()=>change(3,r)}>Set OD = OB</button>
      <button onClick={()=>change(4,90)}>Make perpendicular</button>
    </div>}
    {split&&<>
      <button onClick={()=>change(4,1-u)}>{u?"Hide split":"Show split"}</button>
      {u===1&&<table aria-label="Angles of both triangles"><thead><tr><th>Triangle</th><th>At A</th><th>At C</th><th>Third</th></tr></thead>
        <tbody><tr><th>ABC</th><td>{p}°</td><td>{q}°</td><td>{180-p-q}°</td></tr>
        <tr><th>ACD</th><td>{r}°</td><td>{t}°</td><td>{180-r-t}°</td></tr></tbody></table>}
    </>}
    {model==="quadTrap"&&<><button onClick={()=>change(1,p)}>Set B = A</button>
      <p>Compare A + D and B + C along the two legs.</p></>}
  </div>;
}
