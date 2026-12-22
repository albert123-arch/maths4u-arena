import type {ActivityProps} from "@/lib/public-activities";
import {approx,chord,dimensions,exactAngles,exactRows,functions,linked,rad,recover,roles,unit,type RightTriangleRatiosModel} from "@/lib/public-right-triangle-ratios-tools";
import {bearingText,compassPoint} from "@/lib/public-scale-drawings-tools";
import s from "./right-triangle-ratios-lab.module.css";

type Props=ActivityProps<RightTriangleRatiosModel>;
function Square({r}:{r:number}){
  return <path className={s.ink} d={"M-"+r+" 0v-"+r+"h"+r}/>;
}
function Triangle({a,b,atC=false,k=1}:{a:number;b:number;atC?:boolean;k?:number}){
  const scale=Math.min(300/a,197/b),w=a*scale,h=b*scale;
  const theta=Math.atan2(h,w),r=Math.min(40,(atC?h:w)*.48);
  return <svg viewBox="0 0 420 288" role="img" aria-label={"Right angle at B. Marked angle at "+(atC?"C":"A")+". AB horizontal, BC vertical, AC sloping."+(k>1?" Enlarged copy with scale factor "+k+".":"")}>
    <g transform={"translate("+(210-w/2)+" "+(145+h/2)+")"}>
      {k>1&&<path className={s.copy} d={"M0 0h"+w+"v-"+h+"Z"}/>}
      <g transform={"scale("+1/k+")"}>
        <path className={s.fill} d={"M0 0h"+w+"v-"+h+"Z"}/>
        <path className={s.line} d={"M0 0L"+w+" -"+h}/>
        <g transform={"translate("+w+" 0)"}><Square r={Math.min(16,h*.38,w*.38)}/></g>
      </g>
      {atC?<path className={s.arc} d={"M"+w+" "+(r-h)+"a"+r+" "+r+" 0 0 1 "+(-r*Math.cos(theta))+" "+(r*Math.sin(theta)-r)}/>:
        <path className={s.arc} d={"M"+r+" 0A"+r+" "+r+" 0 0 0 "+r*Math.cos(theta)+" "+(-r*Math.sin(theta))}/>}
      <text x="-15" y="26">A</text>
      <text x={w/k+15} y="26">B</text>
      <text x={w/k+(k>1?-15:18)} y={-h/k-(k>1?13:8)}>C</text>
    </g>
  </svg>;
}
function Toggle({change,values,index,label}:Props&{index:number;label:string}){
  return <button type="button" aria-pressed={!!values[index]} onClick={()=>change(index,1-values[index])}>{label}</button>;
}
function Basic(props:Props){
  const {model,values:v,change}=props,[a,b,c,flag]=v;
  if(model==="rtMissing"){
    const m=Math.sqrt(Math.max(0,b*b-a*a));
    return <>
      <p>AC = {b} · {c?"BC":"AB"} = {a} · angle at {flag?"C":"A"}</p>
      {m?<Triangle a={c?m:a} b={c?a:m} atC={!!flag}/>:<svg viewBox="0 0 420 116" role="img" aria-label="The leg cannot equal or exceed the hypotenuse">
        <path className={s.line} d={"M40 36h"+340*a/Math.max(a,b)}/><path className={s.arc} d={"M40 84h"+340*b/Math.max(a,b)}/>
      </svg>}
      {!m?<p>The hypotenuse must be longer than a leg.</p>:v[4]?<p>{c?"AB":"BC"} ≈ {approx(m)}</p>:null}
      <Toggle {...props} index={4} label="Reveal leg"/>
    </>;
  }
  if(model==="rtSides")return <>
    <p>AB = {a} · BC = {b} · angle at {c?"C":"A"}</p>
    <Triangle a={a} b={b} atC={!!c}/>
    {flag===1&&<p>Opposite {c?"AB":"BC"} · adjacent {c?"BC":"AB"} · hypotenuse AC</p>}
    <button type="button" onClick={()=>change(2,1-c)}>Mark {c?"A":"C"} instead</button>
    <Toggle {...props} index={3} label="Label roles"/>
  </>;
  if(model==="rtSimilar")return <>
    <p>Base {a} · height {b} · scale factor {c}</p>
    <Triangle a={a} b={b} k={flag?c:1}/>
    {flag===1&&<p>Rise / run · {b}/{a} and {approx(b*c)}/{approx(a*c)}</p>}
    <Toggle {...props} index={3} label="Compare copies"/>
  </>;
  const length=model==="rtLength",p=length?dimensions(v):recover(v);
  return <>
    <p>{length?a+"° · "+roles[b]+" = "+c:functions[a]+" θ = "+b+" / "+c}</p>
    {p?<Triangle a={p.adj} b={p.opp}/>:<svg viewBox="0 0 420 170" role="img" aria-label="No acute angle is possible. Compare the two side lengths.">
      <path className={s.line} d={"M40 48h"+340*b/Math.max(b,c)}/>
      <path className={s.arc} d={"M40 119h"+340*c/Math.max(b,c)}/>
      <text x="210" y="34">Leg {b}</text><text x="210" y="105">Hypotenuse {c}</text>
    </svg>}
    {!p?<p>The hypotenuse must be the longest side.</p>:flag?
      <p>{length?"AB ≈ "+approx(p.adj)+" · BC ≈ "+approx(p.opp)+" · AC ≈ "+approx(p.hyp):"Angle A ≈ "+approx(Math.atan2(p.opp,p.adj)/rad)+"°"}</p>:
      <p>Angle at A · right angle at B</p>}
    {length?roles.map((label,i)=><button type="button" aria-pressed={b===i} onClick={()=>change(1,i)} key={label}>{label}</button>):
      functions.map((f,i)=><button type="button" aria-pressed={a===i} onClick={()=>change(0,i)} key={f}>{f}</button>)}
    <Toggle {...props} index={3} label={length?"Label lengths":"Reveal angle"}/>
  </>;
}

