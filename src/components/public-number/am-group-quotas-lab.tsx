import type {ActivityProps} from "@/lib/public-activities";
import {quotaExperiment,memberRules,type AmGroupQuotasModel} from "@/lib/public-am-group-quotas-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof quotaExperiment>;
const ink="var(--jade)",accent="var(--copper)";

function Names({d}:{d:Data}){
  const rows=Math.ceil(d.n/6);
  return <g>
    {d.free<0?<text x="205" y="114" textAnchor="middle">{d.note}</text>:[...d.pool].map((v,i)=>{
      const state=i<d.c?"In":i>=d.n-d.x?"Out":"Free";
      const count=Math.min(6,d.n-6*Math.floor(i/6)),x=205+64*(i%6-(count-1)/2),y=88+85*Math.floor(i/6);
      return <g key={v} data-name={v} data-state={state}>
        <rect x={x-27} y={y-32} width="54" height="64" rx="8" stroke={state==="Out"?accent:ink}
          strokeWidth={state==="Free"?1:2.5} strokeDasharray={state==="Out"?"4 3":undefined}
          fill={state==="Out"?accent:ink} fillOpacity={state==="Free"?0.04:0.16}/>
        <text x={x} y={y-5} textAnchor="middle">{v}</text>
        <text x={x} y={y+20} textAnchor="middle">{state}</text>
      </g>;
    })}
    {d.free>=0&&<text x="205" y={74+85*rows} textAnchor="middle">{d.note}</text>}
  </g>;
}

function Split({d}:{d:Data}){
  return <g>
    {["Red","Blue"].map((colour,i)=>{
      const x=i?305:105,n=i?d.b:d.a,need=i?d.r-d.x:d.x,forced=i?0:d.y;
      return <g key={colour} data-pool={colour} data-ways={i?d.blue:d.red}>
        <text x={x} y="65" textAnchor="middle">{colour} · {n} items</text>
        {Array.from({length:n},(_,j)=>{
          const cx=x+25*(j-(n-1)/2),cy=98;
          return <g key={j}>
            {i?<rect x={cx-10} y={cy-10} width="20" height="20" fill="#467ed6" fillOpacity="0.16" stroke="#467ed6" strokeWidth="2"/>:
              <circle cx={cx} cy={cy} r="11" fill="#d24449" fillOpacity={j<forced?0.35:0.1} stroke="#d24449" strokeWidth="2"/>}
            <text x={cx} y={cy+6} textAnchor="middle">{j<forced?"✓":j+1}</text>
          </g>;
        })}
        <text x={x} y="148" textAnchor="middle">{need<forced||need>n?"Impossible":"Pick "+(need-forced)+" from "+(n-forced)}</text>
        <text x={x} y="190" textAnchor="middle">{d.mode?i?d.blue:d.red:"?"}</text>
      </g>;
    })}
    <text x="205" y="190" textAnchor="middle">×</text>
    <text x="205" y="235" textAnchor="middle">{d.note}</text>
  </g>;
}

function Range({d}:{d:Data}){
  const peak=Math.max(1,...d.counts),pitch=386/d.counts.length;
  return <g>
    <text x="205" y="60" textAnchor="middle">{d.a} red available · {d.b} blue available</text>
    <path d="M10 222H400" className={s.axis}/>
    {d.counts.map((v,i)=>{
      const x=12+pitch*(i+0.5),height=116*v/peak;
      return <g key={i} data-quota={i} data-groups={v} data-allowed={d.hit[i]}>
        <rect x={x-0.33*pitch} y={221-height} width={pitch*0.66} height={height}
          fill={d.hit[i]?ink:accent} fillOpacity={d.hit[i]?0.9:0.22}/>
        <text x={x} y={210-height} textAnchor="middle">{d.mode?v:"?"}</text>
        <text x={x} y="248" textAnchor="middle">{d.hit[i]?"✓ ":""}{i}</text>
      </g>;
    })}
    <text x="205" y="283" textAnchor="middle">Red items selected · add ticked bars</text>
  </g>;
}

