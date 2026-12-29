export type Curve={lo:number;hi:number;value:(x:number)=>number;second?:boolean};
export type Band=Curve&{base?:(x:number)=>number};
export type Mark={x:number;y:number;open?:boolean;project?:boolean;second?:boolean};
export type Chart={
  x:number[];y:number[];vertical:string;horizontal?:string;
  curves:Curve[];shades?:Band[];marks?:Mark[];
};
export type GraphTrial={
  table?:{caption:string;head:string[];rows:string[][]};
  title:string;formula:string;caption:string;guide:string;hint:string;report:string;chart:Chart;
};
export const show=(x:number,places=4)=>String(Number(x.toFixed(places)));

export function graphScale({x,y}:Chart){
  const X=(t:number)=>72+324*(t-x[0])/(x.at(-1)!-x[0]);
  const Y=(t:number)=>274-211*(t-y[0])/(y.at(-1)!-y[0]);
  // Sample each interval independently. A jump in a density has no vertical curve joining the two pieces.
  function trace({lo,hi,value}:Curve,back=false){
    const n=Math.max(2,Math.ceil(Math.abs(X(hi)-X(lo))/3));
    return Array.from({length:n+1},(_,i)=>{
      const j=back?n-i:i,t=j===n?hi:j===0?lo:lo+(hi-lo)*j/n;
      return (i||back?"L":"M")+X(t).toFixed(3)+" "+Y(value(t)).toFixed(3);
    }).join("");
  }
  function fill(b:Band){
    return trace(b)+(b.base?trace({...b,value:b.base},true):"V"+Y(0)+"H"+X(b.lo))+"Z";
  }
  return {X,Y,trace,fill};
}
