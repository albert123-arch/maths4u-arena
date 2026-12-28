import {advancedLessons} from "./public-advanced-lessons";
import type {S1FiniteSequencesModel} from "./public-s1-finite-sequences-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1FiniteSequencesModel>();
const fixed="s1FixedString",rates="s1ThreeRates",match="s1FirstTwo",keys="s1TryKeys",signals="s1AdaptiveTree";
const start=(...v:number[])=>[...v,0];


section("From a path to an event",undefined,10,[1,2,4],
  "Let S denote success and F failure. For independent trials, learning earlier results leaves the next success chance unchanged. Multiply the appropriate probabilities along one ordered path. Different complete strings cannot both occur in one run. Add their probabilities when the event allows several strings.",
  ["One way or two?","On each of two independent practice throws a ring lands on the peg with probability ~3/5~. A miss then a hit has probability ~(2/5)(3/5)=6/25~. A hit then a miss has the same probability. Exactly one hit allows both orders, giving ~12/25~."]);
ask("Read the order","A sensor detects each of three independent pulses with probability ~2/5~. Find the probability of detection, miss, detection in that order.",
  fixed,start(2,2,0),"12/125","Use one factor for each pulse.",
  "Write SFS. The two outer positions each contribute ~2/5~. The middle miss contributes ~3/5~.",
  "Multiply to obtain ~(2/5)(3/5)(2/5)=12/125~. There is only one specified order.");
ask("Move the miss","Three independent pulses are each detected with probability ~2/5~. Find the number of strings with exactly two detections and their combined probability, in order.",
  fixed,start(2,2,3),[3,"36/125"],"Place the single miss.",
  "The miss may come first, second or last, giving FSS, SFS and SSF. Each has probability ~(2/5)^2(3/5)=12/125~.",
  "These strings are disjoint, so the answers are ~3~ and ~3(12/125)=36/125~.","ordered");
ask("Catch any pulse","Each of three independent signals is caught with probability ~2/5~. Find the probability that at least one is caught.",
  fixed,start(2,7,2),"98/125","Identify the only way to catch nothing.",
  "The complement is FFF, whose probability is ~(3/5)^3=27/125~.",
  "Subtract once from one to get ~1-27/125=98/125~. This includes two and three successes.");
ask("Consecutive lights","A light turns on independently with probability ~2/5~ at each of three beats. Find the probability it is on for at least two successive beats.",
  fixed,start(2,0,7),"32/125","List the complete strings containing SS.",
  "SSF and FSS each have probability ~12/125~. SSS also qualifies and has probability ~8/125~.",
  "Count SSS only once, even though it contains two adjacent pairs. The sum is ~(12+12+8)/125=32/125~.");
ask("One delivery or none","A robot makes three independent deliveries, each on time with probability ~4/5~. Find the probability of at most one on-time delivery.",
  fixed,start(4,7,1),"13/125","Combine zero successes with exactly one.",
  "All late has probability ~(1/5)^3=1/125~. A specified single on-time delivery has probability ~(4/5)(1/5)^2=4/125~.",
  "The on-time delivery has three possible positions. Add the four disjoint paths to get ~(1+3\\times4)/125=13/125~.");

section("Vary the chances",undefined,11,[6,7,8,10],
  "Independent trials can have different success probabilities. A success in position one may carry a different weight from a success in position two. Write each product in time order before deciding whether products are equal. For at least one success, subtract the product of all failure chances from one.",
  ["Two distant receivers","Two receivers independently hear a call with probabilities ~1/4~ and ~2/3~. Only the first hears with probability ~(1/4)(1/3)=1/12~. Only the second hears with probability ~(3/4)(2/3)=1/2~. Exactly one hears with probability ~7/12~."]);
ask("Locate the only success","Three independent probes have success chances ~1/5,3/5,4/5~ in order. Give the probabilities of success only on the first, only on the second and only on the third, in that order.",
  rates,start(1,3,4),["2/125","12/125","32/125"],"Write SFF, FSF and FFS using the three different failure rates.",
  "The failure chances are ~4/5,2/5,1/5~. For SFF the numerator over 125 is ~1\\times2\\times1=2~.",
  "For FSF it is ~4\\times3\\times1=12~. For FFS it is ~4\\times2\\times4=32~. Divide each by 125.","ordered");
ask("One usable reading","Three independent probes return usable readings with probabilities ~1/5,3/5,4/5~. Find the probability of exactly one usable reading.",
  rates,start(1,3,4),"46/125","Do the three possible positions have the same weight?",
  "In units of ~1/125~, SFF has weight ~1\\times2\\times1=2~, FSF has weight ~4\\times3\\times1=12~ and FFS has weight ~4\\times2\\times4=32~.",
  "Add the disjoint cases to obtain ~46/125~. Tripling the first weight would ignore the unequal rates.");
