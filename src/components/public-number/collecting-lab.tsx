import type {PointerEvent} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {groupsFor,methods,originCases,plans,questions,rates,records,sample,scores,support,tallyNames,twoWay,type CollectingModel} from "@/lib/public-collecting-tools";
import s from "./collecting-lab.module.css";

type Props=ActivityProps<CollectingModel>;
const jade="var(--jade)",warm="var(--copper)";
function Options({names,value,set}:{names:string[];value:number;set:(n:number)=>void}){
  return <div className={s.buttons}>{names.map((v,i)=><button key={i} aria-pressed={value===i+1} onClick={()=>set(i+1)}>{v}</button>)}</div>;
}
function Replies({values,change}:Props){
  const [yes,no,unknown,mode]=values;
  const {replies,total}=support(values);
  const groups=mode===0?[yes,no,unknown]:mode===1?[yes,no+unknown,0]:[yes+unknown,no,0];
  return <>
    <svg role="img" viewBox="0 0 520 180" aria-label={"Yes "+groups[0]+", no "+groups[1]+", unassigned "+groups[2]+". "+(mode===0?"Observed":"Hypothetical")}>
      <text x="260" y="31">{mode===0?"Observed replies":"Hypothetical outcome"}</text>
      {groups.map((n,i)=><rect key={i} x={30+460*groups.slice(0,i).reduce((a,b)=>a+b,0)/(total||1)} y="60" width={460*n/(total||1)} height="45" fill={[jade,warm,"currentColor"][i]} fillOpacity={i===2?.32:1}/>)}
      <text x="260" y="147">Yes {groups[0]} · No {groups[1]} · Unknown {groups[2]}</text>
    </svg>
    <p>Actual replies · {replies} of {total}</p>
    <Options names={["Actual replies","Assume none","Assume all"]} value={mode+1} set={n=>change(3,n-1)}/>
  </>;
}
function Scores({values,change}:Props){
  const [max,parts]=values;
  const marks=scores(values);
  return <>
    <svg role="img" viewBox="0 0 520 170" aria-label={"Possible scores "+marks.map(n=>Number.isInteger(n)?n:Math.round(n*parts)+"/"+parts).join(", ")}>
      <text x="260" y="34">Possible scores · {max} items</text>
      <path d="M38 90 H482" stroke="currentColor" strokeWidth="2"/>
      {marks.map((n,i)=><g key={i} transform={"translate("+(38+444*n/max)+" 90)"}>
        <circle r={Number.isInteger(n)?8:6} fill={Number.isInteger(n)?jade:warm}/>
        {Number.isInteger(n)&&<text y="43">{n}</text>}
      </g>)}
    </svg>
    <p>Each dot is a possible total. One step is {parts===1?"1":"1/"+parts} point.</p>
    <Options names={["Whole","Halves","Thirds","Quarters"]} value={parts} set={n=>change(1,n)}/>
  </>;
}
function Field({values:[k],change}:Props){
  const row=records[k-1].slice(1,6);
  return <>
    <Options names={["Mode","Code","Bags","Time","Distance"]} value={k} set={n=>change(0,n)}/>
    <svg viewBox="0 0 520 172" role="img" aria-label={records[k-1][0]+" in records A to E. "+row.join(", ")}>
      <text x="260" y="32">{records[k-1][0]}</text>
      {row.map((item,i)=><g key={i} transform={"translate("+(60+100*i)+" 110)"}>
        <rect x="-44" y="-53" width="88" height="98" rx="10" fill={jade} fillOpacity=".1" stroke={jade} strokeWidth="2"/>
        <text y="-20" fill={jade}>{"ABCDE"[i]}</text><text y="23" fontWeight="700">{item}</text>
      </g>)}
    </svg>
    <p>Five journeys, one per record. Each field describes the same five journeys.</p>
  </>;
}
function Scale({values:[mode,x],change}:Props){
  const count=mode===1,n=count?Math.round(x/10):x/10;
  function move(e:PointerEvent<SVGSVGElement>){
    const m=e.currentTarget.getScreenCTM();
    if(m)change(1,(new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse()).x-30)/4.6);
  }
  return <>
    <Options names={["Number of rods","Length in cm"]} value={mode} set={v=>change(0,v)}/>
    <svg viewBox="0 0 520 196" role="img" aria-label={count?n+" whole rods":"Length "+n+" cm recorded to the nearest centimetre as "+Math.round(n)}
      data-drag="" onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);move(e);}}
      onPointerMove={e=>{if(e.currentTarget.hasPointerCapture(e.pointerId))move(e);}}>
      <text x="260" y="30">{count?n+" whole "+(n===1?"rod":"rods"):n.toFixed(1)+" cm"}</text>
      {count?Array.from({length:n},(_,i)=><rect key={i} x={33+i*46} y="53" width="40" height="28" rx="4" fill={jade}/>):
        <rect x="30" y="53" width={n*46} height="28" fill={jade}/>}
      <path d="M30 112 H490" stroke="currentColor" strokeWidth="3"/>
      {Array.from({length:11},(_,i)=><g key={i} transform={"translate("+(30+i*46)+" 112)"}>
        <path d="M0 -9 V10" stroke="currentColor" strokeWidth="2"/><text y="37">{i}</text>
      </g>)}
      <path d={"M"+(30+x*4.6)+" 50 v57"} stroke={warm} strokeWidth="4"/>
      <text x="260" y="184">{count?"Whole objects only":"Nearest cm · "+Math.round(n)}</text>
    </svg>
    <p>Drag the marker. Counts snap to the nearest whole rod. The other display measures length.</p>
  </>;
}
function Survey({values:[k,x],change}:Props){
  const [label,options]=questions[k-1],grouped=k>=2&&k<=4;
  return <>
    <div className={s.prompt}><strong>{label}</strong>{options}</div>
    <svg viewBox="0 0 520 172" role="img" aria-label={grouped?"Number of response groups containing each day count. Selected "+x+" days.":"Study the wording. "+options}>
      {grouped?Array.from({length:8},(_,i)=>{
        const n=groupsFor(k,i).filter(b=>b.hit).length;
        return <g key={i} transform={"translate("+(43+i*62)+" 0)"}>
          {i===x&&<rect x="-28" y="5" width="56" height="126" fill={jade} fillOpacity=".12" stroke={jade} strokeWidth="2" rx="6"/>}
          <text y="34">{i}</text>
          <text y="90" fontWeight="700" fill={n===1?jade:warm}>{n}</text>
        </g>;
      }):<><rect x="56" y="20" width="408" height="70" fill={jade} fillOpacity=".12" rx="8"/>
        <text x="260" y="63">{options}</text></>}
      <text x="260" y="158">{grouped?"Days above · matching groups below":"Check the wording before asking"}</text>
    </svg>
    <div className={s.buttons}><button onClick={()=>change(0,k===1?6:k-1)}>Previous version</button><button onClick={()=>change(0,k===6?1:k+1)}>Next version</button></div>
  </>;
}
function Sample({values:[k,x],change}:Props){
  const {entries,n,walk}=sample(k,x);
  return <>
    <Options names={plans} value={k} set={v=>change(0,v)}/>
    <svg viewBox="0 0 520 300" role="img" aria-label={"Near homes 9 walkers of 12, far homes 3 of 12. Selected "+walk+" walkers out of "+n+"."}>
      {["Near homes","Far homes"].map((label,i)=><text key={label} x={133+254*i} y="32">{label}</text>)}
      {entries.map(({near,chosen,walk},i)=><g key={i} transform={"translate("+[(near?46:300)+(i%4)*58,77+(Math.floor(i/4)%3)*57]+")"}>
        <rect x="-23" y="-23" width="46" height="46" rx="7" fill={chosen?jade:"none"} fillOpacity=".16"
          stroke={chosen?jade:"currentColor"} strokeWidth={chosen?4:1} strokeDasharray={chosen?"":"4 4"}/>
        <text y="8">{walk?"W":"B"}</text>
      </g>)}
      <text x="260" y="251">W = walk · B = bus</text>
      <text x="260" y="285">Solid frame = selected</text>
    </svg>
    <button onClick={()=>change(1,(x+1)%12)}>Shift start</button>
  </>;
}
function Tally({values,change}:Props){
  const total=values.reduce((a,b)=>a+b,0);
  function draw(){
    if(values.some(n=>n===30))return;
    const i=Math.floor(Math.random()*3);
    change(i,values[i]+1);
  }
  return <>
    <div className={s.buttons}>
      {tallyNames.map((name,i)=><button key={i} disabled={values[i]===30} onClick={()=>change(i,values[i]+1)}>+ {name}</button>)}
      <button disabled={values.some(n=>n===30)} onClick={draw}>Draw at random</button>
    </div>
    <svg viewBox="0 0 520 318" role="img" aria-label={tallyNames.map((t,i)=>t+" "+values[i]).join(", ")+". Total "+total}>
      {values.map((n,i)=><g key={i} transform={"translate(0 "+(67+88*i)+")"}>
        <text x="55" y="0">{tallyNames[i]}</text>
        {Array.from({length:n},(_,j)=>{
          const start=125+Math.floor(j/5)*55;
          return <path key={j} transform={"translate("+start+" 0)"} stroke="currentColor" strokeWidth="3" strokeLinecap="round"
            d={j%5===4?"M-5 0 L35 -23":"M"+(j%5*10)+" 1 v-27"}/>;
        })}
        <rect x="120" y="16" width={n*11} height="17" fill={i===1?warm:jade}/>
        <text x="485">{n}</text>
      </g>)}
      <text x="260" y="303">Observations · {total}</text>
    </svg>
    <p>Record one symbol per observation. A diagonal stroke completes a group of five. Reset restores the starting counts.</p>
  </>;
}
function Source({model,values:[k,m],change}:Props){
  const origin=model==="dataOrigin",cases=origin?originCases:methods;
  const first=origin?cases[k-1][1]:"Aim "+k,second=origin?cases[k-1][2]:methods[m-1][2];
  return <>
    <p className={s.prompt}>{cases[k-1][0]}</p>
    <svg viewBox="0 0 520 145" role="img" aria-label={(origin?"Collector ":"Study ")+first+(origin?", user ":", proposed method ")+second}>
      {[first,second].map((word,i)=><g key={i} transform={"translate("+(119+i*282)+" 0)"}>
        <text y="32" fontWeight="700">{origin?i?"User":"Collector":i?"Method":"Question"}</text>
        <rect x="-106" y="54" width="212" height="70" fill={i?warm:jade} fillOpacity=".11" rx="7"/>
        <text y="98" fontSize="21">{word}</text>
      </g>)}
      <path d="M235 90 H284 M273 79 L284 90 273 101" stroke="currentColor" fill="none" strokeWidth="3"/>
    </svg>
    <div className={s.buttons}><button onClick={()=>change(0,k===1?cases.length:k-1)}>Previous case</button>
      <button onClick={()=>change(0,k===cases.length?1:k+1)}>Next case</button></div>
    {!origin&&<Options names={methods.map(row=>row[2])} value={m} set={v=>change(1,v)}/>}
  </>;
}
function Tables({model,values,change}:Props){
  const compare=model==="dataCompare",rows=twoWay(values);
  const names=compare?["A","B"]:["Morning","Afternoon"];
  const percent=compare?rates(values).percent:[];
  return <>
    <table aria-label={compare?"Survey responses by group":"Visitors by session and venue"}>
      <thead><tr><th>{compare?"Group":"Session"}</th><th>{compare?"Yes":"Indoor"}</th><th>{compare?"No":"Outdoor"}</th><th>Total</th></tr></thead>
      <tbody>{names.map((name,i)=><tr key={i}><th scope="row">{name}</th>{rows[i].map((n,j)=><td key={j}>{n}</td>)}</tr>)}</tbody>
      <tfoot><tr><th scope="row">Total</th>{rows[2].map((n,i)=><td key={i}>{n}</td>)}</tr></tfoot>
    </table>
    <svg role="img" viewBox={"0 0 520 "+(compare?278:181)} aria-label={compare?"Yes counts followed by yes percentages for A and B.":"Sessions with indoor and outdoor totals shown side by side."}>
      <text x="260" y="28">{compare?"Yes responses · scale 0 to 30":"Indoor then outdoor · scale 0 to 60"}</text>
      {names.map((name,i)=><g key={i} transform={"translate(0 "+(67+i*47)+")"}>
        <text x="69" y="6">{name}</text>
        <rect x="141" y="-17" width="324" height="25" fill="currentColor" fillOpacity=".07"/>
        <rect x="141" y="-17" height="25" width={rows[i][0]*(compare?10.8:5.4)} fill={jade}/>
        {!compare&&<rect x={141+rows[i][0]*5.4} y="-17" height="25" width={rows[i][1]*5.4} fill={warm}/>}
        <text x="493" y="6">{rows[i][compare?0:2]}</text>
      </g>)}
      {compare?<><text x="260" y="168">Yes as a percentage · 0 to 100%</text>
        {percent.map((p,i)=><g key={i} transform={"translate(0 "+(201+i*46)+")"}>
          <text x="69" y="6">{names[i]}</text><rect x="141" y="-16" width="284" height="24" fill="currentColor" fillOpacity=".07"/>
          <rect x="141" y="-16" width={2.84*p} height="24" fill={warm}/><text x="474" y="6">{Math.round(p*10)/10}%</text>
        </g>)}</>:<text x="260" y="168">One person per response</text>}
    </svg>
    {compare?<p>Percentages are rounded to one decimal place when needed.</p>:<div className={s.buttons}>
      {["AM indoors","AM outdoors","PM indoors","PM outdoors"].map((name,i)=>
        <button key={i} onClick={()=>change(i,values[i]+1)} disabled={values[i]===30}>+ {name}</button>)}</div>}
  </>;
}
export default function CollectingLab(props:Props){
  const {model}=props;
  return <div className={s.lab}>{model==="dataReplies"?<Replies {...props}/>:model==="dataSteps"?<Scores {...props}/>:model==="dataField"?<Field {...props}/>:model==="dataScale"?<Scale {...props}/>:model==="surveyEdit"?<Survey {...props}/>:
    model==="dataSample"?<Sample {...props}/>:model==="collectExperiment"?<Tally {...props}/>:model==="dataOrigin"||model==="dataMethod"?<Source {...props}/>:<Tables {...props}/>}</div>;
}
