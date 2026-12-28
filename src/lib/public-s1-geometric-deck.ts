import {advancedLessons} from "./public-advanced-lessons";
import type {S1GeometricModel} from "./public-s1-geometric-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1GeometricModel>();
const path="s1FirstPath",tails="s1WaitingTail",restart="s1FreshWait",ratio="s1RecoverChance",cap="s1CappedWait";
const start=(...v:number[])=>[...v,0];


section("Stop on the first success",undefined,10,[1,3,5],
  "Repeat independent trials with the same success probability ~0<p\\le1~. Let T count the trials up to and including the first success. Write ~T\\sim\\operatorname{Geo}(p)~. The counting starts at 1. A first success on trial r requires exactly ~r-1~ failures followed by one success, giving ~P(T=r)=(1-p)^{r-1}p~. There is only one possible order.",
  ["A working key","Each independent random code opens a lock with chance 0.2. Opening for the first time on trial 3 means two failures then success. Its probability is ~0.8^2(0.2)=0.128~. The record shows 3 trials but only 2 failures."]);
ask("Read the stopping path","An independent throw hits a ring with probability ~1/3~ each time. Give the number of misses before a first hit on throw 4 and the probability of this event.",
  path,start(4,1,0),[3,"8/81"],"Write F for each miss and S for the first hit.",
  "The required sequence is FFFS. It includes three failures.",
  "The probability is ~(2/3)^3(1/3)=8/81~. There are no other possible orders.","ordered");
ask("An immediate reply","Each independent request brings a reply with probability ~2/5~. Starting with request 1, what is the probability that the first reply comes immediately?",
  path,start(1,3,0),"2/5","No failure is required.",
  "The event is ~T=1~. It takes one successful trial.",
  "Thus ~P(T=1)=(3/5)^0(2/5)=2/5~.");
ask("A counter of failures","Each independent start attempt succeeds with probability ~1/4~. A counter records only failed attempts before the first success. If the final counter reads 4, give the total trial count and the probability of that counter reading.",
  path,start(5,2,1),[5,"81/1024"],"Include the successful trial exactly once.",
  "Four failures followed by a success take five attempts.",
  "The chance is ~(3/4)^4(1/4)=81/1024~.","ordered");
ask("A path versus a fixed count","A fair coin is tossed independently. Give the probability of the first head on toss 4, then the probability of exactly one head in four tosses.",
  path,start(4,0,0),["1/16","1/4"],"The position of the head is fixed only in the first event.",
  "First head on the fourth toss forces TTTH, of probability ~1/16~.",
  "Exactly one head allows any of four positions. The probability is ~4/16=1/4~.","ordered");
ask("Choose geometric waiting times","Select every variable that follows a geometric model under the stated conditions.",
  path,start(3,1,0),"Rolls through the first six on independent fair rolls|Independent calls through the first answer at fixed chance 0.3","Look for one fixed success chance and a stop on the first success.",
  "The dice and calls each repeat an independent trial under unchanged conditions through the first success.",
  "Without replacement the success chance changes. The eight-roll experiment records a count in a fixed sample.",
  ["Rolls through the first six on independent fair rolls","Draws to the first red from a mixed bag without replacement","Number of sixes in eight independent fair rolls","Independent calls through the first answer at fixed chance 0.3"]);

section("Translate a waiting event",undefined,11,[6,7,9,10],
  "Write ~q=1-p~. For ~T>m~ all first m trials fail, so ~P(T>m)=q^m~. To reach trial m, only the first ~m-1~ trials must fail, giving ~P(T\\ge m)=q^{m-1}~. Taking complements gives the probabilities of a first success by a stated time.",
  ["By the end of the third test","With success chance ~1/4~, all three tests fail with probability ~(3/4)^3=27/64~. The chance of success by test 3 is ~1-27/64=37/64~. This includes a first success on test 3."]);
ask("After the fourth attempt","A scan succeeds independently with probability ~1/3~ on each attempt. What is the probability that more than four attempts are needed?",
  tails,start(4,1,0),"16/81","More than four means all first four fail.",
  "Require FFFF before any successful scan. The later attempt number is unrestricted.",
  "The probability is ~(2/3)^4=16/81~. No extra success factor is needed.");
ask("At least four attempts","The success probability on every independent attempt is ~1/3~. Find the probability that at least four attempts are needed.",
  tails,start(4,1,1),"8/27","A success on attempt 4 is allowed.",
  "At least four means the first three attempts must fail.",
  "Hence ~P(T\\ge4)=P(T>3)=(2/3)^3=8/27~.");