ask("A useful backup","The success probabilities of three independent backups are ~1/5,3/5,4/5~. Find the probability of at least one success and then the probability of at least two successes.",
  rates,start(1,3,4),["117/125","71/125"],"Use the complement for the first event. For the second, include all three successes.",
  "All fail with probability ~(4/5)(2/5)(1/5)=8/125~, giving ~117/125~ for at least one.",
  "For SSF, SFS, FSS and SSS the numerators over 125 are ~3,8,48,12~. Their sum is ~71~, so at least two has probability ~71/125~.","ordered");
ask("A pair with a gap","Three independent tools work with probabilities ~2/5,4/5,1/5~ in order. Find the probability that the first and third work but the middle one fails.",
  rates,start(2,4,1),"2/125","Only one path satisfies the condition.",
  "The middle tool fails with probability ~1-4/5=1/5~.",
  "The SFS product is ~(2/5)(1/5)(1/5)=2/125~.");
ask("Reverse the probes","Three independent probes with distinct probabilities ~1/5,3/5,4/5~ are tested in reverse order instead. Select all probabilities that stay the same.",
  rates,start(4,3,1),"Exactly one success|At least one success","Separate an event about a count from one about a particular position.",
  "Reversing the order pairs each original string with its reverse, keeping its product and total number of successes.",
  "Exactly one and at least one therefore keep their probabilities. First success on trial one changes from ~1/5~ to ~4/5~, and SFF changes from ~2/125~ to ~32/125~.",
  ["Exactly one success","At least one success","Success on the first trial","The string SFF"]);

section("Stop when the match ends",undefined,10,[11,12,13,15],
  "A terminal path ends exactly when a stopping condition is met. For a race to two wins, a sweep stops after two rounds. Only a split after two can reach a third. Use the product of the branches actually taken. To compare paths of different lengths, write their probabilities with a common denominator.",
  ["A sudden stop","A machine makes independent checks with pass chance ~3/4~. It stops on its first failure or after two checks. Its complete paths are F, SF and SS, with probabilities ~1/4,3/16,9/16~. Their sum is one. The single F already ends the test."]);
ask("Recognise a finished match","A and B compete until one has won two rounds. Each letter names a round winner. Select every complete, valid result.",
  match,start(4,0,0),"AA|ABB|BAA","Stop the first time a letter occurs twice.",
  "AA ends immediately. ABB ends with the second win for B. BAA ends with the second win for A.",
  "BA is unfinished, and AAB continues after A has already won.",["AA","ABB","BAA","BA","AAB"]);
ask("Win the race","A wins each independent round against B with probability ~2/3~. There are no draws. Find the probability that A is first to two wins.",
  match,start(4,0,0),"20/27","Separate a straight win from two ways to win in three.",
  "AA has probability ~4/9~. ABA and BAA each have probability ~(2/3)^2(1/3)=4/27~.",
  "Add the three complete paths to get ~12/27+4/27+4/27=20/27~.");
ask("Budget for extra time","A wins each independent round with probability ~2/3~ and B wins otherwise. A match stops at two wins for either player. Find the probabilities of two rounds and three rounds, in order.",
  match,start(4,2,0),["5/9","4/9"],"Look only at the first two rounds.",
  "The match ends in two on AA or BB, with combined probability ~(2/3)^2+(1/3)^2=5/9~.",
  "The first two split in every other case, so the chance of three rounds is ~1-5/9=4/9~.","ordered");
ask("Recover from a loss","A wins each round independently with probability ~2/3~, B otherwise. B has won the first round of a first-to-two match. What is the probability A now wins the match?",
  match,start(4,0,2),"4/9","The first loss has already happened.",
  "Starting from one round down, A must win both remaining rounds. Only the continuation AA succeeds.",
  "The chance from this point is ~(2/3)^2=4/9~. The first B does not need another probability factor.");
ask("The opening loser wins","In a race to two victories, A wins independent rounds with probability ~2/3~ and B wins the rest. Before play begins, find the probability that the loser of round one wins the match.",
  match,start(4,4,0),"2/9","There are two possible comebacks.",
  "BAA contributes ~(1/3)(2/3)^2=4/27~. ABB contributes ~(2/3)(1/3)^2=2/27~.",
  "These require different opening results and cannot overlap. The chance is ~6/27=2/9~.");

section("Change the remaining choices",undefined,10,[16,17,19],
  "When a failed key is put aside, the next attempt comes from a smaller set. Multiply the probability of reaching a turn by the success chance at that turn to find the probability of first success there. A uniform random order gives each position the same chance of containing the working key.",
  ["Four key cards","One of four cards works. Try a uniformly chosen untried card each time. The chance of reaching attempt two is ~3/4~. Given that it is reached the chance of success is ~1/3~, so the probability of first success there is ~(3/4)(1/3)=1/4~."]);
