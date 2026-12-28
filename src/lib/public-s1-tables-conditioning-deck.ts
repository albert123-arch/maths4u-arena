import {advancedLessons} from "./public-advanced-lessons";
import type {S1TablesConditioningModel} from "./public-s1-tables-conditioning-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<S1TablesConditioningModel>();
const repair="s1MarginRepair",given="s1GivenGroup",balance="s1RateBalance",reverse="s1SharedJoint",missing="s1MissingCell";
const start=(...v:number[])=>[...v,0];


section("Build a two-way table",undefined,10,[1,2,4],
  "Use one row for A and a second for its complement, written ~A'~. Use columns for B and ~B'~. Each person occupies one cell. A margin is a row or column total. Start with the intersection, subtract from the margins and find the last cell from the grand total.",
  ["Two school clubs","Of 32 pupils, 15 choose art, 12 choose music and 7 choose both. Art alone has ~15-7=8~, music alone ~12-7=5~. This accounts for ~7+8+5=20~ pupils. The remaining 12 choose neither. Check the non-art row, ~5+12=17~."]);
ask("Fill three gaps","Of 60 cyclists, 24 carry a pump, 30 carry a light and 9 carry both. Give the counts for pump only, light only and neither in that order.",
  repair,start(9,0,1),[15,21,15],"Put 9 in the shared cell before using either total.",
  "Pump only is ~24-9=15~ and light only is ~30-9=21~.",
  "This accounts for ~15+9+21=45~ cyclists, leaving ~60-45=15~ in neither. The four counts sum to 60.","ordered");
ask("Exclusive or inclusive","Of 60 tickets, 24 include travel, 30 include food and 9 include both. Choose one uniformly. Find the probabilities of exactly one benefit and of at least one benefit, in order.",
  repair,start(9,0,2),["3/5","3/4"],"The second event includes the intersection.",
  "There are ~24-9=15~ travel-only and ~30-9=21~ food-only tickets. Exactly one has probability ~36/60=3/5~.",
  "Include the 9 with both once. The new probability is ~45/60=3/4~.","ordered");
ask("Work back from neither","There are 48 packages. Of these, 18 are fragile, 16 are urgent and 20 are neither. How many are both fragile and urgent?",
  repair,start(4,1,1),6,"Find the size of the union first.",
  "There are ~48-20=28~ packages with at least one label. Adding the two label totals gives ~18+16=34~.",
  "The excess ~34-28=6~ counts the packages included twice. This leaves 12 fragile only and 10 urgent only.");
ask("Move the overlap","Among 40 visitors, 20 use a map and 12 use an audio guide. If the overlap rises from 5 to 8 while both totals stay fixed, by how many does the count using exactly one fall? By how many does the count using neither rise?",
  repair,start(5,2,2),[6,3],"Calculate both tables or track the effect of one extra shared user.",
  "Exactly one changes from ~32-2(5)=22~ to ~32-2(8)=16~, a fall of 6.",
  "The union falls from ~32-5=27~ to ~32-8=24~. With 40 visitors in each case, neither rises by 3.","ordered");
ask("Test a proposed count","In a group of 42, 15 are in A and 13 in B. Which proposed values for the number in both would permit a valid frequency table? Select all that work.",
  repair,start(12,3,0),"0|11|13","Check both the smaller margin and the count outside the union.",
  "The overlap cannot exceed 13 and must be a non-negative whole number. Neither is ~42-15-13+x=14+x~, always non-negative for these non-negative choices.",
  "The counts 0, 11 and 13 work. An overlap of 14 would make the B-only count negative.",["0","11","13","14"]);

section("Read the condition first",undefined,11,[6,7,8,10],
  "Write ~P(A\\mid B)~ for the probability of A given B. Once B is known, restrict the sample to B. Then ~P(A\\mid B)=P(A\\cap B)/P(B)~ provided ~P(B)>0~. In a frequency table divide the shared count by the B total. Reversing the condition usually changes the denominator.",
  ["Who is in the group?","A uniform choice from 45 students has 18 possible runners, 12 possible swimmers and 6 who do both. Given a swimmer, the chance of a runner is ~6/12=1/2~. Given a runner, the chance of a swimmer is ~6/18=1/3~. With no condition, both has probability ~6/45=2/15~."]);
