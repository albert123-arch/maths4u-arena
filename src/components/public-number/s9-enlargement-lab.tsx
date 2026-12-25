import type {ActivityProps} from "@/lib/public-activities";
import {rays9,recoverCentre9,type EnlargeFrom9Model} from "@/lib/public-s9-enlargement-tools";
import {enlarge,showPoint,type Point} from "@/lib/public-simple-plane-transformations-tools";
import {CoordinateGrid} from "./coordinate-grid";
import s from "./curve-plane.module.css";

export default function EnlargeFrom9Lab({model,values:v,change}:ActivityProps<EnlargeFrom9Model>){
  const find=model==="s9TestCentre",search=find?recoverCentre9(v):null,r=search??rays9(v);
  const {start,image,centre,factor}=r,trial=search?.trial;
  const lines=find?4:6,check=lines+1,visible=find||!!v[check];
  const extent=[...start,...image,centre,...(trial&&v[check]?trial:[])];
  const list=(ps:Point[])=>ps.map(showPoint).join(" ");
  return <div className={s.lab}>
    <p>{find?"Trial centre":"Centre"} {showPoint(centre)} · factor {factor}</p>
    <CoordinateGrid points={extent} label={"Starting vertices "+list(start)+(visible?". Image "+list(image):"")+". Centre "+showPoint(centre)}>
      {map=><>
        {!!v[lines]&&start.map((p,i)=>{
          const u=find?p:centre,t=image[i];
          const x:Point=find?enlarge(t,u,-12):u,y:Point=find?enlarge(t,u,12):t;
          return <path key={i} d={"M"+map(x)+"L"+map(y)} className={s.guide}/>;
        })}
        {start.length>1&&<polygon points={start.map(map).join(" ")} className={s.line}/>}
        {visible&&image.length>1&&<polygon points={image.map(map).join(" ")} className={s.other}/>}
        {trial&&!!v[check]&&<polygon points={trial.map(map).join(" ")} stroke="currentColor" strokeDasharray="2 4" strokeWidth="3" fill="none"/>}
        {!find&&!!v[lines]&&Array.from({length:factor-1},(_,i)=>{
          const [x,y]=map(enlarge(start[0],centre,i+1));
          return <circle key={i} cx={x} cy={y} r="4" className={s.dot}/>;
        })}
        {start.map((p,i)=><circle key={i} cx={map(p)[0]} cy={map(p)[1]} r={i?4:6} className={s.partner}/>)}
        {visible&&image.map((p,i)=><circle key={i} cx={map(p)[0]} cy={map(p)[1]} r={i?4:6} className={s.point}/>)}
        <circle cx={map(centre)[0]} cy={map(centre)[1]} r="9" className={s.axis}/>
      </>}
    </CoordinateGrid>
    <button type="button" aria-pressed={!!v[lines]} onClick={()=>change(lines,1-v[lines])}>{find?"Extend joins":"Construction rays"}</button>
    <button type="button" aria-pressed={!!v[check]} onClick={()=>change(check,1-v[check])}>{find?"Compare trial":"Show image"}</button>
    {find&&<button type="button" onClick={()=>change(0,v[0]%6+1)}>Next drawing</button>}
    <p>Original · {list(start)}</p>
    {visible&&<p>Image · {list(image)}</p>}
    {search&&!!v[check]&&<p>Trial · {search.hits} of {r.start.length} vertices match</p>}
  </div>;
}