ask("Before the fifth trial","If ~T\\sim\\operatorname{Geo}(2/5)~, find ~P(T<5)~.",
  tails,start(5,3,3),"544/625","The latest allowed trial is 4.",
  "A first success before trial 5 is the complement of four initial failures.",
  "Calculate ~1-(3/5)^4=1-81/625=544/625~.");
ask("A narrow window","A switch works independently with probability ~1/2~ each time. Find the probability that the first working attempt is on trial 3, 4 or 5.",
  tails,start(5,0,2),"7/32","Subtract the chance of waiting beyond 5 from the chance of waiting beyond 2.",
  "The event is ~2<T\\le5~. It needs two initial failures and excludes runs of five initial failures.",
  "The probability is ~(1/2)^2-(1/2)^5=7/32~.");
ask("One endpoint is included","For ~T\\sim\\operatorname{Geo}(1/3)~, evaluate ~P(2\\le T<5)~.",
  tails,start(2,1,1),"38/81","Include 2, 3 and 4.",
  "Subtract ~P(T\\ge5)~ from ~P(T\\ge2)~.",
  "The result is ~2/3-(2/3)^4=(54-16)/81=38/81~.");

section("Start a fresh clock",undefined,10,[11,12,13,15],
  "The expected trial count is ~E(T)=1/p~. After m known failures with ~p<1~, future trials still have the original independent success chance. The expected additional wait is ~1/p~. The expected total given those failures is ~m+1/p~. This restart property is called memorylessness.",
  ["Already waiting","Attempts succeed independently with probability 0.4. After five failures the expected further wait is ~1/0.4=2.5~ attempts. The expected total is ~5+2.5=7.5~. An average need not be a possible individual trial count."]);
ask("Two clocks on the same search","Successive trials independently succeed with probability ~1/4~. Three have already failed. Give the expected number of further trials and the expected total through the first success.",
  restart,start(3,2,2),[4,7],"Start the additional count at the next trial.",
  "The next trials still form a geometric wait with mean ~1/(1/4)=4~.",
  "The original clock already contains three trials. The conditional expected total is ~3+4=7~.","ordered");
ask("Two more chances","Independent tests succeed with probability ~1/4~. Given that the first three tests failed, find the chance of success in the next two tests.",
  restart,start(3,2,2),"7/16","The two future failures form the complement.",
  "Given the observed failures, the next two still have independent failure chance ~3/4~ each.",
  "Thus the chance of at least one success is ~1-(3/4)^2=7/16~.");
ask("A conditional tail","Let ~T\\sim\\operatorname{Geo}(1/3)~. Find ~P(T>8\\mid T>5)~.",
  restart,start(5,1,3),"8/27","How many further trials must fail?",
  "Divide ~P(T>8)~ by ~P(T>5)~ since waiting beyond 8 also implies waiting beyond 5.",
  "The ratio is ~(2/3)^8/(2/3)^5=(2/3)^3=8/27~.");
ask("Mean number of misses","Attempts are independent with success chance ~2/5~. Find the expected number of failures before the first success.",
  restart,start(0,3,1),"3/2","Each finished run has one successful trial.",
  "The expected trial count is ~1/(2/5)=5/2~.",
  "Failures equal ~T-1~. Their expected number is ~5/2-1=3/2~.");
ask("Locate the first hit after a report","For independent attempts of success chance ~1/3~, the first two failed. Find the conditional probability that the first success occurs on attempt 6.",
  restart,start(2,1,4),"8/81","Start a new sequence at attempt 3.",
  "Attempts 3, 4 and 5 must fail. Attempt 6 must succeed.",
  "Only the future orders matter now. The probability is ~(2/3)^3(1/3)=8/81~.");

section("Find the hidden probability",undefined,10,[16,17,19],
  "For positive consecutive masses, ~P(T=r+1)/P(T=r)=1-p~. Cancel the shared factors before solving for p. A given mean gives ~p=1/E(T)~. For a target on the waiting time check the actual inequality at neighbouring integer times.",
  ["One extra failure","Suppose ~P(T=4)=0.1024~ and ~P(T=5)=0.08192~. The ratio is 0.8. Each extra failure contributes 0.8, so ~p=0.2~ and the expected wait is five trials."]);
