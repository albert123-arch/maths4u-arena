import type {ActivityProps} from "@/lib/public-activities";
import {microscope9,type SmallNumbers9Model} from "@/lib/public-s9-small-numbers-tools";
import {notation,power} from "@/lib/public-standard-tools";
import s from "./curve-plane.module.css";

export default function SmallNumbers9Lab({values:v,change}:ActivityProps<SmallNumbers9Model>){
  const [a,m,b,n,z,show]=v,r=microscope9(v);
  return <div className={s.lab}>
    <p>A · {notation(a,m)} m &nbsp; B · {notation(b,n)} m</p>
    <svg role="img" viewBox="0 0 420 202" aria-label={"Magnification "+power(z)+". Image lengths on a 100 mm scale. A "+r.a.mm+" mm. B "+r.b.mm+" mm."}>
      <text x="210" y="27" textAnchor="middle">Image scale · mm</text>
      {Array.from({length:11},(_,i)=><g key={i}>
        <path d={"M"+(44+i*34)+" 51v126"} className={s.axis} opacity={i%2 ? .3 : .7}/>
        {i%2===0&&<text textAnchor="middle" x={44+i*34} y="196">{i*10}</text>}
      </g>)}
      {[r.a,r.b].map((item,i)=><g key={i} transform={"translate(0 "+(76+65*i)+")"}>
        <text x="16" y="6">{i?"B":"A"}</text>
        <rect x="44" y="-12" width={3.4*item.visible} height="24" fill={i?"var(--copper)":"var(--jade)"}/>
        {item.cropped?<path d="M390 -10l11 10-11 10" className={s.line}/>:<path d={"M"+(44+3.4*item.visible)+" -16v32"} className={s.axis}/>}
      </g>)}
    </svg>
    <p>Magnification × {power(z)} · A {r.a.mm} mm{r.a.cropped?" (cropped)":""} · B {r.b.mm} mm{r.b.cropped?" (cropped)":""}</p>
    <button type="button" disabled={!z} onClick={()=>change(4,z-1)}>Zoom out</button>
    <button type="button" disabled={z===9} onClick={()=>change(4,z+1)}>Zoom in</button>
    <button type="button" aria-pressed={!!show} onClick={()=>change(5,1-show)}>Show ratio</button>
    {!!show&&<p>A ÷ B {r.ratio.approx?"≈":"="} {r.ratio.text}</p>}
  </div>;
}