ask("Restrict to a column","Of 50 students, 20 play chess, 15 play tennis and 6 play both. One is chosen uniformly. Given that the student plays tennis, find the probability that the student plays chess.",
  given,start(0,0,2),"2/5","Keep only the 15 tennis players.",
  "The group after conditioning has size 15. Within it the 6 who play both satisfy the chess requirement.",
  "Divide to find ~P(\\text{chess}\\mid\\text{tennis})=6/15=2/5~. The 35 non-tennis players are outside this choice.");
ask("Turn the question round","Among 50 students, 20 play chess, 15 play tennis and 6 play both. For a uniform choice give the probability of tennis given chess, then the unconditional probability of both.",
  given,start(1,0,2),["3/10","3/25"],"Both questions use the same numerator.",
  "Restricting to the 20 chess players gives ~6/20=3/10~ for tennis.",
  "Without the condition all 50 students can be chosen, so both has probability ~6/50=3/25~.","ordered");
ask("Condition on an absence","A workshop has 60 learners. Of these, 24 know coding, 18 know drawing and 9 know both. Choose one uniformly. Find the probability of drawing given no coding.",
  given,start(3,1,3),"1/4","The denominator is the entire non-coding row.",
  "There are ~60-24=36~ non-coders, including ~18-9=9~ who know drawing.",
  "The conditional chance is ~9/36=1/4~. The overlap itself lies outside this row.");
ask("Neither within a smaller group","Of 36 members, 12 hike, 12 climb and 3 do both. Choose one uniformly from those who do not climb. Find the probability that this person does not hike.",
  given,start(6,2,1),"5/8","Use the neither count within the non-climbers.",
  "There are ~36-12=24~ non-climbers. The union contains ~12+12-3=21~, leaving 15 in neither.",
  "The favourable group is those 15, so the probability is ~15/24=5/8~.");
ask("An empty column","A collection has 30 items. Twelve are in A and none are in B. One is chosen uniformly. Which statement about ~P(A\\mid B)~ is correct?",
  given,start(0,3,0),"It is not defined.","Can a choice be restricted to an empty group?",
  "The intersection is empty and ~P(B)=0~. The proposed conditional ratio would be ~0/0~.",
  "Division by zero is not defined. The joint probability is zero, but it cannot supply a conditional probability here.",
  ["It is zero.","It is one.","It is 2/5.","It is not defined."]);

section("Compare conditional and overall rates",undefined,10,[11,12,13,15],
  "Independence means ~P(A\\cap B)=P(A)P(B)~. When A has positive probability this is equivalent to ~P(B\\mid A)=P(B)~. For counts with grand total ~n~, marginal counts ~a,b~ and overlap ~x~, compare ~nx~ with ~ab~. This avoids decisions from rounded decimals.",
  ["A precise comparison","Out of 80 entries, 32 have a blue tag, 25 have a star and 10 have both. The star rate among blue tags is ~10/32=5/16~ and overall it is ~25/80=5/16~. The equality proves independence. A positive intersection also rules out mutual exclusion."]);
ask("Find the balancing count","A jar has 60 tokens. Of these, 24 are metal and 30 are printed. How many must be both for metal and printed to be independent under a uniform draw?",
  balance,start(8,0,0),12,"The printed rate among metal tokens should equal the printed rate overall.",
  "The printed proportion is ~30/60=1/2~. Independence requires the same fraction of the 24 metal tokens.",
  "Thus ~24(1/2)=12~ must be both. This leaves 12 metal only, 18 printed only and 18 neither.");
ask("A small departure","Among 60 parcels, 24 are large, 30 are tracked and 11 are both. For a uniform choice, give the probability of both and then the product of the two marginal probabilities.",
  balance,start(11,0,0),["11/60","1/5"],"Compare the observed joint probability with the one required for independence.",
  "The intersection probability is ~11/60~. The product is ~(24/60)(30/60)=1/5=12/60~.",
  "Since ~11/60\\ne12/60~, the events are dependent even though the difference is small.","ordered");