ask("The ratio is a failure chance","A geometric wait has ~P(T=2)=6/25~ and ~P(T=3)=18/125~. Give p and the expected number of trials.",
  ratio,start(2,2,2),["2/5","5/2"],"Divide the later mass by the earlier one.",
  "Calculate ~(18/125)/(6/25)=3/5~. This is the failure probability.",
  "So ~p=1-3/5=2/5~ and ~E(T)=5/2~.","ordered");
ask("Use the given mean","The mean number of trials through a first success is ~5/4~ for a geometric variable. Give the success probability and the chance of waiting more than two trials.",
  ratio,start(4,4,1),["4/5","1/25"],"Take the reciprocal of the mean.",
  "The success chance is ~p=1/(5/4)=4/5~.",
  "More than two trials requires two failures. The probability is ~(1/5)^2=1/25~.","ordered");
ask("Recover a parameter from a tail","A geometric variable has ~P(T>3)=8/125~. Give the success probability.",
  ratio,start(3,3,2),"3/5","The first three trials all failed.",
  "Set ~(1-p)^3=8/125~. The non-negative cube root gives ~1-p=2/5~.",
  "Subtract from one to obtain ~p=3/5~.");
ask("An inclusive waiting target","For ~T\\sim\\operatorname{Geo}(1/2)~, give the least integer m for which ~P(T\\le m)\\ge15/16~, then the least m if the target is strictly greater than ~15/16~.",
  tails,start(4,0,2),[4,5],"The cumulative probabilities increase with the deadline.",
  "At 3, 4 and 5 the probabilities are ~7/8~, ~15/16~ and ~31/32~.",
  "Equality is enough at 4 for the first rule. The second first holds at 5.","ordered");
ask("Use two separated points","For a geometric wait, ~P(T=5)/P(T=3)=16/25~. Find p.",
  ratio,start(1,1,3),"1/5","There are two extra failures in the later event.",
  "Cancelling gives ~(1-p)^2=16/25~. The failure probability cannot be negative.",
  "Thus ~1-p=4/5~ and ~p=1/5~.");

section("Keep a finite limit separate",undefined,12,[21,22,24,26],
  "With at most c attempts, write ~N=\\min(T,c)~ for attempts used. For ~r<c~, the event ~N=r~ requires first success on r. At the cap, ~N=c~ means we reach the last trial. Both success there and a complete run of failures count. Thus ~P(N=c)=(1-p)^{c-1}~. Use the finite table for the mean.",
  ["A second attempt is the last","An independent repair succeeds with probability 0.6 per attempt. With at most two attempts, the first is always used and the second is used with probability 0.4. The mean number used is ~1(0.6)+2(0.4)=1.4~. The chance neither works is ~0.4^2=0.16~."]);
ask("Reach the last attempt","A system tries independently with chance ~1/3~ of success per attempt. It stops on success or after three attempts. Give the chance of using three attempts, then the chance of succeeding for the first time on the third.",
  cap,start(3,1,0),["4/9","4/27"],"Using trial three says nothing about its outcome.",
  "Both initial attempts must fail to reach the third, giving ~(2/3)^2=4/9~.",
  "For a first success there, multiply by ~1/3~ to get ~4/27~.","ordered");
ask("A three-attempt table","Independent attempts have success probability ~1/3~ and stop on success or after attempt 3. Give the three probabilities for numbers of attempts 1, 2 and 3.",
  cap,start(3,1,1),["1/3","2/9","4/9"],"The last entry contains two terminal outcomes.",
  "The first two entries are ~1/3~ and ~(2/3)(1/3)=2/9~.",
  "The final entry is ~4/27+8/27=4/9~. The entries sum to one.","ordered");
ask("Expected attempts used","Independent trials with success chance ~1/3~ stop on success or after three trials. Compute the mean number of trials used.",
  cap,start(3,1,1),"19/9","Weight the attempt labels by their finite probabilities.",
  "The probabilities at 1, 2 and 3 are ~3/9,2/9,4/9~.",
  "The mean is ~(3+2(2)+3(4))/9=19/9~. The unlimited wait would have mean 3.");
ask("A retry budget","A check costs 8 tokens per attempt. Independent attempts succeed with probability ~1/2~ and stop at the first success or after four attempts. Give the expected number used and expected cost in tokens.",
  cap,start(4,0,1),["15/8",15],"The last probability is the chance of three consecutive failures.",
  "The weights at 1 to 4 are 4, 2, 1, 1 out of 8, giving mean ~(4+4+3+4)/8=15/8~.",
  "Multiply the mean by 8 tokens per attempt to obtain 15 tokens.","ordered");
