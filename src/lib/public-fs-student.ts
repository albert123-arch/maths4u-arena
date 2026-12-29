// Integer degrees of freedom in the Further Statistics experiments.
// Substitute t = sqrt(df) tan(theta). The density in theta is proportional
// to cos(theta)^(df - 1). Integrate powers two at a time by parts.
function cosineIntegral(df:number,angle:number){
  const sin=Math.sin(angle),cos=Math.cos(angle);
  let sum=df%2?angle:sin;
  for(let k=df%2?2:3;k<df;k+=2)sum=(sin*cos**(k-1)+(k-1)*sum)/k;
  return sum;
}

export function student(df:number){
  if(!Number.isInteger(df)||df<1||df>120)throw new RangeError("Choose 1 to 120 degrees of freedom.");
  const scale=Math.sqrt(df),weight=2*cosineIntegral(df,Math.PI/2);
  const density=(x:number)=>(1+x*x/df)**(-(df+1)/2)/(scale*weight);
  const cdf=(x:number)=>.5+cosineIntegral(df,Math.atan(x/scale))/weight;
  function quantile(p:number){
    if(!(p>0&&p<1))throw new RangeError("Choose a probability strictly between zero and one.");
    let a=-Math.PI/2,b=Math.PI/2;
    for(let i=0;i<54;i++){
      const mid=(a+b)/2;
      if(cosineIntegral(df,mid)<(p-.5)*weight)a=mid;
      else b=mid;
    }
    return p===.5?0:scale*Math.tan((a+b)/2);
  }
  return {density,cdf,quantile};
}
