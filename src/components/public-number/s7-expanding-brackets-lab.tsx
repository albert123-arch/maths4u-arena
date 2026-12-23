import type {ActivityProps} from "@/lib/public-activities";
import {boxTerms,compareExpansion,twinAngles,type ExpandingBracketsModel} from "@/lib/public-s7-expanding-brackets-tools";
import {combine,unitTerm} from "@/lib/public-simplifying-tools";
import s from "./curve-plane.module.css";

export default function ExpandingBracketsLab({model,values:v,change}:ActivityProps<ExpandingBracketsModel>){
  const [k,a,b,c,d,x]=v;
  if(model==="s7Boxes"){
    const {left,right}=boxTerms(v),labels=[unitTerm(a,"x"),unitTerm(b,""),c?left:"?",c===2?right:"?"];
    return <div className={s.lab}>
      <p>{k} × ({combine([a,b],["x",""])})</p>
      <svg viewBox="0 0 368 202" role="img" aria-label={"Multiply both terms by "+k+". Inputs "+labels[0]+" and "+labels[1]+". Products "+labels[2]+" and "+labels[3]}>
        <path d="M76 14V188H354V14ZM76 86H354M215 14V188M76 86H10V188H76" className={s.axis}/>
        <text x="43" y="145" textAnchor="middle" style={{fontSize:22}}>{k}</text>
        <text x="43" y="60" textAnchor="middle" style={{fontSize:24}}>×</text>
        {labels.map((label,i)=><g key={i}>
          {i>=2&&c>=i-1&&<rect x={78+139*(i%2)} y="88" width="135" height="98" fill="var(--jade)" fillOpacity=".18"/>}
          <text x={146+139*(i%2)} y={i<2?59:145} textAnchor="middle" style={{fontSize:23}}>{label}</text>
        </g>)}
      </svg>
      {["Cover both","First product","Both products"].map((word,i)=><button type="button" key={word} onClick={()=>change(3,i)} aria-pressed={c===i}>{word}</button>)}
    </div>;
  }
  if(model==="s7Audit"){
    const {original,proposed,match}=compareExpansion(v);
    const left=k+"("+combine([a,b],["x",""])+")",right=combine([c,d],["x",""]);
    return <div className={s.lab}>
      <p>Trial x = {x}</p>
      <svg viewBox="0 0 370 200" role="img" aria-label={"At x = "+x+", "+left+" gives "+original+" and "+right+" gives "+proposed}>
        {[left,right].map((rule,i)=>{
          const cx=i?278:92;
          return <g key={i}>
            <text x={cx} y="31" textAnchor="middle" style={{fontSize:21}}>{rule}</text>
            <path d={"M"+cx+" 46v30l-6 -6m6 6 6-6"} className={s.axis}/>
            <rect x={cx-66} y="86" width="132" height="63" rx="6" className={i?s.span:s.line}/>
            <text x={cx} y="126" textAnchor="middle" style={{fontSize:24}}>{i?proposed:original}</text>
          </g>;
        })}
        <text x="185" y="124" textAnchor="middle" style={{fontSize:23}}>{match?"=":"≠"}</text>
        <text x="185" y="185" textAnchor="middle">{match?"Same at this input":"A counterexample"}</text>
      </svg>
      {[0,1,-1].map(n=><button key={n} type="button" aria-pressed={n===x} onClick={()=>change(5,n)}>Try {n}</button>)}
    </div>;
  }
  const {base,top,half,height}=twinAngles(v);
  return <div className={s.lab}>
    <p>Each base angle is (x + {a})°</p>
    <svg viewBox="0 0 360 276" role="img" aria-label={"Triangle, two angles of "+base+" degrees. Third angle "+(b?top+" degrees":"hidden")}>
      <polygon points={180-half+",219 180,"+(219-height)+" "+(180+half)+",219"} className={s.line}/>
      <text x="180" y={205-height} textAnchor="middle">{b?top+"°":"?"}</text>
      {[-1,1].map(i=><text key={i} x={180+i*half} y="252" textAnchor="middle">{base}°</text>)}
    </svg>
    <button type="button" onClick={()=>change(2,1-b)}>{b?"Cover top":"Reveal top"}</button>
  </div>;
}
