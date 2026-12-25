import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import {Grid8,GridLine8,GridPoint8} from "./s8-plotting-graphs-lab";
import {names8,lineAt8,lineCard8,starts8,rates8,type LineProject8Model} from "@/lib/public-s8-straight-line-mix-up-tools";

export default function LineProject8Lab({model,values:v,change}:ActivityProps<LineProject8Model>){
  const [n,k,reveal]=v,{name,m,c}=lineCard8(n),sort=model==="s8LineSort",x=sort?1:k;
  const label="Card "+name+" · (−1, "+(c-m)+") and ("+x+", "+(m*x+c)+")",axes={sx:1,sy:2};
  return <div className={s.lab}>
    <p>{label}</p>
    <Grid8 {...axes} description={label}>
      <GridLine8 m={m} c={c} {...axes}/>
      <GridPoint8 {...axes} x={-1} y={c-m}/>
      <GridPoint8 {...axes} x={x} y={m*x+c} square/>
      {!sort&&reveal===1&&<GridPoint8 {...axes} x={0} y={c} small/>}
    </Grid8>
    {sort?<div>
      <div>{[...names8].map((letter,i)=><button type="button" key={letter} aria-label={"Card "+letter} aria-pressed={n===i+1} onClick={()=>change(0,i+1)}>{letter}</button>)}</div>
      <table>
        <caption>Gradient down · intercept across</caption>
        <thead><tr><th scope="col">m / c</th>{starts8.map(s=><th key={s} scope="col">{s}</th>)}</tr></thead>
        <tbody>{rates8.map((m,i)=><tr key={m}><th scope="row">{m}</th>
          {starts8.map((c,j)=>{
            const index=i*3+j+1,letter=reveal?names8[lineAt8(index)-1]:index===k?name:"";
            return <td key={c}><button type="button" aria-pressed={index===k} aria-label={"Cell "+index+", gradient "+m+", intercept "+c+(letter?", "+letter:"")} onClick={()=>change(1,index)}>{letter||"·"}</button></td>;
          })}
        </tr>)}</tbody>
      </table>
      <button type="button" aria-pressed={!!reveal} onClick={()=>change(2,1-reveal)}>Solved layout</button>
    </div>:<>
      {reveal===1&&<p>Crossing (0, {c})</p>}
      <button type="button" aria-pressed={!!reveal} onClick={()=>change(2,1-reveal)}>Mark crossing</button>
      <button type="button" onClick={()=>change(0,n%9+1)}>Next card</button>
    </>}
  </div>;
}
