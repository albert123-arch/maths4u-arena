import type {ActivityProps} from "@/lib/public-activities";
import {routeKey,spaceCheck,type FloorPlansModel} from "@/lib/public-s7-maps-and-plans-tools";
import s from "./curve-plane.module.css";

export default function FloorPlansLab({model,values:v,change}:ActivityProps<FloorPlansModel>){
  const [x,y,m,show,n,r]=v;
  if(model==="s7RouteKey"){
    const {cm,metres,km,den}=routeKey(v);
    const step=Math.min(240/x,158/Math.max(.1,y)),dx=x*step,dy=y*step;
    const leg=(a:number)=>show?Math.round(a*10)*m/10+" m":a+" cm";
    return <div className={s.lab}>
      <p>1 cm represents {m} m · scale 1:{den}</p>
      <svg viewBox="0 0 360 260" role="img" aria-label={"Route east "+x+" cm then north "+y+" cm. One centimetre represents "+m+" metres."}>
        <path d="M314 74V24l-7 12m7 -12 7 12" className={s.axis}/>
        <text x="314" y="96" textAnchor="middle">N</text>
        <path d={"M30 196h"+dx} className={s.line}/>
        {y>0&&<path d={"M"+(30+dx)+" 196v"+(-dy)} className={s.other}/>}
        <circle cx="30" cy="196" r="5" className={s.partner}/>
        <circle cx={30+dx} cy="196" r="5" className={s.point}/>
        {y>0&&<circle cx={30+dx} cy={196-dy} r="5" className={s.partner}/>}
        <text x="7" y="202">A</text><text x={41+dx} y="209">B</text>
        {y>0&&<text x={41+dx} y={Math.max(50,183-dy)}>C</text>}
        <text x="180" y="241" textAnchor="middle">AB · {leg(x)}</text>
        {y>0&&<text x="10" y="23">BC · {leg(y)}</text>}
      </svg>
      <p>Route · {cm} cm {show?"→ "+metres+" m = "+km+" km":""}</p>
      <button type="button" onClick={()=>change(3,1-show)}>{show?"Map labels":"Ground labels"}</button>
      <button type="button" onClick={()=>change(1,0)}>East only</button>
    </div>;
  }
  const item=spaceCheck(v),k=Math.min(305/Math.max(x,item.width),210/Math.max(y,item.depth));
  return <div className={s.lab}>
    <p>Plan 1:{n} · {r?"Turned":"Original"} · {item.fits?"Fits":"Outside room"}</p>
    <svg viewBox="0 0 360 249" role="img" aria-label={"Room "+x+" by "+y+" cm. Item "+item.width+" by "+item.depth+" cm."}>
      <g transform="translate(24 20)">
        <rect width={x*k} height={y*k} fill="var(--jade)" opacity=".1"/>
        <rect width={item.width*k} height={item.depth*k} className={s.span} style={{fill:"var(--copper)",fillOpacity:.2}}/>
        <rect width={x*k} height={y*k} className={s.guide}/>
      </g>
    </svg>
    <table><caption>Widths × depths in cm</caption><thead><tr><th>Object</th><th>Real</th><th>Plan</th></tr></thead>
      <tbody><tr><th scope="row">Room</th><td>{x} × {y}</td><td>{item.plan[0]} × {item.plan[1]}</td></tr>
        <tr><th scope="row">Item</th><td>{item.width} × {item.depth}</td><td>{item.plan[2]} × {item.plan[3]}</td></tr></tbody>
    </table>
    <p>Gaps in cm · {item.dx} across · {item.dy} down</p>
    <p>A negative gap shows an overhang.</p>
    <button type="button" onClick={()=>change(5,1-r)}>{r?"Turn back":"Turn item"}</button>
    <button type="button" onClick={()=>change(4,n===50?100:50)}>{n===50?"Use 1:100":"Use 1:50"}</button>
  </div>;
}
