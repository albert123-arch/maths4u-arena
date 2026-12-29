// Keep the small rational values in the series experiments exact throughout.
export type Ratio=readonly [number,number];
export function ratio(a:number,b=1):Ratio{
  if(!Number.isSafeInteger(a)||!Number.isSafeInteger(b)||!b)throw new RangeError("Expected an integer ratio with non-zero denominator");
  let x=Math.abs(a),y=Math.abs(b);
  while(y)[x,y]=[y,x%y];
  return [a?Math.sign(b)*a/x:0,Math.abs(b)/x];
}
export function plus([a,b]:Ratio,[c,d]:Ratio):Ratio{
  return ratio(a*d+b*c,b*d);
}
export function minus([a,b]:Ratio,[c,d]:Ratio):Ratio{
  return ratio(a*d-b*c,b*d);
}
export function exactSum(terms:Ratio[]):Ratio{
  return terms.reduce(plus,ratio(0));
}
export function fraction([a,b]:Ratio){
  return b===1?String(a):a+"/"+b;
}
