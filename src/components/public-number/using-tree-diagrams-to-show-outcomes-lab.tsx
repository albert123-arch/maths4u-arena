import type {ActivityProps} from "@/lib/public-activities";
import {choices,redBlue,type TreeOutcomesModel} from "@/lib/public-using-tree-diagrams-to-show-outcomes-tools";
import {value} from "@/lib/public-fractions-tools";
import s from "./curve-plane.module.css";

export default function TreeOutcomesLab({model,values:v,change}:ActivityProps<TreeOutcomesModel>){
  const [a,b,n,,labels]=v;
  const toggle=(i:number,name:string)=><button type="button" aria-pressed={!!v[i]} onClick={()=>change(i,1-v[i])}>{name}</button>;
  const select=(paths:string[],active:string,index:number)=>paths.map((word,j)=>
    <button key={word} type="button" aria-pressed={word===active} onClick={()=>change(index,j+1)}>{word}</button>);
  if(model==="boOrder"){
    const {paths,active}=choices(v),height=paths.length*36+24;
    const Y=(i:number)=>30+i*36;
    return <div className={s.lab}>
      <p>{a} first choices · {b} second choices per letter</p>
      <svg role="img" viewBox={`0 0 360 ${height}`} aria-label={"Letter then number. Selected "+active+" from "+paths.join(", ")}>
        {v[3]?paths.map((p,i)=>{
          const x=180+(i%b-(b-1)/2)*92,y=height/2+(Math.floor(i/b)-(a-1)/2)*40;
          return <g key={p}><rect className={p===active?s.span:s.axis} x={x-42} y={y-17} width="84" height="34"/>
            <text x={x} y={y+6} textAnchor="middle">{p}</text></g>;
        }):Array.from({length:a},(_,i)=>{
          const letter="ABC"[i],y=Y(i*b+(b-1)/2);
          return <g key={letter}>
            <line className={letter===active[0]?s.line:s.axis} x1="18" y1={height/2} x2="132" y2={y}/>
            <text x="148" y={y+6} textAnchor="middle">{letter}</text>
            {paths.slice(i*b,(i+1)*b).map((p,j)=><g key={p}>
              <line className={p===active?s.span:s.axis} x1="165" y1={y} x2="271" y2={Y(i*b+j)}/>
              <text x="279" y={Y(i*b+j)+6}>{j+1}</text><text x="312" y={Y(i*b+j)+6}>{p}</text>
            </g>)}
          </g>;
        })}
      </svg>
      <div>{select(paths,active,2)}</div>{toggle(3,"Show grid")}
    </div>;
  }
  const {leaves,total,selected}=redBlue(v),height=leaves.length*44+16;
  const X=(i:number)=>12+314*i/n,Y=(i:number,j:number)=>8+(j+.5)*leaves.length*44/(2**i);
  return <div className={s.lab}>
    <p>{a} red · {b} blue · replace after each draw</p>
    <svg role="img" viewBox={`0 0 446 ${height}`} aria-label={"With replacement, path "+selected.word+(labels?" with probability "+selected.probability:"")}>
      {Array.from({length:n},(_,i)=>Array.from({length:2**(i+1)},(_,j)=>{
        const x=X(i+1),y=Y(i+1,j),parent=Y(i,Math.floor(j/2)),word=leaves[j*2**(n-i-1)].word.slice(0,i+1);
        const active=selected.word.startsWith(word);
        return <g key={word}>
          <line x1={X(i)} y1={parent} x2={x-72} y2={y} className={active?s.line:s.grid} style={{opacity:active?1:.56,strokeWidth:active?4:1.6}}/>
          <text style={{fontSize:16}} x={x-69} y={y+6}>{word[i]}{labels?" "+value(j%2?b:a,total):""}</text>
          {i+1===n&&<><text x={x+3} y={y+6}>{word}</text>{!!labels&&<text style={{fontSize:14}} x="444" y={y+5} textAnchor="end">{leaves[j].probability}</text>}</>}
        </g>;
      }))}
    </svg>
    <div>{select(leaves.map(t=>t.word),selected.word,3)}</div>
    <p>Path {selected.word}{labels?" · probability "+selected.probability:""}</p>
    {toggle(4,"Show probabilities")}
  </div>;
}
