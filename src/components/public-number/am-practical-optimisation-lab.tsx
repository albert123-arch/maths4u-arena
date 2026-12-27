import type {ActivityProps} from "@/lib/public-activities";
import {designTrial,reading,type AmPracticalOptimisationModel} from "@/lib/public-am-practical-optimisation-tools";
import {surfaceMesh} from "@/lib/public-solid-mesh";
import {projectSolid} from "@/lib/public-solid-view";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Design=ReturnType<typeof designTrial>;

function TradeOff({d}:{d:Design}){
  const sample=Array.from({length:121},(_,i)=>d.lo+(d.hi-d.lo)*i/120);
  const value=(tick:number)=>d.objective(d.unit*tick);
  const low=Math.min(...sample.map(value)),high=Math.max(...sample.map(value));
  const X=(tick:number)=>50+340*(tick-d.lo)/(d.hi-d.lo),Y=(tick:number)=>314-62*(value(tick)-low)/(high-low);
  return <g data-objective>
    <text x="220" y="234">{d.measure+" against x"}</text>
    {d.profit&&<rect x={X(2)} width={X(d.cap)-X(2)} y="242" height="82" fill={jade} opacity=".16"/>}
    <path d="M50 242V323H390" className={s.axis}/>
    <polyline className={s.line} points={sample.map(t=>X(t)+","+Y(t)).join(" ")}/>
    <path className={s.guide} d={"M"+X(d.k)+" 323V"+Y(d.k)}/>
    <circle className={d.allowed?s.point:s.dot} cx={X(d.k)} cy={Y(d.k)} r="6"/>
    {d.view===2&&<circle cx={X(d.bestTick)} cy={Y(d.bestTick)} r="9" stroke={copper} strokeWidth="2" fill="none"/>}
  </g>;
}

function Plan({d}:{d:Design}){
  const scale=d.fence?75/d.m:46/d.m;
  const w=(d.fence?d.y:d.x)*scale,h=(d.fence?d.x:d.y)*scale;
  return <g data-plan transform={"translate("+(220-w/2)+" "+(110-h/2)+")"}>
    <rect width={w} height={h} fill={jade} opacity=".13"/>
    <path d={"M0 0V"+h+"M"+w+" 0V"+h} className={s.line}/>
    <path d={"M0 "+h+"H"+w} stroke={d.fence?jade:copper} strokeWidth={d.c===4?7:3.5}/>
    <path d={"M"+(d.fence?-18:0)+" 0H"+(w+(d.fence?18:0))} stroke={copper} strokeWidth={d.c===4||d.fence?7:3.5}/>
  </g>;
}

function CutSheet({d}:{d:Design}){
  const cut=144*d.x/(6*d.m),side=144-2*cut;
  return <g data-cuts transform="translate(148 37)">
    <rect width="144" height="144" className={s.line}/>
    {[0,144-cut].flatMap(x=>[0,144-cut].map(y=>
      <rect key={x+","+y} x={x} y={y} width={cut} height={cut} fill={copper} fillOpacity=".55"/>))}
    <rect x={cut} y={cut} width={side} height={side} fill={jade} fillOpacity=".22"/>
    {[cut,144-cut].map(t=><path key={t} d={"M0 "+t+"H144M"+t+" 0V144"} className={s.guide}/>)}
  </g>;
}

