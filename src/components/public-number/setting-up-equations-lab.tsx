import type {ActivityProps} from "@/lib/public-activities";
import {residual,type SettingUpModel} from "@/lib/public-setting-up-equations-tools";
import s from "./curve-plane.module.css";

export default function SettingUpLab({model,values:v,change}:ActivityProps<SettingUpModel>){
  const [a,b,k,x,flip]=v;
  const toggle=(i:number,label:string)=><button type="button" aria-pressed={!!v[i]} onClick={()=>change(i,1-v[i])}>{label}</button>;
  if(model==="eqCorners"){
    const point=(i:number)=>[190+112*Math.sin(2*Math.PI*i/a),134-112*Math.cos(2*Math.PI*i/a)];
    const p=Array.from({length:a},(_,i)=>point(i)),start=(b-1)%a;
    return <div className={s.lab}>
      <p>Start at vertex {start+1} of {a}</p>
      <svg viewBox="0 0 380 268" role="img" aria-label={a+" sides, diagonals from "+(k?"all vertices":"vertex "+(start+1))}>
        <polygon points={p.join(" ")} className={s.axis}/>
        {p.map(([u,w],i)=><g key={i}>
          {p.map(([h,t],j)=>Math.abs(i-j)>1&&Math.abs(i-j)<a-1&&(k?i<j:i===start)?<line key={j} x1={u} y1={w} x2={h} y2={t} className={s.span} style={{strokeWidth:k?1:2.5}}/>:null)}
          <circle cx={u} cy={w} r={i===start?7:4} className={i===start?s.partner:s.dot}/>
        </g>)}
      </svg>
      {toggle(2,"All diagonals")}
    </div>;
  }
  if(model==="eqCross"){
    const lo=Math.min(a,b,x,0)-2,hi=Math.max(a,b,x,0)+2;
    const f=(t:number)=>(flip?-1:1)*residual([a,b,k,t]);
    const vals=[f(lo),f(hi),f((a+b)/2)],min=Math.min(...vals)-1,max=Math.max(...vals)+1;
    const X=(t:number)=>22+346*(t-lo)/(hi-lo),Y=(z:number)=>220-190*(z-min)/(max-min);
    const mid=(lo+hi)/2;
    return <div className={s.lab}>
      <p>Zeros at {a}{a===b?" (double)":" and "+b} · probe {x}</p>
      <svg viewBox="0 0 390 250" role="img" aria-label={"Quadratic difference at "+x+" is "+f(x)}>
        <path d={`M8 ${Y(0)}H381 M${X(0)} 13V235`} className={s.axis}/>
        <path d={`M${X(lo)} ${Y(f(lo))} Q${X(mid)} ${Y(2*f(mid)-(f(lo)+f(hi))/2)} ${X(hi)} ${Y(f(hi))}`} className={s.line}/>
        <path d={`M${X(x)} ${Y(0)}V${Y(f(x))}`} className={s.guide}/>
        {[a,b].map((t,i)=><circle key={i} cx={X(t)} cy={Y(0)} r="5" className={s.dot}/>)}
        <circle cx={X(x)} cy={Y(f(x))} r="6" className={s.point}/>
        <text x="374" y={Y(0)-7}>x</text><text x={X(0)+6} y="18">y</text>
      </svg>
      {toggle(4,"Reflect curve")}
    </div>;
  }
  const cut=model==="eqSlice",h=cut?6:a,w=a+b,r=Math.min(320/w,156/h);
  return <div className={s.lab}>
    <p>{w} × {h}{cut?" · discard a strip of width "+b:""}</p>
    <svg viewBox={cut?"0 0 380 320":"0 0 380 210"} role="img" aria-label={cut?"Strip cut from right edge. Remainder "+a+" by 6.":"Rectangle with sides "+h+" and "+w}>
      <g transform={`translate(${190-w*r/2} 18)`}>
        <rect width={w*r} height={h*r} fill="var(--jade)" fillOpacity={cut||k ? .26 : 0} stroke="currentColor" strokeWidth="2"/>
        {cut?<rect x={a*r} width={b*r} height={h*r} fill="var(--copper)" opacity=".72"/>:k?
          <g className={s.grid}>{Array.from({length:w-1},(_,i)=><path key={i} d={`M${(i+1)*r} 0V${h*r}`}/>)}
            {Array.from({length:h-1},(_,i)=><path key={i} d={`M0 ${(i+1)*r}H${w*r}`}/>)}</g>:
          <path d={`M0 0h${w*r}v${h*r}H0Z`} className={s.span}/>}
        <text x={w*r/2} y={h*r+23} textAnchor="middle">{w}</text><text x="-5" y={h*r/2+6} textAnchor="end">{h}</text>
      </g>
      {cut&&<g transform={`translate(190 258) rotate(${k?90:0})`}><rect x={-8*a} y="-48" width={16*a} height="96" fill="var(--jade)" fillOpacity=".26" stroke="currentColor"/></g>}
    </svg>
    {toggle(2,cut?"Turn remainder":"Show area")}
  </div>;
}
