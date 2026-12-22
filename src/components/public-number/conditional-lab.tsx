import type {ActivityProps} from "@/lib/public-activities";
import {events,filterSurvey,groups,type ConditionalModel} from "@/lib/public-conditional-tools";
import s from "./conditional-lab.module.css";

export default function ConditionalLab({values,change}:ActivityProps<ConditionalModel>){
  const [a,b,c,d,g,t]=values;
  const {boxes,n,hits}=filterSurvey(values);
  return <div className={s.lab}>
    <table>
      <caption>Activities chosen by pupils</caption>
      <thead><tr><th scope="col">Group</th><th scope="col">Sport</th><th scope="col">No sport</th><th scope="col">Total</th></tr></thead>
      <tbody>{[[a,b],[c,d]].map(([u,v],i)=><tr key={i}>
        <th scope="row">{i?"No art":"Art"}</th>
        {[u,v].map((m,j)=><td key={j} className={boxes[2*i+j].inside?s.inside:undefined}>{m}</td>)}
        <td>{u+v}</td>
      </tr>)}</tbody>
      <tfoot><tr><th scope="row">Total</th><td>{a+c}</td><td>{b+d}</td><td>{a+b+c+d}</td></tr></tfoot>
    </table>
    <p>Choose from <strong>{groups[g-1]}</strong> · find <strong>{events[t-1]}</strong></p>
    <svg viewBox="0 0 520 251" role="img" aria-label={groups[g-1]+" group. "+events[t-1]+". "+(n?hits+" matching pupils among "+n+" eligible pupils.":"No eligible pupils.")}>
      <text x="210" y="25">Sport</text><text x="412" y="25">No sport</text>
      <text x="54" y="95">Art</text><text x="54" y="200">No art</text>
      {boxes.map(({size,inside,match},i)=><g key={i} transform={"translate("+(115+202*(i%2))+" "+(38+106*Math.floor(i/2))+")"}>
        <rect width="190" height="101" rx="7" className={inside?s.group:s.outside}/>
        {Array.from({length:size},(_,j)=><g key={j} transform={"translate("+(28+45*(j%4))+" "+(19+31*Math.floor(j/4))+")"}>
          {inside?<circle r="11" className={match?s.hit:s.ring}/>:<path className={s.cross} d="M-8 -8L8 8M-8 8L8 -8"/>}
        </g>)}
      </g>)}
    </svg>
    <p>● match · ○ other eligible · × excluded</p>
    {!n&&<p>This group has no pupils.</p>}
    <div aria-label="Choose from" role="group">
      {groups.map((v,i)=><button type="button" aria-pressed={i+1===g} key={v} onClick={()=>change(4,i+1)}>{v}</button>)}
    </div>
    <button type="button" onClick={()=>change(5,t%events.length+1)}>Next event</button>
  </div>;
}
