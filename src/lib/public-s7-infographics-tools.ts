import type {Activity} from "./public-activities";

export const posterSets=[
  {title:"Read for fun",source:"Reading poll · May",labels:["Age 10","Age 11","Age 12"],counts:[30,36,50],bases:[40,60,100]},
  {title:"Cars per 1000 people",source:"Town records · June",labels:["Pine","Hill","Lake"],counts:[360,450,960],bases:[2000,3000,4000]},
  {title:"Favourite sport",source:"One class · 40 votes",labels:["Run","Swim","Cycle"],counts:[20,12,8],bases:[40,40,40]},
  {title:"Sessions missed",source:"Three clubs · April",labels:["East","West","South"],counts:[5,12,6],bases:[50,80,30]}
];

export function posterFigures([set,style]:number[]){
  const data=posterSets[set-1],rate=set===2?1000:100;
  const values=data.counts.map((n,i)=>style===0?n:n*rate/data.bases[i]);
  const unit=style===0?"count":set===2?"per 1000":"%";
  return {data,values,unit,peak:Math.max(...values),caption:set===2&&style===0?"Cars recorded":data.title};
}
export function pictureScale([value,factor,both]:number[]){
  return {second:value*factor,areaFactor:both?factor*factor:factor};
}
export type PostersModel="s7EvidencePoster"|"s7IconScale";
export const postersLabs:Record<PostersModel,Activity>={
  s7EvidencePoster:{title:"Edit a data poster",
    fields:[["Set · reading, cars, sport or absence",1,4,1],["Counts or rates",0,1,1],["Include source",0,1,1],["Show evidence",0,1,1]],
    guide:["Use these fictional records. Read the headline and units. Does the largest count also have the highest rate?",
      "Switch between counts and rates. Show the evidence table to check the whole used for each comparison.",
      "Add the source. Write a one-line conclusion that fits these records. What else would you need to make a wider claim?"],
    result:v=>{const p=posterFigures(v);return p.values.join(", ")+" · "+p.unit+" · highest "+p.data.labels[p.values.indexOf(p.peak)];}
  },
  s7IconScale:{title:"Test a misleading picture",
    fields:[["First count",1,50,1],["Count factor",1,5,1],["Scale both sides",0,1,1]],
    guide:["Read the counts below the two pictures. Predict how much larger the second coloured area looks.",
      "Scale both sides of the picture by the count factor. Compare the areas by counting unit squares.",
      "Keep the width fixed instead. Decide which drawing gives an area factor equal to the count factor."],
    result:v=>{const p=pictureScale(v);return "Count factor "+v[1]+" · area factor "+p.areaFactor;}
  }
};
export const isPostersModel=(m:string):m is PostersModel=>Object.hasOwn(postersLabs,m);