function Pair({d}:{d:Data}){
  return <g>
    <text x="205" y="60" textAnchor="middle">Rule · example group · count</text>
    {["Both","A only","B only","Neither"].map((s,i)=>{
      const y=101+53*i,yes=d.admit.includes(i);
      return <g key={i} data-pair={s} data-yes={yes} data-group={d.samples[i]}>
        <rect x="9" y={y-22} width="392" height="44" rx="7" stroke={yes?ink:accent} strokeWidth={yes?2:1}
          fill={yes?ink:accent} fillOpacity={yes?0.14:0.02}/>
        <text x="73" y={y+6} textAnchor="middle">{yes?"✓ ":""}{s}</text>
        <text x="214" y={y+6} textAnchor="middle">{d.samples[i]?d.samples[i].split("").join(" "):"Impossible"}</text>
        <text x="348" y={y+6} textAnchor="middle">{d.mode?d.cells[i]:"?"}</text>
      </g>;
    })}
    <text x="205" y="319" textAnchor="middle">{d.note}</text>
  </g>;
}

function Three({d}:{d:Data}){
  const columns=d.splits.length<=3?d.splits.length:3,width=390/columns;
  return <g>
    <text x="205" y="60" textAnchor="middle">Red {d.a} · Blue {d.b} · Green {d.c}</text>
    {d.splits.map(({i,j,k,count},index)=>{
      const hot=index===d.focus,x=10+width*(index%columns+0.5),y=114+75*Math.floor(index/columns);
      return <g key={index} data-split={[i,j,k].join(",")} data-focus={hot}>
        <rect x={x-width/2+5} y={y-31} width={width-10} height="62" rx="7" stroke={hot?accent:ink}
          strokeWidth={hot?3:1} fill={hot?accent:ink} fillOpacity={hot?0.15:0.04}/>
        <text x={x} y={y-5} textAnchor="middle">{i} · {j} · {k}</text>
        <text x={x} y={y+21} textAnchor="middle">{d.mode?count:"?"}</text>
      </g>;
    })}
  </g>;
}

export default function AmGroupQuotasLab({model,values,change}:ActivityProps<AmGroupQuotasModel>){
  const d=quotaExperiment(model,values);
  const options=(index:number,labels:string[])=>labels.map((l,i)=>
    <button key={l} type="button" aria-pressed={values[index]===i} onClick={()=>change(index,i)}>{l}</button>);
  const adjust=(index:number,min:number,max:number,less:string,more:string)=><>
    <button type="button" disabled={values[index]<=min} onClick={()=>change(index,values[index]-1)}>{less}</button>
    <button type="button" disabled={values[index]>=max} onClick={()=>change(index,values[index]+1)}>{more}</button>
  </>;
  const h=d.reserve?97+85*Math.ceil(d.n/6):d.exact?260:d.range?307:d.pair?345:88+75*Math.ceil(d.splits.length/3);
  return <div className={s.lab}>
    <svg viewBox={"0 0 410 "+h} role="img" aria-label={d.title+". "+(d.mode===2?d.report:d.mode?d.note:"Explore the possible selections.")}>
      <text x="205" y="27" textAnchor="middle">{d.title}</text>
      {d.reserve?<Names d={d}/>:d.exact?<Split d={d}/>:d.range?<Range d={d}/>:d.pair?<Pair d={d}/>:<Three d={d}/>}
    </svg>
    <div>
      {d.reserve&&<>
        {adjust(2,0,2,"Release one","Require one more")}
        {adjust(3,0,2,"Allow one back","Exclude one more")}
      </>}
      {d.exact&&<>
        {adjust(3,0,6,"Fewer red","More red")}
        <button type="button" aria-pressed={!!d.y} onClick={()=>change(4,1-d.y)}>Require red 1</button>
      </>}
      {d.range&&<>
        {adjust(3,0,6,"Lower minimum","Raise minimum")}
        {adjust(4,0,6,"Lower maximum","Raise maximum")}
      </>}
      {d.pair&&options(2,memberRules)}
      {d.three&&<>
        <button type="button" disabled={d.splits.length===1} onClick={()=>change(4,(d.focus+d.splits.length-1)%d.splits.length)}>Previous split</button>
        <button type="button" disabled={d.splits.length===1} onClick={()=>change(4,(d.focus+1)%d.splits.length)}>Next split</button>
        {adjust(3,3,6,"Smaller group","Larger group")}
      </>}
    </div>
    <div>{options(values.length-1,["Explore","Explain","Check total"])}</div>
    {d.mode>0&&d.reason.map((t,i)=><p key={i}><LessonFormula tex={t}/></p>)}
    {d.mode===2&&<p data-group-count={d.total}>{d.report}</p>}
  </div>;
}
