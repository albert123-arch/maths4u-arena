import {z} from "zod";
import {ensure} from "./errors";

// This is a single-process QA simulator. No external client or real student grant exists.
export const tutorFeature="arena.tutor";
export const fixtureId="sample-learner";
export type TutorContext={
  user:string; authenticated:boolean; preview:boolean; board:boolean;
  age:"eligible"|"unknown"|"restricted"; schoolApproved:boolean;
  course:string; uid:string; version:string; accessible:boolean;
  activity:"practice"|"assignment"|"exam"|"olympiad"|"archive"|"mock"|"assessment";
  original:boolean;
};
export type BonusCheck={project:string; source:"pro-only"|"mixed"; verifiedUntil:number; keyConfirmed:boolean; limit:number};
const ask=z.object({
  uid:z.literal("sample-density"), version:z.literal("fixture-v1"), request:z.string().uuid(),
  action:z.enum(["explain","hint","step","example"]),step:z.enum(["area","height","unsure"]).optional()
}).strict().refine(v=>(v.action==="step")===(v.step!==undefined));
const directive=z.discriminatedUnion("command",[
  z.object({command:z.literal("disable")}).strict(),
  z.object({command:z.literal("enable")}).strict(),
  z.object({command:z.literal("revoke"),user:z.literal(fixtureId)}).strict(),
  z.object({command:z.literal("grant"),user:z.literal(fixtureId),course:z.literal("9231"),
    minutes:z.number().int().min(1).max(60),limit:z.number().int().min(1).max(10),reason:z.literal("QA")}).strict(),
]);
const fallback={assisted:false,text:"Use Hint or Worked example, or ask your teacher."} as const;
type Action=z.infer<typeof ask>;
type Grant=Extract<z.infer<typeof directive>,{command:"grant"}>&{until:number};
export function mockReply({action,step}:Pick<Action,"action"|"step">){
  switch(action){
    case "explain":return "You need the probability of a value between two limits. Mark both limits on the horizontal axis.";
    case "hint":return "Which part of the area under the density lies between the two limits? Shade just that region.";
    case "step":return step==="height"?"A height alone is a density. What width do you need to calculate the area?":
      step==="area"?"Area is the right quantity. Check whether the density changes height anywhere inside the interval.":
      "Start with the two limits. Draw a vertical line from each one to the density.";
    case "example":return "Imagine a constant density of 0.2 from 0 to 5. Sketch the rectangle between 1 and 3. What is its width?";
  }
}

export class TutorSimulation {
  private grant?:Grant;
  private enabled=false;
  private generation=0;
  private spent=0;
  private day=-1;
  private daily=0;
  private reserved=0;
  private attempts=new Map<string,number>();
  private seen=new Set<string>();
  private events:{at:number;code:string}[]=[];
  constructor(private owner:string,private bonus:BonusCheck,private now=Date.now,
    private simulate:(action:Pick<Action,"action"|"step">)=>Promise<string>=async action=>mockReply(action)){}
  private log(code:string){ this.events.push({at:this.now(),code}); if(this.events.length>100)this.events.shift(); }
  private validBonus(){
    return this.bonus.project==="qa-tutor" && this.bonus.source==="pro-only" && this.bonus.keyConfirmed===true &&
      Number.isSafeInteger(this.bonus.limit) && this.bonus.limit>0 && this.bonus.verifiedUntil>this.now();
  }
  private checkOwner(id:string){
    ensure(!!this.owner && this.owner===id,403,"FORBIDDEN");
    if(this.enabled && !this.validBonus()){this.disable();}
  }
  private disable(){this.enabled=false;this.grant=undefined;this.generation++;this.log("off");}
  status(id:string){
    this.checkOwner(id);
    return {enabled:this.enabled,expires:this.grant && this.grant.until>this.now()?this.grant.until:null,
      simulatedUnits:this.spent,held:this.reserved,remaining:Math.max(0,this.bonus.limit-this.spent-this.reserved),
      moneyLimit:0,realGrants:0,externalCalls:0,events:this.events.map(e=>({...e}))};
  }
  manage(id:string,input:unknown){
    this.checkOwner(id);
    const cmd=directive.parse(input);
    if(cmd.command==="disable")this.disable();
    if(cmd.command==="enable"){
      ensure(this.validBonus(),403,"FORBIDDEN");
      this.enabled=true;
    }
    if(cmd.command==="grant"){
      const until=this.now()+cmd.minutes*60000;
      ensure(this.enabled&&until<=this.bonus.verifiedUntil,403,"FORBIDDEN");
      this.grant={...cmd,until};this.generation++;
    }
    if(cmd.command==="revoke"){this.grant=undefined;this.generation++;}
    this.log(cmd.command);
    return this.status(id);
  }
  private allowed(ctx:TutorContext,req:Action){
    if(!this.validBonus()){if(this.enabled)this.disable();return false;}
    return this.enabled && !!this.grant && this.grant.until>this.now() && ctx.authenticated===true &&
      ctx.user===this.grant.user && ctx.course===this.grant.course && ctx.uid===req.uid && ctx.version===req.version &&
      ctx.accessible===true && ctx.original===true && ctx.activity==="practice" && ctx.preview===false &&
      ctx.board===false && ctx.schoolApproved===true && ctx.age==="eligible";
  }
  async request(ctx:TutorContext,input:unknown){
    const result=ask.safeParse(input);
    if(!result.success||!this.allowed(ctx,result.data))return fallback;
    const req=result.data;
    const day=Math.floor(this.now()/86400000);
    if(day!==this.day){this.day=day;this.daily=0;}
    const count=this.attempts.get(ctx.uid)??0;
    if(this.seen.has(req.request)||count>=3||this.daily>=Math.min(10,this.grant!.limit)||
      this.spent+this.reserved>=this.bonus.limit){this.log("limit");return fallback;}
    // No await before reservation. Retain the reservation if the result is uncertain.
    const generation=this.generation;
    this.reserved++;this.daily++;this.seen.add(req.request);this.attempts.set(ctx.uid,count+1);
    const action={action:req.action,step:req.step};
    try{
      const reply=await this.simulate(action);
      this.reserved--;this.spent++;
      if(generation!==this.generation||!this.allowed(ctx,req)||reply!==mockReply(action))return fallback;
      this.log("assisted");
      return {assisted:true,text:reply};
    }catch{this.log("unconfirmed");return fallback;}
  }
}

export function isSimulationOwner(id:string){
  return process.env.MATHS4U_ENV==="test" && !!id && process.env.ARENA_TUTOR_QA_OWNER_ID===id;
}
let instance:TutorSimulation|undefined;
let ownerId="";
export async function runTutorFixture(owner:string,input:unknown){
  ensure(isSimulationOwner(owner),403,"FORBIDDEN");
  if(!instance||ownerId!==owner){
    ownerId=owner;
    instance=new TutorSimulation(owner,{project:"qa-tutor",source:"pro-only",verifiedUntil:Date.now()+3600000,keyConfirmed:true,limit:10});
  }
  const op=z.object({command:z.string()}).passthrough().parse(input);
  const context:TutorContext={user:fixtureId,authenticated:true,preview:false,board:false,age:"eligible",schoolApproved:true,
    course:"9231",uid:"sample-density",version:"fixture-v1",accessible:true,activity:"practice",original:true};
  if(op.command==="ask"){
    const {body}=z.object({command:z.literal("ask"),body:z.unknown()}).strict().parse(input);
    const reply=await instance.request(context,body);
    return {status:instance.status(owner),reply};
  }
  return {status:op.command==="status"?instance.status(owner):instance.manage(owner,input)};
}
