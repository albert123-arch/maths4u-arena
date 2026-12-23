import type {ActivityProps} from "@/lib/public-activities";
import {clockFamily,dialShape,pairCount,type ClockRectanglesModel} from "@/lib/public-s7-clock-rectangles-tools";
import s from "./curve-plane.module.css";

const range=(n:number)=>Array.from({length:n},(_,i)=>i);

export default function ClockRectanglesLab({model,values:v,change}:ActivityProps<ClockRectanglesModel>){
  const [a,b,c,d,e]=v;
  if(model==="s7DiameterPairs"){
    const {lines}=pairCount(a),step=292/Math.max(lines,1),size=Math.min(16,step*.6);
    const count=range(lines).reduce((sum,i)=>sum+(i<b?lines-1-i:0),0);
    return <div className={s.lab}>
      <svg viewBox="0 0 350 350" role="img" aria-label={lines?"Diameter pairs above the diagonal. "+count+" selected."+(c?" Crosses indicate squares.":""):"No opposite marks on the dial."}>
        {!lines&&<text x="175" y="170" textAnchor="middle">No opposite marks</text>}
        {range(lines).map(i=><g key={i} transform={"translate(38 "+(38+step*i)+")"}>
          <text x="-18" y={step/2+size/3} style={{fontSize:size}} textAnchor="middle">{i}</text>
          <text x={step*i+step/2} y={-step*i-12} style={{fontSize:size}} textAnchor="middle">{i}</text>
          {range(lines).map(j=>{
            const chosen=j>i&&i<b;
            return <g key={j} transform={"translate("+step*j+" 0)"}>
              <rect width={step} height={step} className={s.grid}/>
              {i===j&&<path d={"M1 1L"+(step-1)+" "+(step-1)} className={s.guide}/>}
              {chosen&&<circle cx={step/2} cy={step/2} r={step*.31} className={s.line}/>}
              {chosen&&!!c&&j-i===a/4&&<path d={"M"+step*.3+" "+step*.3+"l"+step*.4+" "+step*.4+"m0 "+(-step*.4)+"l"+(-step*.4)+" "+step*.4} className={s.span}/>}
            </g>;
          })}
        </g>)}
      </svg>
      <p>Pairs shown · {count}{c?" · crosses mark squares":""}</p>
      <button type="button" disabled={b>=lines} onClick={()=>change(1,b+1)}>Add row</button>
      <button type="button" onClick={()=>change(2,1-c)}>{c?"Hide squares":"Flag squares"}</button>
    </div>;
  }
  const fixed=model==="s7ClockFamily",n=fixed?12:a,diagonal=fixed?e:d;
  const order=fixed?clockFamily(v)?.order??[]:dialShape(v);
  const xy=(k:number,r=129)=>[r*Math.sin(k*2*Math.PI/n),-r*Math.cos(k*2*Math.PI/n)];
  const caption=order.length?"Outline in order "+order.join(", "):fixed?"Choose four different marks":n%2?"No opposite marks":"Choose different diameters";
  return <div className={s.lab}>
    <svg viewBox="-180 -180 360 360" role="img" aria-label={n+" marks clockwise from zero at the top. "+caption+(diagonal&&order.length?". Diagonals shown.":"")}>
      <circle r="129" className={s.axis}/>
      {!!order.length&&<polygon points={order.map(k=>xy(k)).join(" ")} className={s.line} style={{fill:"var(--jade)",fillOpacity:.1}}/>}
      {!!diagonal&&!!order.length&&[0,1].map(i=><path key={i} d={"M"+xy(order[i])+"L"+xy(order[i+2])} className={s.other}/>)}
      <circle r="4" className={s.dot}/>
      {range(n).map(k=>{
        const [x,y]=xy(k),[u,w]=xy(k,154),active=order.includes(k);
        return <g key={k}>
          <circle cx={x} cy={y} r={active?6:3.5} className={active?s.point:s.dot}/>
          <text x={u} y={w+6} textAnchor="middle" style={{textDecoration:active?"underline":"none"}}>{k}</text>
        </g>;
      })}
    </svg>
    <p>{caption}</p>
    <button type="button" onClick={()=>change(fixed?4:3,1-diagonal)}>{diagonal?"Hide diagonals":"Draw diagonals"}</button>
    <button type="button" onClick={()=>change(fixed?3:2,((fixed?d:c)+1)%n)}>{fixed?"Move fourth mark":"Move second start"}</button>
  </div>;
}