ask("All attempts fail","Each independent trial has success chance ~2/5~. With a limit of three, find the probability of no success and the probability of success by the limit.",
  cap,start(3,3,0),["27/125","98/125"],"Failure on every trial needs three failures, including the last.",
  "The all-failure route has probability ~(3/5)^3=27/125~.",
  "Its complement has probability ~1-27/125=98/125~.","ordered");
ask("Given that the run succeeded","Independent attempts with success chance ~1/3~ stop at the first success or after three attempts. Given success by that limit, find the chance the success was on attempt 3.",
  cap,start(3,1,0),"4/19","Condition on success by the cap, not simply on reaching the cap.",
  "A first success on trial 3 contributes ~4/27~. Success by trial 3 has probability ~1-(2/3)^3=19/27~.",
  "The ratio is ~(4/27)/(19/27)=4/19~.");
ask("A single permitted attempt","An attempt succeeds with probability ~1/4~. The service allows exactly one attempt. Give the expected number of attempts used, then the probability of no success.",
  cap,start(1,2,1),[1,"3/4"],"The attempt is made whatever its outcome.",
  "One trial is always used, so the expected number is 1.",
  "The attempt fails with probability ~1-1/4=3/4~.","ordered");

section("Name the random variable first",undefined,7,[28,29,30],
  "Check what is recorded. Trials through the first success, failures before success, further trials after a report and attempts used by a deadline are distinct variables. A power of the failure chance describes a run without success.",
  ["The next trial","Given four failures with independent success probability ~1/3~, the chance of a success on trial 5 is still ~1/3~. Before the experiment the probability of a first success on trial 5 is ~(2/3)^4(1/3)=16/243~."]);
ask("Exit · a point and a tail","If ~T\\sim\\operatorname{Geo}(1/4)~, give ~P(T=3)~ and ~P(T\\ge3)~ in order.",
  path,start(3,2,0),["9/64","9/16"],"Both events require the first two trials to fail.",
  "For equality multiply ~(3/4)^2~ by ~1/4~, giving ~9/64~.",
  "For the tail two failures suffice, so the probability is ~9/16~.","ordered");
ask("Exit · expected total","A sequence of independent trials has constant success chance ~2/5~. Four have already failed. Find the expected total count of trials through the first success.",
  restart,start(4,3,2),"13/2","Retain the four trials already used.",
  "The mean of the remaining geometric wait is ~1/(2/5)=5/2~.",
  "Add the elapsed trials. The expected total is ~4+5/2=13/2~.");
ask("Exit · close the table","A device makes at most three independent attempts with success probability ~2/5~, stopping on success. Give the probability all three attempts are used and the mean number of attempts used.",
  cap,start(3,3,1),["9/25","49/25"],"Combine the final success path and the all-failure path.",
  "Two failures ensure three attempts, with probability ~9/25~. The other two probabilities are ~2/5~ and ~6/25~.",
  "The mean is ~(10+2(6)+3(9))/25=49/25~.","ordered");

export const s1GeometricDeck=assemble(advancedLessons.find(l=>l.id==="s1Geometric")!,groups,cards,{model:path,seed:start(4,1,0)},{
  hook:"A counter reads four. Did it record four trials, four failures, or all four attempts allowed before the machine stopped?",
  objective:"Model first success from trial one, calculate tails and expected waits, recover p and build a finite table for capped attempts.",
  success:"I can count the required failures, distinguish further from total time and account for every outcome at a deadline.",
  codes:"9709 S1 · 5.4 Discrete random variables · Geometric waiting",
  homework:"For a geometric wait with success chance 0.2, find the chance of first success on trial 4. With chance 0.4 on each independent trial and six failures already observed, find the expected total wait. With chance 0.5 and at most three independent attempts, stopping at the first success, find the expected number used.",
  examples,notes:[
    ["Convention","T starts at 1. There is one allowed order for a first success."],
    ["Tails","To wait beyond m, fail m times. To reach m, fail m minus one times."],
    ["Restart","The expected further wait is the reciprocal of the unchanged success chance."],
    ["Inverse","The ratio of consecutive point probabilities gives the failure chance."],
    ["Deadline","Using the last attempt does not imply success on it."]
  ]
});
