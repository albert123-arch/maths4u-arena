import type {ActivityProps} from "@/lib/public-activities";
import {crossLines9,type Crossing9Model} from "@/lib/public-s9-solving-simultaneous-equations-graphically-tools";
import {CoordinateGrid} from "./coordinate-grid";
import s from "./curve-plane.module.css";

export default function Crossing9Lab({values:v,change}:ActivityProps<Crossing9Model>){
  const {lines,point,report}=crossLines9(v);
  const label="Solid "+lines[0].equation+" · dashed "+lines[1].equation;
  return <div className={s.lab}>
    <p>{label}</p>
    <CoordinateGrid points={[...lines.flatMap(l=>[l.first,l.second]),...(point?[point]:[])]} label={label}>{map=><>
      {lines.map((l,i)=>l.a||l.b?<polyline key={i} className={i?s.other:s.line} points={[map(l.along(-800)),map(l.along(800))].join(" ")}/>:null)}
      {point&&!!v[6]&&<>
        <polyline className={s.guide} points={[map([point[0],0]),map(point),map([0,point[1]])].join(" ")}/>
        <circle className={s.partner} cx={map(point)[0]} cy={map(point)[1]} r="7"/>
      </>}
    </>}</CoordinateGrid>
    <button type="button" aria-pressed={!!v[6]} onClick={()=>change(6,1-v[6])}>Mark crossing</button>
    <button type="button" aria-pressed={!!v[7]} onClick={()=>change(7,1-v[7])}>Check system</button>
    {!!v[7]&&<p>{report}</p>}
  </div>;
}
