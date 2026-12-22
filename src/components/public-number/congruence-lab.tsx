import type {ActivityProps} from "@/lib/public-activities";
import {facts,rayIntersections,type CongruenceModel} from "@/lib/public-congruence-tools";
import s from "./congruence-lab.module.css";

type Props=ActivityProps<CongruenceModel>;

function Trace({values:[turn,flip,size,over],change}:Props){
  const path="M-69 51V-14L-22 -51H65V18H10V51Z";
  return <>
    <svg viewBox="0 0 520 250" role="img" aria-label={"Original and copy at "+size+" percent, turned "+turn+" degrees"+(flip?" and reflected":"")}>
      <g transform={"translate("+(over?260:130)+" 125)"}>
        <path className={s.a} d={path}/><circle cx="-22" cy="-51" r="6" className={s.dot}/>
      </g>
      <g transform={"translate("+(over?260:390)+" 125) rotate("+turn+") scale("+(flip?-1:1)*size/100+" "+size/100+")"}>
        <path className={s.b} d={path}/><circle cx="-22" cy="-51" r="5" fill="currentColor"/>
      </g>
    </svg>
    <button type="button" onClick={()=>change(3,1-over)}>{over?"Separate":"Overlay"}</button>
    <button type="button" onClick={()=>change(0,(turn+90)%360)}>Turn 90°</button>
    <button type="button" onClick={()=>change(1,1-flip)}>Reflect</button>
    <button type="button" onClick={()=>change(2,size===100?80:100)}>{size===100?"Shrink copy":"Original size"}</button>
  </>;
}

function Measures({values:[w,h,x,y],change}:Props){
  const k=208/Math.max(w,h,x,y);
  return <>
    <svg viewBox="0 0 520 270" role="img" aria-label={"Rectangles "+w+" by "+h+" and "+x+" by "+y}>
      {[[w,h],[x,y]].map(([a,b],i)=><g key={i} transform={"translate("+(130+260*i)+" 225)"}>
        <rect x={-a*k/2} y={-b*k} width={a*k} height={b*k} className={i?s.b:s.a}/>
        <text y="33">{i?"B":"A"} · {a} × {b}</text>
      </g>)}
    </svg>
    <button type="button" onClick={()=>change(2,h)}>Set B width to {h}</button>
    <button type="button" onClick={()=>change(3,w)}>Set B height to {w}</button>
  </>;
}

function Cut({values:[a,b,rotated],change}:Props){
  const left=[[0,0],[a*40,0],[b*40,240],[0,240]].join(" ");
  return <>
    <svg viewBox="0 0 520 328" role="img" aria-label={"10 by 6 rectangle with cut at "+a+" units along the top and "+b+" along the bottom"+(rotated?", left piece turned":"")}>
      <g transform="translate(60 44)">
        <rect width="400" height="240" className={s.line} strokeDasharray="5 6"/>
        <polygon points={[[a*40,0],[400,0],[400,240],[b*40,240]].join(" ")} className={s.b}/>
        <polygon transform={rotated?"rotate(180 200 120)":undefined} points={left} className={s.a}/>
        {Array.from({length:11},(_,i)=><path key={i} d={"M"+i*40+" 0v-8 M"+i*40+" 240v8"} className={s.line}/>)}
        <circle cx="200" cy="120" r="5" className={s.dot}/>
        <text x={a*40} y="-16">{a}</text><text x={b*40} y="272">{b}</text>
      </g>
    </svg>
    <button type="button" onClick={()=>change(2,1-rotated)}>{rotated?"Undo half turn":"Turn left piece"}</button>
    <button type="button" onClick={()=>change(1,10-a)}>Cut through centre</button>
  </>;
}

