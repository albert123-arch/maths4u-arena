import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {type SolidViews8Model,cutBox,building,elevation,hiddenConfig} from "@/lib/public-s8-3d-shapes-tools";
import {viewNames} from "@/lib/public-s7-three-dimensional-shapes-tools";
import ThreeDimensionalLab from "./s7-three-dimensional-shapes-lab";
import {SolidTurn} from "./solid-turn";

function ScaleDrawing({v}:{v:number[]}){
  const data=elevation(v);
  if(!data)return null;
  const {width:w,height:h,eaves,ridge,shape}=data;
  const scale=Math.min(336/w,158/h,54),wall=v[2]/v[4];
  const format=(n:number)=>Number(n.toFixed(3));
  const title=viewNames[v[6]]+" · "+format(w)+" by "+format(h)+" cm";
  return <svg viewBox="0 0 432 228" role="img" aria-label={title+", "+shape+(eaves?", eaves shown":"")+(ridge?", ridge shown":"")}>
    <text x="216" y="22" textAnchor="middle">{title}</text>
    <g transform={"translate("+(216-w*scale/2)+" "+(114-h*scale/2)+") scale("+scale+")"}>
      {Array.from({length:Math.floor(w)+1},(_,i)=><path vectorEffect="non-scaling-stroke" key={"x"+i} className={s.grid} d={"M"+i+" 0V"+h}/>)}
      {Array.from({length:Math.floor(h)+1},(_,i)=><path vectorEffect="non-scaling-stroke" key={"y"+i} className={s.grid} d={"M0 "+(h-i)+"H"+w}/>)}
      {v[6]===1&&v[3]>0?<polygon className={s.line} vectorEffect="non-scaling-stroke" points={[[0,h],[w,h],[w,h-wall],[w/2,0],[0,h-wall]].map(p=>p.join(",")).join(" ")}/>:
        <rect width={w} height={h} className={s.line} vectorEffect="non-scaling-stroke"/>}
      {eaves&&<path className={s.span} vectorEffect="non-scaling-stroke" d={"M0 "+(h-wall)+"H"+w}/>}
      {ridge&&<path className={s.span} vectorEffect="non-scaling-stroke" d={"M"+w/2+" 0V"+h}/>}
    </g>
    <text x="216" y="220" textAnchor="middle">Grid · 1 cm represents {v[4]} m</text>
  </svg>;
}

export default function SolidViews8Lab({model,values:v,change}:ActivityProps<SolidViews8Model>){
  const [w,d,h,r,,turn,view]=v;
  if(model==="s8HiddenTower")return <ThreeDimensionalLab model="s7BlockViews" values={hiddenConfig(v)}
    change={(i,value)=>{if(i===6||i===7)change(i-5,value);}}/>;
  if(model==="s8CutCorner"){
    const mesh=cutBox(w);
    return <div className={s.lab}>
      <SolidTurn mesh={mesh} turn={d} tilt={h} rotate={a=>change(1,a)} accent={w?6:0}
        label={w?"Cube with one triangular cut face":"Cube before the cut"}
        overlay={({point})=>r===1?mesh.points.map((p,i)=>{
          const [x,y]=point(p).split(",");
          return <circle key={i} cx={x} cy={y} className={i>=7?s.point:s.dot} r="5"/>;
        }):null}/>
      <button type="button" onClick={()=>change(0,w?0:9)}>{w?"Restore cube":"Cut the corner"}</button>
      <button type="button" aria-pressed={!!r} onClick={()=>change(3,1-r)}>Mark vertices</button>
    </div>;
  }
  const label="Width "+w+" m, depth "+d+" m, walls "+h+" m, roof rise "+r+" m";
  return <div className={s.lab}>
    {h+r>0?<>
      <SolidTurn mesh={building(v)} turn={turn} rotate={a=>change(5,a)} label={label} accent={r?0:2}/>
      <p>Fixed views use the original front.</p>
      {viewNames.slice(1).map((x,i)=><button key={x} type="button" onClick={()=>change(6,i+1)} aria-pressed={view===i+1}>{x}</button>)}
      <ScaleDrawing v={v}/>
    </>:<>
      <svg viewBox="0 0 400 60" role="img" aria-label="Flat base with no height">
        <path d="M80 30H320" className={s.line}/>
      </svg>
      <button type="button" onClick={()=>change(3,3)}>Add a roof</button>
    </>}
  </div>;
}
