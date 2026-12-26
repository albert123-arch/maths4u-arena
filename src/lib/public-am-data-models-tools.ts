import type {Activity} from "./public-activities";
import type {Limit} from "./public-number-tools";
import type {Point} from "./public-simple-plane-transformations-tools";

export type AmDataModelsModel="amReciprocalFit"|"amPowerFit"|"amGrowthFit"|"amSquareFit";

// Original readings only. The fit is always calculated from the selected pair.
const tables:Record<AmDataModelsModel,Point[][]>={
  amReciprocalFit:[
    [[1,512],[2,125],[3,64],[6,27]],
    [[1,1],[2,125],[4,343],[8,512]],
    [[1,125],[2,8],[3,1],[6,0]],
    [[1,729],[2,125],[4,27],[8,8]]
  ],
  amPowerFit:[
    [[1,3],[2,12],[4,48],[8,192]],
    [[1,64],[2,32],[4,16],[8,8]],
    [[1,4],[4,8],[9,12],[16,16]],
    [[1,2],[2,16],[3,54],[4,128]]
  ],
  amGrowthFit:[
    [[0,5],[1,10],[2,20],[3,40]],
    [[0,96],[2,48],[4,24],[6,12]],
    [[0,12],[1,18],[2,27],[3,40.5]],
    [[0,40],[2,50],[4,62.5],[6,78.125]]
  ],
  amSquareFit:[
    [[0,1],[3,2],[8,3],[15,4]],
    [[0,4],[7,3],[12,2],[15,1]],
    [[0,1],[4,3],[12,5],[24,7]],
    [[2,1],[5,2],[10,3],[17,4]]
  ]
};
const fields=(maxX:number,minY:number,maxY:number):Limit[]=>[
  ["Data set",1,4,1],["First row",1,4,1],["Second row",1,4,1],["Plot choice",0,2,1],
  ["Change y in row 3 (%)",-50,50,5],["Test x",0,maxX,0.5],["Target y",minY,maxY,1],["Estimate x",0,1,1]
];
const logField:Limit=["Log base choice",0,2,1];
const tidy=(v:number)=>Math.abs(v)<1e-10?0:v;
export const reading=(v:number)=>String(Number(v.toPrecision(6)));
type Reading={x:number;y:number;X:number;Y:number};

