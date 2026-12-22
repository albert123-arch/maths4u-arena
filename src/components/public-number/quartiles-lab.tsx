import type {ActivityProps} from "@/lib/public-activities";
import {nearestRank,oddLists,percentData,quarters,runs,sampleLists,tailSample,tiedData,type QuartilesModel} from "@/lib/public-quartiles-tools";
import s from "./quartiles-lab.module.css";

type Props=ActivityProps<QuartilesModel>;

function Cards({model,values:[n,v,q],change}:Props){
  const odd=model==="qtRule",data=(odd?oddLists:sampleLists)[n-1];
  const ordered=odd||!!v;
  const {data:sorted,half}=quarters(data,odd&&!!v);
  const pitch=480/data.length,offset=20+pitch/2;
  const centre=q===1?(half-1)/2:q===2?(data.length-1)/2:data.length-1-(half-1)/2;
  return <>
    <p>{!ordered?"Put the numbers in order.":odd&&v?"Median included in both halves":odd?"Median left out of both halves":"Ordered values in two halves"}</p>
    <svg role="img" viewBox="0 0 520 226" aria-label={(ordered?"Ordered":"Original")+" values "+(ordered?sorted:data).join(", ")+(ordered?". Marked Q"+q:"")}>
      {(ordered?sorted:data).map((x,i)=>{
        const marked=ordered&&Math.abs(i-centre)<=.5;
        return <g key={i} transform={"translate("+(offset+i*pitch)+" 65)"}>
          <text y="-32">{i+1}</text>
          <rect x={-pitch/2+3} width={pitch-6} height="53" rx="5" className={marked?s.hot:s.card}/>
          <text y="35">{x}</text>
          {marked&&<path className={s.accent} d="M0 -4v-16"/>}
        </g>;
      })}
      {ordered&&<>
        <path className={s.bracket} d={"M23 131v11h"+(half*pitch-6)+"v-11"}/>
        <path className={s.accent} d={"M497 160v11h-"+(half*pitch-6)+"v-11"}/>
        <text x={20+half*pitch/2} y="207">Lower half</text>
        <text x={500-half*pitch/2} y="207">Upper half</text>
      </>}
    </svg>
    <p>Position above · value inside</p>
    <button type="button" onClick={()=>change(1,1-v)}>{odd?v?"Exclude middle":"Include middle":v?"Restore list":"Order the list"}</button>
    {ordered&&[1,2,3].map(i=><button type="button" key={i} aria-pressed={i===q} onClick={()=>change(2,i)}>Q{i}</button>)}
    <button type="button" onClick={()=>change(0,n%(odd?2:3)+1)}>Next list</button>
  </>;
}

function Percent({values:[p,show],change}:Props){
  const rank=nearestRank(20,p);
  return <>
    <p>Target {p}% · 20 readings in order</p>
    <svg role="img" viewBox="0 0 520 240" aria-label={"First rank reaching "+p+" percent. Ordered data "+percentData.join(", ")}>
      {percentData.map((v,i)=><g key={i} transform={"translate("+(44+(i%10)*48)+" "+(51+112*Math.floor(i/10))+")"}>
        <text y="-16">{i+1}</text>
        <rect x="-21" width="42" height="58" rx="5" className={show&&rank===i+1?s.hot:s.card}/>
        <text y="37">{v}</text>
      </g>)}
    </svg>
    <p>Top numbers are positions. Continue on the second row.</p>
    <button type="button" onClick={()=>change(1,1-show)}>{show?"Hide rank":"Show rank"}</button>
    <button type="button" onClick={()=>change(0,p===100?1:p+1)}>Next percentile</button>
  </>;
}

function Plot({model,values:[a,b,c,d],change}:Props){
  const ties=model==="qtTies",pair=model==="qtCompare";
  const data=pair?[runs[a-1].a,runs[a-1].b]:[ties?tiedData:tailSample([a,b,c,d])];
  const step=pair?4:ties?2:10;
  const x=(v:number)=>60+420*v/(5*step);
  return <>
    <table>
      <caption>{pair?runs[a-1].label:ties?"Repeated scores":"Twelve observations"}</caption>
      <tbody>{data.map((v,i)=><tr key={i}><th scope="row">{pair?i?"B":"A":"List"}</th><td>{v.join(", ")}</td></tr>)}</tbody>
    </table>
    <svg role="img" viewBox={"0 0 520 "+(pair?320:196)} aria-label={ties?"Count scores "+(b?"at most ":"less than ")+a:"Ordered samples with dots on a common scale. "+data.map(v=>v.join(", ")).join(". ")}>
      {data.map((v,j)=>{
        const {q1,q2,q3}=quarters(v),y=117+j*131;
        return <g key={j} transform={"translate(0 "+y+")"}>
          {pair&&<text x="24" y="-20">{j?"B":"A"}</text>}
          <path d="M60 0H480" className={s.axis}/>
          {v.map((u,i)=><circle key={i} cx={x(u)} cy={-12-(i-v.indexOf(u))*19} r={ties||pair?7:3.6}
            className={ties&&!(u<a||b&&u===a)?s.empty:s.dot}/>)}
          {ties?<path className={s.marker} d={"M"+x(a)+" -103V8"}/>:<>
            {!!(pair?b:c)&&<path className={s.accent} d={"M"+x(q1)+" 5v10H"+x(q3)+"v-10"}/>}
            {!!(pair&&c)&&<path className={s.bracket} d={"M"+x(q2)+" -89v34l-8 -10m8 10l8 -10"}/>}
          </>}
        </g>;
      })}
      {Array.from({length:6},(_,i)=><text key={i} x={x(i*step)} y={pair?305:175}>{i*step}</text>)}
    </svg>
    {ties?<button type="button" onClick={()=>change(1,1-b)}>{b?"Strictly below":"Include equality"}</button>:<>
      <button type="button" onClick={()=>change(pair?1:2,1-(pair?b:c))}>{(pair?b:c)?"Hide IQR":"Show IQR"}</button>
      {pair?<><button type="button" onClick={()=>change(2,1-c)}>{c?"Hide medians":"Mark medians"}</button>
        <button type="button" onClick={()=>change(0,a%3+1)}>Next pair</button></>:
        <button type="button" onClick={()=>change(1,b===50?18:50)}>{b===50?"Try 18":"Try 50"}</button>}
    </>}
  </>;
}

export default function QuartilesLab(props:Props){
  const {model}=props;
  return <div className={s.lab}>{model==="qtRanks"||model==="qtRule"?<Cards {...props}/>:model==="qtPercent"?<Percent {...props}/>:<Plot {...props}/>}</div>;
}