ask("Check both rows","Of 48 visitors, 18 join a tour, 16 hire headphones and 6 do both. Choose uniformly. Give the headphone rate among tour visitors and among those outside the tour, in order.",
  balance,start(6,1,0),["1/3","1/3"],"Find the headphone count in each row.",
  "On the tour the rate is ~6/18=1/3~. Outside the tour, 10 out of ~48-18=30~ hire headphones.",
  "The second rate is ~10/30=1/3~ too. Both equal the overall rate ~16/48~, so the events are independent.","ordered");
ask("No whole count fits","A batch has 42 products, with 15 in A and 13 in B. What overlap would independence require? Give the exact value even if it is impossible as a count.",
  balance,start(5,3,0),"65/14","Solve the cross-product equation without rounding.",
  "For independence the overlap must satisfy ~42x=15\\times13=195~.",
  "This gives ~x=195/42=65/14~. Since a count must be an integer, no possible table here gives exact independence.");
ask("A zero intersection","Of 40 tickets, 20 have A, 12 have B and none have both. Select all statements true for a uniformly chosen ticket.",
  balance,start(0,2,1),"The events are mutually exclusive.|The events are dependent.|The probability of A given B is zero.","Distinguish an empty intersection from an empty condition.",
  "The intersection is empty, so the events are mutually exclusive. Both probabilities are positive and their product is ~3/20~.",
  "The joint probability is zero and differs from that product. Since the B group has 12 tickets, ~P(A\\mid B)=0/12=0~ is defined.",
  ["The events are mutually exclusive.","The events are dependent.","The probability of A given B is zero.","The conditional probability is not defined."]);

section("Use one shared intersection",undefined,10,[16,17,19],
  "For positive marginal probabilities the shared intersection is ~P(A)P(B\\mid A)=P(B)P(A\\mid B)~. Multiply from the known margin to the intersection. Divide by the reverse conditional probability if it is positive. Restore all four cells to check that the proposed data are consistent.",
  ["Two kinds of pass","A pass in A has probability ~3/5~. Half of A pass B. Among those passing B, three quarters pass A. Both has probability ~(3/5)(1/2)=3/10~. Thus ~P(B)=(3/10)/(3/4)=2/5~. A only, B only and neither have probabilities ~3/10,1/10,3/10~, all non-negative."]);
ask("Work through a shared cell","Suppose ~P(A)=2/5~, ~P(B\\mid A)=3/5~ and ~P(A\\mid B)=2/5~. Find ~P(A\\cap B)~ and ~P(B)~ in order.",
  reverse,start(4,3,2),["6/25","3/5"],"Multiply from A, then divide by the rate within B.",
  "Both has probability ~(2/5)(3/5)=6/25~.",
  "The same probability is ~P(B)(2/5)~, giving ~P(B)=(6/25)(5/2)=3/5~.","ordered");
ask("The complement outside both","Let ~P(A)=3/10~, ~P(B\\mid A)=4/5~ and ~P(A\\mid B)=3/5~. Find the probability of neither event.",
  reverse,start(3,4,3),"27/50","Recover B before computing the union.",
  "The intersection is ~(3/10)(4/5)=6/25~. This is three fifths of B, so ~P(B)=(6/25)(5/3)=2/5~.",
  "The union is ~3/10+2/5-6/25=23/50~. Its complement is ~27/50~.");
ask("Scale to people","In a group of 100, half take A. Of those taking A, two fifths take B. Of those taking B, four fifths take A. Find the number taking B only.",
  reverse,start(5,2,4),5,"First use A to count both.",
  "Of the 50 taking A, ~50(2/5)=20~ take both. These form four fifths of the B group, so B contains ~20/(4/5)=25~ people.",
  "Removing the 20 shared people leaves 5 taking B only.");
