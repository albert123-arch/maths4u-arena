export type Curve=(x:number)=>number|null;
export type Point=[number,number];
type Features={
  poles?:number[];holes?:Point[];points?:Point[];probe?:number;
  asymptote?:Curve;compare?:Curve;second?:Curve;
  // Include exact boundary points (e.g. zero radicands) in the mesh.
  knots?:number[];breaks?:number[];xStep?:number;yStep?:number;
};
export type RationalSketch=Features&{kind:"rational";at:Curve};
export const sketch=(at:Curve,features:Features={}):RationalSketch=>({kind:"rational",at,...features});
export const quotient=(top:number,bottom:number)=>bottom===0?null:top===0?0:top/bottom;
export const display=(v:number|null)=>v===null?"Excluded":String(Number(v.toFixed(4)));

export function valuePairs(caption:string,xs:number[],a:Curve,b:Curve,left="f(x)",right="g(x)"){
  return {caption,head:["x",left,right] as [string,string,string],
    rows:xs.map(x=>[display(x),display(a(x)),display(b(x))] as [string,string,string])};
}
export function valueTable(caption:string,xs:number[],fn:Curve){
  return {caption,head:["x","Value","Sign"] as [string,string,string],
    rows:xs.map(x=>{
      const y=fn(x);
      return [display(x),display(y),y===null?"Excluded":y===0?"Zero":y>0?"Positive":"Negative"] as [string,string,string];
    })};
}

export function curvePieces(p:RationalSketch,fn:Curve,split=true){
  const span=6*(p.xStep??1),height=6*(p.yStep??1);
  const cuts=split?[...p.poles??[],...(p.holes??[]).map(([x])=>x),...p.breaks??[]]:[];
  const mesh=Array.from({length:481},(_,k)=>span*(k-240)/240);
  const knots=[...mesh,...p.knots??[],...cuts,...(p.points??[]).map(([x])=>x)];
  const pieces:Point[][]=[];
  let cur:Point[]=[];
  function lift(){
    if(cur.length>1)pieces.push(cur);
    cur=[];
  }
  for(const x of [...new Set(knots)].sort((a,b)=>a-b)){
    if(Math.abs(x)>span)continue;
    if(cuts.includes(x)){lift();continue}
    const y=fn(x);
    if(y===null||!Number.isFinite(y)){lift();continue}
    const clipped=Math.max(-2*height,Math.min(2*height,y));
    if(Math.abs(clipped)>height&&cur.length>1&&Math.abs(cur.at(-1)![1])>height)lift();
    cur.push([x,clipped]);
  }
  lift();
  return pieces.filter(piece=>piece.some(([,v])=>Math.abs(v)<=height));
}
