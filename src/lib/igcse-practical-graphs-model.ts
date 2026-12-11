export type PracticalGraphsLab = "conversion" | "journey" | "rates" | "speed" | "tangent";
export type GraphPoint = readonly [number, number];
type Control = { key: string; label: string; value: number } & (
  { min: number; max: number; step: number } | { options: readonly [number, string][] }
);
type Model = {
  xLabel: string; yLabel: string; maxX: number; maxY: number;
  series: GraphPoint[][]; points?: GraphPoint[]; area?: GraphPoint[]; guide?: GraphPoint[];
  result: string; detail: string; headers?: string[]; rows?: (string | number)[][];
};

const range=(key:string,label:string,min:number,max:number,step:number,value:number):Control=>({key,label,min,max,step,value});
const select=(key:string,label:string,value:number,options:readonly [number,string][]):Control=>({key,label,value,options});

export const practicalGraphsControls: Record<PracticalGraphsLab,Control[]> = {
  conversion: [range("k","Conversion factor",1,12,1,5),range("x","Horizontal value",1,10,1,4),
    select("direction","Reading",0,[[0,"Horizontal to vertical"],[1,"Vertical to horizontal"]])],
  journey: [range("d","Outward distance (km)",2,24,2,12),range("t","Outward time (min)",10,60,10,30),
    range("s","Stop (min)",0,40,5,15),range("r","Return time (min)",10,60,10,20)],
  rates: [range("a","Plan A initial value",0,20,1,8),range("b","Plan A rate",1,8,1,2),
    range("c","Plan B initial value",0,20,1,2),range("d","Plan B rate",1,8,1,4)],
  speed: [range("v","Peak speed (m/s)",4,24,2,12),range("a","Acceleration time (s)",2,12,2,6),
    range("b","Cruise time (s)",0,20,2,8),range("c","Deceleration time (s)",2,12,2,4),
    select("fill","Show area",1,[[1,"Yes"],[0,"No"]])],
  tangent: [range("a","Curve steepness",1,4,1,2),range("t","Time of interest (s)",1,5,0.5,3),
    range("h","Secant interval (s)",0.2,2,0.2,1)],
};

export const graphNumber=(value:number)=>String(Number(value.toFixed(5)));

export function rateGraphIntersection(startA: number, rateA: number, startB: number, rateB: number) {
  return rateA === rateB ? null : (startB - startA) / (rateA - rateB);
}

export function practicalGraphsModel(lab:PracticalGraphsLab,state:Record<string,number>):Model {
  switch(lab){
    case "conversion": {
      const {k,x,direction}=state, y=k*x;
      const guide:GraphPoint[]=[[x,0],[x,y],[0,y]];
      return { xLabel:"Input units",yLabel:"Output units",maxX:10,maxY:10*k,series:[[[0,0],[10,10*k]]],
        guide:direction?guide.reverse():guide,points:[[x,y]],
        result:direction?`${y} output units = ${x} input units`:`${x} input units = ${y} output units`,
        detail:`Gradient = ${k} output units per input unit. The conversion line passes through the origin.`,
        headers:["Input units","Output units"],rows:[[0,0],[x,y],[10,10*k]].slice(0,x===10?2:3) };
    }
    case "journey": {
      const {d,t,s,r}=state, totalTime=t+s+r;
      return { xLabel:"Time (min)",yLabel:"Distance from home (km)",maxX:totalTime,maxY:d*1.15,
        series:[[[0,0],[t,d],[t+s,d],[totalTime,0]]],
        result:`Total distance ${2*d} km · final distance from home 0 km · average speed ${graphNumber(120*d/totalTime)} km/h`,
        detail:"Add the distances travelled outwards and back. Include the stop in the total time.",
        headers:["Section","Time (min)","Speed (km/h)"],rows:[["Outward",t,60*d/t],["Stop",s,s?0:"No stop"],["Return",r,60*d/r]] };
    }
    case "rates": {
      const {a,b,c,d}=state, crossing=rateGraphIntersection(a,b,c,d);
      const result=crossing===null ? (a===c?"The lines coincide.":"Equal gradients. The lines do not meet.")
        : `Intersection at ${graphNumber(crossing)} km${crossing<0?" (outside the non-negative domain)":crossing>10?" (beyond the plotted range)":""}.`;
      return { xLabel:"Distance (km)",yLabel:"Cost (credits)",maxX:10,maxY:Math.max(a+10*b,c+10*d)*1.1,
        series:[[[0,a],[10,a+10*b]],[[0,c],[10,c+10*d]]],
        points:crossing!==null&&crossing>=0&&crossing<=10?[[crossing,a+b*crossing]]:[],
        result,detail:"At an intersection, the two plans have the same cost at that distance.",
        headers:["Plan","Initial cost (credits)","Rate (credits/km)"],rows:[["A · solid",a,b],["B · dashed",c,d]] };
    }
    case "speed": {
      const {v,a,b,c,fill}=state, totalTime=a+b+c;
      const trace:GraphPoint[]=[[0,0],[a,v],[a+b,v],[totalTime,0]], areas=[v*a/2,v*b,v*c/2];
      return { xLabel:"Time (s)",yLabel:"Speed (m/s)",maxX:totalTime,maxY:v*1.15,series:[trace],
        ...(fill&&{area:trace}),result:`Distance = ${areas.reduce((sum,value)=>sum+value,0)} m`,
        detail:"Gradient gives acceleration. Add the areas of the sections to find the distance.",
        headers:["Section","Gradient (m/s²)","Area (m)"],rows:[["Acceleration",v/a,areas[0]],["Cruise",b?0:"No cruise",areas[1]],["Deceleration",-v/c,areas[2]]] };
    }
    case "tangent": {
      const {a,t,h}=state, curve=(x:number)=>2+a*x*x, y=curve(t), m=2*a*t;
      const secant=(curve(t+h)-y)/h;
      return { xLabel:"Time (s)",yLabel:"Distance (m)",maxX:8,maxY:curve(8)+3,
        series:[Array.from({length:161},(_,i)=>[i/20,curve(i/20)]),[[0,y-m*t],[8,y+m*(8-t)]],[[t,y],[t+h,curve(t+h)]]],
        points:[[t,y],[t+h,curve(t+h)]],result:`Tangent gradient ≈ ${graphNumber(m)} m/s · secant gradient ≈ ${graphNumber(secant)} m/s`,
        detail:"Reduce the secant interval to see the average rate approach the tangent rate.",
        headers:["Line","Gradient (m/s)"],rows:[["Tangent · dashed",m],["Secant · dotted",secant]] };
    }
  }
}
