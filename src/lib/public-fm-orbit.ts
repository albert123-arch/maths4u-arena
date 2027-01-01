export function uniformOrbit(r:number,omega:number,time:number,initialAngle=0){
  const angle=initialAngle+omega*time,c=Math.cos(angle),s=Math.sin(angle);
  const x=r*c,y=r*s,vx=-omega*y,vy=omega*x;
  const speed=r*Math.abs(omega),a=r*omega**2;
  return {angle,x,y,vx,vy,ax:-a*c,ay:-a*s,speed,a,time,distance:speed*time};
}
