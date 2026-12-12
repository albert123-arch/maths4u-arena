import { type ReactNode } from "react";
import { DiagramZoom } from "./diagram-zoom";
import styles from "./stage-seven-models.module.css";

const ink="#1f3655", blue="#2353c7", gold="#ffdb80";
const range=(n:number)=>Array.from({length:n},(_,i)=>i);
function figure(title:string, body: ReactNode, height=110) {
  return <figure className={styles.model}><DiagramZoom>
    <svg viewBox={"0 0 320 "+height} width={320} height={height} role="img" aria-label={title} fill={ink} textAnchor="middle" fontSize="14">
      <rect width="320" height={height} fill="white"/>{body}
    </svg></DiagramZoom><figcaption>{title}</figcaption></figure>;
}
export function track(from:number,to:number,min:number,max:number,label:string,show=true){
  const x=(n:number)=>22+276*(n-min)/(max-min);
  const ticks=[min,...(min<0 && max>0?[0]:[]),max];
  return figure(label,<>
    <path d="M22 58H298" stroke={ink} strokeWidth="2"/>
    {ticks.map(n=><g key={n}><path d={"M"+x(n)+" 51v14"} stroke={ink}/><text x={x(n)} y="84">{n}</text></g>)}
    <circle cx={x(from)} cy="58" r="5"/><text x={x(from)} y="44">{from}</text>
    {show && <g><path d={"M"+x(from)+" 58H"+x(to)} stroke={blue} strokeWidth="4"/>
      <circle cx={x(to)} cy="58" r="6" fill={gold} stroke={ink}/><text x={x(to)} y="20">{to}</text></g>}
  </>,94);
}
export function bars(title:string, labels:string[], counts:number[],max:number){
  return figure(title,labels.map((l,i)=><g key={i} transform={"translate(0 "+(i*34+5)+")"}>
    <text x="74" y="18" textAnchor="end">{l}</text>
    <rect x="82" width="190" height="24" fill="#edf2fa"/>
    <rect x="82" width={190*counts[i]/max} height="24" fill={i%2?gold:"#92baf9"} stroke={ink}/>
    <text x="296" y="18">{counts[i]}</text></g>),labels.length*34+8);
}
function parts(n:number,first:number,caption:string) {
  const size=280/n;
  return figure(caption,range(n).map(i=><rect key={i} x={20+size*i} y="12" width={size} height="36" fill={i<first?"#95c0ff":gold} stroke={ink}/>),62);
}
function ledger(title:string, headings:string[], rows:(string|number)[][]) {
  return <div className={styles.table}><table><caption>{title}</caption>
    <thead><tr>{headings.map(h=><th key={h} scope="col">{h}</th>)}</tr></thead>
    <tbody>{rows.map((row,i)=><tr key={i}>{row.map((v,j)=><td key={j}>{v}</td>)}</tr>)}</tbody>
  </table></div>;
}
function plane(label:string,points:number[][],line:number[][],scale=12) {
  const p=([x,y]:number[])=>[160+x*scale,92-y*scale];
  return figure(label,<>
    {range(13).map(i=><path key={i} stroke="#dde3ed" d={"M"+(88+i*12)+" 20v144 M88 "+(20+i*12)+"h144"}/>)}
    <path d="M28 92H295 M160 10V177" stroke={ink}/><text x="307" y="96">x</text><text x="171" y="14">y</text>
    <text x="151" y="108">0</text><text x="220" y="108">{60/scale}</text><text x="150" y="37">{60/scale}</text>
    <polyline points={line.map(q=>p(q).join(",")).join(" ")} stroke={blue} strokeWidth="2.5" fill="none"/>
    {points.map((q,i)=><circle key={i} cx={p(q)[0]} cy={p(q)[1]} r="3.5" fill={gold} stroke={ink}/>)}
  </>,184);
}
function wheel(n:number) {
  return figure(n+" equal sectors. Each number appears once.", range(n).map(i=>{
    const a=2*Math.PI*i/n,b=a+Math.PI/n;
    return <g key={i}><circle cx="160" cy="90" r="86" stroke={ink} fill="none"/>
      <line x1="160" y1="90" x2={160+86*Math.sin(a)} y2={90-86*Math.cos(a)} stroke={ink}/>
      <text x={160+63*Math.sin(b)} y={95-63*Math.cos(b)}>{i+1}</text></g>;
  }),180);
}
export default function ExampleModel({lesson,index:i,step,complete}: {lesson:string;index:number;step:number;complete:boolean}) {
  const next=step>=2, j=i%2;
  switch(lesson){
    case "1.1": {
      if(i>=4)return null;
      const [a,b]=[["001600","016000"],["001700","017000"],["290290","029029"],["300300","030030"]][i];
      return ledger("Digits move one place "+(i<2?"left":"right")+" · zeros fill empty places",["100","10","1","0.1","0.01","0.001"],[[...a],next?[...b]:range(6).map(()=>"?")]);
    }
    case "2.1":
      if(i<2)return ledger("Ticket costs and the one-off fee",["Ticket 1","Ticket 2","Fee"],[["£q","£q","£"+(5+j)]]);
      if(i<4)return ledger("Collect only like terms",["First x count","Change","Constant"],[[i===2?18:29,i===2?"+2":"−2",7+j]]);
      return figure("The height applies to both widths. Sketch only.",<>
        <rect x="48" y="24" width="246" height="70" fill="#d8e9ff" stroke={ink}/>
        <rect x="139" y="24" width="155" height="70" fill={gold} stroke={ink}/>
        <text x="26" y="65">2</text><text x="93" y="17">x</text><text x="217" y="17">{31+j}</text>
        {next&&<><text x="93" y="65">2x</text><text x="217" y="65">{62+2*j}</text></>}
      </>);
    case "2.2":
      if(i<2)return ledger("Follow the machine in order",["Input","Double","Subtract "+(6+j)],[[6+j,next?12+2*j:"?",complete?6+j:"?"]]);
      if(i<4)return parts(2,1,"Two equal rows. Each part represents one row of r objects.");
      return null;
    case "2.3":
      if(i===0)return ledger("Together these make 20",["Unknown","Known"],[[complete?12:"x",8]]);
      if(i===1||i===2)return parts(i===1?7:4,1,i===1?"Seven identical cards cost £35.":"Four equal parts before taking away 3.");
      if(i===3)return ledger("Separate the fixed cost",["Total (£)","Fee (£)","Parts (£)"],[[33,8,next?25:"?"]]);
      return figure("An open circle excludes the boundary.",<>
        <path d="M20 50H300" stroke={ink}/>
        {next&&<path d={i===4?"M160 50H28l8 -6m-8 6 8 6":"M160 50H292l-8 -6m8 6-8 6"} stroke={blue} strokeWidth="3" fill="none"/>}
        <circle cx="160" cy="50" r="6" fill="white" stroke={ink} strokeWidth="2"/><text x="160" y="78">{i===4?5:-2}</text>
      </>,90);
    case "9.1":
      if(i<2)return track(i===0?-5:2,i===0?2:5,-7,7,i===0?"First move up seven levels.":"Undo the last move first.",next);
      if(i<4)return parts(5,i===2?2:3,i===2?"Two blue bands and three yellow bands per batch.":"Three red beads and two green beads per bracelet.");
      return figure("Pairs are grouped inside boxes. Loose items are outside.",range(i===4?25:23).map(k=>{
        const pair=Math.floor(k/2), x=10+pair%6*51, y=10+Math.floor(pair/6)*32;
        return <g key={k}>{k<22&&k%2===0&&<rect x={x} y={y} width="44" height="26" fill="none" stroke={ink}/>}
          <circle cx={x+12+20*(k%2)} cy={y+13} r="7" fill={k<22?blue:ink}/></g>;
      }));
    case "1.2": {
      if(i>5)return null;
      const [a,b]=[[-5,-10],[6,12],[18,14],[-19,-14],[0,-64],[0,-66]][i];
      return track(a,b,Math.min(a,b,-2)-2,Math.max(a,b,2)+2,i<4?"Follow the move from the dark point.":"Signed change over two hours (°C)",next);
    }
    case "4.1": {
      if(i<2)return figure("Two strips, each split into 100 squares. Read one row as a percentage.",[0,1].map(row=>
        <g key={row} transform={"translate("+(row*148+25)+" 6)"}>{range(100).map(k=>
          <rect key={k} x={k%10*12} y={Math.floor(k/10)*12} width="12" height="12" fill={k<4+j && (row===0?step>0:step>=7)?blue:"white"} stroke="#637798" strokeWidth=".6"/>)}</g>),134);
      if(i<4)return track(0.2,0.21,0.18,0.23,"A close look at hundredths",next);
      return next?bars("Points compared with the same target",["Target","Score"],[1000,i===4?1300:31],1300)
        :ledger("Choose the whole first",["Percentage","Points"],[["100%",1000],[i===4?"130%":"3.1%","?"]]);
    }
    case "4.2": {
      if(!i)return track(-1.6,-0.85,-2,1,"Temperature (°C)",next);
      if(i===1)return ledger("Line up the decimal points",["Litres","Ones","Tenths","Hundredths"],[["Start",5,2,0],["Out",0,7,8],...(complete?[["Left",4,4,2]]:[])]);
      return parts([7,5,6,9][i-2],1,["Each part holds 1.24 L","Each part costs £1.36","The whole costs £9.72","The whole is 6.21 m long"][i-2]);
    }
    case "4.4":
      if(i===0)return bars("Tiles by colour",["White","Blue"],[28,42],42);
      if(i===1)return ledger("Match the amount of juice",["Mix","Juice (mL)","Water (mL)"],[["A",10,25],["B",14,35],...(complete?[["A × 7",70,175],["B × 5",70,175]]:[])]);
      if(i<4)return ledger("Pass through one unit",i===2?["Badges","Cost (£)"]:["Trays","Plants"],i===2?[[6,15],[1,next?"2.50":"?"],[10,complete?25:"?"]]:[[4,28],[1,next?7:"?"],[complete?7:"?",49]]);
      return parts(i===4?5:8,i===4?2:3,i===4?"All five parts share 45 cards.":"Three parts are red. The last five represent 20 black counters.");
    case "5.1":
      if(i<2)return bars("Beads in one bag",["Blue","Red","Gold"],[5+j,2,2],6);
      if(i<4)return track(0,(34+2*j)/200,0,1,"From impossible to certain",step>=6);
      return wheel(10+j);
    case "5.2": {
      if(i<2)return bars("Tokens in the jar",["Purple","Orange","White"],[5+j,3,6+j],7);
      if(i<4)return parts(21+j,1,"Each box represents five trials. The first box counts blue results.");
      if(i===6)return ledger("Tally the two batches separately",["Flips","Heads","Tails"],[["1–12","…","…"],["13–60","…","…"]]);
      return ledger("Pool counts before dividing",["Class","Purple","Spins"],[["A",5,170+5*j],["B",4,20],...(next?[["Both",9,190+5*j]]:[])]);
    }
    case "6.1": {
      const [a,d]=[[5,-2],[6,2],[18,2],[19,2],[31,31],[33,1]][i];
      return ledger("Match each term to its position",["Position","Term","Change"],range(5).map(k=>[k+1,k===4&&!complete?"?":a+k*d,k&&next?d:"–"]));
    }
    case "6.2": {
      const [a,op,b]=[[5,"+ 2",7],[6,"+ 2",8],[18,"× 2",36],[19,"× 2",38],[2,"+ 4",6],[2,"× 5",10]][i];
      const back=i===2||i===3;
      return figure(back?"Read backwards to undo the operation.":"Read from input to output.",<>
        <rect x="108" y="10" width="104" height="46" rx="6" fill="#deecff" stroke={ink}/>
        <text x="42" y="39">{back&&!next?"?":a}</text><text x="83" y="39">→</text>
        <text x="160" y="39">{i>=4&&!next?"?":op}</text><text x="237" y="39">→</text><text x="278" y="39">{back||complete?b:"?"}</text>
      </>,68);
    }
    case "6.3": {
      const points=[[[-1,0],[0,1],[1,2]],[[-1,-2],[0,0],[1,2]],[[2,-2]],[],[[-3,1]],[[4,2],[2,4]]][i];
      const lines=[[[-6,-5],[5,6]],[[-3,-6],[3,6]],[[-6,-2],[6,-2]],[[-6,0],[6,0]],[[-3,-6],[-3,6]],[[4,-6],[4,6]]];
      return plane("One square is one unit on both axes.",i<2&&!next?[]:points,complete?lines[i]:[]);
    }
    case "6.4":
      return i<4?null:bars("Depth (cm) at equal time intervals",["0 min","2 min","4 min"],j?[31,61,95]:[30,58,90],100);
    case "7.1":
      if(i<2)return parts(5+j,1,"Each map segment represents 1 km.");
      if(i<4)return track(i===2?-17:-18,2,-20,5,i===2?"Read the y-coordinates.":"Read the x-coordinates.");
      return ledger("Track each direction separately",["Axis","Start","Move","End"],[["x",-13+j,j?3:8,complete?(j?-9:-5):"?"],["y",-12,-6,complete?-18:"?"]]);
    case "7.2": {
      if(i<2){
        const tri=[[5+j,2],[7+j,2],[5+j,5],[5+j,2]];
        return plane(j?"Reflect across the y-axis.":"Reflect across the x-axis.",tri,complete?tri.map(([x,y])=>j?[-x,y]:[x,-y]):[]);
      }
      if(i===3)return plane("The centre is the midpoint of A and its image. Five units per square.",[[19,0],[0,-2]],complete?[[19,0],[-19,-4]]:[],2.4);
      return i===5?ledger("Scale both coordinates",["Point","x","y"],[["Corner",32,1],["Image",complete?128:"?",complete?4:"?"]]):null;
    }
    case "8.1":
      if(i<2)return ledger("Plan one record per pupil",["Pupil",i?"Number of pets":"Travel method"],[["A","…"],["B","…"]]);
      if(i<4)return ledger("Two things change together",["Source","Size","Method"],[["One room",18+j,"Classmates"],["School",33+j,"Random"]]);
      return null;
    case "8.2":
      return i===4||i===5?figure("All shapes inside the box. Put the shared count in the overlap first.",<>
        <rect x="10" y="5" width="300" height="148" stroke={ink} fill="none"/>
        <circle cx="118" cy="80" r="65" fill="#c2d9ff" stroke={ink}/><circle cx="202" cy="80" r="65" fill={gold} fillOpacity=".55" stroke={ink}/>
        <text x="94" y="60">Blue</text><text x="227" y="60">Triangles</text><text x="160" y="86">{3+j}</text>
        {next&&<><text x="91" y="90">{9+j}</text><text x="229" y="90">2</text></>}
        {complete&&<text x="286" y="143">{69-j}</text>}
      </>,160):null;
    case "8.5": {
      if(i>=6)return null;
      const a=[22,23,35,36,48,49][i];
      const values=[a,a-13,a-15,a-11,a-13];
      if(next) values.sort((x,y)=>x-y);
      return figure(next?"Ordered readings":"Readings as recorded",values.map((v,k)=><g key={k}>
        <rect x={12+60*k} y="10" width="52" height="42" rx="6" fill={next&&((i===2||i===3)?k===2:i>=4&&(k===0||k===4))?gold:"#dce9ff"}/>
        <text x={38+60*k} y="36">{v}</text></g>),65);
    }
    default:return null;
  }
}
