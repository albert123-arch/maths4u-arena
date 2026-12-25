import type {ActivityProps} from "@/lib/public-activities";
import {travelRead9,type Travel9Model} from "@/lib/public-s9-travel-graphs-tools";
import {ReadingGraph} from "./reading-graph";
import s from "./curve-plane.module.css";
export default function Travel9Lab({values:v,change}:ActivityProps<Travel9Model>){
  const {data,time,report}=travelRead9(v);
  return <div className={s.lab}>
    <ReadingGraph data={data} time={time} guide={v[0]===6&&v[2]?[[0,-time*time],[10,20*time-time*time]]:undefined}/>
    {["Trail distance","Trail speed","Car","Shuttle","Runners","Walkers","Track test"].map((n,i)=><button type="button" key={i} aria-pressed={v[0]===i} onClick={()=>change(0,i)}>{n}</button>)}
    <div>{v[0]===6&&<button type="button" aria-pressed={!!v[2]} onClick={()=>change(2,1-v[2])}>Draw tangent</button>}
      <button type="button" aria-pressed={!!v[3]} onClick={()=>change(3,1-v[3])}>Read graph</button></div>
    {!!v[3]&&<p>{report}</p>}
  </div>;
}
