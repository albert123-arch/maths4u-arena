export function flight(ux:number,uy:number,height=0,g=10){
  if(!(ux>0&&g>0&&height>=0&&(height>0||uy>0)))throw new RangeError("Choose a forward launch above the ground or directed upwards.");
  const impact=Math.hypot(uy,Math.sqrt(2*g*height));
  const duration=uy<0?2*height/(impact-uy):(uy+impact)/g;
  const apex=Math.max(0,uy/g),high=height+Math.max(0,uy)**2/(2*g);
  const atTime=(t:number)=>{
    const x=t*ux,y=t===duration?0:height+t*(uy-g*t/2),vy=uy-g*t;
    return {t,x,y,dy:y-height,vx:ux,vy,speed:Math.hypot(ux,vy),angle:Math.atan2(vy,ux)*180/Math.PI};
  };
  const at=(step:number)=>atTime(duration*step/16);
  const atX=(x:number)=>atTime(x/ux);
  const timesAt=(level:number)=>{
    const disc=uy*uy+2*g*(height-level);
    if(disc< -1e-9)return [];
    const s=Math.sqrt(Math.max(0,disc));
    return (s<1e-7?[uy/g]:[(uy-s)/g,(uy+s)/g]).filter(t=>t>=0&&t<=duration+1e-9);
  };
  return {ux,uy,height,g,impact,duration,apex,high,atTime,at,atX,timesAt,start:at(0),end:at(16),peak:atTime(apex)};
}

export type Flight=ReturnType<typeof flight>;
export function flightScale(d:Flight){
  const scale=Math.min(308/d.end.x,128/d.high);
  const X=(x:number)=>205+scale*(x-d.end.x/2),Y=(y:number)=>216-scale*y;
  const curve=(t:number)=>Array.from({length:81},(_,i)=>{
    const p=d.atTime(t*i/80);
    return X(p.x)+","+Y(p.y);
  }).join(" ");
  return {scale,X,Y,curve};
}
