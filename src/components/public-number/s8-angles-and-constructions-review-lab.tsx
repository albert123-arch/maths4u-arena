import type {ActivityProps} from "@/lib/public-activities";
import s from "./curve-plane.module.css";
import type {AngleReview8Model} from "@/lib/public-s8-angles-and-constructions-review-tools";
export default function AngleReview8Lab({values:[a,b,h,on],change}:ActivityProps<AngleReview8Model>){
  const run=(angle:number)=>1/Math.tan(angle*Math.PI/180);
  const A=[240-h*run(a),54],B=[240+h*run(b),54],C=[240-(165-h)*run(b),219],D=[240+(165-h)*run(a),219],O=[240,54+h];
  return <div className={s.lab}>
    <svg viewBox="0 0 480 278" role="img" aria-label={"Parallel lines AB above CD. A and C on the left. AD and BC meet at O. BAO is "+a+"°, ABO is "+b+"°."}>
      {on===1&&<>
        <polygon points={[A,B,O].join(" ")} fill="var(--jade)" opacity=".2"/>
        <polygon points={[C,D,O].join(" ")} fill="var(--copper)" opacity=".22"/>
      </>}
      <path className={s.axis} d="M15 54H465M15 219H465M29 46l13 8 -13 8M29 211l13 8 -13 8"/>
      <path className={s.span} d={"M"+A+"L"+D}/>
      <path className={s.line} d={"M"+B+"L"+C}/>
      {[A,B,C,D,O].map(([x,y],i)=><g key={i}>
        <circle cx={x} cy={y} r={4} className={s.dot}/>
        <text textAnchor="middle" x={x+(i===4?22:0)} y={y+(i===4?6:i<2?-15:28)}>{"ABCDO"[i]}</text>
      </g>)}
    </svg>
    <button type="button" onClick={()=>change(3,1-on)} aria-pressed={!!on}>Shade both triangles</button>
    <p>AB parallel to CD · A–O–D · B–O–C</p>
  </div>;
}