ask("At the third lock attempt","One of five keys works. Select uniformly without repeating. Give the probability of reaching the third attempt and the chance of success given it is reached.",
  keys,start(3,5,0),["3/5","1/3"],"Two failed keys are put aside.",
  "Reaching turn three needs two failures, with probability ~(4/5)(3/4)=3/5~.",
  "Now exactly one of three remaining keys works, so the conditional chance is ~1/3~.","ordered");
ask("Exactly then or by then","One key out of five works. Try untried keys in random order. Find the probability of first success on attempt three, then the probability of success by attempt three.",
  keys,start(3,5,0),["1/5","3/5"],"The working key can be equally likely in any position.",
  "The chance of two failures and a success is ~(4/5)(3/4)(1/3)=1/5~.",
  "By attempt three includes three possible positions for the key, so the second answer is ~3/5~.","ordered");
ask("Mix the keys again","One of five keys works. After each failure return the key, mix and choose uniformly and independently. Find the probability of first success on the third try.",
  keys,start(3,5,1),"16/125","The second failure still has probability four fifths.",
  "The first two attempts must fail and the third must work. With replacement every attempt has the same success chance.",
  "The product is ~(4/5)^2(1/5)=16/125~.");
ask("Cost of returning failures","There is one good key among five. Compare random selection without repeats with independent uniform attempts with replacement. How much greater is the probability of success by turn three without repeats?",
  keys,start(3,5,1),"14/125","For the replacement strategy, subtract the chance of three failures from one.",
  "Without repeats the chance is ~3/5=75/125~. With replacement it is ~1-(4/5)^3=61/125~.",
  "Subtract to obtain ~14/125~. Returning a failed key makes another unsuccessful choice of that key possible.");
ask("Infer the ring size","One key works on a ring of unknown size. Uniform untried keys are tested until success. The probability of success by attempt two is ~1/3~. How many keys are on the ring?",
  keys,start(2,4,0),6,"Use a uniformly random position for the working key.",
  "For ~n~ keys, with ~n\\ge2~, the first two positions have combined probability ~2/n~. A ring of one would give certainty.",
  "Solve ~2/n=1/3~ to obtain ~n=6~. This gives exactly one third as required.");

section("Follow the branch you reach",undefined,12,[21,22,24,26],
  "In a two-stage experiment the chance of a second S can depend on the first signal. The branch after S and the branch after F have different starting groups. Use the rate on the branch actually reached. The two complete paths SS and FS together give the overall chance of a second S.",
  ["A changing response","A switch starts on with probability ~1/2~. It stays on with probability ~3/4~ if on and turns on with probability ~1/3~ if off. The chance of ending on is ~(1/2)(3/4)+(1/2)(1/3)=13/24~. The two routes have different second factors."]);
ask("Complete the leaves","The first signal is S with probability ~3/5~, otherwise F. The next S has probability ~4/5~ after S and ~1/5~ after F. Give the probabilities of SS and FS, in order.",
  signals,start(3,4,1),["12/25","2/25"],"Start the FS branch with the complement of the first S.",
  "For SS follow the first S and the upper branch after it, giving ~(3/5)(4/5)=12/25~.",
  "For FS the first F has probability ~2/5~. The product is ~(2/5)(1/5)=2/25~.","ordered");
ask("Finish on S","The first signal is S with probability ~3/5~ or F otherwise. The second is S with probability ~4/5~ after S and ~1/5~ after F. Find the probability that the second signal is S.",
  signals,start(3,4,1),"14/25","Use both possible first results.",
  "SS contributes ~(3/5)(4/5)=12/25~. FS contributes ~(2/5)(1/5)=2/25~.",
  "SS and FS are disjoint and cover all endings in S. Add to get ~14/25~.");
ask("A change in signal","A first signal is S with probability ~3/5~ or F otherwise. A second S has probability ~4/5~ after S and ~1/5~ after F. Find the chance of different signals.",
  signals,start(3,4,1),"1/5","Use SF and FS.",
  "SF has probability ~(3/5)(1-4/5)=3/25~. FS has probability ~(2/5)(1/5)=2/25~.",
  "Add to obtain ~5/25=1/5~. This includes either direction of change.");
ask("Remove the memory","The first signal is S with probability ~3/5~ or F otherwise. The second is S with probability ~4/5~ after S. Find the probability of S after F needed for independence, then the resulting probability of SS.",
  signals,start(3,4,1),["4/5","12/25"],"For independence the second success chance must be the same whichever first result was seen.",
  "Set the chance after F to ~4/5~ as well. Both first outcomes have positive probability, so this equalises the two conditional rates.",
  "Now multiply the first and second S probabilities to obtain ~(3/5)(4/5)=12/25~.","ordered");
