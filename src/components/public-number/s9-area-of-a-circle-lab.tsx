import type {ActivityProps} from "@/lib/public-activities";
import {badge9,badgeNames9,gridCount9,type CircleArea9Model} from "@/lib/public-s9-area-of-a-circle-tools";
import s from "./curve-plane.module.css";

export default function CircleArea9Lab({model,values:v,change}:ActivityProps<CircleArea9Model>){
  const [r,n,mode]=v;
  if(model==="s9Slices"){
    const radius=101,half=Math.PI/(2*n),w=radius*Math.sin(half),h=radius*Math.cos(half);
    return <div className={s.lab}>
      <svg role="img" viewBox="0 0 440 253" aria-label={2*n+" equal sectors of radius "+r+(mode?" arranged alternately.":" arranged in a circle.")}>
        {Array.from({length:2*n},(_,i)=>{
          const t=mode?"translate("+(220+w*(i-n+.5))+" "+(126+(i%2?-h:h)/2)+") rotate("+(i%2?180:0)+")":"translate(220 126) rotate("+i*180/n+")";
          return <path key={i} d={"M0 0L"+(-w)+" "+(-h)+"A101 101 0 0 1 "+w+" "+(-h)+"Z"} transform={t}
            fill={i%2?"var(--jade)":"var(--copper)"} fillOpacity=".38" stroke="currentColor" strokeWidth="1"/>;
        })}
      </svg>
      <p>{2*n} pieces · radius {r} · half the rim = {r}π</p>
      <button type="button" aria-pressed={!!mode} onClick={()=>change(2,1-mode)}>Rearrange</button>
      <button type="button" disabled={n===32} onClick={()=>change(1,Math.min(n*2,32))}>Finer sectors</button>
    </div>;
  }
  if(model==="s9DiscGrid"){
    const {cells,full,part}=gridCount9(r),scale=135/r;
    return <div className={s.lab}>
      <svg viewBox="-190 -143 380 286" role="img" aria-label={"Circle of radius "+r+" on a unit grid with "+full+" complete and "+part+" partly covered cells."}>
        {cells.map(({x,y,full,touched},i)=><rect key={i} x={x*scale} y={y*scale} width={scale} height={scale}
          stroke="currentColor" strokeWidth=".55" fill={full?"var(--jade)":touched&&n?"var(--copper)":"none"} fillOpacity=".31"/>)}
        <circle r="135" className={s.axis}/>
      </svg>
      {!!mode&&<p>{full} full · {part} partial</p>}
      <button type="button" aria-pressed={!!n} onClick={()=>change(1,1-n)}>Partial cells</button>
      <button type="button" aria-pressed={!!mode} onClick={()=>change(2,1-mode)}>Show counts</button>
    </div>;
  }
  const pieces=v.slice(1,5),{area,frame}=badge9(v.slice(0,5));
  return <div className={s.lab}>
    <svg viewBox="-200 -146 400 292" role="img" aria-label={"Central square of side "+r+". Clockwise from top "+pieces.map(i=>badgeNames9[i-1]).join(", ")}>
      <rect x="-136" y="-136" width="272" height="272" className={s.other}/>
      <rect x="-68" y="-68" width="136" height="136" stroke="currentColor" fill="var(--jade)" fillOpacity=".24"/>
      <text y="5" textAnchor="middle">{r} × {r}</text>
      {pieces.map((k,i)=>k===4?null:<path key={i} transform={"rotate("+90*i+")"} d={k===1?"M-68 -68L0 -136L68 -68Z":k===2?"M-68 -68v-68h136v68Z":"M-68 -68a68 68 0 0 1 136 0Z"} stroke="currentColor" fill="var(--copper)" fillOpacity=".36"/>)}
    </svg>
    {["Top","Right","Bottom","Left"].map((label,i)=><button key={i} type="button" onClick={()=>change(i+1,pieces[i]%4+1)}>{label} · {badgeNames9[pieces[i]-1]}</button>)}
    <button type="button" aria-pressed={!!v[5]} onClick={()=>change(5,1-v[5])}>Show area</button>
    {!!v[5]&&<p>Badge {area.toFixed(2)} · frame {frame} square units (badge to 2 d.p.)</p>}
  </div>;
}
