import type {ActivityProps} from "@/lib/public-activities";
import {directions,follow,routeLayers,type FourStepsModel} from "@/lib/public-s7-four-steps-tools";
import s from "./curve-plane.module.css";

const X=(x:number)=>184+28*x,Y=(y:number)=>166-28*y;
export default function FourStepsLab({model,values:v,change}:ActivityProps<FourStepsModel>){
  const walk=model==="s7GridWalk",n=walk?v[4]:v[0],path=walk?follow(v.slice(0,n)):[[0,0]],
    [x,y]=walk?path[path.length-1]:v.slice(1,3),points=walk||!v[3]?[]:Array.from(routeLayers(n).keys());
  return <div className={s.lab}>
    <svg viewBox="0 0 364 352" role="img" aria-label={walk?"Positions "+path.map(p=>"("+p.join(", ")+")").join(" then "):"Target ("+x+", "+y+"). "+n+" steps. "+(v[3]?points.length+" endpoints marked":"Answers hidden")}>
      {Array.from({length:11},(_,i)=>i-5).map(i=><g key={i}>
        <path d={"M44 "+Y(i)+"H324M"+X(i)+" 26V306"} className={i?s.grid:s.axis}/>
        <text x={X(i)} y="334" textAnchor="middle">{i}</text>
        <text x="31" y={Y(i)+6} textAnchor="end">{i}</text>
      </g>)}
      <text x="338" y="172">x</text><text x="180" y="18">y</text>
      {points.map(p=>{const [u,w]=p.split(",").map(Number);return <circle key={p} cx={X(u)} cy={Y(w)} r="6" className={s.partner}/>;})}
      {walk&&path.slice(1).map((_,i)=>{
        const [a,b]=path[i];
        return <g key={i} transform={"translate("+X(a)+" "+Y(b)+") rotate("+(-90*(v[i]-1))+")"}>
          <path d="M0 0H28M10 -5L17 0L10 5" className={i===n-1?s.span:s.line}/>
        </g>;
      })}
      <circle cx={184} cy={166} r="3" fill="currentColor"/>
      <circle cx={X(x)} cy={Y(y)} r="10" className={s.span}/>
    </svg>
    {walk?<><p>Tap a move to change its direction.</p>
      {v.slice(0,4).map((d,i)=><button key={i} type="button" onClick={()=>change(i,d%4+1)}>{i+1+" · "+directions[d-1]}</button>)}
      <div><button type="button" onClick={()=>change(4,0)}>Back to start</button>
        <button type="button" disabled={n===4} onClick={()=>change(4,n+1)}>Show next move</button></div>
      <table><caption>Position after each move</caption><tbody>
        {["Step","x","y"].map((label,i)=><tr key={label}><th scope="row">{label}</th>
          {path.map((p,j)=><td key={j}>{i?p[i-1]:j}</td>)}</tr>)}
      </tbody></table></>:<>
        <p>Target ({x}, {y}) · {n} steps</p>
        <button type="button" onClick={()=>change(3,1-v[3])}>{v[3]?"Hide finishes":"Reveal finishes"}</button>
        <button type="button" disabled={n>=5} onClick={()=>change(0,n+1)}>One more step</button>
      </>}
  </div>;
}
