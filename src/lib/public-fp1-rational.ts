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

export type Triple=[number,number,number];
export const polyValue=([a,b,c]:Triple,x:number)=>(a*x+b)*x+c;

// The coefficients and chosen levels in these experiments are exact integers or dyadic fractions.
// Return null for an identity, and count a repeated root only once.
export function realInputs([a,b,c]:Triple,excluded:number[]=[]){
  const d=b*b-4*a*c;
  if(!a&&!b)return c?[]:null;
  const roots=!a?[-c/b]:d<0?[]:d===0?[-b/(2*a)]:[(-b-Math.sqrt(d))/(2*a),(-b+Math.sqrt(d))/(2*a)];
  return roots.filter(x=>excluded.every(h=>Math.abs(x-h)>1e-10)).map(x=>x||0).sort((x,y)=>x-y);
}
export function levelTest(p:Triple,q:Triple,k:number){
  const row:Triple=[k*q[0]-p[0],k*q[1]-p[1],k*q[2]-p[2]];
  const excluded=realInputs(q);
  if(!excluded)throw new RangeError("The denominator cannot vanish identically");
  const [a,b,c]=row,d=a?b*b-4*a*c:null;
  const inputs=realInputs(row,excluded);
  const kind=a?"Quadratic":b?"Linear":c?"Inconsistent":"Identity";
  return {row,d,inputs,kind,excluded};
}
export function sliceGraph(p:Triple,q:Triple,k:number,features:Features={}){
  const test=levelTest(p,q,k);
  const at=(x:number)=>test.excluded.includes(x)?null:quotient(polyValue(p,x),polyValue(q,x));
  const points:Point[]=test.inputs?.map(x=>[x,k])??[];
  return sketch(at,{poles:test.excluded,...features,compare:()=>k,points});
}
export function levelTable(p:Triple,q:Triple,levels:number[]){
  return {caption:"Test each horizontal line",head:["Level","Equation","Points"] as [string,string,string],
    rows:levels.map(k=>{
      const {inputs,kind}=levelTest(p,q,k);
      return [display(k),kind,inputs?String(inputs.length):"All allowed"] as [string,string,string];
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
