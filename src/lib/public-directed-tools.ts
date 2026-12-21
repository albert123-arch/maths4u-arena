import type {Activity} from "./public-activities";

export const signed=(n:number)=>n>0?"+"+n:String(n).replace("-","−");
const two=(x:number)=>String(x).padStart(2,"0");
export const dayName=(day:number)=>day===0?"same day":day===1?"next day":day===-1?"previous day":day>0?"two days later":"two days earlier";
export function transfer(hour:number,minute:number,from:number,to:number){
  const total=hour*60+minute+60*(to-from);
  const day=Math.floor(total/1440),minutes=total-1440*day;
  const h=Math.floor(minutes/60),m=minutes%60;
  return {day,h,m,clock:two(h)+":"+two(m)};
}
export const directedLabs={
  elevation:{
    title:"Choose a reference",fields:[["Position",-20,20,1],["Reference",-20,20,1]],
    guide:["Which side of the reference is positive?","Move the marker. Then keep its position fixed and move only the reference. Try putting both at the same height.","Can a point get a negative reading without moving down?"],
    result:([p,r])=>"Reading "+signed(p-r)+". "+(p===r?"The marker is at the reference.":Math.abs(p-r)+" units "+(p>r?"above":"below")+" the reference.")
  },
  signedOrder:{
    title:"Order and distance",fields:[["Point A",-15,15,0.5],["Point B",-15,15,0.5]],
    guide:["Which number is to the right?","Drag A or B. Compare two negatives, then place the points on opposite sides of zero at equal distances.","Why can the greater number have a smaller distance from zero?"],
    result:([a,b])=>signed(a)+(a===b?" = ":a>b?" > ":" < ")+signed(b)+". Change from A to B "+signed(b-a)+". Distance "+Math.abs(b-a)+"."
  },
  journey:{
    title:"Follow the moves",fields:[["Start",-20,20,1],["Move 1",-20,20,1],["Move 2",-20,20,1]],
    guide:["Where will the two arrows finish?","Choose the starting point. Make one move left and one right. Try exchanging their order.","Which tells you more about the journey, the final position or the total distance travelled?"],
    result:([a,b,c])=>"Finish "+signed(a+b+c)+" · Net change "+signed(b+c)+" · Total distance "+(Math.abs(b)+Math.abs(c))+"."
  },
  counters:{
    title:"Cancel zero pairs",fields:[["Positive",0,16,1],["Negative",0,16,1],["Pairs removed",0,16,1]],
    guide:["What does one positive and one negative counter make?","Set the two starting counts. Remove equal pairs or put them back. Removing more pairs than available is not possible.","Why does the score stay the same when both rows become shorter?"],
    result:([a,b,c])=>c>Math.min(a,b)?"Only "+Math.min(a,b)+" pairs are available. Remove fewer.":"Value "+signed(a-b)+". "+(a-c)+" positive and "+(b-c)+" negative counters remain."
  },
  rate:{
    title:"Run the clock backwards",fields:[["At noon",-20,20,1],["Per hour",-8,8,1],["Hours from noon",-6,6,1]],
    guide:["What does a negative number of hours mean here?","Choose a rate of change per hour. Compare the readings three hours before and three hours after noon.","How can a negative rate and a negative time produce a positive change?"],
    result:([a,b,c])=>"Change from noon "+signed(b*c)+" · Reading at "+two(12+c)+":00 is "+signed(a+b*c)+"."
  },
  forecast:{
    title:"Temperature trace",fields:[["06:00",-15,15,1],["10:00",-15,15,1],["14:00",-15,15,1],["18:00",-15,15,1]],
    guide:["Which interval shows the greatest change?","Drag the four markers to set the readings in °C. Find the high, the low and the first-to-last change.","Could two days have the same range but opposite overall changes?"],
    result:v=>"Overall change "+signed(v[3]-v[0])+" °C · Range "+(Math.max(...v)-Math.min(...v))+" °C. Interval changes in °C · "+v.slice(1).map((n,i)=>signed(n-v[i])).join(", ")+"."
  },
  balance:{
    title:"Running balance",fields:[["Opening",-100,100,1],["Entry 1",-100,100,1],["Entry 2",-100,100,1]],
    guide:["Which transaction takes the account through zero?","Treat money in as positive and money out as negative. Change the order of the entries and watch each balance.","Can the order change the lowest balance without changing the closing balance?"],
    result:([a,b,c])=>"Closing balance "+signed(a+b+c)+" · Total change "+signed(b+c)+" · Lowest balance "+signed(Math.min(a,a+b,a+b+c))+"."
  },
  localTime:{
    title:"Two local clocks",fields:[["Hour",0,23,1],["Minutes",0,59,1],["From UTC",-12,14,0.25],["To UTC",-12,14,0.25]],
    guide:["Will the destination show a different date?","Enter the source time and two fixed UTC offsets in hours. Use 5.5 for five hours and thirty minutes. Try crossing midnight in both directions.","Why do you subtract the source offset before adding the destination offset?"],
    result:([h,m,a,b])=>{
      const r=transfer(h,m,a,b);
      return "Shift "+signed(b-a)+" h · Destination "+r.clock+", "+dayName(r.day)+".";
    }
  }
} satisfies Record<string,Activity>;
export type DirectedModel=keyof typeof directedLabs;
