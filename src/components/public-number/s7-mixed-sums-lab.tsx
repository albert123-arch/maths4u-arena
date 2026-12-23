import type {ActivityProps} from "@/lib/public-activities";
import {mixed} from "@/lib/public-equivalent-tools";
import {boundLabels,mixedTrade,type MixedSumsModel} from "@/lib/public-s7-mixed-sums-tools";
import s from "./curve-plane.module.css";

const range=(n:number)=>Array.from({length:n},(_,i)=>i);
export default function MixedSumsLab({model,values:v,change}:ActivityProps<MixedSumsModel>){
  const [a,b,c,d,e,f,g]=v;
  if(model==="s7MixedTrade"){
    const {unit,left,right,proper}=mixedTrade(v);
    return <div className={s.lab}>
      <p>Whole parts · {a} + {d}</p>
      <svg viewBox="0 0 380 214" role="img" aria-label={proper?left+" and "+right+" parts of size 1/"+unit+(g?" joined":" separate"):"Reduce each numerator below its denominator"}>
        {proper?<>
          {[left,right].map((x,i)=><g key={i} transform={"translate(16 "+(46+82*i)+")"}>
            <text y="-12">{i?"B":"A"} · {i?e:b}/{i?f:c} = {x}/{unit}</text>
            <rect width="168" height="37" className={s.axis}/>
            <rect x="168" width="168" height="37" className={s.grid}/>
            <rect x={i&&g?168*left/unit:0} y={i&&g?-82:0} width={168*x/unit} height="37" fill={i?"var(--copper)":"var(--jade)"}/>
            {unit<=36&&range(2*unit+1).map(j=><path key={j} d={"M"+168*j/unit+" 0v37"} stroke="var(--page)" opacity=".65"/>)}
            <path d="M168 -6v49" className={s.axis}/>
          </g>)}
          <text x="184" y="201" textAnchor="middle">↑ One whole ends here</text>
        </>:<text x="190" y="95" textAnchor="middle">Use proper fractional parts</text>}
      </svg>
      <button type="button" disabled={!proper} onClick={()=>change(6,1-g)}>{g?"Separate strips":"Join strips"}</button>
    </div>;
  }
  if(model==="s7BoardFit"){
    const k=336/Math.max(a+b,c);
    return <div className={s.lab}>
      <svg viewBox="0 0 376 185" role="img" aria-label={"Boards "+a+" and "+b+" eighths against "+c+" eighths of a metre"}>
        <text x="20" y="26">A · {mixed(a,8).label} m</text>
        <text x="202" y="26">B · {mixed(b,8).label} m</text>
        <rect x="20" y="42" width={k*a} height="36" fill="var(--jade)"/>
        <rect x={20+k*a} y="42" width={k*b} height="36" fill="var(--copper)"/>
        <rect x="20" y="105" width={k*c} height="30" className={s.axis}/>
        {!!d&&range(Math.max(a+b,c)+1).map(i=><path key={i} d={"M"+(20+i*k)+" 80v"+(i%8?9:24)} className={s.axis}/>)}
        <text x="20" y="165">Wall · {mixed(c,8).label} m</text>
      </svg>
      <button type="button" onClick={()=>change(3,1-d)}>{d?"Hide eighths":"Show eighths"}</button>
    </div>;
  }
  if(model==="s7MixedWalk"){
    const h=c?b:Math.sqrt(b*b-a*a/4),k=Math.min(270/a,175/h),w=a*k,top=h*k;
    const pts=c?[[0,0],[w,0],[w,-top],[0,-top]]:[[0,0],[w,0],[w/2,-top]];
    const lengths=c?[a,b,a,b]:[a,b,b],done=Math.min(d,pts.length);
    return <div className={s.lab}>
      <svg viewBox="0 0 360 244" role="img" aria-label={(c?"Rectangle":"Isosceles triangle")+" with sides in eighths "+lengths.join(", ")+". Edges walked "+done}>
        <g transform={"translate("+(180-w/2)+" 210)"}>
          <polygon points={pts.join(" ")} className={s.axis}/>
          {pts.map((p,i)=>{
            const q=pts[(i+1)%pts.length];
            return <g key={i}>
              {i<done&&<path d={"M"+p+"L"+q} className={s.line}/>}
              <text x={(p[0]+q[0])/2+(i===1?24:i&&i===pts.length-1?-24:0)} y={(p[1]+q[1])/2+(i===0?24:c&&i===2?-10:5)} textAnchor="middle">{lengths[i]}/8</text>
            </g>;
          })}
          <circle cx={pts[done%pts.length][0]} cy={pts[done%pts.length][1]} r="6" className={s.point}/>
        </g>
      </svg>
      <p>Walked {done} edges · {mixed(lengths.slice(0,done).reduce((s,x)=>s+x,0),8).label} units</p>
      <button type="button" onClick={()=>change(3,done===pts.length?0:d+1)}>{done===pts.length?"Restart walk":"Walk one edge"}</button>
    </div>;
  }
  const {small,large}=boundLabels(a),x=346-300/a;
  return <div className={s.lab}>
    <p>First two numbers · {small} and {small}</p>
    <svg viewBox="0 0 392 173" role="img" aria-label={"Third number "+large+" is below the open endpoint 3"}>
      <path d="M46 87H346M196 77v20" className={s.axis}/>
      {[1,2,3].map(n=><text key={n} x={46+(n-1)*150} y="121" textAnchor="middle">{n}</text>)}
      {[46,346].map(v=><circle key={v} cx={v} cy="87" r="6" className={s.axis} style={{fill:"var(--page)"}}/>)}
      <path d={"M"+x+" 51v30l-4 -8m4 8 4-8"} className={s.line}/>
      <text x={Math.min(329,x)} y="38" textAnchor="middle">{large}</text>
      {!!b&&<text x="196" y="158" textAnchor="middle">Gap to 3 · {mixed(2,a).label}</text>}
    </svg>
    <button type="button" onClick={()=>change(1,1-b)}>{b?"Hide gap":"Show gap"}</button>
    <button type="button" disabled={a>50} onClick={()=>change(0,2*a)}>Double the parts</button>
  </div>;
}
