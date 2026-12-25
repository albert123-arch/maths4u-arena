import type {ActivityProps} from "@/lib/public-activities";
import {squarePyramid8,pyramidNet8,triangleNet8,type PrismSurfaces8Model} from "@/lib/public-s8-calculating-the-surface-area-of-triangular-prisms-and-pyramids-tools";
import {slidingPrism8} from "@/lib/public-s8-calculating-the-volume-of-triangular-prisms-tools";
import {projectSolid} from "@/lib/public-solid-view";
import {TurnStage} from "./solid-turn";
import s from "./curve-plane.module.css";

const shade=(marked:boolean)=>marked?"var(--copper)":"var(--jade)";
const netStyle={fillOpacity:.32,stroke:"currentColor",strokeWidth:1.8};
export default function PrismSurfaces8Lab({model,values:v,change}:ActivityProps<PrismSurfaces8Model>){
  if(model==="s8PyramidNet"){
    const {b,s:slant,vertical}=pyramidNet8(v);
    const [,,turn,base,under]=v,mesh=squarePyramid8(v);
    const view=projectSolid(mesh,turn,under?-32:25),y=-vertical/4;
    const unit=224/(b+2*slant),r=b*unit/2,d=r+slant*unit;
    const colour=(i:number)=>shade((i===0)===!!base);
    return <div className={s.lab}>
      <p>Base {b} × {b} · face height {slant} · vertical height {vertical}</p>
      <TurnStage turn={turn} rotate={a=>change(2,a)} label={"Square pyramid, base side "+b+", face height "+slant+", vertical height "+vertical}>
        {view.visible.map(({index,path,facing})=><polygon key={index} points={path} fill={colour(index)} fillOpacity={.15+.45*facing} stroke="currentColor" strokeWidth="2"/>)}
        <polyline points={[view.point([0,y,b/2]),view.point(mesh.points[4])].join(" ")} className={s.guide}/>
        <polyline points={[view.point([0,y,0]),view.point(mesh.points[4])].join(" ")} className={s.other}/>
      </TurnStage>
      <button type="button" aria-pressed={!!base} onClick={()=>change(3,1-base)}>{base?"Mark triangles":"Mark base"}</button>
      <button type="button" onClick={()=>change(4,1-under)}>{under?"Look from above":"Look from below"}</button>
      <svg role="img" aria-label={"Net of one "+b+" by "+b+" square and four triangles of height "+slant} viewBox="0 0 450 254">
        <g transform="translate(225 127)" {...netStyle}>
          <rect x={-r} y={-r} width={2*r} height={2*r} fill={colour(0)}/>
          {[0,90,180,270].map(a=><polygon key={a} transform={"rotate("+a+")"} fill={colour(1)} points={[-r,-r,r,-r,0,-d].join(" ")}/>)}
          <line x1={0} x2={0} y1={-d} y2={-r} className={s.guide}/>
        </g>
        <text x="212" y={133-(r+d)/2} textAnchor="end">{slant}</text>
      </svg>
      <p>Dashed on face {slant} · through centre {vertical}</p>
    </div>;
  }
  const {b,a,c,x,h,l,widths,perimeter}=triangleNet8(v);
  const [,,,turn,mark,under]=v,mesh=slidingPrism8(b,h,l,100*x/b);
  const view=projectSolid(mesh,turn,under?-30:24);
  const u=Math.min(405/perimeter,216/(2*h+l)),corner=(450-u*perimeter)/2,top=(256-u*l)/2;
  const names=["Both triangles","Base rectangle","Right rectangle","Left rectangle"];
  return <div className={s.lab}>
    <p>End sides {b}, {a}, {c} · end height {h} · length {l}</p>
    <TurnStage turn={turn} rotate={n=>change(3,n)} label={"Triangular prism of length "+l+" with end sides "+widths.join(", ")+". "+names[mark]+" marked"}>
      {view.visible.map(({index,path,facing})=><polygon key={index} points={path} stroke="currentColor" strokeWidth="2" fill={shade(Math.max(0,index-1)===mark)} fillOpacity={.2+.5*facing}/>)}
    </TurnStage>
    <button type="button" onClick={()=>change(4,(mark+1)%4)}>Next face group</button>
    <button type="button" onClick={()=>change(5,1-under)}>{under?"Look from above":"Look from below"}</button>
    <svg role="img" viewBox="0 0 450 256" aria-label={"Net with two triangular ends and three rectangles of widths "+widths.join(", ")+". "+names[mark]+" marked"}>
      <g {...netStyle} transform={"translate("+corner+" "+top+")"}>
        {widths.map((w,i)=><rect key={i} x={u*widths.slice(0,i).reduce((p,q)=>p+q,0)} width={u*w} height={u*l} fill={shade(mark===i+1)}/>)}
        {[0,1].map(i=><polygon key={i} transform={"translate(0 "+i*l*u+") scale(1 "+(2*i-1)+")"} points={[0,0,b*u,0,x*u,h*u].join(" ")} fill={shade(!mark)}/>)}
      </g>
    </svg>
    <p aria-live="polite">{names[mark]} · {mark?widths[mark-1]+" × "+l:"base "+b+" · height "+h}</p>
  </div>;
}
