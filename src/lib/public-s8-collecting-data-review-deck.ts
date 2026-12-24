import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-sampling";

section("Plan a basketball investigation",reader,12,[1,2,3],"Predict whether the same players will score more baskets from two metres than from four. Write a fair protocol for the comparison.",
  ["One change at a time","Give each player the same ball, hoop, number of attempts and rest time at both lines. Vary the distance. Randomly decide which half starts near and which starts far to reduce a practice or fatigue effect."]);
ask("Record the right variables","Use 1 for categorical, 2 for discrete and 3 for continuous. Classify the player’s code, the measured shooting distance and the number of baskets in ten shots.","s8Fields",[4,2],[1,3,2],
  "Which entry identifies a person? Which needs a measuring tape?","A player code is a label (1). Measured distance is continuous (3), even if you choose just two positions.","The number of successful shots is a discrete count (2).","ordered");
ask("Keep the test fair","Which design gives the clearest comparison of the effect of shooting distance?","s8ShotTrial",[4,0],"Each player tries both lines under matched conditions",
  "How could different levels of experience distort the result?","The same players trying both distances let us compare each player with themselves.","Use the same ball and hoop, balance the order and allow equal attempts. A difference is then easier to interpret.",["Beginners shoot near and regulars shoot far","Each player tries both lines under matched conditions","Give twice as many attempts at the far line"]);
ask("Who represents the year?","The aim is to investigate a whole year group. Which selection plan gives a wider range of pupils a chance to take part?","s8SamplePlan",[100,100,10,10],"Select at random from each class register",
  "Can a learner who rarely plays basketball appear in the sample?","Selecting only the team overlooks beginners and less frequent players.","Random selection from all classes can include both. Use appropriate proportions and record any non-participation.",["Choose the team captain’s friends","Select at random from each class register","Choose the top ten scorers"]);
ask("Plan the attempt count","Six pupils each take ten shots at each of two distances. Give the attempts at one distance and the total attempts. Explain why the recording sheet needs both the number taken and the number scored.","s8ShotTrial",[6,0],[60,120],
  "The same six pupils visit both lines.","For one distance there are ~6\\times10=60~ shots. For two there are 120.","Record actual attempts as well as baskets so an unfinished set cannot be confused with missed shots.","ordered");

section("Pilot the protocol",reader,13,[5,6,7,9],"Use paired results to test your prediction, then check the order of the trials and the quality of a record.",
  ["An incomplete trial","A player scores 6 in 10 and 5 in 8. The raw counts favour the first set. The rates are 60% and 62.5%. Keep the actual denominators and flag the unfinished trial."]);
const pilot="Players 1 to 6 score 9, 7, 8, 5, 7, 6 baskets near and 6, 6, 4, 6, 4, 4 far, each out of ten. ";
ask("Compare two rates",pilot+"Give the percentage of all attempts scored near and far, in that order.","s8ShotTrial",[6,0],[70,50],
  "Add down each column before finding the percentages.","Near, 42 baskets out of 60 give 70%.","Far, 30 baskets out of 60 give 50%. The near group leads by 20 percentage points.","ordered");
ask("Find an exception",pilot+"Which player number challenges the statement ‘Everyone scored more from the near line’?","s8ShotTrial",[6,0],4,
  "Compare each row separately.","The fourth player scored five from two metres and six from four metres.","Player 4 is a counterexample. A larger total does not imply the same pattern in every row.");
ask("Inspect the starting order",pilot+"Odd numbers start near. Even numbers start far. For the odd numbers, enter the total near score and total far score.","s8ShotTrial",[6,1],[24,14],
  "Use players 1, 3 and 5 only.","The near scores sum to ~9+8+7=24~.","The far scores sum to ~6+4+4=14~. This subgroup has 30 attempts per line.","ordered");
ask("Check the other half",pilot+"Even numbers start far. By how many baskets does their combined near score exceed their combined far score?","s8ShotTrial",[6,2],2,
  "Read the two columns for players 2, 4 and 6.","The near total is ~7+5+6=18~. The far total is ~6+6+4=16~.","The difference is two. This is a reason to investigate the starting order with more players.");
