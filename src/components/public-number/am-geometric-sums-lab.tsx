import type {ActivityProps} from "@/lib/public-activities";
import {finiteExperiment,finitePatterns,lengthGoals,gpClues,sumPlans,type AmGeometricSumsModel} from "@/lib/public-am-geometric-sums-tools";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

type Data=ReturnType<typeof finiteExperiment>;
const jade="var(--jade)",copper="var(--copper)";

function Copies({d}:{d:Data}){
  const dx=372/(d.n+1),x=(i:number)=>56+dx*(i+.5);
  return <g>
    <text x="220" y="27" textAnchor="middle">{d.n} terms · multiply a copy by {d.r}</text>
    <text x="25" y="91" textAnchor="middle">S</text>
    <text x="25" y="160" textAnchor="middle">rS</text>
    {[...d.terms,d.extra].map((v,i)=>{
      const last=i===d.n,common=i>0&&!last;
      return <g key={i} data-power={i}>
        <rect x={x(i)-dx/2+2} y="56" width={dx-4} height="126" rx="5"
          fill={common?jade:copper} fillOpacity=".09" stroke={common?jade:copper}/>
        {!last&&<text x={x(i)} y="91" textAnchor="middle">{v}</text>}
        {i>0&&<text x={x(i)} y="160" textAnchor="middle">{d.mode?v:"?"}</text>}
        {common&&d.mode>0&&<path data-cancel={i} className={s.span} d={"M"+(x(i)-9)+" 115l18 12m0 -12l-18 12"}/>}
      </g>;
    })}
    <path d="M13 198H427" className={s.axis}/>
    <text x="220" y="234" textAnchor="middle">{d.mode?"Subtract the lower row from the upper row":"Which columns will cancel?"}</text>
    <text x="220" y="271" textAnchor="middle">{d.mode?"S − rS = "+d.a+" − ("+d.extra+")":"Find the two outside entries"}</text>
    <text x="220" y="311" textAnchor="middle">{d.r===1&&d.mode?"Equal terms · add directly":"Sum · "+(d.mode===2?d.value:"?")}</text>
  </g>;
}

function Balance({d}:{d:Data}){
  return <g>
    <text x="220" y="30" textAnchor="middle">Second term {d.middle} · total {d.required}</text>
    {d.terms.map((v,i)=>{
      const x=76+144*i;
      return <g key={i} data-share={v}>
        <text x={x} y="74" textAnchor="middle">{["First a","Fixed","Third c"][i]}</text>
        <rect x={x-52} y="92" width="104" height="56" rx="6" fill={i===1?jade:copper} fillOpacity=".1" stroke={i===1?jade:copper}/>
        <text x={x} y="126" textAnchor="middle">{v}</text>
      </g>;
    })}
    <path d="M76 155v16h288v-16" className={s.span}/>
    <text x="220" y="201" textAnchor="middle">Outer total · {d.outer}</text>
    <text x="220" y="236" textAnchor="middle">Outer product · {d.v*d.lastTrial}   vs   middle squared · {d.middle**2}</text>
    <text x="220" y="274" textAnchor="middle">{d.fits?"Both clues met with a common ratio":"The terms fail the ratio test"}</text>
    <text x="220" y="312" textAnchor="middle">{d.mode===2?"Possible first terms · "+d.starts.length:"Try changing the first term"}</text>
  </g>;
}

function Bounces({d}:{d:Data}){
  const drop=d.plan!.drop!,ground=255,scale=10;
  // With constant gravity and horizontal speed, flight times scale as the square root of height.
  const widths=d.terms.map(h=>2*Math.sqrt(h)),unit=380/(Math.sqrt(drop)+widths.reduce((s,v)=>s+v,0));
  const start=28+Math.sqrt(drop)*unit;
  return <g>
    <text x="220" y="27" textAnchor="middle">Drop {drop} m · rebound to half the height</text>
    <text x="220" y="60" textAnchor="middle">Measure vertical travel only</text>
    <path className={s.axis} d={"M15 "+ground+"H425"}/>
    <path className={s.line} d={"M28 "+(ground-scale*drop)+"Q"+(28+start)/2+" "+(ground-scale*drop)+" "+start+" "+ground}/>
    <circle cx="28" cy={ground-scale*drop} r="5" fill={jade}/>
    {d.terms.map((height,i)=>{
      const x=start+unit*widths.slice(0,i).reduce((a,b)=>a+b,0),w=unit*widths[i],mid=x+w/2;
      const active=i<d.n;
      return <g key={i} data-height={height} opacity={active?1:.35}>
        <path d={"M"+x+" "+ground+"Q"+mid+" "+(ground-2*height*scale)+" "+(x+w)+" "+ground}
          className={active?s.span:s.guide}/>
        <text x={mid} y="281" textAnchor="middle">{i+1}</text>
        {d.n===i+1&&<circle cx={mid} cy={ground-height*scale} r="4" fill={copper}/>}
      </g>;
    })}
    <text x="220" y="316" textAnchor="middle">{d.valid?"Full rebounds · "+d.n:"Choose 1 to 5 rebounds"}</text>
    <text x="220" y="353" textAnchor="middle">Travel · {d.mode===2&&d.valid?d.distance+" m":"?"}</text>
  </g>;
}

