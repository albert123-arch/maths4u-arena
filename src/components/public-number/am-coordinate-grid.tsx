import s from "./curve-plane.module.css";

// A single scale on both axes keeps circles round. The labels sit outside the moving geometry.
export function coordinateGrid(height:number){
  const top=Math.max(4,Math.ceil(height)),right=Math.floor(top*1.5),unit=108/top;
  const X=(x:number)=>220+x*unit,Y=(y:number)=>184-y*unit;
  return {X,Y,unit,top,right};
}

export function CoordinateGrid({grid}:{grid:ReturnType<typeof coordinateGrid>}){
  const {X,Y,top,right}=grid;
  const step=Math.max(1,Math.ceil(top/16));
  const lines=(max:number)=>Array.from({length:2*Math.floor(max/step)+1},(_,i)=>step*(i-Math.floor(max/step)));
  return <g data-grid={step}>
    <path className={s.grid} d={lines(right).map(n=>"M"+X(n)+" "+Y(top)+"V"+Y(-top)).join("")+
      lines(top).map(n=>"M"+X(-right)+" "+Y(n)+"H"+X(right)).join("")}/>
    <path className={s.axis} style={{opacity:.66}} d={"M"+X(-right)+" 184H"+X(right)+"M220 "+Y(top)+"V"+Y(-top)}/>
    <text x={X(-right)-6} y="190" textAnchor="end">{-right}</text>
    <text x={X(right)+6} y="190">{right}</text>
    <text x="423" y="190" textAnchor="middle">x</text>
    <text x="220" y="67" textAnchor="middle">{top}</text>
    <text x="243" y="67">y</text>
    <text x="220" y="315" textAnchor="middle">{-top}</text>
  </g>;
}
