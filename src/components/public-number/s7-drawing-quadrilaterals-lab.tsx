import type {ActivityProps} from "@/lib/public-activities";
import {toolDistance,type DrawingQuadrilateralsModel} from "@/lib/public-s7-drawing-quadrilaterals-tools";
import s from "./curve-plane.module.css";

const steps=["Draw AB","Construct AD perpendicular to AB","Construct BC perpendicular to AB","Join D to C"];
export default function DrawingQuadrilateralsLab({model,values:v,change}:ActivityProps<DrawingQuadrilateralsModel>){
  const [a,b,c,d,e]=v;
  if(model==="s7SetSquare"){
    const px=(a-50)*3,py=-b*3,fx=(c-50)*3,{offset}=toolDistance(v);
    return <div className={s.lab}>
      <svg viewBox="-214 -246 428 340" role="img" aria-label={"AB is 100 mm long. P is "+b+" mm above mark "+a+". Set square at mark "+c+(e?". Parallel through P.":"")}>
        <g transform={"rotate("+d+")"}>
          <path className={s.axis} d="M-150 0H150"/>
          {Array.from({length:101},(_,i)=><path key={i} d={"M"+(i*3-150)+" 0v"+(i%10?i%5?5:9:15)} stroke="currentColor"/>)}
          {[0,20,40,60,80,100].map(i=><text key={i} x={3*i-150} y="36" textAnchor="middle">{i}</text>)}
          <text x="-174" y="6">A</text><text x="162" y="6">B</text>
          <g transform={"translate("+fx+" 0) scale("+(c>50?-1:1)+" 1)"}>
            <path d="M0 0V-168L100 0Z" className={s.line} style={{fill:"var(--jade)",fillOpacity:.1}}/>
            <path d="M0 -14H14V0" className={s.axis}/>
          </g>
          {!!e&&<path d={"M-150 "+py+"h300"} className={s.guide}/>}
          <path d={"M"+px+" "+py+"L"+fx+" 0"} className={s.span}/>
          <circle cx={px} cy={py} r="5" className={s.point}/>
          <text x={px+(a>50?-17:8)} y={py-8}>P</text>
          <circle cx={fx} r="4" fill="currentColor"/>
          <text x={fx+(c>50?9:-22)} y="-6">F</text>
        </g>
      </svg>
      <p>{offset?"Slide F until the tall edge passes through P.":"PF is perpendicular to AB."}</p>
      <button type="button" onClick={()=>change(2,a)}>Align with P</button>
      <button type="button" onClick={()=>change(4,1-e)}>{e?"Hide parallel":"Draw parallel"}</button>
    </div>;
  }
  const x=3*a,y=-3*b,z=-3*c;
  return <div className={s.lab}>
    <svg viewBox="-43 -241 375 290" role="img" aria-label={"Step "+d+". "+steps[d-1]+". AB "+a+" mm"+(d>=2?", AD "+b+" mm":"")+(d>=3?", BC "+c+" mm":"")+(d===4&&e?", with diagonals":"")}>
      <path d={"M0 0H"+x} className={s.axis}/>
      <text x="-21" y="6">A</text><text x={x+9} y="6">B</text>
      <text x={x/2} y="28" textAnchor="middle">{a} mm</text>
      {d>=2&&<>
        <path d={"M0 0V"+y} className={s.line}/><path d="M0 -13h13v13" className={s.axis}/>
        <text x="-7" y={y-10}>D</text><text x="-8" y={y/2+5} textAnchor="end">{b}</text>
      </>}
      {d>=3&&<>
        <path d={"M"+x+" 0V"+z} className={s.line}/><path d={"M"+x+" -13h-13v13"} className={s.axis}/>
        <text x={x-6} y={z-10}>C</text><text x={x+8} y={z/2+5}>{c}</text>
      </>}
      {d===4&&<path d={"M0 "+y+"L"+x+" "+z} className={s.span}/>}
      {d===4&&!!e&&<path d={"M0 0L"+x+" "+z+"M0 "+y+"L"+x+" 0"} className={s.guide}/>}
    </svg>
    <p>Step {d} · {steps[d-1]} · lengths in mm</p>
    <button type="button" onClick={()=>change(3,d===4?1:d+1)}>{d===4?"Start again":"Next step"}</button>
    {d===4&&<button type="button" onClick={()=>change(4,1-e)}>{e?"Hide diagonals":"Draw diagonals"}</button>}
  </div>;
}
