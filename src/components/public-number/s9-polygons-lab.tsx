import type {ActivityProps} from "@/lib/public-activities";
import {walkTurns9,honey9,type Walk9Model} from "@/lib/public-s9-polygons-tools";
import type {Vertex} from "@/lib/public-polygons-tools";
import s from "./curve-plane.module.css";

export default function Walk9Lab({model,values:v,change}:ActivityProps<Walk9Model>){
  if(model==="s9Honey"){
    const {tiles,report,joins}=honey9(v);
    const map=([x,y]:Vertex)=>[198+x*59,166+y*59];
    return <div className={s.lab}>
      <svg viewBox="0 0 396 332" role="img" aria-label={tiles.length+" hexagons of side "+v[1]+" cm"+(v[2]?" with "+joins+" shared edges":"")}>
        {tiles.map((points,i)=><g key={i}>
          <polygon points={points.map(map).join(" ")} className={s.line}/>
          {!!v[2]&&points.map((p,j)=>{
            const q=points[(j+1)%6];
            const joined=tiles.slice(0,i).some(row=>row.some(([a,b],k)=>{
              const [c,d]=row[(k+1)%6];
              return Math.hypot(a-q[0],b-q[1],c-p[0],d-p[1])<1e-7;
            }));
            return joined?<path key={j} d={"M"+map(p)+"L"+map(q)} className={s.span}/>:null;
          })}
        </g>)}
      </svg>
      <button type="button" onClick={()=>change(0,(v[0]+1)%7)}>{v[0]===6?"Single tile":"Add neighbour"}</button>
      <button type="button" aria-pressed={!!v[2]} onClick={()=>change(2,1-v[2])}>Mark joins</button>
      <button type="button" aria-pressed={!!v[3]} onClick={()=>change(3,1-v[3])}>Count boundary</button>
      {!!v[2]&&<p>Shared edges · {joins}</p>}
      {!!v[3]&&<p>{report}</p>}
    </div>;
  }
  const {vertices,turns,done,report}=walkTurns9(v),n=v[0],j=Math.max(0,done-1);
  const pts=vertices.map(([x,y])=>[202+118*x,184+118*y]);
  const prev=pts[(j+n-1)%n],current=pts[j],next=pts[(j+1)%n];
  const [dx,dy]=[current[0]-prev[0],current[1]-prev[1]],k=42/Math.hypot(dx,dy);
  return <div className={s.lab}>
    <svg viewBox="0 0 404 366" role="img" aria-label={report+" · active vertex "+String.fromCharCode(65+j)}>
      <polygon points={pts.join(" ")} className={s.axis}/>
      <path d={"M"+prev+"L"+current} className={s.line}/>
      <path d={"M"+current+"l"+[k*dx,k*dy]} className={s.guide}/>
      {done>0&&<path d={"M"+current+"L"+next} className={s.span}/>}
      {pts.map(([x,y],i)=><g key={i}>
        <circle cx={x} cy={y} r="5" className={i<done?s.point:s.partner}/>
        <text x={x+20*Math.sin(2*Math.PI*i/n)} y={y-20*Math.cos(2*Math.PI*i/n)+5} textAnchor="middle">{String.fromCharCode(65+i)}</text>
      </g>)}
    </svg>
    <button type="button" onClick={()=>change(2,done===n?0:done+1)}>{done===n?"Restart walk":"Next turn"}</button>
    <button type="button" onClick={()=>change(2,n)}>Finish lap</button>
    <button type="button" aria-pressed={!!v[3]} onClick={()=>change(3,1-v[3])}>Show turns</button>
    <p>{report}</p>
    {done>0&&<p>Latest turn {Math.round(turns[j]*10)/10}°</p>}
    {!!v[3]&&<table>
      <caption>Angles in degrees, to 1 decimal place</caption>
      <thead><tr><th scope="col">Vertex</th><th scope="col">Interior</th><th scope="col">Turn</th></tr></thead>
      <tbody>{turns.map((a,i)=><tr key={i}><th scope="row">{String.fromCharCode(65+i)}</th><td>{(180-a).toFixed(1)}</td><td>{a.toFixed(1)}</td></tr>)}</tbody>
    </table>}
  </div>;
}
