import {useState} from "react";
import {DiagramZoom} from "./diagram-zoom";
import {Button} from "./controls";
import styles from "./stage-eight-studio.module.css";

const ink="#193956",blue="#1963ab",gold="#ffd277",sky="#cae5ff";
export default function StageEightStudio({id}:{id:string}){
  const area=id.endsWith("-expressions"),interval=id.endsWith("-equations-intervals");
  const [value,setValue]=useState(2);
  const [prediction,predict]=useState("");
  const [reveal,show]=useState(false);
  const [include,setInclude]=useState(false);
  const [lower,setLower]=useState(true);
  const left=lower?-2:-1,right=include?4:3;
  const accepted=(lower?value/2>=-2:value/2>-2)&&(include?value/2<=4:value/2<4);
  const count=right-left+1, other=10-value;
  const pos=(n:number)=>160+n*30;
  const title=area?"Which parts get multiplied?":interval?"Does the endpoint count?":"Same fence, same area?";
  const question=area?"A rectangle is 3 cm high. Its width is x cm plus a 2 cm strip. Which rule gives the whole area?":
    interval?"The lower limit is −2, included. The upper limit is 4, excluded. How many integers fit?":
    "You have 20 m of fencing. Which width gives the largest rectangular area?";
  const choices=area?["3x + 2","3x + 6","5x"]:interval?["5","6","7"]:["2 m","4 m","5 m"];
  const label=area?"Width of blue part (cm)":interval?"Test a value":"Width (m)";
  const explanation=area?"Both parts are 3 cm high. The strip always adds 6 cm². Its area stays fixed when the blue part grows.":
    interval?"The starting integers are −2, −1, 0, 1, 2, 3. A filled dot includes an endpoint. An open dot excludes it.":
    "The sides add to 10 m. The square gives 25 m². Widths of 4 m and 6 m give the same smaller area.";
  const current=area?"Blue "+3*value+" cm² + strip 6 cm² = "+(3*value+6)+" cm²":
    interval?"Integers from "+left+" to "+right+" ("+count+" in total). "+value/2+(accepted?" is inside.":" is outside."):
    value+" m by "+other+" m · area "+value*other+" m² · perimeter 20 m";
  function reset(){setValue(2);setInclude(false);setLower(true);show(false);predict("");}
  return <section className={styles.panel} aria-label={title}>
    <h3>{title}</h3><p>{question}</p>
    <DiagramZoom controlsAfter>
      <svg viewBox="0 0 320 180" role="img" aria-label={reveal?current:question} fontSize={14} textAnchor="middle" fill={ink}>
        <rect width="320" height="180" rx="8" fill="#f6faff"/>
        {area?<g>
          <rect x="42" y="48" width={30*value} height="90" fill={sky} stroke={ink}/>
          <rect x={42+30*value} y="48" width="60" height="90" fill={gold} stroke={ink}/>
          <text x={42+15*value} y="37">x</text><text x={72+30*value} y="37">2 cm</text>
          <text x="22" y="98">3 cm</text>
          {reveal&&<><text x={42+15*value} y="98">{value*3}</text>
            <text x={72+30*value} y="98">6</text><text x="160" y="165">Areas in cm²</text></>}
        </g>:interval?<g>
          <path d="M10 94H310" stroke={ink} strokeWidth="2"/>
          {Array.from({length:9},(_,i)=>i-4).map(n=><g key={n}>
            <line x1={pos(n)} x2={pos(n)} y1="86" y2="103" stroke={ink}/>
            <text x={pos(n)} y="124">{n}</text>
            {reveal&&n>=left&&n<=right&&<rect x={pos(n)-5} y="140" width="10" height="10" fill={blue}/>}
          </g>)}
          <path d="M100 94H280" stroke={blue} strokeWidth="5"/>
          <circle cx="100" cy="94" r="7" fill={lower?blue:"white"} stroke={blue} strokeWidth="3"/>
          <circle cx="280" cy="94" r="7" fill={include?blue:"white"} stroke={blue} strokeWidth="3"/>
          {reveal&&<g transform={"translate("+pos(value/2)+" 0)"}>
            <text y="44">{value/2}</text><path d="M-7 58H7L0 73Z" fill={ink}/></g>}
        </g>:<g>
          {Array.from({length:9},(_,i)=><g key={i}>
            <path d={"M86 "+(20+i*16)+"h144M"+(86+i*16)+" 20v144"} stroke="#bbccdf"/>
          </g>)}
          <rect x="86" y={164-16*other} width={16*value} height={16*other} fill={sky} fillOpacity=".6" stroke={blue} strokeWidth="2"/>
          <text x="60" y={168-8*other}>{other} m</text><text x={86+8*value} y={156-16*other}>{value} m</text>
        </g>}
      </svg>
    </DiagramZoom>
    <label>Your prediction
      <select value={prediction} disabled={reveal} onChange={e=>predict(e.target.value)}>
        <option value="">Choose one</option>{choices.map(c=><option key={c}>{c}</option>)}
      </select>
    </label>
    {!reveal?<Button type="button" variant="primary" disabled={!prediction} onClick={()=>show(true)}>Test prediction</Button>:<>
      <p>{prediction===choices[interval||area?1:2]?"Your prediction fits. ":"Check your prediction. "}{explanation}</p>
      {interval&&<div>
        <label><input type="checkbox" checked={lower} onChange={e=>setLower(e.target.checked)}/> Include −2</label>
        <label><input type="checkbox" checked={include} onChange={e=>setInclude(e.target.checked)}/> Include 4</label>
      </div>}
      <label>{label} · {interval?value/2:value}
        <input type="range" value={value} min={interval?-8:1} max={area?6:9}
          aria-valuetext={String(interval?value/2:value)} onChange={e=>setValue(+e.target.value)}/>
      </label>
      <p role="status">{current}</p>
      <p>{area?"Change x by 1. Which area changes, and by how much?":interval?"Test 4, then change just the right endpoint. Now test 3.5.":"Try two widths on either side of 5 m. Explain the pattern."}</p>
      <Button type="button" onClick={reset}>Reset investigation</Button>
    </>}
  </section>;
}
