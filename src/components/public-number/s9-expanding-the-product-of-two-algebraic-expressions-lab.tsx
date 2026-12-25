import type {ActivityProps} from "@/lib/public-activities";
import {productCells9,splitShape9,type ExpandAreas9Model} from "@/lib/public-s9-expanding-the-product-of-two-algebraic-expressions-tools";
import {unitTerm} from "@/lib/public-simplifying-tools";
import s from "./curve-plane.module.css";

export default function ExpandAreas9Lab({model,values:v,change}:ActivityProps<ExpandAreas9Model>){
  if(model==="s9SplitShape"){
    const [k,a,b,x,g,r]=v,{w,h,shape,description,report,cut}=splitShape9(v);
    const extra=k===2?3:k===3?w:k===4?2:0,m=Math.min(324/(w+extra),198/h);
    const W=w*m,H=h*m,Y=H+28,L=40,off=k===2?3*m:k===4?2*m:0;
    const top=k===4?w-2:k===3?0:w,base=k===3?2*w:k===4?w+2:w;
    const foot=k===3?W*.68:off;
    const edges=k===5?[[0,H],[0,0],[W-(x+2)*m,0],[W-(x+2)*m,(x+1)*m],[W,(x+1)*m],[W,H]]:
      [[0,H],[foot,0],[foot+top*m,0],[base*m,H]];
    const dims=description+" cm · height "+h+" cm"+(k===5?" · remove "+(x+2)+" by "+(x+1)+" cm":"");
    return <div className={s.lab}>
      <p>{shape} · {k===4?"parallel sides x + "+(a-2)+" and x + "+(a+2):k===3?"base 2(x + "+a+")":"base x + "+a} · height x + {b}{k===5?" · remove (x + 2) by (x + 1)":""}</p>
      <svg role="img" aria-label={shape+" · "+dims} viewBox="0 0 400 267">
        <g transform={"translate("+L+" 28)"}>
          <polygon points={edges.join(" ")} className={s.line} style={{fill:"var(--jade)",fillOpacity:.08}}/>
          {!!g&&<>
            {k===5&&<path d={"M"+(W-(x+2)*m)+" 0H"+W+"V"+(x+1)*m} className={s.other}/>}
            <path d={"M"+foot+" 0V"+H+"m0 -9h9v9"} className={s.guide}/>
            <text x={foot-7} y={H/2+5} textAnchor="end">{h}</text>
          </>}
          {k===4&&<text x={off+top*m/2} y="-7" textAnchor="middle">{top}</text>}
        </g>
        <text textAnchor="middle" x={L+base*m/2} y={Y+22}>{base}</text>
      </svg>
      <p>{dims}</p>
      <button type="button" onClick={()=>change(0,k%5+1)}>Next outline</button>
      <button type="button" aria-pressed={!!g} onClick={()=>change(4,1-g)}>Construction lines</button>
      <button type="button" aria-pressed={!!r} onClick={()=>change(5,1-r)}>Check area</button>
      {!!r&&<p>{cut>0&&<>Subtract {cut} cm² · </>}{report}</p>}
    </div>;
  }
  const [a,b,c,d,x,n,reveal]=v,{formula,labels,report}=productCells9(v);
  const physical=b>0&&d>0,U=physical?300*a*x/(a*x+b):150,V=physical?200*c*x/(c*x+d):100;
  const terms=[unitTerm(a,"x"),unitTerm(b,""),unitTerm(c,"x"),unitTerm(d,"")];
  const count=reveal?4:n;
  return <div className={s.lab}>
    <p>{formula} · {physical?"Area model":"Signed grid"}</p>
    <svg viewBox="0 0 410 270" role="img" aria-label={formula+" with products "+labels.slice(0,count).join(", ")}>
      <g transform="translate(72 44)">
        {terms.map((part,i)=><text key={i} textAnchor="middle" x={i<2?(i?U+300:U)/2:-32} y={i<2?-12:(i===2?V:V+200)/2+5}>{part}</text>)}
        {labels.map((part,i)=>{
          const w=i%2?300-U:U,h=i>1?200-V:V;
          return <g key={i} transform={"translate("+(i%2?U:0)+" "+(i>1?V:0)+")"}>
            <rect width={w} height={h} fill={i===1||i===2?"var(--copper)":"var(--jade)"} opacity={i<count ? .19 : .04}/>
            <rect width={w} height={h} className={s.axis}/>
            {i<count&&h>=22&&w>=part.length*12&&<text x={w/2} y={h/2+5} textAnchor="middle">{part}</text>}
          </g>;
        })}
      </g>
    </svg>
    <button type="button" disabled={!!reveal} onClick={()=>change(5,(n+1)%5)}>{n===4?"Clear cells":"Next cell"}</button>
    <button type="button" aria-pressed={!!reveal} onClick={()=>change(6,1-reveal)}>Collect terms</button>
    {count>0&&<p>In row order · {labels.slice(0,count).join(" · ")}</p>}
    {!!reveal&&<p>{report}</p>}
  </div>;
}
