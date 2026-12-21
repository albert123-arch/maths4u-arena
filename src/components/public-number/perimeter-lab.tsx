import type {ReactNode} from "react";
import type {ActivityProps} from "@/lib/public-activities";
import {approx,panel,type PerimeterModel} from "@/lib/public-perimeter-tools";
import {boxMesh} from "@/lib/public-solid-view";
import {SolidTurn} from "@/components/public-number/solid-turn";
import s from "./perimeter-lab.module.css";

export default function PerimeterLab({model,values,change}:ActivityProps<PerimeterModel>){
  const [a,b,c,d,e]=values;
  const choose=(index:number,n:number,label:string)=><button type="button" aria-pressed={values[index]===n} onClick={()=>change(index,n)}>{label}</button>;
  function diagram(label:string,note:string,shape:ReactNode,buttons:ReactNode){
    return <div className={s.lab}>
      <svg role="img" aria-label={label+". "+note} viewBox="0 0 520 300">
        <text x="260" y="27">{label}</text>{shape}
        <text x="260" y="288">{note}</text>
      </svg>
      <div className={s.keys}>{buttons}</div>
    </div>;
  }
  if(model==="paUnits"){
    const lines=Array.from({length:a-1},(_,i)=>i+1-a/2);
    return <div className={s.lab}>
      <p>Cube · {a} cm per edge · 1 cm grid on top</p>
      <SolidTurn mesh={boxMesh(a,a,a)} turn={b} rotate={angle=>change(1,angle)} label={"Cube of side "+a+" cm with a gridded lid"} overlay={({point})=>
        <g className={s.grid}>
          {lines.map(n=><g key={n}>
            <polyline points={point([n,a/2,-a/2])+" "+point([n,a/2,a/2])}/>
            <polyline points={point([-a/2,a/2,n])+" "+point([a/2,a/2,n])}/>
          </g>)}
          <polyline className={s.mark} points={point([-a/2,a/2,-a/2])+" "+point([a/2,a/2,-a/2])}/>
        </g>}/>
    </div>;
  }
  if(model==="paHeight"){
    const l=Math.min(d,0),r=Math.max(a,d+b),k=Math.min(428/(r-l),190/c);
    const x=260-k*(l+r)/2,y=150+c*k/2,u=x+d*k,v=y-c*k,end=x+a*k;
    const tick=Math.min(13,k*c/2,Math.max(u-x,end-u)/2)*(end-u>=u-x?1:-1);
    return diagram("Base "+a+" · top "+b+" · height "+c,"Horizontal shift "+d+" · dashed height",<>
      <polygon className={s.shape} points={[[x,y],[end,y],[u+b*k,v],[u,v]].join(" ")}/>
      <path className={s.faint} d={"M"+(x+l*k)+" "+y+"H"+(x+r*k)}/>
      <path className={s.seam} d={"M"+u+" "+v+"V"+y}/>
      <path className={s.mark} d={"M"+u+" "+(y-Math.abs(tick))+"h"+tick+"V"+y}/>
    </>,<>{choose(1,0,"Triangle")}{choose(1,a,"Parallelogram")}{choose(3,0,"Align left")}</>);
  }
  if(model==="paCorner"){
    const {width:w,height:h}=panel(values),k=Math.min(420/w,194/h);
    const x=260-k*w/2,y=150-k*h/2,left=(e?a/2:a)*k;
    return diagram("Outer "+w+" × "+h+" · cut "+c+" × "+d,e?"Two new vertical walls":"Two edges replaced",<g transform={"translate("+x+" "+y+")"}>
      <rect className={s.faint} width={k*w} height={k*h}/>
      <path className={s.shape} d={"M0 0H"+left+"v"+d*k+"h"+c*k+(e?"V0H"+k*w:"")+"V"+k*h+"H0Z"}/>
      <path className={s.mark} d={"M"+left+" 0v"+d*k+"h"+c*k+(e?"V0":"")}/>
    </g>,<>{choose(4,0,"Corner cut")}{choose(4,1,"Middle cut")}</>);
  }
  if(model==="paFence"){
    const h=b-a,k=Math.min(420/a,190/h);
    return diagram("Fence length "+2*b+" units",a+" by "+h+" · unit squares",<g transform={"translate("+(260-k*a/2)+" "+(150-k*h/2)+")"}>
      <rect className={s.shape} width={a*k} height={h*k}/>
      <g className={s.grid}>{Array.from({length:a-1},(_,i)=><path key={i} d={"M"+(i+1)*k+" 0V"+h*k}/>)}
        {Array.from({length:h-1},(_,i)=><path key={i} d={"M0 "+(i+1)*k+"H"+a*k}/>)}</g>
    </g>,<>{choose(0,1,"Long strip")}{choose(0,Math.min(15,Math.floor(b/2)),"Best on slider")}</>);
  }
  if(model==="paRing"){
    const inner=a/(a+b)*98;
    return diagram("Outer radius "+approx(a+b)+" · hole "+a,"Square side "+approx(2*(a+b))+" · rim "+b,<>
      <rect className={s.faint} x={162} y={52} width={196} height={196}/>
      <circle className={s.shape} cx={260} cy={150} r={98}/>
      {a>0&&<circle cx={260} cy={150} r={inner} fill="var(--page)" stroke="currentColor" strokeWidth={2}/>}
      <path className={s.seam} d={"M260 150h"+inner}/><path className={s.mark} d={"M"+(260+inner)+" 150H358"}/>
      <circle cx={260} cy={150} r={3}/>
    </>,<>{choose(0,0,"Solid disc")}{choose(0,b,"Hole radius = rim")}</>);
  }
  if(model==="paArc"){
    const t=b*Math.PI/180;
    const arc="M260 52A98 98 0 "+(b>180?1:0)+" 1 "+(260+98*Math.sin(t))+" "+(150-98*Math.cos(t));
    return diagram("Radius "+a+" · sweep "+b+"°","Solid curve = arc",<>
      <circle className={s.faint} cx="260" cy="150" r="98"/>
      <path className={s.shape} d={arc+"L260 150Z"}/>
      <path className={s.mark} d={arc} style={{strokeWidth:6}}/><circle cx="260" cy="150" r="4"/>
    </>,<>{choose(1,90,"Quarter")}{choose(1,120,"Third")}<button type="button" onClick={()=>change(1,360-b)}>Other sector</button></>);
  }
  const k=Math.min(406/(2*a+b),96/a),x=260-(2*a+b)*k/2,y=150-a*k,w=(a+b)*k,r=a*k;
  const curve="M"+(x+w)+" "+y+"a"+r+" "+r+" 0 0 "+(c?0:1)+" 0 "+2*r;
  return diagram("Rectangle "+(a+b)+" × "+2*a+" · radius "+a,c?"A semicircle removed":"A semicircle added",<>
    <path className={s.shape} d={curve+"H"+x+"V"+y+"Z"}/>
    <path className={s.mark} d={curve}/><path className={s.seam} d={"M"+(x+w)+" "+y+"v"+2*r}/>
  </>,<>{choose(2,0,"Add end")}{choose(2,1,"Cut hollow")}</>);
}
