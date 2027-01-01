import {camera,type Point3} from "./public-solid-view";

export type ScreenPair=[number,number];
export function orbitView(yaw:number,tilt:number,scale:number,centreY=163){
  const project=camera(yaw,tilt);
  const xy=(p:Point3):ScreenPair=>{
    const [x,y]=project(p);
    return [220+x*scale,centreY-y*scale];
  };
  const relative=(from:Point3,to:Point3):ScreenPair=>{
    const [x,y]=xy(from),[u,v]=xy(to);
    return [u-x,v-y];
  };
  const rim=(r:number,h:number)=>Array.from({length:65},(_,i)=>{
    const theta=2*Math.PI*i/64;
    return xy([r*Math.cos(theta),h,r*Math.sin(theta)]);
  });
  return {xy,relative,rim};
}
