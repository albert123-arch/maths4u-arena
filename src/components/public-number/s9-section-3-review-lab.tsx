import type {ActivityProps} from "@/lib/public-activities";
import {priceReview9,type SectionThree9Model} from "@/lib/public-s9-section-3-review-tools";
import {ReadingGraph} from "./reading-graph";
import s from "./curve-plane.module.css";

export default function SectionThree9Lab({values:v,change}:ActivityProps<SectionThree9Model>){
  const {report,values,graph}=priceReview9(v);
  return <div className={s.lab}>
    <ReadingGraph data={graph} time={v[1]}/>
    <table>
      <caption>Recorded values in thousands of dollars</caption>
      <thead><tr><th scope="col">Year</th>{values.map((_,i)=><th scope="col" key={i}>{i}</th>)}</tr></thead>
      <tbody><tr><th scope="row">Price</th>{values.map((n,i)=><td key={i}>{n}</td>)}</tr></tbody>
    </table>
    <p>Year {v[0]} to year {v[1]}</p>
    <button type="button" aria-pressed={!!v[4]} onClick={()=>change(4,1-v[4])}>Check change</button>
    {!!v[4]&&<p>{report}</p>}
  </div>;
}