ask("An incomplete row","A seventh player records five baskets from just eight far attempts. What should an observer write?","dataCompare",[6,4,5,3],"Five scored from eight attempts, with the interruption noted",
  "A shot never taken is different from a missed shot.","The unused attempts have no outcome. Record the observed numerator and denominator.","Write five out of eight and explain why the player stopped. Decide how to finish or repeat the trial consistently.",["Five out of ten","Five scored from eight attempts, with the interruption noted","Eight out of ten"]);

section("Change the players",reader,12,[10,11,12],"Build a counterexample. Show how a change in the mix of players can reverse a comparison.",
  ["Read a group total","Ten people take ten shots each. Three score eight each and seven score four each. The total is ~3\\times8+7\\times4=52~ out of 100. The mix of players enters the calculation."]);
const rates="Each regular scores 8 near and 7 far. Each beginner scores 4 near and 3 far. At each line a group of ten takes ten shots per person. ";
ask("Unequal groups",rates+"The near group has two regulars and the far group has eight. The remaining players at each line are beginners. Give the two totals, near then far.","s8Squads",[2,8],[48,62],
  "Count beginners separately in the two groups.","Near, two regulars and eight beginners score ~2\\times8+8\\times4=48~.","Far, eight regulars and two beginners score ~8\\times7+2\\times3=62~.","ordered");
ask("A surprising result",rates+"An unmatched trial gives 48 near and 62 far. Why could the far line appear easier?","s8Squads",[2,8],"The far group can contain more experienced players",
  "Compare the two types of player separately.","Both types score one fewer per player at the far line in this model.","A greater share of regulars at that line can raise the total. The pooled comparison mixes distance with experience.",["Every player improves when farther away","The far group can contain more experienced players","One hundred shots remove every source of bias"]);
ask("Match the players",rates+"Use two regulars and eight beginners at both lines. Give the new far total and the number of baskets by which the near total leads.","s8Squads",[2,8],[38,10],
  "Use the button to match the near group.","Far, the players score ~2\\times7+8\\times3=38~.","Near, they score 48. With matching composition, the lead is ten baskets.","ordered");
ask("Explain an invariant",rates+"Use the same ten people at both lines. How many extra baskets will the group always score near in this model?","s8Squads",[5,5],10,
  "Compare a single regular and a single beginner across the two distances.","Each player scores exactly one more near, whatever their type.","Ten players contribute a difference of ten. That conclusion uses the model’s scoring assumptions.");

section("Propose a larger trial",reader,11,[14,15,16],"Choose a sample that covers the year, check for missing participants and test the recording instructions.",
  ["Reach each group","Suppose 40 of 160 pupils are team members. A proportional sample of 20 needs five members and 15 other pupils. Select randomly within each group and record how many actually participate."]);
ask("Share the invitations","There are 50 regular players and 150 other pupils. For a proportional sample of 32, give the number of regular players and other pupils in order.","s8SamplePlan",[50,150,8,24],[8,24],
  "The regulars form one quarter of the population.","A quarter of 32 is eight regular players.","Choose the other 24 places randomly within the second group. Both fractions are 16%.","ordered");
ask("When invitations fail","All eight invited regulars and only 12 of 24 invited beginners attend. What percentage of the 20 participants are regulars?","peVenn",[8,0,12,12,1],40,
  "Use A for regulars who attended and B for beginners who attended. Count only those in either group.","The achieved group has eight regulars among 20 players.","That is 40%, above the intended 25%. Investigate why some beginners could not attend.");
ask("Test the recording rule","Two observers disagree about shots released with a foot on the distance line. Which action should come before the full study?","s8PilotForm",[3,2],"Agree a rule and try it on the same practice shots",
  "A pilot should expose decisions that observers make differently.","State how a foot on the line will be handled and how a repeat will be recorded.","Ask both observers to score the same short practice set independently. Compare their records and refine the rule.",["Keep only the higher tally","Agree a rule and try it on the same practice shots","Let each observer invent a rule"]);
