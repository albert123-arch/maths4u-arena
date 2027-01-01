export const degree=(angle:number)=>angle*180/Math.PI;

export function verticalArc(r:number,m:number,u2:number,from:number,to:number){
  const g=10,sign=Math.sign(to-from);
  const squared=(angle:number)=>u2+2*g*r*(Math.cos(angle)-Math.cos(from));
  const point=(angle:number)=>{
    const co=Math.cos(angle),si=Math.sin(angle),v2=Math.max(0,squared(angle)),v=Math.sqrt(v2);
    const x=r*si,y=-r*co,h=r+y;
    const Q=m*(v2/r+g*co);
    return {co,si,x,y,h,angle,v2,v,Q,vx:sign*v*co,vy:sign*v*si};
  };
  const final=squared(to);
  if(!(r>0&&m>0&&u2>0&&final>=-1e-8&&from>=0&&from<=Math.PI&&to>=0&&to<=Math.PI)){
    throw new RangeError("Use an accessible arc of the right semicircle.");
  }
  const turn=Math.abs(final)<1e-8;
  if(turn&&Math.abs(Math.sin(to))<1e-9)throw new RangeError("A stationary crest takes infinite time.");
  // Integrate dt = r |dθ| / v. A quadratic change keeps the time integral finite at a turn.
  const angle=(s:number)=>turn?to+(from-to)*(1-s)**2:from+(to-from)*s;
  const n=256,times=[0];
  for(let i=0;i<n;i++){
    const mid=(i+.5)/n;
    const da=Math.abs(to-from)*(turn?2*(1-mid):1);
    times.push(times[i]+r*da/(n*Math.sqrt(squared(angle(mid)))));
  }
  const duration=times[n];
  const at=(step:number)=>{
    const time=duration*step/16;
    if(step<=0||step>=16||!duration)return {...point(step<=0?from:to),time};
    let left=0,right=n;
    while(right-left>1){
      const mid=(left+right)>>1;
      if(times[mid]<=time)left=mid;else right=mid;
    }
    const fraction=(time-times[left])/(times[right]-times[left]);
    return {...point(angle((left+fraction)/n)),time};
  };
  return {r,m,u2,from,to,duration,point,at};
}

export type ArcPoint=ReturnType<ReturnType<typeof verticalArc>["point"]>;
