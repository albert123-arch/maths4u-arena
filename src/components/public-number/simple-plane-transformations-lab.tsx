import type {ActivityProps} from "@/lib/public-activities";
import {scene,showPoint,turnName,type PlaneMovesModel,type Point} from "@/lib/public-simple-plane-transformations-tools";
import {CoordinateGrid} from "./coordinate-grid";
import s from "./curve-plane.module.css";

export default function PlaneMovesLab({model,values:v,change}:ActivityProps<PlaneMovesModel>){
  const [x,y,a,b]=v,g=v.length-1;
  const choices=(i:number,names:string[],values?:number[])=>names.map((name,j)=>{
    const t=values?.[j]??j;
    return <button key={name} type="button" aria-pressed={v[i]===t} onClick={()=>change(i,t)}>{name}</button>;
  });
  if(model==="pmPrint"){
    const scale=Math.min(148/x,138/y)/Math.max(1,a/100);
    return <div className={s.lab}>
      <p>Original {x} × {y} · scale {a}%</p>
      <svg role="img" viewBox="0 0 370 196" aria-label={"Original and resized photograph at "+a+" percent"}>
        {[1,a/100].map((factor,i)=>{
          const w=x*scale*factor,h=y*scale*factor;
          return <g key={i} transform={"translate("+(92+i*185-w/2)+" "+(84-h/2)+")"}>
            <rect width={w} height={h} fill="var(--jade)" fillOpacity=".15" stroke="currentColor"/>
            <path d={`M0 ${h}L${w*.45} ${h*.3}L${w*.65} ${h*.65}L${w*.83} ${h*.48}L${w} ${h}Z`} fill="var(--jade)"/>
            <circle cx={w*.76} cy={h*.21} r={Math.min(w,h)*.12} fill="var(--copper)"/>
          </g>;
        })}
        <text x="92" y="183" textAnchor="middle">Original</text><text x="277" y="183" textAnchor="middle">Image</text>
      </svg>
      {choices(2,["Half","Original size","Double"],[50,100,200])}
    </div>;
  }
  const {original,image,centre,name}=scene(model,v),room=model==="pmRoom",mirror=model==="pmReflect";
  const anchor=room||model==="pmScale"||model==="pmTurn";
  const edge:Point[]=mirror?a===0?[[b,-200],[b,200]]:a===1?[[-200,b],[200,b]]:
    [[-200,b+(a===2?-200:200)],[200,b+(a===2?200:-200)]]:[];
  const extra:Point[]=room?[[10,8]]:anchor?[centre]:[];
  return <div className={s.lab}>
    <p>{name}</p>
    <CoordinateGrid points={[...original,...image,...extra]} label={name+". A "+showPoint(original[0])+" to A prime "+showPoint(image[0])}>
      {(map,unit)=><>
        {room&&<rect x={map([0,8])[0]} y={map([0,8])[1]} width={10*unit} height={8*unit} className={s.axis}/>}
        {mirror&&<polyline points={edge.map(map).join(" ")} className={s.other}/>}
        {!!v[g]&&original.map((p,i)=><polyline key={i} points={(anchor?[p,centre,image[i]]:[p,image[i]]).map(map).join(" ")} className={s.guide}/>)}
        {[original,image].map((pts,i)=><g key={i}>
          {pts.length>1&&<polygon points={pts.map(map).join(" ")} stroke={i?"var(--copper)":"var(--jade)"} strokeWidth="3" strokeDasharray={i?"7 3":undefined} fill={i?"var(--copper)":"var(--jade)"} fillOpacity=".15"/>}
          {pts.map((p,j)=><circle key={j} cx={map(p)[0]} cy={map(p)[1]} r={j?4:i?6:9} className={i?s.point:s.partner}/>)}
        </g>)}
        {anchor&&<circle cx={map(centre)[0]} cy={map(centre)[1]} r="10" className={s.axis}/>}
      </>}
    </CoordinateGrid>
    <p>A {showPoint(original[0])} → A′ {showPoint(image[0])}{original.length>1?" · dashed image":""}</p>
    {mirror&&<div>{choices(2,["Vertical","Horizontal","Rising diagonal","Falling diagonal"])}</div>}
    {(model==="pmTurn"||room)&&<div>{choices(4,[0,1,2,3].map(turnName))}</div>}
    {model==="pmScale"&&<div>{choices(4,["Half","Double","Triple"],[.5,2,3])}</div>}
    {!room&&<div>{choices(g-1,["Point","Triangle","Rectangle","Arrow"])}</div>}
    <button type="button" aria-pressed={!!v[g]} onClick={()=>change(g,1-v[g])}>Construction lines</button>
    {original.length>1&&<details><summary>Matching vertices</summary><table>
      <caption>Before and after</caption><thead><tr><th>Vertex</th><th>Original</th><th>Image</th></tr></thead>
      <tbody>{original.map((p,i)=><tr key={i}><th scope="row">{"ABCDEFG"[i]}</th><td>{showPoint(p)}</td><td>{showPoint(image[i])}</td></tr>)}</tbody>
    </table></details>}
  </div>;
}