ask("Identify impossible data","A report claims ~P(A)=4/5~, ~P(B\\mid A)=2/5~ and ~P(A\\mid B)=2/5~. Calculate the implied value of the neither cell, including its sign, to show what is wrong.",
  reverse,start(8,2,2),"-7/25","Compute the union using the implied B probability.",
  "The shared part is ~8/25~. Dividing by ~2/5~ gives ~P(B)=4/5~.",
  "The union would be ~4/5+4/5-8/25=32/25~. Neither would be ~1-32/25=-7/25~, which is impossible for a probability.");
ask("Rates that imply inclusion","Let ~P(A)=3/10~, ~P(B\\mid A)=1~ and ~P(A\\mid B)=3/5~. Find ~P(B)~ and the probability of A only.",
  reverse,start(3,5,3),["1/2",0],"Every member of A also belongs to B.",
  "The intersection is the entire A group with probability ~3/10~. Divide by ~3/5~ to obtain ~P(B)=1/2~.",
  "The A-only probability is ~3/10-3/10=0~. B has an extra ~1/5~ outside A.","ordered");

section("An unknown inside the table",undefined,12,[21,22,24,26],
  "Suppose both has count ~x~, A only has ~u~, B only has ~v~ and neither has ~w~. The total depends on ~x~. For independence solve ~x(x+u+v+w)=(x+u)(x+v)~. Expand both sides. The terms ~x^2,ux,vx~ cancel, leaving ~xw=uv~. Check the result against the original probabilities.",
  ["A missing overlap","For 6 in A only, 5 in B only and 10 in neither, independence requires ~10x=6\\times5=30~, so ~x=3~. The total is 24. Indeed, ~P(B\\mid A)=3/9=1/3~ and ~P(B)=8/24=1/3~."]);
ask("The variable total","There are 3 pupils in A only, 8 in B only and 4 in neither. Let ~x~ take both. For independence under a uniform choice, find ~x~ and then the grand total.",
  missing,start(4,0,4),[6,21],"Multiply the counts in opposite corners.",
  "Independence gives ~4x=3\\times8=24~, hence ~x=6~.",
  "Now add all four counts to get ~6+3+8+4=21~. The B rates ~6/9~ and ~14/21~ agree.","ordered");
ask("An unknown lower corner","The counts are 10 in both, 5 in A only and 6 in B only. Find the neither count needed for independence.",
  missing,start(10,1,5),3,"Treat neither as the missing opposite corner.",
  "If neither has count ~w~, the independence equation reduces to ~10w=5\\times6=30~.",
  "Hence ~w=3~. The total becomes 24 and ~10/24=(15/24)(16/24)~ checks the result.");
ask("Check a proposed table","A table has 6 in both, 4 in A only, 5 in B only and 3 in neither. Give the products of the both and neither counts and of the two single-event counts, in that order.",
  missing,start(6,2,3),[18,20],"Pair opposite cells rather than cells in the same row.",
  "The first diagonal gives ~6\\times3=18~. The other gives ~4\\times5=20~.",
  "The unequal products rule out independence. In full, ~6\\times18=108~ differs from ~10\\times11=110~.","ordered");
ask("A fractional requirement","There are 2 in A only, 7 in B only and 4 in neither. Find the exact overlap that would be needed for independence, even if it is not a valid frequency.",
  missing,start(3,3,4),"7/2","An integer solution is not guaranteed.",
  "The required equation is ~4x=2\\times7=14~. Thus ~x=7/2~.",
  "Neither 3 nor 4 works. Rounding a required count would destroy the equality, so exact independence is impossible.");
ask("Which remainder works?","There are 4 in A only and 5 in B only. Which proposed neither counts permit a positive whole overlap for independence? Select all that work.",
  missing,start(4,2,4),"2|4|5","Test divisors of the other diagonal product.",
  "With neither count ~w~, the overlap must be ~20/w~. The value must be a positive integer.",
  "For ~w=2,4,5~ the overlaps are 10, 5 and 4. Neither 3 nor 6 divides 20.",["2","3","4","5","6"]);
