import type {ActivityProps} from "@/lib/public-activities";
import {dissection9,type SquaresOnRight9Model} from "@/lib/public-s9-squares-on-a-right-triangle-tools";
import s from "./curve-plane.module.css";

const poly=(points:number[][])=>points.map(p=>p.join(",")).join(" ");
export default function SquaresOnRight9Lab({model,values:[x,y,k,show],change}:ActivityProps<SquaresOnRight9Model>){
  if(model==="s9SquareAreas"){
    const scale=376/(Math.max(x,y)+x+y),d=.2*Math.min(x,y);
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 400 400" aria-label={"Right triangle with legs "+x+" and "+y+". Squares on the legs"+(show?" and the hypotenuse.":".")}>
        <g transform={"translate("+(200-x*scale/2)+" "+(200-y*scale/2)+") scale("+scale+")"} stroke="currentColor" strokeWidth={1.6/scale}>
          <rect x="0" y={-x} width={x} height={x} fill="var(--jade)" fillOpacity=".24"/>
          <rect x={-y} width={y} height={y} fill="var(--jade)" fillOpacity=".37"/>
          {!!show&&<polygon points={poly([[x,0],[x+y,x],[y,x+y],[0,y]])} fill="var(--copper)" fillOpacity=".25"/>}
          <polygon points={poly([[0,0],[x,0],[0,y]])} fill="none"/>
          <path d={"M0 "+d+"h"+d+"v-"+d} fill="none"/>
          {!!k&&<g stroke="none" textAnchor="middle" dominantBaseline="middle">
            {[[x/2,-x/2,x,x*x],[-y/2,y/2,y,y*y],...show?[[(x+y)/2,(x+y)/2,Math.hypot(x,y),x*x+y*y]]:[]].map(([u,v,w,z],i)=>
              <text key={i} x={u} y={v} style={{fontSize:Math.min(w*.38,22/scale)}}>{z}</text>)}
          </g>}
        </g>
      </svg>
      <p>Legs {x} and {y}{k?" · areas "+x*x+", "+y*y+(show?", "+(x*x+y*y):""):""}</p>
      <button type="button" aria-pressed={!!k} onClick={()=>change(2,1-k)}>Reveal areas</button>
      <button type="button" aria-pressed={!!show} onClick={()=>change(3,1-show)}>Third square</button>
    </div>;
  }
  const {a,b,points,shift,centre}=dissection9(x,y),scale=198/(a+b);
  const at=(left:number,top:number)=>"translate("+left+" "+top+") scale("+scale+")";
  const line=1.6/scale;
  return <div className={s.lab}>
    <svg role="img" viewBox="0 0 464 280" aria-label={k+" pieces moved from squares of sides "+a+" and "+b+" to the tilted square."}>
      <text x="112" y="27" textAnchor="middle">Sides {a} and {b}</text>
      <text x="347" y="27" textAnchor="middle">Moved {k} of 5</text>
      <g fill="none" stroke="currentColor" strokeWidth={line} strokeDasharray={3/scale}>
        <rect transform={at(112,46+a*scale/2)} x={-a/2} y={-a/2} width={a} height={a}/>
        <rect transform={at(112,261-b*scale/2)} x={-b/2} y={-b/2} width={b} height={b}/>
        <polygon transform={at(347,153)} points={poly([shift,[-shift[1],shift[0]],[-shift[0],-shift[1]],[shift[1],-shift[0]]])}/>
      </g>
      {[0,1,2,3].map(i=><g key={i} transform={(i<k?at(347,153):at(112,46+a*scale/2))+" rotate("+90*i+")"}>
        <polygon transform={i<k?"translate("+shift.join(" ")+")":undefined} points={poly(points)}
          fill="var(--jade)" fillOpacity={show ? .2+i*.12 : .4} stroke="currentColor" strokeWidth={show?line:0}/>
      </g>)}
      <polygon transform={k===5?at(347,153):at(112,261-b*scale/2)} points={poly(centre)} fill="var(--copper)" fillOpacity=".45" stroke="currentColor" strokeWidth={line}/>
    </svg>
    <button type="button" disabled={k===0} onClick={()=>change(2,k-1)}>Move back</button>
    <button type="button" disabled={k===5} onClick={()=>change(2,k+1)}>Move one piece</button>
    <button type="button" aria-pressed={!!show} onClick={()=>change(3,1-show)}>Cut lines</button>
  </div>;
}