ask("A matching rule","A first signal is S with probability ~2/5~ or F otherwise. Signal two repeats the first with certainty. Give the probability of a second S and the probability of different signals.",
  signals,start(2,5,0),["2/5",0],"The only possible paths are SS and FF.",
  "After S the next S has probability one. After F it has probability zero, so a second S occurs exactly when the first is S.",
  "Its probability is ~2/5~. A change is impossible and has probability zero.","ordered");
ask("Find a missing rate","A first signal is S with probability ~2/5~ or F otherwise. The chance of the next S is ~4/5~ after S. Overall the second signal is S with probability ~11/25~. Find the chance of S after F.",
  signals,start(2,4,3),"1/5","Call the unknown branch probability x and add both routes.",
  "Write ~(2/5)(4/5)+(3/5)x=11/25~. The SS path already supplies ~8/25~.",
  "Thus ~(3/5)x=3/25~ and ~x=1/5~. This lies between zero and one and restores the total.");
ask("When do the signals agree?","An S occurs first with probability ~1/5~, otherwise F. A second S has probability ~2/5~ after S and ~3/5~ after F. Find the probability of matching signals.",
  signals,start(1,2,3),"2/5","Use the complement of the S chance on the second F branch.",
  "SS has probability ~(1/5)(2/5)=2/25~. FF has probability ~(4/5)(1-3/5)=8/25~.",
  "The required sum is ~10/25=2/5~.");

section("Exit check",undefined,7,[28,29,30],
  "State the event first. Decide whether the order is fixed, whether the rates change and when the experiment stops. Add disjoint paths or use a shorter complement. Check that all terminal paths, including the unfavourable ones, have total probability one.",
  ["Stop after a hit","An independent attempt succeeds with probability ~1/3~. Stop on success or after three attempts. The terminal paths S, FS, FFS and FFF have weights ~9,6,4,8~ out of 27, adding to 27. The chance of success by the cap is ~19/27~."]);
ask("A single open gate","Three independent gates open with probabilities ~4/5,2/5,3/5~. Find the chance of exactly one open gate.",
  rates,start(4,2,3),"37/125","Start with the gate that opens and require both others to stay closed.",
  "For the first, second or third gate alone the weights out of 125 are ~4\\times3\\times2=24~, ~1\\times2\\times2=4~ and ~1\\times3\\times3=9~.",
  "The disjoint sum is ~(24+4+9)/125=37/125~.");
ask("An underdog in two or three","A wins each independent round with probability ~1/3~, B otherwise. Find the probability A is first to two victories and the probability A wins given that A won the opening round.",
  match,start(2,0,0),["7/27","5/9"],"For the second answer start after the first win.",
  "Before play, AA, ABA and BAA contribute ~1/9,2/27,2/27~, giving ~7/27~.",
  "After winning the opening round, A loses only by losing twice. The chance of winning is ~1-(2/3)^2=5/9~.","ordered");
ask("A fourth attempt","One of six access cards works. Try uniformly chosen cards without repeating. Give the probability of needing at least four attempts and then the probability of success on the fourth given that it is reached.",
  keys,start(4,6,0),["1/2","1/3"],"First remove three failed cards.",
  "To reach attempt four the first three must fail. The probability is ~(5/6)(4/5)(3/4)=1/2~.",
  "With three untried cards left, exactly one works. The chance on reaching this attempt is ~1/3~.","ordered");

export const s1FiniteSequencesDeck=assemble(advancedLessons.find(l=>l.id==="s1FiniteSequences")!,groups,cards,{model:match,seed:start(4,0,0)},{
  hook:"A player wins two rounds in a row. In a race to two wins, where has the third round gone?",
  objective:"Multiply along a valid path, add complete disjoint paths and distinguish fixed independent trials from a changing or stopped experiment.",
  success:"I can explain when a product is valid, find an event by a complement and justify the last branch of a finite tree.",
  codes:"9709 S1 · 5.3 Probability · Finite sequences and stopping rules",
  homework:"Three independent lamps light with probabilities 1/5, 2/5 and 4/5. Find the chance of exactly one light. In a first-to-two contest with independent fair rounds, find the chance the opening loser wins. One of seven keys works. Choose untried keys uniformly and find the chance of success by turn four.",
  examples,notes:[
    ["A path","Follow time order. Multiply each reached branch probability."],
    ["Several paths","Add probabilities of distinct complete paths. Unequal chances can give unequal products."],
    ["At least one","Subtract the probability of no successes from one."],
    ["A stopping rule","Include all final paths and stop each at its first endpoint."],
    ["Changing rates","Use the current remaining choices or the branch conditional on the earlier outcome."]
  ]
});