function Container({d}:{d:Design}){
  const mesh=d.tray?surfaceMesh("svBox",[d.y,d.y,d.x,1]):surfaceMesh("svCylinder",[d.x,d.y]);
  const camera=projectSolid(mesh,d.turn,28);
  const inside=d.tray?mesh.faces.map((ids,index)=>({index,path:ids.map(i=>camera.point(mesh.points[i])).join(" ")}))
    .filter(f=>f.index!==0&&!camera.visible.some(v=>v.index===f.index)):[];
  return <g data-container={d.tray?"tray":"can"} data-turn={d.turn} transform="translate(220 110) scale(.6) translate(-260 -131)">
    {inside.map(f=><polygon key={f.index} points={f.path} fill={f.index===1?copper:jade}
      fillOpacity=".25" stroke="currentColor" strokeWidth="2"/>)}
    {camera.visible.filter(f=>!d.tray||f.index!==0).map(f=>
      <polygon key={f.index} points={f.path} fill={mesh.accent.includes(f.index)?copper:jade}
        fillOpacity={.52+.45*f.facing} stroke="currentColor" strokeLinejoin="round"
        strokeOpacity={d.tray?1:.35} strokeWidth={d.tray?2.4:1}/>)}
    {d.tank&&<polyline points={camera.point([0,d.y/2,0])+" "+camera.point([d.x,d.y/2,0])}
      fill="none" stroke="currentColor" strokeWidth="4"/>}
  </g>;
}

function Contract({d}:{d:Design}){
  return <g data-contract>
    <text x="220" y="60">Output · tonnes</text>
    {Array.from({length:12},(_,i)=><rect key={i} x={53+i*28} y="79" width="25" height="50"
      fill={i<d.k?i<d.cap?jade:copper:"none"} stroke="currentColor"/>)}
    <path d={"M109 135v10H"+(53+28*d.cap)+"v-10"} className={s.axis}/>
    <text x="109" y="170">2</text>
    <text x={53+28*d.cap} y="170">{d.cap}</text>
  </g>;
}

export default function AmPracticalOptimisationLab({model,values,change}:ActivityProps<AmPracticalOptimisationModel>){
  const d=designTrial(model,values);
  return <div className={s.lab}>
    <p><LessonFormula tex={d.constraint}/></p>
    <RailPlot title={d.title} desc={[d.title,d.caption,d.figure,d.view===2?d.report:d.guide].join(" · ")}
      probe={d.k} lo={d.lo} hi={d.hi} move={n=>change(0,n)} caption={d.caption}>
      {d.profit?<Contract d={d}/>:d.flat?<CutSheet d={d}/>:d.solid?<Container d={d}/>:<Plan d={d}/>}
      <text x="220" y="205">{d.figure}</text>
      <TradeOff d={d}/>
    </RailPlot>
    <p>{d.guide}</p>
    <div>
      {d.tray&&<button type="button" onClick={()=>change(3,d.flat?0:1)}>{d.flat?"Fold tray":"Show net"}</button>}
      {d.solid&&!d.flat&&<>
        <button type="button" onClick={()=>change(2,(values[2]+11)%12)}>Turn left</button>
        <button type="button" onClick={()=>change(2,(values[2]+1)%12)}>Turn right</button>
      </>}
      {d.trim&&<button type="button" onClick={()=>change(2,d.c===1?2:1)}>{d.c===1?"Raise price":"Restore price"}</button>}
      {d.profit&&<button type="button" onClick={()=>change(2,d.cap===4?12:4)}>{d.cap===4?"Lift cap":"Cap at 4"}</button>}
      {d.view===2&&<button type="button" onClick={()=>change(0,d.bestTick)}>{d.profit?"Go to maximum":"Go to optimum"}</button>}
      {d.profit&&<>
        <button type="button" onClick={()=>change(0,2)}>Lower endpoint</button>
        <button type="button" onClick={()=>change(0,d.cap)}>Upper endpoint</button>
      </>}
    </div>
    <Modes view={d.view} choose={n=>change(values.length-1,n)}/>
    {d.view>0&&<>
      <p><LessonFormula tex={d.formula}/></p>
      <p>Domain <LessonFormula tex={d.domain}/></p>
      <p>Each rail tick represents {reading(d.unit)}. The curve shows the displayed range.</p>
    </>}
    {d.view===2&&<>
      <p data-design-check>{d.report}</p>
      <p>{d.proof}</p>
      <p>Readings use up to four decimal places.</p>
    </>}
  </div>;
}
