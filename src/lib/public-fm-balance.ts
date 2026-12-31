import {motionValue as f} from "./public-m1-motion";

export type Load={name:string;x:number;y:number;fx:number;fy:number};
export function force(name:string,x:number,fy:number,fx=0,y=0):Load{
  return {name,x,y,fx,fy};
}

// Positions are in metres, x right and y up. Positive moments turn anticlockwise.
export function balance(loads:Load[],pivot:number,control:string,guide:string,tip:string){
  const terms=loads.map(load=>{
    const {x,y,fx,fy}=load;
    const moment=(x-pivot)*fy-y*fx,magnitude=Math.hypot(fx,fy);
    const scale=magnitude?((pivot-x)*fx-y*fy)/(magnitude*magnitude):0;
    const foot=[x+scale*fx,y+scale*fy] as const;
    return {...load,moment,magnitude,foot};
  });
  const sum=(key:"fx"|"fy"|"moment")=>terms.reduce((s,b)=>s+b[key],0);
  const fx=sum("fx"),fy=sum("fy"),M=sum("moment"),ok=Math.max(Math.abs(fx),Math.abs(fy),Math.abs(M))<1e-8;
  const report="Resultant = ("+f(fx)+", "+f(fy)+") N. Signed moment = "+f(M)+" N m. "+
    (ok?"Equilibrium.":"Not in equilibrium.");
  const legend=terms.map(t=>t.name+" at ("+f(t.x)+", "+f(t.y)+") m acts with ("+f(t.fx)+", "+f(t.fy)+") N. ").join("");
  return {terms,pivot,control,fx,fy,M,ok,report,tip,
    formula:"M_O=(x-x_O)F_y-yF_x",guide:guide+" "+legend+"O is at ("+f(pivot)+", 0) m. Anticlockwise is positive.",
    columns:["Force","Fx (N)","Fy (N)","M (N m)"],caption:"Components and moments about O, to 3 d.p. where needed",
    rows:[...terms.map(t=>[t.name,f(t.fx),f(t.fy),f(t.moment)]),["Sum",f(fx),f(fy),f(M)]]};
}
export type Balance=ReturnType<typeof balance>;
