import type {ActivityProps} from "@/lib/public-activities";
import {trails,type MoleGooseModel} from "@/lib/public-s7-mole-and-goose-tools";
import s from "./curve-plane.module.css";

function Traveller({goose}:{goose:boolean}){
  return goose?<g fill="var(--page)" stroke="currentColor" strokeWidth="1.7">
    <path d="M-18 -12Q-6 -7 2 -12Q6 -15 6 -24Q6 -33 14 -30Q20 -27 15 -21Q11 -19 12 -11Q10 2 -9 -3Z"/>
    <path fill="var(--copper)" d="M17 -27l8 3 -9 2Z"/>
    <circle cx="13" cy="-27" r="1.3" fill="currentColor"/>
    <path d="M-10 -10Q-4 -3 4 -10" fill="none"/>
  </g>:<g stroke="currentColor" strokeWidth="1.6">
    <path fill="var(--jade)" d="M-18 -3Q-17 -20 -4 -21Q5 -21 18 -9L9 -3Z"/>
    <circle cx="5" cy="-14" r="2" fill="var(--page)"/>
    <circle cx="17" cy="-9" r="3" fill="var(--copper)"/>
    <path d="M-9 -5q6 -8 9 0l-2 4 -3 -2 -3 2Z" fill="var(--page)"/>
  </g>;
}
export default function MoleGooseLab({model,values:v,change}:ActivityProps<MoleGooseModel>){
  const {mole,goose,both}=trails(v),round=v[4],show=v[5],same=model==="s7SameRound";
  const m=mole[round-1],g=goose[round-1],x=(n:number)=>35+n*324/Math.max(16,m,g);
  return <div className={s.lab}>
    <p>Round {round} · Mole {m} · Goose {g}</p>
    <svg viewBox="0 0 398 209" role="img" aria-label={"Mole "+mole.join(", ")+". Goose "+goose.join(", ")+(show&&!same?". Common marks so far "+(both.join(", ")||"none"):"")}>
      {!same&&!!show&&both.map(n=><path key={n} d={"M"+x(n)+" 60v99"} className={s.other}/>)}
      {[mole,goose].map((list,j)=><g key={j} transform={"translate(0 "+(60+99*j)+")"}>
        <path d="M35 0H361" className={s.axis}/>
        {list.map((value,i)=><circle key={value} cx={x(value)} r={i===round-1?7:3.5} fill={j?"var(--copper)":"var(--jade)"} stroke="currentColor"/>)}
        <g transform={"translate("+x(list[round-1])+" -6)"}><Traveller goose={!!j}/></g>
        <text x="16" y="6" textAnchor="middle">{j?"G":"M"}</text>
        <text x={x(list[round-1])} y="29" textAnchor="middle">{list[round-1]}</text>
      </g>)}
      {same&&!!show&&<path d={"M"+x(m)+" 97v12m0 -6H"+x(g)+"m0 -6v12"} className={s.span}/>}
    </svg>
    <p>{same?(show?"Gap now · "+Math.abs(m-g):"Compare the two end marks."):show?"Shared so far · "+(both.join(", ")||"none"):"Compare all the visited marks."}</p>
    <button type="button" onClick={()=>change(4,1)}>Start again</button>
    <button type="button" disabled={round===24} onClick={()=>change(4,round+1)}>Next round</button>
    <button type="button" onClick={()=>change(5,1-show)}>{show?"Hide comparison":same?"Show gap":"Link visits"}</button>
    <details><summary>Table of visits</summary>
      <table><caption>Position in each round</caption><thead><tr><th>Round</th><th>Mole</th><th>Goose</th></tr></thead>
        <tbody>{mole.map((p,i)=><tr key={i}><th scope="row">{i+1}</th><td>{p}</td><td>{goose[i]}</td></tr>)}</tbody></table>
    </details>
  </div>;
}
