import type {ActivityProps} from "@/lib/public-activities";
import {countOrder,type AmCountOrderModel} from "@/lib/public-am-count-order-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof countOrder>;
const ink="var(--jade)",contrast="var(--copper)";

function Exchange({d}:{d:Data}){
  const step=370/d.n,x=(i:number)=>205+(i-(d.n-1)/2)*step;
  return <svg viewBox="0 0 410 255" role="img" aria-label={"Before "+d.before+". After "+d.after+". "+
    (d.ordered?"Positions recorded.":"Only members recorded.")}>
    <text x="205" y="23" textAnchor="middle">Before</text>
    <text x="205" y="244" textAnchor="middle">After</text>
    {[...d.before].map((c,i)=>{
      const j=d.after.indexOf(c),stroke=i===j?"currentColor":i===0?contrast:ink;
      return <g key={c} data-move={i+"-"+j}>
        <path d={"M"+x(i)+" 87C"+x(i)+" 124 "+x(j)+" 126 "+x(j)+" 163"}
          stroke={stroke} fill="none" strokeWidth="3" strokeDasharray={i===0?"6 3":undefined}/>
        {[x(i),x(j)].map((cx,l)=><g key={l}>
          <rect x={cx-26} y={34+l*133} width="52" height="51" rx="9" fill="none" stroke={stroke} strokeWidth="2.5"/>
          <text x={cx} y={66+l*133} textAnchor="middle">{c}</text>
        </g>)}
      </g>;
    })}
  </svg>;
}

function Records({d}:{d:Data}){
  const folded=d.roles&&!d.ordered;
  const lines=folded?[d.before]:d.lines;
  const columns=d.tree?d.n-1:folded?1:d.r;
  const per=lines.length/columns,w=396/columns;
  const title=d.tree?"Rows starting with "+d.starter:folded?"One membership list":"Different jobs for the same people";
  return <svg viewBox={"0 0 410 "+(66+per*45)} role="img" aria-label={title+". "+lines.join(", ")+'.'}>
    <text x="205" y="23" textAnchor="middle">{title}</text>
    {lines.map((row,i)=>{
      const col=Math.floor(i/per),x=7+w*(col+0.5),y=63+45*(i%per);
      const width=Math.min(w-9,160);
      return <g key={row} data-row={row}>
        <rect x={x-width/2} y={y-18} width={width} height="36" rx="8"
          stroke={col%2?contrast:ink} fill="none" strokeWidth="2"/>
        <text textAnchor="middle" x={x} y={y+6}>{row}</text>
      </g>;
    })}
  </svg>;
}

function Grid({d}:{d:Data}){
  const step=352/d.n,pos=(i:number)=>46+step*(i+0.5);
  const pair="A"+d.partner,mirror=d.partner+"A";
  return <svg viewBox="0 0 410 410" role="img" aria-label={"Pair grid, row then column. "+
    (d.ordered?pair+" and "+mirror+" occupy separate cells.":pair+" also represents "+mirror+".")}>
    {[...d.pool].map((letter,i)=><g key={letter}>
      <text x={pos(i)} y="29" textAnchor="middle">{letter}</text>
      <text x="20" y={pos(i)+6} textAnchor="middle">{letter}</text>
      {[...d.pool].map((other,j)=>{
        const id=letter+other,shown=d.pairs.includes(id);
        const hot=id===pair||id===mirror;
        return <g key={id} data-pair={shown?id:undefined} data-highlight={hot&&shown?"yes":undefined}>
          <rect x={pos(j)-step/2+2} y={pos(i)-step/2+2} width={step-4} height={step-4}
            rx="6" fill={hot?contrast:ink} fillOpacity={hot?0.2:shown?0.08:0}
            stroke={hot?contrast:"currentColor"} strokeWidth={hot?2:1} strokeOpacity={hot?1:0.24}/>
          <text x={pos(j)} y={pos(i)+6} textAnchor="middle">{shown?id:i===j?"×":"·"}</text>
        </g>;
      })}
    </g>)}
  </svg>;
}

