import type {ActivityProps} from "@/lib/public-activities";
import {diffTable9,frameTiles9,patternBox9,type Patterns9Model} from "@/lib/public-s9-non-linear-sequences-tools";
import {shiftedFace9} from "@/lib/public-s9-formulae-tools";
import {TurnStage} from "./solid-turn";
import s from "./curve-plane.module.css";

export default function Patterns9Lab({model,values:v,change}:ActivityProps<Patterns9Model>){
  const last=v.length-1,show=!!v[last],n=v[0];
  const check=<button type="button" aria-pressed={show} onClick={()=>change(last,1-v[last])}>Check count</button>;
  if(model==="s9CountLayers"){
    const {width,cells,mesh,scale,report}=patternBox9(v);
    return <div className={s.lab}>
      <TurnStage turn={v[4]} rotate={t=>change(4,t)} label={"Cuboid "+width+" wide, "+n+" deep and "+v[1]+" layers high"}>
        {cells.map(({i,centre,extra})=><g key={i}>
          {shiftedFace9(mesh,centre,v[4],scale).map((p,j)=><polygon key={j} points={p} stroke="var(--page)" strokeWidth="1.2" fill={extra?"var(--copper)":"var(--jade)"} style={{filter:"brightness("+(1-j*.15)+")"}}/>)}
        </g>)}
      </TurnStage>
      <p>Base {width} × {n} · {v[1]} layers</p>
      <button type="button" onClick={()=>change(3,v[3]?0:40)}>{v[3]?"Join blocks":"Separate blocks"}</button>
      {check}{show&&<p>{report}</p>}
    </div>;
  }
  if(model==="s9SquareExtras"){
    const {rows,columns,fixed,report}=frameTiles9(v);
    const w=columns+(fixed?2:0),h=Math.max(rows,fixed),a=Math.min(46,320/w,225/h);
    return <div className={s.lab}>
      <svg viewBox="0 0 360 245" role="img" aria-label={n+" by "+n+" square with "+["","an outer row and column","two extra columns","four extra tiles"][v[1]]}>
        {Array.from({length:rows*columns+fixed},(_,i)=>{
          const x=i>=rows*columns?n+1:i%columns,y=i>=rows*columns?i-rows*columns:Math.floor(i/columns);
          const extra=x>=n||y>=n;
          return <rect key={i} x={180+a*(x-w/2)} y={122+a*(y-h/2)} width={a-1} height={a-1} fill={v[2]&&extra?"var(--copper)":"var(--jade)"}/>;
        })}
      </svg>
      <button type="button" aria-pressed={!!v[2]} onClick={()=>change(2,1-v[2])}>Mark extras</button>
      {check}{show&&<p>{report}</p>}
    </div>;
  }
  const {terms,first,second,answer}=diffTable9(v);
  const term=(k:number,x:string)=>k===0?"":(k<0?" − ":" + ")+Math.abs(k)+x;
  return <div className={s.lab}>
    <p>Rule · {v[2]} × n{["","","²","³"][v[1]]}{term(v[3],"n")}{term(v[4],"")}</p>
    <svg viewBox="0 0 360 221" role="img" aria-label={"Terms "+terms.join(", ")+(v[5]?". First changes "+first.join(", "):"")+(v[5]===2?". Second changes "+second.join(", "):"")}>
      {[terms,first,second].map((xs,j)=>j<=v[5]&&<g key={j} transform={"translate("+(35+29*j)+" "+(46+j*69)+")"}>
        {xs.map((x,i)=><g key={i} transform={"translate("+58*i+" 0)"}>
          {j===0&&<text x="0" y="-25" textAnchor="middle">{i+1}</text>}
          {j>0&&<path d="M-29 -50L0 -23L29 -50" className={s.guide}/>}
          <text textAnchor="middle" style={{fontSize:Math.abs(x)>999?15:17}} y="5">{x}</text>
        </g>)}
      </g>)}
    </svg>
    <button type="button" onClick={()=>change(5,(v[5]+1)%3)}>{["First differences","Second differences","Hide differences"][v[5]]}</button>
    <button type="button" aria-pressed={show} onClick={()=>change(6,1-v[6])}>Test position</button>
    {show&&<p>Term {n} = {answer}</p>}
  </div>;
}
