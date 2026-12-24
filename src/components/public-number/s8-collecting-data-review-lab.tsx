import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {shotTrial,squads,type SampleReviewModel} from "@/lib/public-s8-collecting-data-review-tools";

export default function SampleReviewLab({model,values:v,change}:ActivityProps<SampleReviewModel>){
  if(model==="s8Squads"){
    const {near,far}=squads(v);
    return <div className={s.lab}>
      <svg viewBox="0 0 420 181" role="img" aria-label={v[0]+" regulars at 2 m, "+v[1]+" regulars at 4 m. Each row represents 100 shots."}>
        {v.map((regulars,j)=><g key={j} transform={"translate(8 "+(j*88+5)+")"}>
          <text x="8" y="19">{j?"Far · 4 m":"Near · 2 m"}</text>
          {Array.from({length:10},(_,i)=><g key={i} transform={"translate("+(i*40+4)+" 28)"}>
            <rect width="35" height="43" rx="4" className={i<regulars?s.line:s.axis}/>
            <text x="17" y="29" textAnchor="middle">{(i<regulars?8:4)-j}</text>
          </g>)}
        </g>)}
      </svg>
      <p>Each box gives one player’s score out of ten.</p>
      <table><caption>Two groups of ten</caption>
        <thead><tr><th>Distance</th><th>Regulars</th><th>Beginners</th><th>Scored</th></tr></thead>
        <tbody>{v.map((n,i)=><tr key={i}><th>{i?4:2} m</th><td>{n}</td><td>{10-n}</td><td>{i?far:near}</td></tr>)}</tbody>
      </table>
      <button type="button" onClick={()=>change(1,v[0])}>Match the near group</button>
    </div>;
  }
  const {rows}=shotTrial(v);
  return <div className={s.lab}>
    <svg viewBox={"0 0 424 "+(rows.length*54+46)} role="img" aria-label={"Baskets out of ten from 2 m and 4 m. "+rows.map(t=>"Player "+t.id+", "+t.near+" and "+t.far).join(". ")}>
      <text x="10" y="23">Player</text><text x="114" y="23">Near · 2 m</text><text x="278" y="23">Far · 4 m</text>
      {rows.map(({near,far,id},j)=><g key={id} transform={"translate(0 "+(36+54*j)+")"}>
        <text x="32" y="27">{id}</text>
        {[near,far].map((n,k)=><g key={k} transform={"translate("+(89+163*k)+" 0)"}>
          <rect x="0" y="5" width="110" height="29" className={s.grid}/>
          <rect x="0" y="5" width={n*11} height="29" fill={k?"var(--copper)":"var(--jade)"}/>
          <text x="122" y="27">{n}</text>
        </g>)}
      </g>)}
    </svg>
    {["All players","Near first","Far first"].map((label,i)=><button key={i} type="button" onClick={()=>change(1,i)} aria-pressed={v[1]===i}>{label}</button>)}
    <p>Each score is out of ten. Odd numbers start near. Even numbers start far.</p>
  </div>;
}