export function dataFit(model:AmDataModelsModel,values:number[]){
  const [set,a,b,view,offset,tx,ty,reverse,base=0]=values;
  const reciprocal=model==="amReciprocalFit",power=model==="amPowerFit",square=model==="amSquareFit";
  const logs=power||model==="amGrowthFit";
  const symbol=["\\log_2","\\lg","\\ln"][base],unit=[2,10,Math.E][base];
  const log=(v:number)=>Math.log(v)/Math.log(unit);
  const horizontal=(x:number)=>power?log(x):reciprocal?1/x:x;
  const vertical=(y:number)=>logs?log(y):square?y*y:Math.cbrt(y);
  const variableX=power?symbol+" x":reciprocal?"1/x":"x";
  const variableY=logs?symbol+" y":square?"y^2":"\\sqrt[3]{y}";
  const variables="X="+variableX+",\\quad Y="+variableY;
  const domain=power?"x > 0, y > 0":reciprocal?"x > 0, any real y":square?"x ≥ 0, y ≥ 0":"x ≥ 0, y > 0";
  const rows=tables[model][set-1].map(([x,raw],i)=>{
    const y=i===2?raw*(100+offset)/100:raw;
    return {x,y,X:horizontal(x),Y:vertical(y)};
  });
  const first=rows[a-1],second=rows[b-1];
  const m=a===b?null:tidy((second.Y-first.Y)/(second.X-first.X));
  const c=m===null?null:tidy(first.Y-m*first.X);
  const differences=rows.map(r=>m===null?null:tidy(r.Y-(m*r.X+c!)));
  let trial:Reading|null=null;
  let message="";
  if(m===null){
    message="Choose two different rows.";
  }else if(reverse){
    if(logs&&ty<=0)message="A logged output must be positive.";
    else if(square&&ty<0)message="The model requires a non-negative output.";
    else{
      const Y=vertical(ty);
      if(!m)message=tidy(Y-c!)===0?"Every allowed x gives this output.":"The horizontal line misses this output.";
      else{
        const X=tidy((Y-c!)/m);
        if(reciprocal&&X<=0)message="The reciprocal must be positive for a finite positive input.";
        else if(!reciprocal&&!power&&X<0)message="The predicted input is below zero and outside the model.";
        else trial={X,Y,x:power?unit**X:reciprocal?1/X:X,y:ty};
      }
    }
  }else if(!tx&&(power||reciprocal)){
    message="A positive input is required.";
  }else{
    const X=horizontal(tx),Y=tidy(m*X+c!);
    if(square&&Y<0)message="The fitted square is negative. No real output.";
    else trial={X,Y,x:tx,y:logs?unit**Y:square?Math.sqrt(Y):Y**3};
  }
  const outside=trial&&(trial.x<rows[0].x-1e-9||trial.x>rows[3].x+1e-9);
  const location=!trial?"":outside?"Extrapolation":rows.some(p=>Math.abs(p.x-trial!.x)<1e-9)?"Recorded input":"Interpolation";
  if(trial)message=location+". Estimated "+(reverse?"x = "+reading(trial.x):"y = "+reading(trial.y))+".";
  const report=(m===null?"":"Gradient "+reading(m)+". Intercept "+reading(c!)+". ")+message;
  return {set,a,b,view,offset,tx,ty,reverse,base,logs,variables,domain,rows,first,second,m,c,differences,trial,location,message,report};
}

export const amDataModelsLabs:Record<AmDataModelsModel,Activity>={
  amReciprocalFit:{
    title:"Calibrate with reciprocal inputs",
    fields:fields(18,-8,216),
    guide:["Select two readings. Predict the order of their horizontal coordinates after taking reciprocals.",
      "Change the axes and fit the line. Predict an output, then choose Estimate x and set a target. Try an input of zero.",
      "Which operation restores y? Why can a zero horizontal coordinate on the line fail to give a finite x?"],
    result:v=>dataFit("amReciprocalFit",v).report
  },
  amPowerFit:{
    title:"Check a power law against a spare reading",
    fields:[...fields(18,0,216),logField],
    guide:["Which rows would you use to estimate the exponent of the power law? Keep another row for a check.",
      "Fit the transformed line. Change the third reading, keeping the two end rows fixed. Then use row 3 in the fit. Compare log bases.",
      "Why does changing one reading affect the model only when that row is used? Compare the vertical gap with the error in the original output."],
    result:v=>dataFit("amPowerFit",v).report
  },
  amGrowthFit:{
    title:"Predict a reading or a time",
    fields:[...fields(10,0,216),logField],
    guide:["For equal steps in x, compare the ratios of successive y readings. Would a straight line fit the original axes?",
      "Plot log y against x and fit a line. Estimate y inside the observed range and then beyond it. Reverse the calculation using a target output.",
      "What does the log gradient measure? Why can a small change to the fitted line matter more in a distant prediction?"],
    result:v=>dataFit("amGrowthFit",v).report
  },
  amSquareFit:{
    title:"Test the limits of a calibration",
    fields:fields(24,-2,12),
    guide:["The instrument reports a non-negative y. Which variable has to be squared to make a line?",
      "Fit two rows from data set 2. Try test inputs of 15, 16 and 18. Then ask for a negative output.",
      "When is a prediction beyond the readings still real? Why can the extended line give an impossible reading?"],
    result:v=>dataFit("amSquareFit",v).report
  }
};
export const isAmDataModelsModel=(key:string):key is AmDataModelsModel=>Object.hasOwn(amDataModelsLabs,key);
