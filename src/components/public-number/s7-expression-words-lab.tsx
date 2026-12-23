import type {ActivityProps} from "@/lib/public-activities";
import {operationPath,paths,triangle24,twoLengths,type ExpressionWordsModel} from "@/lib/public-s7-expression-words-tools";
import s from "./curve-plane.module.css";

export default function ExpressionWordsLab({model,values:v,change}:ActivityProps<ExpressionWordsModel>){
  if(model==="s7Ops"){
    const [one,mid,two,out]=operationPath(v),show=!!v[4];
    const labels=["Input "+v[0],one,show?mid:"?",two,show?out:"?"];
    return <div className={s.lab}>
      <svg viewBox="0 0 356 290" role="img" aria-label={labels.join(", then ")}>
        {labels.map((t,i)=>{
          const y=27+i*59;
          return <g key={i}>
            {i>0&&<path d={"M178 "+(y-39)+"v18m-6 -7l6 7 6-7"} className={s.axis}/>}
            <rect x={i%2?40:103} y={y-19} width={i%2?276:150} height="38" rx={i%2?5:19} className={i%2?s.line:s.axis}/>
            <text x="178" y={y+7} textAnchor="middle" style={{fontSize:20}}>{t}</text>
          </g>;
        })}
      </svg>
      <button type="button" onClick={()=>change(4,1-v[4])}>{show?"Hide numbers":"Show numbers"}</button>
      <div>{paths.map((name,i)=><button type="button" key={i} aria-pressed={v[3]===i} onClick={()=>change(3,i)}>{name}</button>)}</div>
    </div>;
  }
  if(model==="s7Perim"){
    const [a,b,show]=v,{c,along,height}=triangle24(v);
    const min=Math.min(0,along),max=Math.max(c,along);
    const k=216/Math.max(height,max-min),left=180-(min+max)*k/2,right=left+c*k,x=left+k*along,y=243-height*k;
    return <div className={s.lab}>
      <p>Perimeter 24 cm</p>
      <svg viewBox="0 0 360 303" role="img" aria-label={"Sides in centimetres "+a+", "+b+" and "+(show?c:"unknown")}>
        <polygon points={left+",243 "+x+","+y+" "+right+",243"} className={s.line}/>
        <text x={(x+left)/2-18} y={(y+243)/2} textAnchor="end">{a}</text>
        <text x={(x+right)/2+18} y={(y+243)/2} textAnchor="start">{b}</text>
        <text x="180" y="276" textAnchor="middle">{show?c:"?"}</text>
      </svg>
      <button type="button" onClick={()=>change(2,1-show)}>{show?"Cover base":"Reveal base"}</button>
      <button type="button" onClick={()=>change(1,a)}>Match sloping sides</button>
    </div>;
  }
  const [x,a,b,c,d]=v,{first,second}=twoLengths(v),scale=310/Math.max(first,second);
  const labels=[[a,b],[c,d]].map(([n,more])=>n+(n===1?" piece + ":" pieces + ")+more);
  return <div className={s.lab}>
    <p>Each marked piece has length {x}</p>
    <svg viewBox="0 0 360 214" role="img" aria-label={"Pieces of length "+x+". A "+labels[0]+". B "+labels[1]}>
      {[[a,b],[c,d]].map(([count,more],i)=><g key={i} transform={"translate(24 "+(i*100+9)+")"}>
        <text y="22">{"AB"[i]} · {labels[i]}</text>
        {Array.from({length:count},(_,j)=><g key={j}>
          <rect x={j*x*scale} y="39" width={x*scale} height="41" fill="var(--jade)" fillOpacity=".25" stroke="currentColor"/>
          <line x1={(j+.5)*x*scale} x2={(j+.5)*x*scale} y1="52" y2="67" className={s.axis}/>
        </g>)}
        {more>0&&<rect x={count*x*scale} y="39" width={more*scale} height="41" fill="var(--copper)" fillOpacity=".32" stroke="currentColor"/>}
      </g>)}
    </svg>
  </div>;
}
