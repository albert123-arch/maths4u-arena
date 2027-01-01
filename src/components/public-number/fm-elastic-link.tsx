import {jade} from "./am-vector-plane";

type Props={x:number;y:number;dx:number;dy:number;spring?:boolean;rest?:number;stroke?:string};
export function ElasticLink({x,y,dx,dy,spring=false,rest=0,stroke=jade}:Props){
  const length=Math.hypot(dx,dy),angle=Math.atan2(dy,dx)*180/Math.PI;
  const slack=!spring&&rest>length+1e-8;
  const folds=spring?18:6;
  const amplitude=spring?Math.min(8,length*.14):Math.sqrt(Math.max(0,rest*rest-length*length))/folds;
  const points=Array.from({length:folds+1},(_,n)=>{
    const offset=spring?(n&&n<folds?n%2?1:-1:0):n%2;
    return (length*n/folds)+","+(offset*amplitude);
  });
  return <g transform={"translate("+x+" "+y+") rotate("+angle+")"} data-link={spring?"spring":slack?"slack":"straight"}>
    <polyline points={points.join(" ")} fill="none" stroke={stroke} strokeWidth="3" strokeLinejoin="round"/>
  </g>;
}