function Ribbon(props:Props){
  const [h,x,show]=props.values,k=Math.min(190/h,163/Math.max(Math.abs(x),1));
  return <>
    <p>Height {h} · offset {x}</p>
    <svg viewBox="0 0 420 272" role="img" aria-label={"Ribbon from a peg "+h+" above the rail to a point offset by "+x}>
      <g transform={"translate(210 "+(136+h*k/2)+")"}>
        <path className={s.ink} d="M-190 0H190"/>
        <path className={s.line} d={"M0 -"+h*k+"L"+x*k+" 0"}/>
        {!!show&&<><path className={s.dash} d={"M0 0V-"+h*k}/><Square r={Math.min(13,h*k/3)}/></>}
        <circle className={s.dot} cy={-h*k} r="5"/><circle className={s.dot} cx={x*k} r="5"/>
        <text y={-h*k-13}>Peg</text><text y="29">Rail</text>
      </g>
    </svg>
    <Toggle {...props} index={2} label="Shortest path"/>
    <button type="button" onClick={()=>props.change(1,0)}>Move below peg</button>
  </>;
}
function Chord(props:Props){
  const [r,d,show]=props.values,k=117/Math.max(r,d),p=chord(props.values);
  return <>
    <p>Radius {r} · distance to line {d}</p>
    <svg viewBox="0 0 420 292" role="img" aria-label={!p?(r===d?"Line tangent to the circle.":"Line outside the circle."):"Horizontal chord and perpendicular from centre O. Equal half-chords."}>
      <g transform="translate(210 143)">
        <circle className={s.ink} r={r*k}/>
        <path className={s.grid} d={"M-185 "+d*k+"h370"}/>
        <path className={s.dash} d={"M0 0V"+d*k}/>
        {p&&<>
          <path className={s.line} d={"M-"+p.half*k+" "+d*k+"h"+2*p.half*k}/>
          {!!show&&<path className={s.arc} d={"M-"+p.half*k+" "+d*k+"L0 0L"+p.half*k+" "+d*k}/>}
          <g transform={"translate(0 "+d*k+")"}><Square r={Math.min(13,d*k*.4,p.half*k*.4)}/></g>
        </>}
        <circle className={s.dot} r="4"/><text y="-13">O</text>
      </g>
    </svg>
    {!p&&<p>{r===d?"One point of contact.":"No points of contact."}</p>}
    <Toggle {...props} index={2} label="Show radii"/>
  </>;
}
function Journey(props:Props){
  const [a,d,show]=props.values,p=compassPoint(a,127);
  return <>
    <p>{bearingText(a)} · length {d}</p>
    <svg viewBox="0 0 420 358" role="img" aria-label={"A journey on "+bearingText(a)+". North is up and east is right."}>
      <g transform="translate(210 179)">
        <path className={s.grid} d="M0 -145V145M-145 0H145"/>
        <text y="-153">N</text><text x="163" y="7">E</text><text y="167">S</text><text x="-163" y="7">W</text>
        {!!show&&<path className={s.dash} d={"M0 0H"+p.x+"V"+p.y}/>}
        <path className={s.line} d={"M0 0L"+p.x+" "+p.y}/>
        <circle className={s.dot} cx={p.x} cy={p.y} r="6"/>
      </g>
    </svg>
    <Toggle {...props} index={2} label="Show components"/>
  </>;
}
function Linked(props:Props){
  const v=props.values,[l,r,h,show]=v,{a,b,span}=linked(v),k=Math.min(342/span,192/h);
  return <>
    <p>Left {l}° · right {r}° · height {h}</p>
    <svg viewBox="0 0 420 294" role="img" aria-label={"Two triangles with common height "+h+". Left base angle "+l+" degrees and right base angle "+r+" degrees."}>
      <g transform={"translate("+(210-span*k/2)+" "+(147+h*k/2)+")"}>
        <path className={s.fill} d={"M0 0L"+a*k+" -"+h*k+"L"+span*k+" 0Z"}/>
        <path className={s.arc} d={"M"+a*k+" 0V-"+h*k}/>
        <text x={a*k} y={-h*k-12}>P</text><text x="-16" y="26">L</text><text x={span*k+16} y="26">R</text>
        <g transform={"translate("+a*k+" 0)"}>
          <Square r={Math.min(15,h*k/2,a*k/2)}/>
          {!!show&&<text y="26">F</text>}
        </g>
      </g>
    </svg>
    {!!show&&<p>LF ≈ {approx(a)} · FR ≈ {approx(b)}</p>}
    <Toggle {...props} index={3} label="Split base"/>
  </>;
}
function Circle(props:Props){
  const [a,show,mirror]=props.values,t=mirror?360-a:a,p=unit(t),x=p.x*129,y=-p.y*129;
  return <>
    <p>Angle {t}° · radius 1</p>
    <svg viewBox="0 0 420 344" role="img" aria-label={"Angle "+t+" degrees anticlockwise from positive x. The point has horizontal coordinate cosine and vertical coordinate sine."}>
      <g transform="translate(210 172)">
        <path className={s.grid} d="M-155 0H155M0 -150V150"/>
        <text x="176" y="6">x</text><text y="-153">y</text>
        <circle className={s.ink} r="129"/>
        {!!show&&<path className={s.dash} d={"M"+x+" 0V"+y+"H0"}/>}
        <path className={s.line} d={"M0 0L"+x+" "+y}/>
        <circle className={s.dot} cx={x} cy={y} r="6"/>
      </g>
    </svg>
    {!!show&&<p>x = cos θ ≈ {approx(p.x)} · y = sin θ ≈ {approx(p.y)}</p>}
    <Toggle {...props} index={1} label="Show projections"/><Toggle {...props} index={2} label="Reflect in x-axis"/>
  </>;
}
function Exact(props:Props){
  const [i,show]=props.values,a=exactAngles[i],hyp=i===2?Math.SQRT2:i===0||i===4?1:2;
  const w=200*Math.cos(a*rad),h=200*Math.sin(a*rad),lengths=[["1","0"],["√3","1"],["1","1"],["1","√3"],["0","1"]][i];
  return <>
    {i===0||i===4?<p>{a}° · unit radius · point ({lengths[0]}, {lengths[1]})</p>:
      <p>{a}° · adjacent {lengths[0]} · opposite {lengths[1]} · hypotenuse {hyp===Math.SQRT2?"√2":hyp}</p>}
    <svg viewBox="0 0 420 288" role="img" aria-label={"Reference angle "+a+" degrees. "+(w<1||!h?"The radius lies along an axis.":"Labelled right triangle with exact side lengths.")}>
      <g transform={"translate("+(200-w/2)+" "+(146+h/2)+")"}>
        <path className={s.fill} d={"M0 0H"+w+"V-"+h+"Z"}/>
        <path className={s.line} d={"M0 0L"+w+" -"+h}/>
        {w>1&&h>1&&<>
          <g transform={"translate("+w+" 0)"}><Square r={15}/></g>
          <path className={s.arc} d={"M34 0A34 34 0 0 0 "+34*w/200+" "+(-34*h/200)}/>
          <text x={w/2} y="29">{lengths[0]}</text><text x={w+30} y={6-h/2}>{lengths[1]}</text>
        </>}
        <text x={w/2-20} y={-h/2-14}>{i===2?"√2":hyp}</text>
      </g>
    </svg>
    {exactAngles.map((v,j)=><button type="button" aria-pressed={i===j} onClick={()=>props.change(0,j)} key={v}>{v}°</button>)}
    <Toggle {...props} index={1} label="Show exact ratios"/>
    {!!show&&<p>sin {exactRows[i][0]} · cos {exactRows[i][1]} · tan {exactRows[i][2]}</p>}
  </>;
}
export default function RightTriangleRatiosLab(props:Props){
  const View={rtMissing:Basic,rtSimilar:Basic,rtSides:Basic,rtAngle:Basic,rtLength:Basic,rtRibbon:Ribbon,rtChord:Chord,rtJourney:Journey,rtLinked:Linked,rtUnit:Circle,rtExact:Exact}[props.model];
  return <div className={s.lab}><View {...props}/></div>;
}
