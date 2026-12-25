import type {ActivityProps} from "@/lib/public-activities";
import {contexts9,fanGraphs9,readings9,type RealGraphs9Model} from "@/lib/public-s9-graphs-in-real-life-contexts-tools";
import {ReadingGraph} from "./reading-graph";
import s from "./curve-plane.module.css";
export default function RealGraphs9Lab({model,values:v,change}:ActivityProps<RealGraphs9Model>){
  if(model==="s9Cooling"){
    const {rpm,temp,report}=fanGraphs9(v);
    return <div className={s.lab}>
      <ReadingGraph data={rpm} time={v[0]}/>
      <button type="button" aria-pressed={!!v[3]} onClick={()=>change(3,1-v[3])}>Cooling models</button>
      <button type="button" aria-pressed={!!v[4]} onClick={()=>change(4,1-v[4])}>Read values</button>
      {!!v[3]&&<><p>Reference predictions for the original programme. Only the endpoints are known.</p>
        <ReadingGraph data={temp} time={v[0]}/></>}
      {!!v[4]&&<p>{v[3]?report:readings9(rpm,v[0])+" rev/min"}</p>}
    </div>;
  }
  const data=contexts9[v[0]],time=data.max*v[1]/60;
  return <div className={s.lab}>
    <ReadingGraph data={data} time={time}/>
    {["Hire","Equipment","Pool","Columns","Exchange"].map((name,i)=><button type="button" key={i} aria-pressed={v[0]===i} onClick={()=>change(0,i)}>{name}</button>)}
    <div><button type="button" aria-pressed={!!v[2]} onClick={()=>change(2,1-v[2])}>Read both axes</button></div>
    {!!v[2]&&<p>{data.x} {Number(time.toFixed(2))} · {readings9(data,time)}</p>}
  </div>;
}