ask("Recover a conditional","In a table of independent events, 5 records are A only, 6 are B only and 5 are neither. For a uniformly chosen record find the overlap count and then the probability of A given B.",
  missing,start(5,1,5),[6,"1/2"],"First use the corners, then choose the B column.",
  "The unknown overlap satisfies ~5x=5\\times6=30~, giving ~x=6~.",
  "There are ~6+6=12~ in B, of whom 6 are also in A. Hence ~P(A\\mid B)=6/12=1/2~.","ordered");
ask("The direction of association","A table has 8 in both, 3 in A only, 8 in B only and 6 in neither. Give the probability of B given A, then the probability of B given that A does not occur.",
  missing,start(8,0,6),["8/11","4/7"],"Read the two separate rows.",
  "The A group has size ~8+3=11~ with 8 in B, giving ~8/11~.",
  "The non-A group has size ~8+6=14~ with 8 in B, giving ~8/14=4/7~. The first rate is higher.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Name the group before dividing. If you know two conditional probabilities, join them through the common intersection. For a claim of independence give an exact comparison. A reconstructed frequency must be a non-negative integer and the four frequencies must add to the total.",
  ["From a rate to a count","Of 70 entries, 28 are A. Three quarters of A are B, so the intersection has 21 entries. If B contains 35 entries, then ~P(A\\mid B)=21/35=3/5~ differs from ~P(A)=28/70=2/5~. This disproves independence."]);
ask("Two routes into one cell","Of 60 people, 24 subscribe to A, 18 to B and 6 to both. For a uniform choice, give the probability of A given B and the probability of B given A, in order.",
  given,start(0,1,2),["1/3","1/4"],"The shared count is fixed. Reverse the group you divide by.",
  "Given B there are 18 possible people, with 6 also in A. This gives ~6/18=1/3~.",
  "Given A the group grows to 24, so ~6/24=1/4~.","ordered");
ask("Read a reverse rate","In a survey ~P(A)=1/2~, ~P(B\\mid A)=3/5~ and ~P(A\\mid B)=4/5~. Find ~P(B)~ and the probability of neither, in order.",
  reverse,start(5,3,4),["3/8","17/40"],"Use the shared intersection once in the union.",
  "Both has probability ~(1/2)(3/5)=3/10~. Divide by ~4/5~ to get ~P(B)=3/8~.",
  "Neither has probability ~1-1/2-3/8+3/10=17/40~.","ordered");
ask("A final missing frequency","Among entries classified by A and B, 3 are A only, 8 are B only and 6 are neither. A and B are independent under a uniform choice. Find the overlap count, then the probability of both.",
  missing,start(3,0,6),[4,"4/21"],"The final total must include the unknown overlap.",
  "Solve ~6x=3\\times8~ to obtain ~x=4~. The total is ~4+3+8+6=21~.",
  "Thus the probability of both is ~4/21~. Check that ~(7/21)(12/21)=4/21~.","ordered");

export const s1TablesConditioningDeck=assemble(advancedLessons.find(l=>l.id==="s1TablesConditioning")!,groups,cards,{model:given,seed:start(0,0,2)},{
  hook:"Six students play both games. How can those same six give a probability of two fifths in one question and three tenths in another?",
  objective:"Reconstruct a two-way table, identify the conditioning group and prove or refute independence using exact probabilities.",
  success:"I can reverse a condition through a shared intersection and check whether every reconstructed cell is possible.",
  codes:"9709 S1 · 5.3 Probability · Tables and conditioning",
  homework:"Of 72 visitors, 30 use A, 24 use B and 12 use both. Find the probability of A given B for a uniform choice. Given P(A) = 0.4, P(B given A) = 0.6 and P(A given B) = 0.8, find P(B). With 6 in A only, 8 in B only and 12 in neither, find the overlap needed for independence.",
  examples,notes:[
    ["Margins","Use the four disjoint cells to recover row and column totals."],
    ["The denominator","For ~P(A\\mid B)~ keep only B. The B total must be positive."],
    ["Independence","Compare the intersection probability with the product of the margins."],
    ["Reverse direction","Both conditional probabilities refer to the same joint event."],
    ["Missing counts","Equate opposite-corner products for independence in a two-by-two table. Check counts are valid."]
  ]
});
