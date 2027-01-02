import {z} from "zod";
import {ensure} from "./errors";
import {sampleIds, sampleMenu, tutorSamples, type TutorSample} from "./tutor-samples";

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
  uid:z.enum(sampleIds), version:z.literal("fixture-v1"), request:z.string().uuid(),
  action:z.enum(["explain","hint","mistake","step","example"]),step:z.string().max(24).optional()
}).strict().refine(({action,uid,step})=>{
  if(action!=="step"&&action!=="mistake")return step===undefined;
  return step==="unsure" || (step!==undefined && Object.hasOwn(tutorSamples[uid].steps,step));
});
const directive=z.discriminatedUnion("command",[
  z.object({command:z.literal("disable")}).strict(),
  z.object({command:z.literal("enable")}).strict(),
  z.object({command:z.literal("revoke"),user:z.literal(fixtureId)}).strict(),
  z.object({command:z.literal("grant"),user:z.literal(fixtureId),course:z.enum(["9231","9709"]),
    minutes:z.number().int().min(1).max(60),limit:z.number().int().min(1).max(10),reason:z.literal("QA")}).strict(),
]);
const fallback={assisted:false,text:"Use Hint or Worked example, or ask your teacher."} as const;
type Action=z.infer<typeof ask>;
type Grant=Extract<z.infer<typeof directive>,{command:"grant"}>&{until:number};
type Prompt = Pick<Action,"action"|"step"|"uid">;
export function mockReply({action,step,uid="sample-density"}:Pick<Prompt,"action"|"step">&Partial<Pick<Prompt,"uid">>){
  const sample:TutorSample=tutorSamples[uid];
  if(action!=="step"&&action!=="mistake")return sample[action];
  if(!step || step==="unsure" || !Object.hasOwn(sample.steps,step)){
    return "I need a step to check. "+sample.hint;
  }
  return action==="mistake"?sample.steps[step].mistake:sample.steps[step].check;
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
    private simulate:(action:Prompt)=>Promise<string>=async action=>mockReply(action)){}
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
    const active=this.grant && this.grant.until>this.now()?this.grant:undefined;
    return {enabled:this.enabled,expires:active?.until??null,course:active?.course??null,
      samples:active?sampleMenu(active.course):[],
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
      ctx.user===this.grant.user && ctx.course===this.grant.course && tutorSamples[req.uid].course===ctx.course && ctx.uid===req.uid && ctx.version===req.version &&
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
    const action={uid:req.uid,action:req.action,step:req.step};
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
  if(op.command==="ask"){
    const {body}=z.object({command:z.literal("ask"),body:z.unknown()}).strict().parse(input);
    const parsed=ask.safeParse(body);
    if(!parsed.success)return {status:instance.status(owner),reply:fallback};
    const {uid}=parsed.data;
    // A sample ID can only select its registered programme, never change a grant.
    const context:TutorContext={user:fixtureId,authenticated:true,preview:false,board:false,age:"eligible",schoolApproved:true,
      course:tutorSamples[uid].course,uid,version:"fixture-v1",accessible:true,activity:"practice",original:true};
    const reply=await instance.request(context,parsed.data);
    return {status:instance.status(owner),reply};
  }
  return {status:op.command==="status"?instance.status(owner):instance.manage(owner,input)};
}
