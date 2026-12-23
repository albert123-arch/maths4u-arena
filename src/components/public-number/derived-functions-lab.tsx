import type {ActivityProps} from "@/lib/public-activities";
import {clean,derivedGraph,polynomial,tray,type DerivedModel} from "@/lib/public-derived-functions-tools";
import {boxMesh,projectSolid} from "@/lib/public-solid-view";
import {TurnStage} from "./solid-turn";
import {CurvePlane,ticks,tracePath} from "./curve-plane";
import s from "./curve-plane.module.css";

function Tray({values:v,change}:ActivityProps<DerivedModel>){
  const [side,cut,turn,net]=v,{base}=tray(v),size=240*cut/side;
  const mesh=boxMesh(base,cut,base),view=projectSolid(mesh,turn,32);
  const label="Open tray, square base "+base+" cm, height "+cut+" cm";
  return <div className={s.lab}>
    <p>Sheet {side} cm × {side} cm · cut {cut} cm</p>
    {net?<svg viewBox="0 0 280 280" role="img" aria-label={label+". Net with four corner squares removed."}>
      <g transform="translate(20 20)" stroke="currentColor" fill="none">
        <rect width="240" height="240" strokeDasharray="4 4"/>
        <path d={'M'+size+' 0H'+(240-size)+'V'+size+'H240V'+(240-size)+'H'+(240-size)+'V240H'+size+'V'+(240-size)+'H0V'+size+'H'+size+'Z'} fill="var(--jade)" fillOpacity=".24" strokeWidth="2"/>
        <rect x={size} y={size} width={240-2*size} height={240-2*size} fill="var(--copper)" fillOpacity=".3" strokeDasharray="6 3"/>
      </g>
    </svg>:<TurnStage turn={turn} rotate={a=>change(2,a)} label={label}>
      {/* Remove the lid and draw the inner faces before the near walls. */}
      {[false,true].map(front=>mesh.faces.map((face,index)=>index!==0&&front===view.visible.some(f=>f.index===index)?
        <polygon key={index} points={face.map(i=>view.point(mesh.points[i])).join(" ")} fill={index===1?"var(--copper)":"var(--jade)"} fillOpacity={front?.84:.34} stroke="currentColor" strokeWidth="1.5"/>:null))}
    </TurnStage>}
    <p aria-live="polite">Base {base} cm × {base} cm · height {cut} cm</p>
    <button type="button" aria-pressed={!!net} onClick={()=>change(3,1-net)}>Show net</button>
  </div>;
}

export default function DerivedLab(props:ActivityProps<DerivedModel>){
  const {model,values:v,change}=props;
  if(model==="dfFold")return <Tray {...props}/>;
  const {at,slope,t,y:height,p,q,normal,meet,points,rule,gradient}=derivedGraph(model,v);
  const power=model==="dfPower",ball=model==="dfBall",turns=model==="dfTurns",lines=model==="dfTangent";
  const last=v.length-1,marked=turns&&!!v[last],derive=!turns&&!lines&&!!v[last];
  const f=derive?slope:at;
  const xs=ball?ticks(0,v[0]/5):power?ticks(-2,2,6):
    ticks(Math.min(-2,t-1,q?v[5]-1:0),Math.max(2,t+1,q?v[5]+1:0),8);
  const left=ball?0:xs[0],right=ball?v[0]/5:xs.at(-1)!;
  const heights=Array.from({length:41},(_,i)=>f(left+(right-left)*i/40));
  const ymax=Math.max(0,...heights,f(t)),ymin=Math.min(0,...heights,f(t)),pad=Math.max(1,(ymax-ymin)*0.08);
  const ys=ticks(ymin-pad,ymax+pad);
  const caption=ball?(derive?"Velocity (m/s)":"Height (m)"):(derive?"Derivative":"Curve");
  const title=caption+" · "+(derive?gradient:rule);
  const point="("+t+", "+clean(f(t))+")",eq=polynomial([p.m,p.b]);
  return <div className={s.lab}>
    <p>{title}</p>
    <CurvePlane xs={xs} ys={ys} horizontal={ball?"t":"x"} vertical={ball?derive?"v":"h":"y"} label={title+". At "+point+(derive?"":". Tangent at the trace")}>
      {({x,y,lo,hi})=><>
        <path className={s.line} d={tracePath(left,right,x,y,f)}/>
        {!derive&&<line className={s.other} x1={x(lo)} y1={y(p.m*lo+p.b)} x2={x(hi)} y2={y(p.m*hi+p.b)}/>}
        {derive&&<path className={s.guide} d={'M'+x(t)+' '+y(0)+'V'+y(f(t))}/>}
        {q&&<>
          <line x1={x(lo)} x2={x(hi)} y1={y(q.m*lo+q.b)} y2={y(q.m*hi+q.b)} className={s.guide}/>
          <circle className={s.dot} cx={x(v[5])} cy={y(at(v[5]))} r="6"/>
          {meet!==null&&<circle className={s.partner} cx={x(meet)} cy={y(p.m*meet+p.b)} r="6"/>}
        </>}
        {normal&&(p.m?<line className={s.guide} x1={x(lo)} x2={x(hi)} y1={y(height-(lo-t)/p.m)} y2={y(height-(hi-t)/p.m)}/>:
          <line className={s.guide} x1={x(t)} x2={x(t)} y1="26" y2="296"/>)}
        {marked&&points.map(r=><circle key={r.x} className={s.dot} cx={x(r.x)} cy={y(r.y)} r="6"/>)}
        <circle className={s.point} cx={x(t)} cy={y(f(t))} r="6"/>
      </>}
    </CurvePlane>
    <p aria-live="polite">Trace {point}{ball?" · time in seconds":""}</p>
    {lines?<>{["One tangent","Two tangents","Normal"].map((word,i)=><button type="button" key={word} aria-pressed={v[6]===i} onClick={()=>change(6,i)}>{word}</button>)}
      <p>First line y = {eq}{q?" · second y = "+polynomial([q.m,q.b]):""}</p>
      {normal&&<p>{p.m?"Normal through "+point+" · slope ≈ "+clean(-1/p.m):"Normal x = "+t}</p>}
    </>:<button type="button" aria-pressed={!!v[last]} onClick={()=>change(last,1-v[last])}>{turns?"Mark stationary points":ball?"Graph velocity":"Graph derivative"}</button>}
    {turns&&<>
      <table><caption>Gradient near the trace</caption>
        <thead><tr><th scope="col">x</th>{[-0.25,0,0.25].map(d=><th key={d} scope="col">{t+d}</th>)}</tr></thead>
        <tbody><tr><th scope="row">Slope</th>{[-0.25,0,0.25].map(d=><td key={d}>{clean(slope(t+d))}</td>)}</tr></tbody>
      </table>
      {marked&&<p>{gradient==="0"?"Horizontal throughout":points.map(r=>"("+clean(r.x)+", "+clean(r.y)+")").join(" · ")||"No stationary points"}</p>}
    </>}
  </div>;
}
