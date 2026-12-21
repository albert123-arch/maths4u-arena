import type { ReactNode } from "react";
import { initialModel, pack, positions, primePowers, starts, tree } from "@/lib/number-experiments";
import type { NumberTopic } from "@/lib/number-lesson-index";
import { sharedFactors } from "@/lib/number-types-model";
import { numberLessons } from "@/lib/number-lessons";
import { Button, Select } from "./controls";
import { LessonFormula as M } from "./lesson-formula";
import { BlockStack, NumberLine, RepeatDiagram, Rows, TreeDiagram } from "./number-figures";
import styles from "./lesson-formats.module.css";

type Trial = [string,string];
export function startTrial(topic:NumberTopic) {
  return {...initialModel[topic],levels:1,angle:32,records:[] as Trial[],reveal:false};
}
type State=ReturnType<typeof startTrial>;

function choose(label:string, value:number, choices:number[], change:(n:number)=>void, name:(n:number)=>string=String) {
  return <label>{label} <Select value={value} onChange={e=>change(+e.target.value)}>
    {choices.map(n=><option key={n} value={n}>{name(n)}</option>)}
  </Select></label>;
}

function model(topic:NumberTopic,{a,b,levels,angle}:State,update:(part:Partial<State>)=>void):{
  controls:ReactNode; diagram:ReactNode; caption:ReactNode; trial:Trial; incomplete?:boolean;
} {
  switch(topic) {
    case "classify": {
      const point=positions[a];
      return {
        controls:choose("Marker",a,positions.map((_,i)=>i),a=>update({a}),i=>positions[i].name),
        diagram:<NumberLine index={a}/>,caption:<><strong>{point.groups}</strong> · {point.why}</>,
        trial:[point.name,point.groups],
      };
    }
    case "factors": {
      const {full,left}=pack(a,b);
      return {
        controls:<>
          {choose("Tile count",a,[25,29,35,36,37,41,49],a=>update({a}))}
          {choose("Row width",b,[2,3,4,5,6,7,8,9,10,11,12],b=>update({b}))}
        </>,
        diagram:<Rows total={a} width={b}/>,
        caption:<><M tex={a+"="+full+"\\times "+b+(left?"+"+left:"")}/>{" · "}{left?"The last row has gaps.":"This width is a factor."}</>,
        trial:[a+" tiles, width "+b,full+" rows, "+left+" left"],
      };
    }
    case "prime-products": {
      const {root,leaves,complete}=tree(a,b,levels);
      return {
        controls:<>
          {choose("Root",a,[60,72,84,90],a=>update({a,b:2,levels:1}))}
          {choose("First split",b,starts(a).map(([p])=>p),b=>update({b,levels:1}),n=>n+" × "+a/n)}
          <Button disabled={complete} onClick={()=>update({levels:levels+1})}>Split next level</Button>
        </>,
        diagram:<TreeDiagram root={root} count={leaves.length}/>,
        caption:complete ? <>All leaves are prime · <M tex={a+"="+primePowers(leaves)}/></>
          : <>Solid circles are primes. Split the pale leaves · <M tex={leaves.join("\\times ")}/></>,
        trial:[b+" × "+a/b,leaves.join(" × ")],incomplete:!complete,
      };
    }
    case "hcf-lcm": {
      const {hcf,lcm}=sharedFactors(a,b);
      return {
        controls:<>
          {choose("First number",a,[4,6,8,12],a=>update({a}))}
          {choose("Second number",b,[4,6,8,12],b=>update({b}))}
        </>,
        diagram:<RepeatDiagram {...{a,b,hcf,lcm}}/>,
        caption:<>Longest piece <strong>{hcf} cm</strong> · Next match <strong>{lcm} s</strong></>,
        trial:[a+" and "+b,"HCF "+hcf+" · LCM "+lcm],
      };
    }
    case "powers-and-reciprocals":
      return {
        controls:<>
          {choose("Edge",a,[1,2,3,4,5,6],a=>update({a,b:1}))}
          {choose("Layers",b,Array.from({length:a},(_,i)=>i+1),b=>update({b}))}
          <Button disabled={b===a} onClick={()=>update({b:b+1})}>Add layer</Button>
          <Button onClick={()=>update({angle:(angle+30)%360})}>Rotate</Button>
        </>,
        diagram:<BlockStack edge={a} height={b} angle={angle}/>,
        caption:<>{a===b?"Complete cube":"Partial stack"} · <M tex={a+"^2\\times "+b+"="+a*a*b}/> unit cubes</>,
        trial:["Edge "+a+", "+b+(b===1?" layer":" layers"),a*a+" per layer · "+a*a*b+" total"],
      };
  }
}

export function NumberLab({topic,state,set,prediction,explanation}:{
  topic:NumberTopic; state:State; set:(next:State)=>void; prediction:string; explanation?:string;
}) {
  const lesson=numberLessons[topic];
  const {controls,diagram,caption,trial,incomplete}=model(topic,state,part=>set({...state,...part}));
  const {records,reveal}=state;
  const duplicate=records.some(([label])=>label===trial[0]);
  return <div className={styles.columns} data-number-lab={topic}>
    <figure className={styles.figure}>
      {diagram}
      <figcaption aria-live="polite">{caption}</figcaption>
      <div className={styles.actions}>{controls}</div>
    </figure>
    <div>
      {prediction && <small>Your prediction · {prediction}</small>}
      <p>{lesson.investigate}</p>
      <div className={styles.actions}>
        <Button disabled={incomplete || duplicate} onClick={()=>set({...state,records:[...records.slice(-1),trial]})}>Record trial</Button>
        <Button variant="text" onClick={()=>set(startTrial(topic))}>Reset model</Button>
      </div>
      {!!records.length && <table className={styles.table}>
        <caption>Last two trials</caption>
        <thead><tr><th scope="col">Setup</th><th scope="col">Result</th></tr></thead>
        <tbody>{records.map(([label,result])=><tr key={label}><th scope="row">{label}</th><td>{result}</td></tr>)}</tbody>
      </table>}
      <p><Button variant="text" aria-expanded={reveal} onClick={()=>set({...state,reveal:!reveal})}>{reveal?"Hide explanation":"Check the prediction"}</Button></p>
      {reveal && <div className={styles.finding}>{explanation}</div>}
    </div>
  </div>;
}
