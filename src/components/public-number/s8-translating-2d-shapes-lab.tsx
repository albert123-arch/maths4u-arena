import type {ActivityProps} from "@/lib/public-activities";
import {showPoint} from "@/lib/public-simple-plane-transformations-tools";
import {vectorTrace8,imageTest8,type TranslateShapes8Model} from "@/lib/public-s8-translating-2d-shapes-tools";
import {CoordinateGrid} from "./coordinate-grid";
import {LessonFormula} from "../lesson-formula";
import s from "./curve-plane.module.css";

export default function TranslateShapes8Lab({model,values:v,change}:ActivityProps<TranslateShapes8Model>){
  const compare=model==="s8ImageTest",trace=vectorTrace8(compare?[...v.slice(0,4),1,100]:v);
  const {start,end}=compare?imageTest8(v):trace;
  const image=compare?end:trace.position,index=compare?v[5]-1:0;
  const caption=(compare?"Candidate "+(v[4]+1)+" · "+"ABC"[index]:"Move "+v[5]+"% · A")+" "+showPoint(start[index])+" → "+showPoint(image[index]);
  return <div className={s.lab}>
    <p>{caption}</p>
    {!compare&&<p>Translation vector <LessonFormula tex={"\\begin{pmatrix}"+v[2]+"\\\\"+v[3]+"\\end{pmatrix}"}/></p>}
    <CoordinateGrid points={[...start,...end]} label={caption+". Object "+start.map(showPoint).join(" ")+". Image at this step "+image.map(showPoint).join(" ")}>{map=><>
      <polygon points={start.map(map).join(" ")} className={s.axis}/>
      {start.map((p,i)=>{
        if(compare?i!==index:!v[6]&&i!==0)return null;
        const [x,y]=map(p),[u,w]=map(end[i]),angle=Math.atan2(w-y,u-x)*180/Math.PI;
        return <g key={i}>
          <line x1={x} y1={y} x2={u} y2={w} className={s.guide}/>
          {Math.hypot(u-x,w-y)>15&&<path transform={"translate("+u+" "+w+") rotate("+angle+")"} className={s.span} d="M-13 -6L0 0L-13 6"/>}
        </g>;
      })}
      <polygon points={image.map(map).join(" ")} className={s.line}/>
      <circle cx={map(start[index])[0]} cy={map(start[index])[1]} r="6" className={s.point}/>
      <circle cx={map(image[index])[0]} cy={map(image[index])[1]} r="5" className={s.partner}/>
    </>}</CoordinateGrid>
    {compare?<><button type="button" onClick={()=>change(4,(v[4]+1)%5)}>Next candidate</button>
      {["A","B","C"].map((name,i)=><button key={name} type="button" aria-pressed={index===i} onClick={()=>change(5,i+1)}>{name} to {name}′</button>)}</>:
      <>{[0,50,100].map(p=><button key={p} type="button" aria-pressed={v[5]===p} onClick={()=>change(5,p)}>{p}%</button>)}
        <button type="button" aria-pressed={!!v[6]} onClick={()=>change(6,1-v[6])}>All traces</button></>}
  </div>;
}
