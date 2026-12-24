import type {ActivityProps} from "@/lib/public-activities";
import {baseProof,roofShape,type TriangleMeasureModel} from "@/lib/public-s7-the-area-of-a-triangle-tools";
import s from "./curve-plane.module.css";

export default function TriangleMeasureLab({model,values:v,change}:ActivityProps<TriangleMeasureModel>){
  const [b,h,d,mode,frame]=v;
  if(model==="s7RoofCut"){
    const r=roofShape(v),u=Math.min(300/b,188/(h+d)),x=180-u*b/2,y=222-(h+d)*u,join=222-u*h;
    return <div className={s.lab}>
      <svg viewBox="0 0 360 255" role="img" aria-label={"Rectangle "+b+" by "+h+". Top strip height "+d+(mode?" with inverted triangular notch.":" with triangular roof.")}>
        {frame===1&&<rect x={x} y={y} width={b*u} height={(h+d)*u} className={s.other}/>}
        <path d={"M"+x+" 222V"+(mode?y:join)+"L180 "+(mode?join:y)+"L"+(360-x)+" "+(mode?y:join)+"V222Z"}
          fill="var(--jade)" fillOpacity=".18" stroke="var(--jade)" strokeWidth="3"/>
        <path d={"M"+x+" "+join+"H"+(360-x)+"M180 "+join+"V"+y} className={s.guide}/>
        <text x="180" y="21" textAnchor="middle">{mode?"Notch":"Roof"} height · {d}</text>
        <text x="180" y="246" textAnchor="middle">Width · {b}</text>
      </svg>
      <p>Lower rectangle · {b} × {h}</p>
      {frame===1&&<p>Outer rectangle · {b} × {h+d} · {r.rectangle+2*r.triangle} square units</p>}
      <button type="button" onClick={()=>change(3,1-mode)}>{mode?"Add roof":"Cut notch"}</button>
      <button type="button" onClick={()=>change(4,1-frame)}>{frame?"Hide frame":"Show frame"}</button>
    </div>;
  }
  const {left,right,excess,whole}=baseProof(v),u=Math.min(292/(right-left),170/h);
  const X=(x:number)=>180+(x-(right+left)/2)*u,A=X(0),B=X(b),C=X(d),y=206-h*u;
  const dir=d>b/2?-1:1,mark=Math.min(10,(206-y)/3,(X(right)-X(left))/3);
  return <div className={s.lab}>
    <svg viewBox="0 0 360 260" role="img" aria-label={"Base AB "+b+". Vertex C at horizontal position "+d+" and height "+h+". Height meets "+(excess?"the extended base.":"the base.")}>
      {mode===1&&<>
        <rect x={X(left)} y={y} width={(right-left)*u} height={h*u} className={s.other}/>
        {excess>0&&<polygon points={C+","+y+" "+C+",206 "+(d<0?A:B)+",206"} fill="var(--copper)" opacity=".27"/>}
      </>}
      <polygon points={A+",206 "+B+",206 "+C+","+y} fill="var(--jade)" fillOpacity=".22" stroke="var(--jade)" strokeWidth="3"/>
      <path d={"M"+X(left)+" 206H"+X(right)+"M"+C+" "+y+"V206"} className={s.guide}/>
      <path d={"M"+C+" "+(206-mark)+"h"+mark*dir+"v"+mark} className={s.axis}/>
      <text x={A-4} y="228" textAnchor="end">A</text><text x={B+4} y="228">B</text>
      <text x={C} y={y-10} textAnchor="middle">C</text>
      <text x="180" y="252" textAnchor="middle">Base {b} · height {h}</text>
    </svg>
    {mode===1&&<p>{excess?"Subtract areas · "+whole+" − "+excess:d===0||d===b?"One diagonal halves the rectangle.":"Add areas · "+d*h/2+" + "+(b-d)*h/2}</p>}
    <button type="button" onClick={()=>change(3,1-mode)}>{mode?"Hide construction":"Show construction"}</button>
    <button type="button" onClick={()=>change(2,0)}>Above A</button>
    <button type="button" onClick={()=>change(2,b+3)}>Beyond B</button>
  </div>;
}
