import type {Activity} from "./public-activities";

export function barReadings(v:number[]){
  const data=v.slice(0,5).map(n=>n*v[5]),ordered=[...data].sort((a,b)=>a-b),total=data.reduce((a,b)=>a+b);
  return {data,ordered,total,mean:total/5,median:ordered[2],range:ordered[4]-ordered[0]};
}
export function travelCells([a,b,c,d,hidden,turn]:number[]){
  const rows=turn?["Walk","Ride"]:["Red","Blue"],cols=turn?["Red","Blue"]:["Walk","Ride"];
  const cells=turn?[[a,c],[b,d]]:[[a,b],[c,d]];
  const data=cells.map(row=>[...row,row[0]+row[1]]);
  data.push(data[0].map((x,i)=>x+data[1][i]));
  const masked=(i:number,j:number)=>i<2&&j<2&&(turn?j*2+i:i*2+j)===hidden-1;
  return {data,masked,rows:[...rows,"Total"],cols:[...cols,"Total"]};
}

export type TwoWayTablesModel="s7BarScale"|"s7TravelTable";
export const twoWayTablesLabs:Record<TwoWayTablesModel,Activity>={
  s7BarScale:{title:"Read five bars against a scale",
    fields:[["A steps",0,12,1],["B steps",0,12,1],["C steps",0,12,1],["D steps",0,12,1],["E steps",0,12,1],["Count per step",1,10,1],["Show values in order",0,1,1]],
    guide:["Read the first two tick labels. A bar is measured in steps from zero. Convert the steps into a count.",
      "Keep the heights and change the number per step. Predict the effect on the total and range.",
      "Order the readings before finding the middle value. Compare it with the mean if just the tallest bar changes."],
    result:v=>{const r=barReadings(v);return "Total "+r.total+" · mean "+r.mean+" · median "+r.median+" · range "+r.range;}
  },
  s7TravelTable:{title:"Check a count in two directions",
    fields:[["Red walk",0,80,1],["Red ride",0,80,1],["Blue walk",0,80,1],["Blue ride",0,80,1],["Hide cell (0 shows all)",0,4,1],["Swap rows and columns",0,1,1]],
    guide:["Every pupil belongs to one team and uses one travel method. The four inside counts represent different people.",
      "Choose a cell to hide. Recover it by subtraction along the row. Confirm it using the column before revealing it.",
      "Swap rows and columns. Follow the same pupil group by its two labels. What stays the same?"],
    result:v=>{const t=travelCells(v);return "Red "+(v[0]+v[1])+" · Blue "+(v[2]+v[3])+" · total "+t.data[2][2];}
  }
};
export const isTwoWayTablesModel=(m:string):m is TwoWayTablesModel=>Object.hasOwn(twoWayTablesLabs,m);
