import {connectedTrial,type AmConnectedRatesModel} from "@/lib/public-am-connected-rates-tools";
import type {ActivityProps} from "@/lib/public-activities";
import {decimal} from "@/lib/public-am-derived-function-tools";
import {surfaceMesh} from "@/lib/public-solid-mesh";
import {projectSolid,type Point3} from "@/lib/public-solid-view";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof connectedTrial>;
const rounded=(n:number)=>decimal(Number(n.toFixed(3)));
function Chain({d}:{d:Trial}){
  const input=d.input===null?"?":rounded(d.input),output=rounded(d.output);
  const rows=[
    ["dx/dt",!d.reverse||d.view===2?input:"?"],
    ["dy/dx",d.view>0?rounded(d.f):"?"],
    ["dy/dt",d.reverse||d.view===2?output:"?"]
  ];
  return <g data-chain>
    {rows.map(([name,value],i)=><g key={name}>
      <rect x="89" y={46+105*i} width="262" height="51" rx="9" fill={i===1?"var(--copper)":"var(--jade)"} fillOpacity=".14"/>
      <text x="143" y={78+105*i}>{name}</text>
      <text x="274" y={78+105*i}>{value}</text>
    </g>)}
    <text x="220" y="130">×</text>
    <text x="220" y="235">=</text>
    <path className={s.guide} d={d.reverse?"M370 281V72l-8 12m8-12l8 12":"M370 72V281l-8-12m8 12l8-12"}/>
  </g>;
}
function Boundary({d}:{d:Trial}){
  function shape(x:number,after:boolean){
    const width=d.i===2?18*(2*x+1):28*x,height=d.i===2?18*x:28*x;
    const style=after?s.other:s.line;
    return d.i<=2?<rect className={style} x={220-width/2} y={166-height/2} width={width} height={height}/>:
      <circle cx="220" cy="166" r={x*15} className={style}/>;
  }
  return <g data-boundary>
    {shape(d.x,false)}
    {shape(d.x+d.input!*.25,true)}
    {d.i>=3&&<path className={s.axis} d={"M220 166h"+15*d.x}/>}
    <text x="220" y="318">{d.i===2?"Length = "+(2*d.x+1)+" cm":"Solid now · dashed after 0.25 s"}</text>
  </g>;
}
function MovingSolid({d}:{d:Trial}){
  const x=d.x;
  const mesh=d.i===1?surfaceMesh("svBox",[x,x,x,0]):d.i===2?surfaceMesh("svSphere",[x,0]):
    d.i===3?surfaceMesh("svCylinder",[3,x]):surfaceMesh("svCone",[x/2,x]);
  if(d.i===4)mesh.points=mesh.points.map(([a,b,c])=>[a,-b,c]);
  const view=projectSolid(mesh,d.turn,24);
  const fraction=d.i===3?Math.hypot(3,x/2)/5:x/8;
  const start:Point3=d.i===1?[x/2,-x/2,x/2]:d.i===2?[0,0,0]:[0,-x/2,0];
  const end:Point3=d.i===1?[x/2,x/2,x/2]:d.i===2?[x,0,0]:[0,x/2,0];
  return <g data-solid={d.i} data-turn={d.turn}>
    <g transform={"translate(220 166) scale("+fraction+") translate(-260 -131)"}>
      {view.visible.map(({path,facing,index})=><polygon key={index} points={path}
        fill={mesh.accent.includes(index)?"var(--copper)":"var(--jade)"} fillOpacity={.24+.58*facing}
        stroke="currentColor" strokeLinejoin="round" strokeOpacity={d.i===1?1:.32} strokeWidth={d.i===1?2:1}/>)}
      <polyline points={view.point(start)+" "+view.point(end)} fill="none" stroke="currentColor" strokeWidth="4"/>
    </g>
    <text x="220" y="314">Turn {d.turn}° · {d.i===2?"radius":d.i===1?"edge":"height"} marked</text>
  </g>;
}
function Ladder({d}:{d:Trial}){
  const x=89+46*d.x,y=282-46*d.value;
  const dir=Math.sign(d.input!);
  return <g data-ladder>
    <path d="M89 39V282H380M89 265H106V282" className={s.axis}/>
    <path d={"M89 "+y+"L"+x+" 282"} className={s.line} style={{strokeWidth:6}}/>
    <circle cx="89" cy={y} r="6" className={s.point}/>
    <circle cx={x} cy="282" r="6" className={s.point}/>
    {dir!==0&&<g className={s.axis} data-directions>
      <path d={"M"+(x-25*dir)+" 305h"+50*dir+"l"+(-9*dir)+" -6m"+9*dir+" 6l"+(-9*dir)+" 6"}/>
      <path d={"M60 "+(y-20*dir)+"v"+40*dir+"l-6 "+(-9*dir)+"m6 "+9*dir+"l6 "+(-9*dir)}/>
    </g>}
    <text x="286" y="70">y = {rounded(d.value)} m</text>
    <text x="286" y="101">x = {d.x} m</text>
  </g>;
}

export default function AmConnectedRatesLab({model,values:v,change}:ActivityProps<AmConnectedRatesModel>){
  const d=connectedTrial(model,v);
  const rateIndex=d.ladder?1:2;
  return <div className={s.lab}>
    <p><LessonFormula tex={d.expression}/></p>
    <p>{d.given}</p>
    <RailPlot title={d.title} desc={d.title+" · "+d.caption+" · "+d.given+" · "+(d.view===2?d.report:d.guide)}
      lo={1} hi={d.hi} probe={d.k} move={k=>change(0,k)} caption={d.caption}>
      {d.abstract?<Chain d={d}/>:d.solid?<MovingSolid d={d}/>:d.plane?<Boundary d={d}/>:<Ladder d={d}/>}
    </RailPlot>
    <p>{d.guide}</p>
    <div>
      {d.solid&&<>
        <button type="button" onClick={()=>change(3,(v[3]+11)%12)}>Turn left</button>
        <button type="button" onClick={()=>change(3,(v[3]+1)%12)}>Turn right</button>
      </>}
      {d.ladder?<button type="button" onClick={()=>change(0,d.k===6?8:6)}>{d.k===6?"Try 4 m":"Try 3 m"}</button>:
        <button type="button" onClick={()=>change(1,d.i%d.count+1)}>{d.solid?"Next solid":d.plane?"Next measure":"Next function"}</button>}
      <button type="button" onClick={()=>change(rateIndex,v[rateIndex]?-v[rateIndex]:1)}>
        {v[rateIndex]?"Reverse rate":"Set positive rate"}
      </button>
    </div>
    <Modes view={d.view} choose={n=>change(v.length-1,n)}/>
    {d.view>0&&<>
      <p><LessonFormula tex={d.derivative}/></p>
      <p><LessonFormula tex={d.chain}/></p>
    </>}
    {d.view===2&&<>
      <p data-connected-check>{d.report}</p>
      <p>Diagrams use up to three decimal places. Checks use up to eight.</p>
    </>}
  </div>;
}
