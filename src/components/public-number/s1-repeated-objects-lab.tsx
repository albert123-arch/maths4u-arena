import type {ActivityProps} from "@/lib/public-activities";
import {repeatedObjectsTrial,s1RepeatedObjectsLabs,type S1RepeatedObjectsModel} from "@/lib/public-s1-repeated-objects-tools";
import {LessonFormula} from "../lesson-formula";
import {Modes,RailPlot,copper,jade} from "./am-vector-plane";
import s from "./curve-plane.module.css";

type Trial=ReturnType<typeof repeatedObjectsTrial>;
function Visible({t}:{t:Trial}){
  return <>
    <text x="220" y="59">{t.a} × A, {t.b} × B, one C and one D</text>
    <text x="220" y="99">{["No fixed ends","A first","A at both ends","A first and B last"][t.c]}</text>
    {t.feasible?<>{[...t.example].map((v,i)=>{
      const fixed=i<t.left.length||i>=t.example.length-t.right.length;
      return <g key={i} data-tile transform={"translate("+(220+(i-(t.example.length-1)/2)*44)+" 157)"}>
        <rect x="-19" y="-26" width="38" height="46" stroke={fixed?copper:jade} strokeWidth={fixed?4:1} fill={fixed?copper:jade} fillOpacity=".12"/>
        <text y="4">{v}</text>
      </g>;
    })}
      <text x="220" y="218">Labelled rows · {t.labelled}</text>
      <text x="220" y="262">Labels per pattern · {t.divisor}</text>
      <text x="220" y="307">Visible patterns · {t.patterns}</text>
    </>:<>
      <text x="220" y="170">Two A tiles needed</text><text x="220" y="220">Only one available</text>
      <text x="220" y="292">Visible patterns · 0</text>
    </>}
  </>;
}
function Table({t}:{t:Trial}){
  const names=[["AA","BB"],["AC","BB"],["AC","BD"]][t.c];
  return <>
    <text x="220" y="58">Pairs {names.join(" and ")} · {t.k} other distinct tiles</text>
    <text x="220" y="93">All rows · {t.total}</text>
    <text x="232" y="136">2nd apart</text><text x="362" y="136">2nd joined</text>
    <text x="85" y="183">1st apart</text><text x="85" y="241">1st joined</text>
    {t.parts.map((n,i)=>{
      const pos=[0,2,1,3][i],chosen=t.selected.includes(i);
      return <g key={i} transform={"translate("+(232+pos%2*130)+" "+(177+58*Math.floor(pos/2))+")"}>
        <rect data-chosen={chosen} x="-62" y="-26" width="124" height="52" fill={jade} fillOpacity={chosen ? .2 : .035}
          strokeWidth={chosen?3:1} stroke={chosen?jade:"currentColor"}/>
        <text y="7">{n}</text>
      </g>;
    })}
    <text x="220" y="306">Selected total · {t.pairCount}</text>
  </>;
}
function Spaces({t}:{t:Trial}){
  const X=(v:number)=>40+360*v/t.k;
  return <>
    <text x="220" y="54">{t.m} {t.distinct?"distinct":"identical"} counters · {t.k} other pieces</text>
    <text x="220" y="90">{t.internal?"Internal gaps only":t.skipStart?"First gap closed":"Both end gaps open"}</text>
    {t.layout.map((r,i)=>{
      const open=t.available.includes(i);
      return <g key={i} transform={"translate("+X(i)+" 206)"}>
        {i<t.k&&<g transform={"translate("+(180/t.k)+" 0)"}>
          <rect x="-15" y="-28" width="30" height="36" fill={jade} fillOpacity=".15" stroke={jade}/>
          <text y="-3">{"ABCDE"[i]}</text></g>}
        <path stroke={open?jade:copper} strokeWidth="3" d={open?"M-15 0H15":"M-8 -18L8 -2M-8 -2L8 -18"}/>
        {Array.from({length:r},(_,j)=><g data-counter key={j}>
          <circle cx="0" cy={-15-j*23} r="10" fill={copper} fillOpacity=".25" stroke={copper} strokeWidth="2"/>
          {t.distinct&&<text y={-9-j*23}>{i+1-Number(t.skipStart)}</text>}
        </g>)}
      </g>;
    })}
    <text x="220" y="241">{t.gapCount?"Gap selections · "+t.ways:"No valid placement"}</text>
    <text x="220" y="278">{t.runs?"Run patterns · "+t.lengths:"Counter orders · "+t.lengths}</text>
    <text x="220" y="315">Total · {t.gapCount}</text>
  </>;
}
function Joined({t}:{t:Trial}){
  return <>
    <text x="220" y="55">{t.rule}</text>
    <text x="220" y="92">{t.n} people · each event {t.hits}</text>
    {t.slices.map((n,i)=><g key={i} transform={"translate(0 "+(136+i*49)+")"}>
      <text x="92" y="6">{["Neither","Just one","Both"][i]}</text>
      <rect data-slice x="172" y="-14" width={n*155/Math.max(...t.slices)} height="28"
        fill={t.step===i||t.step===3&&i>0?jade:copper} opacity={t.step===i||t.step===3&&i>0?1:.32}/>
      <text x="384" y="6">{n}</text>
    </g>)}
    <text x="220" y="278">{["Overlap · ABC or CBA","Overlap · ABC only","Overlap impossible"][t.c]}</text>
    <text x="220" y="315">Selected total · {t.joined}</text>
  </>;
}
export default function S1RepeatedObjectsLab({model,values,change}:ActivityProps<S1RepeatedObjectsModel>){
  const t=repeatedObjectsTrial(model,values),{step,k,c,view}=t;
  const [[,lo,hi],[,first,last],[,min,max]]=s1RepeatedObjectsLabs[model].fields;
  const note=t.visible?"The sample row shows fixed tiles with a heavy outline. Only the remaining tiles can change places.":
    t.pairs?"Joined means adjacent in either order. The first pair sets the row and the second pair sets the column. Add the shaded cells.":
    t.shared?"Each event tests one named pair. A two-letter label requires consecutive places in the displayed order.":
    "Letters are distinct pieces in one possible order. Lines mark gaps and crosses close them. Stacked counters form one consecutive run.";
  return <div className={s.lab}>
    <RailPlot title={t.title} desc={[t.title,t.shared?t.rule:t.pairs?"Pair status":t.caption,t.report].join(". ")} caption={t.caption} lo={lo} hi={hi} probe={step} move={v=>change(0,v)}>
      {t.visible?<Visible t={t}/>:t.pairs?<Table t={t}/>:t.shared?<Joined t={t}/>:<Spaces t={t}/>}
    </RailPlot>
    <p>{note}</p>
    <div>
      <button type="button" onClick={()=>change(1,k===last?first:k+1)}>{t.visible?"Change B count":t.shared?"Change row size":"Change other pieces"}</button>
      <button type="button" onClick={()=>change(2,c===max?min:c+1)}>{t.visible?"Fix ends":t.pairs?"Change partners":t.shared?"Change direction":"Next rule"}</button>
    </div>
    <Modes view={view} choose={v=>change(3,v)}/>
    {view>0&&<>
      <p>{t.hint}</p>
      {t.pairs&&<p>First pair joined · {t.single}. Second pair joined · {t.single}. Both joined · {t.both}.</p>}
      {(t.runs||t.gaps)&&<p>Open gaps · {t.g}. {t.runs?"Cuts needed · "+(t.used-1)+".":"Each selected gap receives one counter."}</p>}
    </>}
    {view===2&&<><p><LessonFormula tex={t.formula}/></p><p data-repeated-report>{t.report}</p></>}
  </div>;
}
