import type {Activity} from "./public-activities";
import {motionValue as f} from "./public-m1-motion";

export type M1CollisionDataModel="m1ClosingGap"|"m1OpeningGap"|"m1ReportTest"|"m1GivenSeparation"|"m1VelocityBound";

export function collisionTrial(model:M1CollisionDataModel,values:number[]){
  const [probe,i,j,view]=values,closing=model==="m1ClosingGap",opening=model==="m1OpeningGap",reportTest=model==="m1ReportTest",
    given=model==="m1GivenSeparation",bound=model==="m1VelocityBound",impact=reportTest||given||bound;
  const m=2,M=given&&i?2:bound&&i?4:3,u=given?10:bound&&j?12:9,U=given&&!j?-2:-4;
  const P=m*u+M*U,limit=P/(m+M),initial=j?24:12;
  const A=given?(P-M*probe)/(m+M):probe-6;
  const B=closing?(i?-3:2):opening?(i?-2:2)+(j?1:0):reportTest?4*i+2*j:given?A+probe:(P-m*A)/M;
  const rate=closing?A-B:B-A,time=closing&&rate>0?initial/rate:null,after=m*A+M*B;
  const conserved=Math.abs(after-P)<1e-8,valid=rate>0&&(!impact||conserved);
  const status=closing?rate>0?"Approaching":rate===0?"Fixed gap":"Moving apart":
    rate<0?"Still closing":rate===0?"No separation":"Separating";
  const verdict=!impact?status:!conserved?"Momentum mismatch":valid?"Both tests pass":"No positive opening rate";
  const caption=given?"Opening rate: "+probe+" m/s":"A velocity: "+A+" m/s";
  const title=closing?"Before contact · right positive":"Reported exits · right positive";
  const formula=closing?"c=u_A-u_B,\\quad d="+initial+"\\,\\mathrm m":
    opening?"w=v_B-v_A":given?"v_B=v_A+"+probe:bound?"v_A<\\frac{P}{m_A+m_B}":"2v_A+3v_B="+P;
  const report="A = "+f(A)+" m/s. B = "+f(B)+" m/s. "+status+". "+
    (closing?time===null?"No future contact.":"Contact in "+f(time)+" s.":
      "Opening rate = "+f(rate)+" m/s."+(impact?" Total before = "+P+" kg m/s. Total after = "+f(after)+" kg m/s. "+verdict+".":"")+
        (bound?" Strict upper bound = "+f(limit)+" m/s.":""));
  const guide=(closing?"A starts "+initial+" m left of B. Compare the closing rate with zero before dividing.":
    opening?"A is immediately left of B. Compare their reported velocities just after contact.":
    "A starts on the left. Incoming data: A, "+m+" kg at "+u+" m/s and B, "+M+" kg at "+U+" m/s. "+
    (reportTest?"Adjust the reported exits to test momentum and separation separately.":
      given?"Choose the opening rate and find both exits from the conserved total.":
      "Change the proposed velocity of A. The value for B keeps the total fixed."))+
    " Arrows show velocities on one scale. Readings use up to three decimal places.";
  const hint=closing?"Contact requires a positive closing rate. A can catch B even when both velocities are negative.":
    opening?"Equal velocities give no immediate increase in the gap. That alone does not tell you whether the carts are attached.":
    reportTest?"A correct total can still leave A closing on B. Check both rows independently.":
    given?"Substitute B’s velocity as A’s velocity plus the stated opening rate. A zero rate is the boundary.":
    "Since B must leave with greater signed velocity than A, their mass-weighted mean must be greater than A’s velocity.";
  return {probe,view,closing,opening,impact,reportTest,given,bound,m,M,u,U,P,limit,initial,A,B,rate,time,after,conserved,
    valid,status,verdict,caption,title,formula,report,guide,hint};
}
function lab(key:M1CollisionDataModel,title:string,first:string,second:string,guide:Activity["guide"]):Activity{
  return {title,fields:[[key==="m1GivenSeparation"?"Opening rate (m/s)":"A velocity step",0,12,1],
    [first,0,1,1],[second,0,1,1],["View",0,2,1]],guide,result:v=>collisionTrial(key,v).report};
}
export const m1CollisionDataLabs:Record<M1CollisionDataModel,Activity>={
  m1ClosingGap:lab("m1ClosingGap","Find the time to contact","B travels left","Double gap",[
    "Make the gap constant.","Find velocities that give a catch.","Double the gap and compare the time."
  ]),
  m1OpeningGap:lab("m1OpeningGap","Test the reported exits","Send B left","Add 1 m/s to B",[
    "Place the velocities on the same axis.","Find equal velocities.","Look for separation with both moving left."
  ]),
  m1ReportTest:lab("m1ReportTest","Inspect a collision report","Add 4 m/s to B","Add 2 m/s to B",[
    "Match the two totals.","Check whether the gap opens.","Find a report which passes both tests."
  ]),
  m1GivenSeparation:lab("m1GivenSeparation","Specify the rate of separation","Equal masses","B enters at −4 m/s",[
    "Choose an opening rate.","Read both final velocities.","Change a mass and compare their difference."
  ]),
  m1VelocityBound:lab("m1VelocityBound","Test the strict upper bound","Heavier B","Faster A",[
    "Explore the possible exits of A.","Locate the boundary between separating and closing.","Change the total and test the new boundary."
  ])
};
export const isM1CollisionDataModel=(key:string):key is M1CollisionDataModel=>Object.hasOwn(m1CollisionDataLabs,key);
