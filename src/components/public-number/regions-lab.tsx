import type {ActivityProps} from "@/lib/public-activities";
import {boundary,chooseRule,lattice,regions,ruleText,unwanted,type Point,type RegionsModel} from "@/lib/public-regions-tools";
import s from "./regions-lab.module.css";

const X=(x:number)=>254+34*x,Y=(y:number)=>248-34*y;
const coords=(list:Point[])=>list.map(([x,y])=>X(x)+","+Y(y)).join(" ");
const ticks=Array.from({length:13},(_,i)=>i-6);
export default function RegionsLab({model,values,change}:ActivityProps<RegionsModel>){
  const [i,x,y,k,mode]=values;
  const dots=model==="rgDots",layer=model==="rgLayer",single=!dots&&!layer;
  const rules=single?[chooseRule(values)]:regions[i-1].slice(0,dots?3:k);
  const points=dots&&k?lattice(i).filter(p=>!mode||p[0]===x):[];
  const toggle=(n:number,off:string,on:string)=><button type="button" aria-pressed={!!values[n]} onClick={()=>change(n,1-values[n])}>{values[n]?on:off}</button>;
  const description=rules.map(r=>(r[4]?"Solid":"Dashed")+" line through "+boundary(r).map(p=>"("+p.join(", ")+")").join(" and ")+
    ", shaded "+(r[1]?((r[1]>0)===!!r[3]?"below":"above"):r[3]?"left":"right")).join(". ");
  return <div className={s.lab}>
    <p>{model==="rgRead"?"Find the inequality":rules.map(ruleText).join("   ·   ")}</p>
    <svg viewBox="0 0 510 496" role="img" aria-label={description+". Unwanted sides shaded. Trial ("+x+", "+y+")."+(points.length?" Marked "+points.length+" points.":"")}>
      {rules.map((r,j)=><polygon key={j} className={s.shade} points={coords(unwanted(r))}/>)}
      {ticks.map(v=><g key={v}>
        <path className={v?s.grid:s.axis} d={"M"+X(v)+" 44V452M50 "+Y(v)+"H458"}/>
        {v%2===0&&<><text x={X(v)} y="483">{v}</text><text x="23" y={Y(v)+7}>{v}</text></>}
      </g>)}
      <text x="485" y="256">x</text><text x="254" y="29">y</text>
      {rules.map((r,j)=><polyline key={j} className={s.edge} strokeDasharray={r[4]?undefined:"12 9"} points={coords(boundary(r))}/>)}
      {points.map(([a,b])=><circle key={a+","+b} className={s.dot} cx={X(a)} cy={Y(b)} r="6"/>)}
      <circle className={s.ring} cx={X(x)} cy={Y(y)} r="11"/>
    </svg>
    <p>Shaded · excluded &nbsp; Ring · ({x}, {y})</p>
    {single?<>{toggle(3,"Make solid","Make dashed")}{toggle(4,"Switch side","Restore side")}</>:layer?<>
      <button type="button" disabled={k===1} onClick={()=>change(3,k-1)}>Remove last</button>
      <button type="button" disabled={k===3} onClick={()=>change(3,k+1)}>Add condition</button>
    </>:<>{toggle(3,"Mark points","Hide points")}{toggle(4,"One column","All columns")}</>}
    <div>
      <button type="button" disabled={x===-5} onClick={()=>change(1,x-1)}>x − 1</button>
      <button type="button" disabled={x===5} onClick={()=>change(1,x+1)}>x + 1</button>
      <button type="button" disabled={y===-5} onClick={()=>change(2,y-1)}>y − 1</button>
      <button type="button" disabled={y===5} onClick={()=>change(2,y+1)}>y + 1</button>
    </div>
  </div>;
}