function Groups({d}:{d:Data}){
  const w=374/(d.n+1),scale=88/Math.max(...d.sizes);
  const height=d.lists.length?211+Math.ceil(d.lists.length/2)*32:219;
  return <svg viewBox={"0 0 410 "+height} role="img"
    aria-label={"Group sizes from zero to "+d.n+". Counts "+d.sizes.join(", ")+". Selected size "+d.r+"."}>
    {d.sizes.map((v,i)=>{
      const x=18+w*(i+0.5),h=scale*v;
      return <g key={i} data-size={i} data-groups={v}>
        <rect x={x-w*0.35} width={w*0.7} y={119-h} height={h} rx="2"
          fill={i===d.r?contrast:ink} opacity={i===d.r?1:0.65}/>
        <text x={x} y={110-h} textAnchor="middle">{v}</text>
        <text x={x} y="143" textAnchor="middle">{i}</text>
      </g>;
    })}
    <path className={s.axis} d="M18 120H392"/>
    <text x="205" y="168" textAnchor="middle">Group size</text>
    {d.lists.length?[0,1].map(i=><text key={i} x={105+200*i} y="195" textAnchor="middle">
      {i===0||d.lists.length>1?"In   |   Out":""}</text>):
      <text x="205" y="200" textAnchor="middle">Too few available cards</text>}
    {d.lists.map(({team,out},i)=>{
      const x=105+200*(i%2),y=221+32*Math.floor(i/2);
      return <g key={team} data-team={team} data-out={out}>
        <rect x={x-96} y={y-18} width="192" height="29" rx="4" fill={ink} fillOpacity="0.08"/>
        <text x={x} y={y+3} textAnchor="middle">{team||"–"}{"  |  "}{out||"–"}</text>
      </g>;
    })}
  </svg>;
}

export default function AmCountOrderLab({model,values,change}:ActivityProps<AmCountOrderModel>){
  const d=countOrder(model,values),ruleIndex=d.roles?2:1;
  const cycle=(i:number,max:number)=>change(i,(values[i]+1)%max);
  const title=d.swap?d.ordered?"Record each position":"Record membership only":
    d.tree?"Fix the first card, then compare the second cards.":
    d.grid?"Read row first, column second. × means the same card twice.":
    d.teams?"Count groups by size, then check each list. A dash means no cards.":
    "Take "+d.r+" people from "+d.n+". Inspect one group below.";
  return <div className={s.lab}>
    <p>{title}</p>
    {d.swap?<Exchange d={d}/>:d.grid?<Grid d={d}/>:d.teams?<Groups d={d}/>:<Records d={d}/>}
    <div>
      {d.swap&&["Swap first two","Reverse row","Move first to end"].map((l,i)=>
        <button key={l} type="button" aria-pressed={d.j===i} onClick={()=>change(2,i)}>{l}</button>)}
      {d.tree&&<button type="button" onClick={()=>cycle(1,d.n)}>Next starter</button>}
      {d.grid&&<button type="button" onClick={()=>cycle(2,d.n-1)}>Next partner</button>}
      {!d.tree&&!d.teams&&<button type="button" onClick={()=>change(ruleIndex,Number(!d.ordered))}>
        {d.ordered?"Ignore order":"Record positions"}</button>}
      {d.teams&&<>
        {d.sizes.map((_,i)=><button type="button" key={i} aria-pressed={d.r===i}
          onClick={()=>change(1,i)}>Size {i}</button>)}
        <button type="button" disabled={d.r>d.n} onClick={()=>change(1,d.n-d.r)}>Use size left out</button>
      </>}
    </div>
    <div>{["Explore","Reason","Check count"].map((l,i)=><button type="button" key={l} aria-pressed={d.mode===i}
      onClick={()=>change(values.length-1,i)}>{l}</button>)}</div>
    {d.mode>0&&d.reason.map(tex=><p key={tex}><LessonFormula tex={tex}/></p>)}
    {d.mode===2&&<p data-records={d.total}>{d.report}</p>}
  </div>;
}
