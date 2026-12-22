import type {ActivityProps} from "@/lib/public-activities";
import {closePairs,closeScale,decimal,portion,scales,unitChange,type UnitsModel} from "@/lib/public-units-tools";
import {boxMesh,type Point3} from "@/lib/public-solid-view";
import {SolidTurn} from "@/components/public-number/solid-turn";
import s from "./units-lab.module.css";

type Props=ActivityProps<UnitsModel>;
function Stack({values:[w,d,h,mm,turn],change}:Props){
  const mesh=boxMesh(w,h,d);
  return <>
    <p>{w} across × {d} deep × {h} high · each edge {mm} mm</p>
    <SolidTurn mesh={mesh} turn={turn} rotate={a=>change(4,a)}
      label={w+" by "+d+" cubes in each of "+h+" layers, small cubes of edge "+mm+" mm"}
      overlay={({visible,point})=>visible.map(({index})=>{
        const [a,b,,c]=mesh.faces[index].map(i=>mesh.points[i]);
        const grid=(m:Point3,n:Point3)=>{
          const length=Math.hypot(m[0]-a[0],m[1]-a[1],m[2]-a[2]);
          const line=(p:Point3,t:number)=>point([p[0]+(m[0]-a[0])*t,p[1]+(m[1]-a[1])*t,p[2]+(m[2]-a[2])*t]);
          return Array.from({length:length-1},(_,j)=>{
            const t=(j+1)/length;
            return <polyline key={j} points={line(a,t)+" "+line(n,t)}/>;
          });
        };
        return <g key={index} className={s.grid}>{grid(b,c)}{grid(c,b)}</g>;
      })}/>
    <button type="button" disabled={h<=1} onClick={()=>change(2,h-1)}>Remove layer</button>
    <button type="button" disabled={h>=10} onClick={()=>change(2,h+1)}>Add layer</button>
    <button type="button" onClick={()=>change(3,mm===10?1:10)}>Use {mm===10?1:10} mm cubes</button>
  </>;
}

export default function UnitsLab(props:Props){
  const {model,values,change}=props,[a,b,c]=values;
  const flip=(i:number,name:string,off:string)=><button type="button" aria-pressed={!!values[i]} onClick={()=>change(i,1-values[i])}>{values[i]?off:name}</button>;
  if(model==="umStack")return <div className={s.lab}><Stack {...props}/></div>;
  if(model==="umChain"){
    const u=unitChange(values),p=decimal(1,u.places),op=u.reverse?"÷":"×",gap=448/u.power;
    return <div className={s.lab}>
      <label>Unit pair <select aria-label="Unit pair" value={a} onChange={e=>change(0,Number(e.target.value))}>
        {scales.map(([x,y],i)=><option key={i} value={i+1}>{x} ↔ {y}</option>)}
      </select></label>
      <p>{b} × 10<sup>{c}</sup> {u.from} = {u.source} {u.from}</p>
      <svg role="img" viewBox="0 0 520 147" aria-label={"From "+u.from+" to "+u.to+" apply "+op+p+" "+u.power+" times."}>
        <text x="46" y="32">{u.from}</text><text x="472" y="32">{u.to}</text>
        <path className={s.axis} d="M36 111H484m-14 -10 14 10 -14 10"/>
        {Array.from({length:u.power},(_,i)=><g key={i}>
          <text x={36+gap*(i+.5)} y="82">{op} {p}</text>
          <circle className={s.dot} cx={36+gap*i} cy="111" r="7"/>
        </g>)}
      </svg>
      <p>Overall factor · {op} {u.factor}</p>
      {flip(3,"Reverse direction","Original direction")}
    </div>;
  }
  if(model==="umZoom"){
    const {a:left,b:right,unit,x,y,start,end}=closeScale(values);
    const pos=(n:number)=>82+356*(n-start)/(end-start);
    return <div className={s.lab}>
      <p>A · {left} &nbsp; B · {right}</p>
      <svg role="img" viewBox="0 0 520 213" aria-label={"A "+left+", B "+right+", on a common scale "+start+" to "+end+" "+unit}>
        {[x,y].map((v,i)=><g key={i} transform={"translate(0 "+(36+i*64)+")"}>
          <text x="35" y="8">{i?"B":"A"}</text>
          <path className={s.axis} d="M82 0H438"/>
          <path className={s.guide} d={"M"+pos(v)+" 0v"+(103-i*64)}/>
          <circle className={i?s.alt:s.dot} cx={pos(v)} cy="0" r="9"/>
        </g>)}
        <path className={s.axis} d="M82 132V147M82 139H438M438 132V147"/>
        <text x="82" y="174">{start}</text><text x="438" y="174">{end}</text>
        <text x="260" y="201">Scale in {unit}</text>
      </svg>
      {!!c&&<p>A · {x} {unit} &nbsp; B · {y} {unit}</p>}
      {flip(1,"Zoom in","Full scale")}{flip(2,"Read values","Hide values")}
      <button type="button" onClick={()=>change(0,a%closePairs.length+1)}>Next pair</button>
    </div>;
  }
  if(model==="umPour"){
    const {full,left}=portion(values),max=Math.max(a,b);
    return <div className={s.lab}>
      <p>Supply {decimal(a,-3)} L · each serving {b} ml</p>
      <svg viewBox="0 0 520 204" role="img" aria-label={a+" ml supply, servings of "+b+" ml"+(c?", "+full+" full and "+left+" ml left":"")}>
        <text x="260" y="32">Supply in ml</text>
        <rect className={s.fill} x="35" y="50" height="56" width={450*a/max}/>
        {!!c&&<rect x={35+450*b*full/max} y="50" width={450*left/max} height="56" className={s.alt}/>}
        {!!c&&Array.from({length:full},(_,i)=><path key={i} className={s.tick} d={"M"+(35+(i+1)*450*b/max)+" 50v56"}/>)}
        <path d="M35 136v-8H485v8" className={s.axis}/>
        <text x="35" y="163">0</text><text x="482" y="163">{max}</text>
        <text x="260" y="195">One serving = {b} ml</text>
      </svg>
      {!!c&&<p>{full} complete · {left} ml left</p>}
      {flip(2,"Show divisions","Hide divisions")}
      <button type="button" disabled={a+b>5000} onClick={()=>change(0,a+b)}>Add one serving</button>
    </div>;
  }
  const x=68+400*b/2000,y=260-210*a*b/24000;
  return <div className={s.lab}>
    <p>Price ${a} per kg · mass {b} g</p>
    <svg role="img" viewBox="0 0 520 340" aria-label={"Price in dollars for a mass in grams at "+a+" dollars per kilogram. Selected mass "+b+" grams."}>
      <text x="190" y="26">Cost ($)</text>
      <path className={s.axis} d="M68 50V260H468"/>
      {[0,1,2,3,4].map(i=><g key={i}>
        <path className={s.tick} d={"M62 "+(260-i*52.5)+"h12 M"+(68+i*100)+" 255v12"}/>
        <text x={68+i*100} y="292">{i*500}</text>
        <text x="32" y={267-i*52.5}>{i*6}</text>
      </g>)}
      <path className={s.price} d={"M68 260L468 "+(260-210*a/12)}/>
      <path className={s.guide} d={"M"+x+" 260V"+y+(c?"H68":"")}/>
      <circle className={s.alt} cx={x} cy={y} r="8"/>
      <text x="268" y="328">Mass (g)</text>
    </svg>
    {flip(2,"Mark price","Hide guide")}
    <button type="button" onClick={()=>change(1,1000)}>Use 1 kg</button>
  </div>;
}
