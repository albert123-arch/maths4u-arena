import type {ActivityProps} from "@/lib/public-activities";
import {displays,modes,piePoint,pollNames,readings,scoreCounts,scoreHeights,scaleBars,sectors,series,sumCounts,visits,weekDays,wedge,type ChartsModel} from "@/lib/public-charts-tools";
import s from "./charts-lab.module.css";

const jade="var(--jade)",copper="var(--copper)",ink="currentColor",colours=[jade,copper,ink],letters=["A","B","C"];
const seq=(n:number)=>Array.from({length:n},(_,i)=>i);
function Key({names}:{names:string[]}){
  return <div className={s.key}>{names.map((n,i)=><span key={n}><i style={{background:colours[i]}}/>{n}</span>)}</div>;
}
function Symbols({qs,names,k}:{qs:number[];names:string[];k:number}){
  return <svg role="img" aria-label={"One square represents "+k+". "+names.map((n,i)=>n+" has "+qs[i]+" quarters").join(". ")} viewBox="0 0 520 244">
    <text x="260" y="26">1 square = {k} · 1 strip = {k/4}</text>
    {qs.map((n,i)=><g key={i} transform={"translate(98 "+(46+68*i)+")"}>
      <text x="-22" y="33" textAnchor="end">{names[i]}</text>
      {seq(Math.ceil(n/4)).map(j=><g key={j} transform={"translate("+(j*69)+" 0)"}>
        <rect width="52" height="52" stroke={ink} strokeDasharray="5 4" fill="none"/>
        <rect width={13*Math.min(n-4*j,4)} height="52" fill={jade}/>
        {[13,26,39].map(x=><path key={x} d={"M"+x+" 0v52"} stroke="var(--page)" strokeWidth="2"/>)}
      </g>)}
      {n===0&&<text x="26" y="33">0</text>}
    </g>)}
  </svg>;
}
function Bars({names,data,step,mode=1,focus=0,start=0,max,unit}:{
  names:string[];data:number[][];step:number;mode?:number;focus?:number;start?:number;max:number;unit:string
}){
  const horizontal=mode===2,stack=mode===4,dual=mode===3;
  const scale=(horizontal?368:216)/(max-start),band=horizontal?70:408/names.length;
  const body=seq((max-start)/step+1).map(i=>{
    const a=i*step*scale,v=start+i*step;
    return horizontal?<g key={i}><path d={"M"+(100+a)+" 48v210"} stroke={ink} opacity=".24"/><text x={100+a} y="288">{v}</text></g>
      :<g key={i}><path d={"M62 "+(260-a)+"h424"} stroke={ink} opacity=".24"/><text x="50" y={267-a} textAnchor="end">{v}</text></g>;
  });
  return <svg role="img" viewBox="0 0 520 308" aria-label={unit+" from "+start+". "+names.map((n,i)=>n+" "+data[i].join(" and ")).join(". ")}>
    <text x="260" y="24">{unit}{start>0?" · cropped at "+start:""}</text>
    <path d={horizontal?"M100 48v210h368":"M62 44v216h424"} fill="none" stroke={ink} strokeWidth="2"/>
    {body}
    {data.map(([n,m],i)=>{
      const centre=horizontal?83+i*band:73+(i+.5)*band;
      const h=(n-start)*scale;
      return <g key={i}>
        {horizontal?<rect x="100" y={centre-21} height="42" width={h} fill={jade}/>:<>
          <rect x={centre-(dual?42:32)} y={260-h} height={h} width={dual?40:64} fill={jade}/>
          {(dual||stack)&&<rect x={centre+(dual?2:-32)} width={dual?40:64} height={m*scale} y={260-m*scale-(stack?h:0)} fill={copper} stroke="var(--page)" strokeWidth="1"/>}
        </>}
        <text x={horizontal?52:centre} y={horizontal?centre+7:292} fontWeight={focus===i+1?800:400} textDecoration={focus===i+1?"underline":"none"}>{names[i]}</text>
      </g>;
    })}
    {start>0&&<path d="M52 249l20 -9M52 257l20 -9" stroke={copper} strokeWidth="4"/>}
  </svg>;
}
function Pie({ns,names}:{ns:number[];names:string[]}){
  const angles=sectors(ns),total=sumCounts(ns);
  return <>
    <svg role="img" viewBox="0 0 520 264" aria-label={"Total "+total+". Clockwise from the top. "+names.map((n,i)=>n+" "+ns[i]).join(". ")}>
      <g transform="translate(135 132)">
        {angles.map((angle,i)=><path key={i} d={wedge(sumCounts(angles.slice(0,i)),angle,123)} fill={colours[i]} stroke="var(--page)" strokeWidth="1.3"/>)}
      </g>
      <text x="390" y="44">Clockwise from 12</text>
      {names.map((n,i)=><g key={i} transform={"translate(292 "+(70+i*46)+")"}>
        <rect width="25" height="25" fill={colours[i]}/><text x="41" y="20" textAnchor="start">{n} · {ns[i]} of {total}</text>
      </g>)}
      <text x="390" y="242">Full turn = 360°</text>
    </svg>
    <p>One response represents 360° ÷ {total}. Use the unrounded value for each sector.</p>
  </>;
}
function Turn({ns}:{ns:number[]}){
  const [a,b,c,d]=ns;
  return <>
    <p>Draw the share for {a} of {b}. Turn clockwise from the solid ray.</p>
    <svg role="img" aria-label={"A sector of "+c+" degrees starting "+d+" degrees clockwise from the top"} viewBox="0 0 520 362">
      <g transform="translate(260 181)">
        {c===360?<circle r="131" fill={jade} opacity=".28"/>:c>0&&<path d={wedge(d,c,131)} fill={jade} opacity=".28"/>}
        <circle r="131" stroke={ink} fill="none" strokeWidth="2"/>
        {seq(72).map(i=>{
          const angle=i*5+d,[x,y]=piePoint(angle,160);
          return <g key={i}>
            <path d={"M"+piePoint(angle,i%6===0?116:125).join(" ")+"L"+piePoint(angle,131).join(" ")} stroke={ink} strokeWidth="2"/>
            {i%6===0&&<text x={x} y={y+7}>{5*i}°</text>}
          </g>;
        })}
        <path d={"M0 0L"+piePoint(d,131).join(" ")} stroke={jade} strokeWidth="5"/>
        <path d={"M0 0L"+piePoint(d+c,131).join(" ")} stroke={copper} strokeWidth="5" strokeDasharray="8 4"/>
        <circle r="5" fill={ink}/>
      </g>
    </svg>
  </>;
}
function Line({ns}:{ns:number[]}){
  const {a,b}=series(ns[0],ns[1]),points=readings.map((v,i)=>[80+78*i,258-8*v]);
  return <svg role="img" aria-label={"Daily loans, Monday to Saturday. "+readings.join(", ")} viewBox="0 0 520 308">
    <text x="260" y="24">Daily loans</text>
    <rect x={points[a][0]-16} width={32+78*(b-a)} y="42" height="216" fill={jade} opacity=".12"/>
    {seq(10).map(i=><g key={i}>
      <text x="40" y={265-24*i} textAnchor="end">{3*i}</text>
      <path d={"M53 "+(258-24*i)+"h444"} stroke={ink} opacity=".2"/>
    </g>)}
    <path d="M53 42v216h444" fill="none" stroke={ink} strokeWidth="2"/>
    {!!ns[2]&&<polyline stroke={jade} fill="none" strokeWidth="4" points={points.map(p=>p.join(",")).join(" ")}/>}
    {points.map(([x,y],i)=><g key={i}>
      <circle cx={x} cy={y} r="8" fill={i===a||i===b?copper:jade} stroke="var(--page)" strokeWidth="2"/>
      <text x={x} y="290">{weekDays[i]}</text>
    </g>)}
  </svg>;
}
export default function ChartsLab({model,values,change}:ActivityProps<ChartsModel>){
  const [a,b,c,d]=values,ns=values.slice(0,3);
  const choices=(names:string[],index:number,first=1,step=1)=><div className={s.controls}>
    {names.map((n,i)=><button key={n} type="button" aria-pressed={values[index]===first+i*step} onClick={()=>change(index,first+i*step)}>{n}</button>)}
  </div>;
  function display(){
    switch(model){
      case "chartScores":return <>
        <Bars names={scoreHeights.map((_,i)=>String(i))} data={scoreCounts(a).map(n=>[n])} focus={b+1} step={a} max={6*a} unit="Number of players"/>
        <p>Score</p>
        {choices(scoreHeights.map((_,i)=>"Score "+i),1,0)}
        <p>The bar for score {b} is {scoreHeights[b]} grid {b===0?"step":"steps"} high.</p>
      </>;
      case "chartIcons":return <>
        <Symbols qs={values.slice(1)} names={letters} k={a}/>
        <div className={s.controls}>{[-1,1].map(i=><button key={i} type="button" disabled={i<0?b===0:b===24} onClick={()=>change(1,b+i)}>{i<0?"Remove ¼ from A":"Add ¼ to A"}</button>)}</div>
        <p>Count shaded strips only. Each dashed outline marks a full square.</p>
      </>;
      case "chartPoll":return <>
        {choices(displays,3)}
        {d===1?<Symbols qs={ns} names={pollNames} k={4}/>:d===2?<Bars data={ns.map(n=>[n])} names={pollNames} step={4} max={24} unit="Travellers"/>:<Pie ns={ns} names={pollNames}/>}
        <p>Bus {a} · Walk {b} · Cycle {c}</p>
      </>;
      case "chartBars":return <>
        {choices(modes,0)}
        <Key names={a<3?["Morning"]:["Morning","Afternoon"]}/>
        <Bars names={weekDays.slice(0,3)} data={visits.map(pair=>pair.slice(0,a<3?1:2))} mode={a} focus={b} step={c} max={a===4?32:24} unit="Visitors"/>
        {choices(weekDays.slice(0,3),1)}
        <table><thead><tr><th scope="col">Day</th><th scope="col">Morning</th><th scope="col">Afternoon</th></tr></thead>
          <tbody>{visits.map(([am,pm],i)=><tr key={i} aria-current={b===i+1}><th scope="row">{weekDays[i]}</th><td>{am}</td><td>{pm}</td></tr>)}</tbody>
        </table>
      </>;
      case "chartAxis":return <>
        <Bars names={["First","Second"]} data={[[a],[b]]} step={c===40?5:10} max={60} start={c} unit="Responses"/>
        {choices(["Zero baseline","Start at 10","Start at 20","Start at 30","Start at 40"],2,0,10)}
        <p>Counts {a} and {b}. Visible lengths in scale units · {scaleBars(values).heights.join(" and ")}.</p>
      </>;
      case "chartPie":return <Pie ns={ns} names={letters}/>;
      case "chartTurn":return <>
        <Turn ns={values}/>
        <div className={s.controls}>{[-10,-1,1,10].map(i=><button type="button" key={i} onClick={()=>change(2,c+i)} disabled={c+i<0||c+i>360}>{i>0?"+":""}{i}°</button>)}</div>
      </>;
      case "chartShares":return <>
        <svg role="img" aria-label={"A "+b+"% of "+a+". B "+d+"% of "+c} viewBox="0 0 520 270">
          {[b,d].map((p,i)=><g key={i} transform={"translate("+(130+260*i)+" 114)"}>
            <circle r="106" fill="var(--tint)" stroke={ink} strokeWidth="1.5"/>
            <path d={wedge(0,p*3.6,106)} fill={jade}/>
            <text y="143">{letters[i]} · {p}% of {i?c:a}</text>
          </g>)}
        </svg>
        <p>Shading shows the share selected in each sample. The circles have equal radii.</p>
      </>;
      case "chartTime":return <>
        <Line ns={values}/>
        {choices(["Points only","Join points"],2,0)}
        <p>From {weekDays[series(a,b).a]} to {weekDays[series(a,b).b]}. Each point represents one day.</p>
      </>;
    }
  }
  return <div className={s.lab}>{display()}</div>;
}
