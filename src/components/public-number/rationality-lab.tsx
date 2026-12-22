import type {ActivityProps} from "@/lib/public-activities";
import {align,brackets,denominator,divide,gaps,interval,type RationalityModel} from "@/lib/public-rationality-tools";
import s from "./rationality-lab.module.css";

const ink="var(--jade)",hot="var(--copper)",edge="var(--edge)";
export default function RationalityLab({model,values:v,change}:ActivityProps<RationalityModel>){
  const [a,b,c,d]=v;
  if(model==="rnBlock"){
    const {prefix,tail,low,high,small,large}=align(v);
    return <div className={s.lab}>
      <p className={s.digits}>x = {a}.{prefix}<span className={s.tail}>{tail}</span></p>
      <svg viewBox="0 0 490 159" role="img" aria-label={high+"x and "+low+"x both have repeating digits "+tail+" after the decimal point"}>
        <rect x="330" y="12" width="154" height="102" fill={ink} opacity=".1" rx="7"/>
        {[[high,large],[low,small]].map(([scale,part],i)=><g key={i} transform={"translate(0 "+i*49+")"}>
          <text className={s.end} x="108" y="48">{scale===1?"":scale}x</text>
          <text x="133" y="48">=</text>
          <text className={s.end} x="323" y="48">{part}</text>
          <text className={s.start} x="328" y="48" fill={ink}>.{tail.repeat(Math.floor(6/tail.length))}…</text>
        </g>)}
        <path d="M14 118H480" stroke={hot} strokeWidth="3"/>
        <text x="245" y="149">Subtract the aligned rows</text>
      </svg>
      <div className={s.keys}>
        <button type="button" onClick={()=>change(1,-1)}>No fixed digits</button>
        <button type="button" onClick={()=>change(3,d===3?1:d+1)}>Cycle block width</button>
      </div>
    </div>;
  }
  if(model==="rnDivide"){
    const {whole,rows,r,start,digits}=divide(v);
    return <div className={s.lab}>
      <p className={s.digits}>{a} ÷ {b} = {whole}{digits&&"."}{start?<>{digits.slice(0,start-1)}<span className={s.tail}>{digits.slice(start-1)}</span></>:digits}{!!r&&!start&&"…"}</p>
      <svg viewBox="0 0 480 108" role="img" aria-label={"Remainders "+[a%b,...rows.map(t=>t.after)].join(", ")}>
        <path d="M24 29H456M24 81H456" stroke={edge} strokeWidth="2"/>
        {[a%b,...rows.map(t=>t.after)].map((rem,i)=>{
          const x=32+69*(i%7),y=i<7?29:81;
          const match=start!==undefined&&(i===start-1||i===rows.length);
          return <g key={i}>
            <rect x={x-27} y={y-21} width="54" height="42" rx="10" fill="var(--page)" stroke={match?hot:ink} strokeWidth={match?4:1.5}/>
            <text x={x} y={y+8}>{rem}</text>
          </g>;
        })}
      </svg>
      <div className={s.keys}>
        <button type="button" onClick={()=>change(2,1)} disabled={c===1}>First step</button>
        <button type="button" onClick={()=>change(2,c+1)} disabled={!r||!!start||c>=12}>Next digit</button>
      </div>
      {rows.length?<table>
        <caption>Remainders in order from left to right</caption>
        <thead><tr>{["Place","Start × 10","Digit","Left"].map(h=><th scope="col" key={h}>{h}</th>)}</tr></thead>
        <tbody>{rows.map(row=><tr key={row.index} data-repeat={!!start&&row.index>=start}>
          <th scope="row">{row.index}</th><td>{row.before*10}</td><td>{row.digit}</td><td>{row.after}</td>
        </tr>)}</tbody>
      </table>:<p>The division is exact before any decimal digits.</p>}
    </div>;
  }
  if(model==="rnEnd"){
    const {h,base,top,twos,fives,rest}=denominator(v);
    return <div className={s.lab}>
      <p>{a}/{b} reduces to <strong>{top}/{base}</strong> by dividing both parts by {h}.</p>
      <svg viewBox="0 0 480 207" role="img" aria-label={"Reduced denominator "+base+". Divide out "+twos+" factors of two and "+fives+" factors of five to leave "+rest}>
        {[base,base/2**twos,rest].map((n,i)=><g key={i} transform={"translate("+(80+i*160)+" 0)"}>
          <text y="31">{["Start","Remove 2s","Remove 5s"][i]}</text>
          <circle cy="102" r="48" stroke={i===2?hot:ink} strokeWidth="3" fill="var(--tint)"/>
          <text y="111" fontWeight="700">{n}</text>
          {i<2&&<text x="80" y="111">→</text>}
          <text y="188">{[top+"/"+base,"÷ "+2**twos,"÷ "+5**fives][i]}</text>
        </g>)}
      </svg>
      <p>Does the last circle contain 1?</p>
      <div className={s.keys}>
        <button type="button" onClick={()=>change(1,40)}>Try fortieths</button>
        <button type="button" onClick={()=>change(1,60)}>Try sixtieths</button>
      </div>
    </div>;
  }
  if(model==="rnRoot"){
    const {left,right,exact,p,q,scale,a:lo}=brackets(v),fraction=Math.sqrt(a/b)*scale-lo;
    const x=69+342*fraction;
    return <div className={s.lab}>
      <p>√({a}/{b}) = √({p}/{q})</p>
      <svg viewBox="0 0 480 151" role="img" aria-label={"Square root of "+p+" over "+q+(exact?" equals "+left:" lies between "+left+" and "+right)}>
        <path d="M40 82H440 M69 68v28 M411 68v28" stroke={ink} strokeWidth="3"/>
        {Array.from({length:9},(_,i)=><path key={i} d={"M"+(69+34.2*(i+1))+" 75v14"} stroke={edge} strokeWidth="2"/>)}
        <text x="69" y="130">{left}</text><text x="411" y="130">{right}</text>
        <path d={"M"+x+" 42v40"} stroke={hot} strokeWidth="3"/>
        <circle cx={x} cy="82" r="8" fill={hot}/><text x={x} y="29" fill={hot}>Root</text>
      </svg>
      <p>{left}² {exact?"=":"<"} {p}/{q} &lt; {right}²</p>
      <div className={s.keys}>
        <button type="button" disabled={!c} onClick={()=>change(2,c-1)}>Zoom out</button>
        <button type="button" disabled={c===3} onClick={()=>change(2,c+1)}>Zoom in</button>
      </div>
    </div>;
  }
  if(model==="rnBetween"){
    const {lo,hi}=interval(v),max=Math.max(hi**2,a*100,1);
    return <div className={s.lab}>
      <p>Test {lo/10} &lt; √{a} &lt; {hi/10} by comparing squares.</p>
      <svg viewBox="0 0 480 186" role="img" aria-label={"Compare "+lo**2/100+", "+a+" and "+hi**2/100}>
        {[lo**2,100*a,hi**2].map((x,i)=><g key={i} transform={"translate(0 "+i*60+")"}>
          <text x="58" y="41">{[lo/10+"²","Number",hi/10+"²"][i]}</text>
          <rect x="119" y="14" width="238" height="35" stroke={edge} fill="none"/>
          <rect x="119" y="14" width={238*x/max} height="35" fill={i===1?hot:ink}/>
          <text x="417" y="41">{x/100}</text>
        </g>)}
      </svg>
      <p>The middle bar must be strictly longer than the first and shorter than the last.</p>
    </div>;
  }
  const parts=gaps(v);
  return <div className={s.lab}>
    <p className={s.digits}>0.{parts.join("")}…</p>
    <svg viewBox="0 0 480 194" role="img" aria-label={"Zeros after each "+a+". "+parts.map(p=>p.length-1).join(", ")}>
      {parts.map((part,i)=>{
        const x=(i+.5)*480/d,h=110*(part.length-1)/Math.max(1,parts[d-1].length-1);
        return <g key={i}>
          <rect x={x-18} y={151-h} width="36" height={h} fill={ink}/>
          <text x={x} y={140-h}>{part.length-1}</text>
          <text x={x} y="181">{i+1}</text>
        </g>;
      })}
      <path d="M8 152H472" stroke={edge} strokeWidth="2"/>
    </svg>
    <p>Number of zeros after each {a}, in order.</p>
    <div className={s.keys}>
      <button type="button" onClick={()=>change(2,0)}>Fixed gaps</button>
      <button type="button" onClick={()=>change(2,1)}>Grow by one</button>
    </div>
  </div>;
}