function Marks({values:[set,show],change}:Props){
  const [test,meaning,known]=facts[set-1];
  const lean=set===2||set===3;
  return <>
    <svg viewBox="0 0 520 240" role="img" aria-label={"Corresponding facts in ABC and PQR. "+known+" match in that order."}>
      {[0,1].map(i=>{
        const x=i?454:66,y=191,k=i&&set===5?.72:1,w=(i?-1:1)*k;
        return <g key={i}>
          <g transform={"translate("+x+" "+y+") scale("+w+" "+k+")"}>
            <polygon points={lean?"0,0 50,-120 160,0":"0,0 0,-120 160,0"} className={i?s.b:s.a}/>
            {set<5&&<path className={s.line} d={lean?"M13 -65l24 10":"M-10 -60h20"}/>}
            {set<=2&&<path className={s.line} d="M76 -9v18 M85 -9v18"/>}
            {(set===1||set===4)&&<path className={s.line} transform="translate(80 -60) rotate(36.87)" d="M-9 -9v18 M0 -9v18 M9 -9v18"/>}
            {set>=2&&<path className={s.equal} d={lean?"M10 -24A26 26 0 0 1 26 0":"M0 -17H17V0"}/>}
            {(set===3||set===5)&&<path className={s.equal} d={lean?"M40 -96A26 26 0 0 0 67.57 -100.83":"M0 -90A30 30 0 0 0 24 -102"}/>}
            {set===5&&<path className={s.equal} d="M130 0A30 30 0 0 1 136 -18 M120 0A40 40 0 0 1 128 -24"/>}
          </g>
          <text x={x+(lean?50*w:0)} y={y-120*k-16}>{i?"P":"A"}</text>
          <text x={x} y={y+32}>{i?"Q":"B"}</text>
          <text x={x+160*w} y={y+32}>{i?"R":"C"}</text>
        </g>;
      })}
    </svg>
    <p>{known}</p>
    <p>These marks illustrate the test. Use the facts in your question.</p>
    <button type="button" onClick={()=>change(0,set%5+1)}>Next fact set</button>
    <button type="button" onClick={()=>change(1,1-show)}>{show?"Hide test":"Show test"}</button>
    {!!show&&<p role="status">{test} · {meaning}</p>}
  </>;
}

function Compass({values:[radius,draw],change}:Props){
  const bases=rayIntersections(radius),start=146,q=start+8*13;
  return <>
    <svg viewBox="0 0 520 346" role="img" aria-label={"PQ is 10 units. Circle centred at Q, radius "+radius+". Only points beyond P count."}>
      <circle cx={q} cy="168" r={13*radius} className={s.line}/>
      <path d={"M"+q+" 168v78"} className={s.line} strokeDasharray="5 5"/>
      <path d={"M"+start+" 246L"+q+" 168 M"+start+" 246H478l-12 -7m12 7l-12 7"} className={s.line}/>
      {!!draw&&bases.map((u,i)=><g key={u}>
        <polygon points={[[start,246],[q,168],[start+13*u,246]].join(" ")} className={i?s.b:s.a}/>
        <circle cx={start+13*u} cy="246" r="6" className={s.dot}/>
        <text x={start+13*u} y="281">{bases.length===1?"R":i?"R₂":"R₁"}</text>
      </g>)}
      <circle cx={q} cy="168" r="5" fill="currentColor"/>
      <circle cx={start} cy="246" r="5" fill="currentColor"/>
      <text x={start-21} y="236">P</text><text x={q} y="150">Q</text>
    </svg>
    <p>PQ = 10 · height = 6 · QR = {radius}</p>
    <button type="button" onClick={()=>change(1,1-draw)}>{draw?"Hide triangles":"Show triangles"}</button>
    <button type="button" onClick={()=>change(0,6)}>Just touch</button>
    <button type="button" onClick={()=>change(0,7)}>Try radius 7</button>
  </>;
}

function Fold({values:[l,r,h,fold],change}:Props){
  const k=Math.min(210/Math.max(l,r),228/(h+4));
  return <>
    <svg viewBox="0 0 520 312" role="img" aria-label={"Vertical TB meets LR at O. LO = "+l+", OR = "+r+", TO = "+h+", OB = 4"+(fold?". Left half reflected.":"")}>
      <g transform={"translate(260 "+(42+h*k)+")"}>
        <polygon points={[[0,-h*k],[r*k,0],[0,4*k]].join(" ")} className={s.b}/>
        <polygon points={[[0,-h*k],[(fold?1:-1)*l*k,0],[0,4*k]].join(" ")} className={s.a}/>
        <path className={s.line} d={"M"+(-l*k)+" 0H"+r*k+" M0 -11h11V0"} strokeDasharray={fold?"4 3":undefined}/>
        <circle cx={(fold?1:-1)*l*k} cy="0" r="5" className={s.dot}/>
        <text x={-l*k-19} y="8">L</text><text x={r*k+19} y="8">R</text>
        <text y={-h*k-15}>T</text><text y={4*k+31}>B</text>
        <text x="-17" y="27">O</text>
      </g>
    </svg>
    <p>LO = {l} · OR = {r} · TO = {h} · OB = 4</p>
    <button type="button" onClick={()=>change(3,1-fold)}>{fold?"Unfold":"Fold across TB"}</button>
    <button type="button" onClick={()=>change(1,l)}>Match reaches</button>
  </>;
}

export default function CongruenceLab(props:Props){
  const {model}=props;
  return <div className={s.lab}>
    {model==="cgFold"&&<p>Experiment with the reaches. Use the given angles in the question.</p>}
    {model==="cgMove"?<Trace {...props}/>:model==="cgMeasure"?<Measures {...props}/>:model==="cgCut"?<Cut {...props}/>:
      model==="cgFacts"?<Marks {...props}/>:model==="cgCompass"?<Compass {...props}/>:<Fold {...props}/>}
  </div>;
}
