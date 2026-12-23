import type {ActivityProps} from "@/lib/public-activities";
import {colourTile,mosaic,mosaicTests,overlay,signs,starPoints,type ShapeSymmetryModel} from "@/lib/public-s7-shape-symmetry-tools";
import s from "./curve-plane.module.css";

const points=(p:number[][])=>p.map(v=>v.join(",")).join(" ");
export default function ShapeSymmetryLab({model,values:v,change}:ActivityProps<ShapeSymmetryModel>){
  const [a,b,c,d]=v;
  if(model==="s7Mosaic"){
    const {cells,image}=mosaic(v);
    const list=(row:boolean[])=>row.flatMap((x,i)=>x?[i+1]:[]).join(", ")||"none";
    return <div className={s.lab}>
      <p>{mosaicTests[b-1]}</p>
      <svg viewBox="0 0 366 200" role="img" aria-label={"Shaded cells from top left, row by row. Original "+list(cells)+". After "+mosaicTests[b-1]+", "+list(image)}>
        {[cells,image].map((row,j)=><g key={j} transform={"translate("+(15+184*j)+" 12)"}>
          {row.map((filled,i)=><g key={i} transform={"translate("+(i%3*50)+" "+(Math.floor(i/3)*50)+")"}>
            <rect width="50" height="50" stroke="currentColor" fill={filled?"var(--jade)":"var(--page)"}/>
            <text x="25" y="31" textAnchor="middle" style={{fill:filled?"var(--on)":"currentColor"}}>{i+1}</text>
            {!!c&&cells[i]!==image[i]&&<circle cx="25" cy="25" r="19" className={s.span}/>}
          </g>)}
          <text x="75" y="177" textAnchor="middle">{j?"Image":"Original"}</text>
        </g>)}
      </svg>
      <div role="group" aria-label="Change cells">
        {cells.map((x,i)=><button key={i} type="button" aria-label={"Cell "+(i+1)} aria-pressed={x} onClick={()=>change(0,colourTile(a,i))}>{i+1}</button>)}
      </div>
      <button type="button" onClick={()=>change(1,b%8+1)}>Next test</button>
      <button type="button" onClick={()=>change(2,1-c)}>{c?"Hide rings":"Ring changes"}</button>
    </div>;
  }
  const star=model==="s7StarTurn",mirror=star?d:c;
  const vertices=star?starPoints(a,b):signs[a-1].vertices;
  const angle=star?(mirror?90:c*180/a):b;
  const {image}=overlay([vertices,angle,mirror]);
  const title=star?a+" tips"+(b?" with swept notches":" with centred notches"):signs[a-1].name;
  const test=(mirror?"Mirror at ":"Turn through ")+Number(angle.toFixed(2))+"°";
  return <div className={s.lab}>
    <p>{title} · {test}</p>
    <svg viewBox="-158 -130 316 260" role="img" aria-label={title+(star?"":" inside a circular border")+". "+test+(star||d?". Dashed copy over original.":"")}>
      <g transform="scale(1 -1)">
        {!star&&<circle r="118" className={s.axis}/>}
        <polygon points={points(vertices)} fill="var(--jade)" fillOpacity=".24" stroke="currentColor" strokeWidth="3"/>
        {!!mirror&&<path transform={"rotate("+angle+")"} d="M-126 0H126" className={s.guide}/>}
        {(star||!!d)&&<polygon points={points(image)} className={s.other}/>}
        <circle r="4" fill="currentColor"/>
      </g>
    </svg>
    <button type="button" onClick={()=>change(star?3:2,1-mirror)}>{mirror?"Test a turn":"Test a mirror"}</button>
    {star?<><button type="button" onClick={()=>change(1,1-b)}>{b?"Centre notches":"Sweep notches"}</button>
      <button type="button" disabled={!!mirror} onClick={()=>change(2,c>=2*a?0:c+1)}>Next half-step</button></>:
      <button type="button" onClick={()=>change(3,1-d)}>{d?"Hide copy":"Show copy"}</button>}
  </div>;
}