function Totals({d}:{d:Data}){
  const values=d.signs?d.terms:d.sums;
  const high=Math.max(0,...values,...d.alt,d.goal),low=Math.min(0,...values,...d.alt);
  const y=(v:number)=>243-(v-low)*153/(high-low);
  const dx=388/values.length,x=(i:number)=>26+(i+.5)*dx;
  const heading=d.plan?d.plan.name+" · first "+d.a+" · ratio "+d.r:"First term "+d.a+" · ratio "+d.r;
  return <g>
    <text x="220" y="28" textAnchor="middle">{heading}</text>
    <text x="220" y="60" textAnchor="middle">{d.signs?"Individual terms":d.find?"Running totals · target "+d.goal:
      d.alt.length?"Rings · AP totals from "+d.plan!.ap![0]+" with step "+d.plan!.ap![1]:"Running totals"}</text>
    <path className={s.axis} d={"M16 "+y(0)+"H424"}/>
    {d.find&&<path className={s.guide} style={{stroke:copper}} d={"M16 "+y(d.goal)+"H424"}/>}
    {values.map((v,i)=>{
      const hot=d.n===i+1,col=hot?copper:jade,base=y(0),z=y(v),half=Math.min(24,.32*dx);
      return <g key={i}>
        {d.signs?<rect data-contribution={v} x={x(i)-half} width={2*half}
          y={Math.min(base,z)-(v===0?1:0)} height={v===0?2:Math.abs(z-base)}
          stroke={col} fill={col} fillOpacity=".35"/>:
          <circle data-sum={v} cx={x(i)} cy={z} r={hot?6:4} fill={col}/>}
        {d.alt.length>0&&<circle data-ap={d.alt[i]} cx={x(i)} cy={y(d.alt[i])} r="9" fill="none" stroke="currentColor" strokeWidth="2"/>}
        <text x={x(i)} y="278" textAnchor="middle">{i+1}</text>
      </g>;
    })}
    <text x="220" y="316" textAnchor="middle">{d.signs?d.r===1?"Equal terms":d.w?"Use powers minus one":"Use one minus powers":
      d.find&&d.mode===2?"Exact matches shown · "+(d.matches.join(", ")||"none"):"Count · "+d.n}</text>
    <text x="220" y="353" textAnchor="middle">Sum · {d.mode===2?d.value:"?"}</text>
  </g>;
}

export default function AmGeometricSumsLab({model,values,change}:ActivityProps<AmGeometricSumsModel>){
  const d=finiteExperiment(model,values);
  const id=d.shift?2:1,low=d.shift?2:d.pair?-12:1,high=d.shift?5:d.pair?18:d.story?6:8;
  const size=d.signs?finitePatterns.length:d.find?lengthGoals.length:d.pair?gpClues.length:sumPlans.length;
  const title=d.shift?"Align "+d.n+" terms with a multiplied copy":d.pair?"Test the terms "+d.terms.join(", "):
    d.plan?.drop?"Drop followed by "+d.n+" rebounds":d.signs?"Signed contributions to a geometric series":
    d.find?"Running sums against "+d.goal:"Running totals for "+d.plan!.name;
  return <div className={s.lab}>
    <svg viewBox={"0 0 440 "+(d.shift||d.pair?336:378)} role="img" aria-label={title+(d.mode===2?". "+d.report:"")}>
      {d.shift?<Copies d={d}/>:d.pair?<Balance d={d}/>:d.plan?.drop?<Bounces d={d}/>:<Totals d={d}/>}
    </svg>
    <div>
      <button type="button" disabled={values[id]===low} onClick={()=>change(id,values[id]-1)}>{d.pair?"Decrease trial":"One fewer"}</button>
      <button type="button" disabled={values[id]===high} onClick={()=>change(id,values[id]+1)}>{d.pair?"Increase trial":"One more"}</button>
      {d.signs&&<button type="button" disabled={d.r===1} onClick={()=>change(2,1-d.w)}>Switch formula</button>}
      {!d.shift&&<button type="button" onClick={()=>change(0,d.u%size+1)}>
        {d.signs?"Next progression":d.find?"Next target":d.pair?"Next clues":"Next situation"}</button>}
    </div>
    <div>{["Explore",d.shift?"Align rows":"Explain","Check sum"].map((l,i)=>
      <button type="button" key={l} aria-pressed={d.mode===i} onClick={()=>change(values.length-1,i)}>{l}</button>)}</div>
    {d.mode>0&&d.reason.map((tex,i)=><p key={i}><LessonFormula tex={tex}/></p>)}
    {d.mode===2&&<p data-finite-result={d.pair?d.starts.length:d.valid?d.distance??d.value:"outside"}>{d.report}</p>}
  </div>;
}