ask("Reject an impossible entry","The recording sheet has a field for baskets and one for attempts. Which row needs checking before analysis?","s8ShotTrial",[3,0],"9 baskets from 8 attempts",
  "A successful attempt contributes at most one basket.","The count of baskets must be between zero and the number of attempts.","Nine exceeds eight. Check the original tally instead of guessing which entry to change.",["0 baskets from 8 attempts","9 baskets from 8 attempts","8 baskets from 8 attempts"]);

section("Defend the conclusion",reader,7,[18],"Explain which predictions the pilot can support. Separate evidence for the sample from a general claim.",
  ["Bound a claim","A statement about the six tested players can be checked from their records. A statement about every player in the year needs evidence about who participated, who was missed and how the task was run."]);
ask("Report the pilot",pilot+"Which statement is justified directly by the six records?","s8ShotTrial",[6,0],"These six scored a higher total near",
  "Start with the population actually observed.","The six players scored 42 near and 30 far.","The near total was larger in this pilot. Player 4 and the small sample rule out a claim about everyone.",["Every player in school shoots better near","These six scored a higher total near","Distance is the only possible cause"]);
ask("Return to the question","A second team wants to use last season’s match scores to answer the same question about two shooting distances. What essential information could be missing?","dataOrigin",[4],"Attempts and successes recorded separately at both distances",
  "An overall match score has no position for each shot.","The prediction compares fractions at two fixed lines. For each line the team needs attempts and baskets.","Check the definitions and detail of the older records. If they lack the two distance totals, collect a new matched trial.",["The colour of the score sheet","Attempts and successes recorded separately at both distances","The names of all spectators"]);

section("Exit · check the design",reader,5,[20,21,22],"Classify a measure, critique the selection and check a paired result.");
ask("Exit · type of score","A player’s result is the number of baskets made in exactly ten attempts. What kind of variable is this?","s8Fields",[8,1],"Discrete",
  "List the possible values.","The count takes whole numbers from 0 to 10.","It is discrete. There is no result halfway between four baskets and five.",["Continuous","Discrete","Categorical"]);
ask("Exit · the starting line","Why might the team arrange for half the players to begin at each distance?","s8ShotTrial",[6,0],"To balance possible practice and fatigue effects",
  "Consider how the first set might affect the next.","Players may improve with practice or become tired.","Changing the starting distance across players helps spread those effects across both conditions.",["To guarantee equal scores","To balance possible practice and fatigue effects","To make each player take fewer shots"]);
ask("Exit · a fair comparison",rates+"If four regulars and six beginners shoot at both lines, how many baskets will the ten players score at the far line?","s8Squads",[4,4],46,
  "Use the far score for each type of player.","The four regulars score 28 baskets. The six beginners score 18.","The combined score is ~28+18=46~ out of 100 attempts.");

export const sampleReviewDeck=assemble(lowerLessons[116],groups,cards,{model:"s8ShotTrial",seed:[2,0]},{
  hook:"Every type of player scores fewer baskets from farther away. Can two different groups still make the far line look easier?",
  objective:"Plan a fair test of a prediction, trial a recording sheet and explain how the selection of players affects the result.",
  success:"I can calculate from actual attempts, produce a counterexample and justify an improved sample and trial protocol.",
  codes:"8Ss.01 · 8Ss.02",
  homework:"Design a paper trial of two throwing distances. Create an anonymous sheet, enter four invented pairs of scores and one incomplete trial, and ask a partner to audit it. Describe two ways to improve the design.",
  examples,notes:[
    ["Prediction","Name the group, the two conditions and the measure of success."],
    ["Paired test","The same players try both conditions. Balance the order and fix the equipment and rest time."],
    ["Recording","Include the code, distance, order, attempts, successes and a flag for any interruption."],
    ["Selection","Compare intended and achieved group sizes. Check for people who had no chance to be included."],
    ["Conclusion","Use the observed totals and denominators. Look for a counterexample before writing an assertion about every player."]
  ]
});
