import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-ratio-models";

const gap="s9GapParts",windowLab="s9WindowTest",bar="s8ShareBar";
const known=(a:number,b:number,n:number,mode=2)=>[a,b,n,mode,0];
section("Identify the known parts",reader,14,[1,2,3,4,5],
  "Label the ratio terms before dividing. A named share gives its own number of parts. A difference gives the gap between the part counts. Divide the known value by that number, then rebuild the missing amounts.",
  ["Two rolls","Ribbon lengths are in the ratio 3 to 8. The longer roll has 25 m more. The gap is 5 parts, so each part is 5 m. The lengths are 15 m and 40 m. Their difference is 25 m."]);
ask("Name the share","Apples and pears are in the ratio 4 to 7. There are 28 pears. How many fruits does one part represent?",gap,known(4,7,28,1),4,
  "Choose the bar for pears.","Seven parts correspond to 28 pears.","One part represents 28 ÷ 7 = 4 fruits.");
ask("Work from the smaller share","Amber and clear beads are in the ratio 5 to 9. There are 35 amber beads. How many beads are there altogether?",gap,known(5,9,35,0),98,
  "Find the size of one of the five parts.","One part is 35 ÷ 5 = 7 beads.","The total is (5 + 9) × 7 = 98.");
ask("Recover a pair","Two charities receive money in the ratio 7 to 11. The larger gift is $64 more. Give both gifts in dollars in increasing order.",gap,known(7,11,64),[112,176],
  "The difference corresponds to four parts.","Each part is $16.","The gifts are $112 and $176. Subtract to check the gap.","ordered");
ask("Challenge a method","Two weights are in the ratio 3 to 8. Their difference is 40 grams. A student divides 40 by 11. What divisor should be used instead?",gap,known(3,8,40),5,
  "Decide whether 40 is a total or a difference.","The total covers 11 parts but the difference covers 8 − 3.","Divide 40 by 5 to find one part.");
ask("Can the gap exist?","Two equal shares are said to differ by $6. Is any positive total possible?",gap,known(4,4,6),"No",
  "Compare the two ends of the bars.","The gap between equal shares is always zero.","No value per part makes zero parts worth $6.",["Yes","No"]);
section("Check whole quantities",reader,18,[6,8,9,10,11,12,13],
  "A calculation can produce a number that is unsuitable for a count. Simplify the ratio, then check whole quantities and the original information. For three shares identify the relevant terms before subtracting.",
  ["Count the passengers","Adults and children are in ratio 3 to 5. A difference of 12 gives 6 per part, hence 18 adults and 30 children. A difference of 11 would give 16.5 adults, so it cannot describe this bus."]);
const bus=known(5,8,12);
ask("Bus · identify the gap","The numbers of adults and children on a bus are in the ratio 5 to 8. There are 12 more children. How many equal ratio parts make the difference?",gap,bus,3,
  "Compare the adult and child bars.","Children have eight parts and adults have five.","The gap is 8 − 5 = 3 parts.");
ask("Bus · one part","With adult to child ratio 5 to 8 and 12 more children than adults, how many passengers are represented by one part?",gap,bus,4,
  "Three parts account for the difference.","Divide the 12 extra passengers into three equal groups.","Each group contains 4 passengers.");
ask("Bus · rebuild","The bus has 12 more children than adults, in adult to child ratio 5 to 8. Give the counts of adults and children, in that order.",gap,bus,[20,32],
  "Multiply both terms by the same value.","The difference gives 12 ÷ 3 = 4 per part.","Adults number 20 and children 32. The difference is 12.","ordered");
ask("Bus · spare seats","A bus with 60 passenger seats carries adults and children in ratio 5 to 8, with 12 more children. How many seats are empty?",gap,bus,8,
  "First recover the total number of passengers.","Each of the 13 parts is worth 4 passengers.","There are 52 passengers, leaving 60 − 52 = 8 seats.");
ask("Bus · another route","A different bus reports the same adult to child ratio 5 to 8 but 14 more children. Is that possible?",gap,known(5,8,14),"No",
  "The ratio is already in simplest form.","Three parts would have to equal 14. Adults would number 70/3.","A non-whole passenger count is impossible. Rounding changes the ratio.",["Yes","No"]);
ask("Glass colours","Three colours of glass are ordered in the ratio 1.5 to 2 to 3.5. The last colour has 84 pieces. Give the first and second counts in order.",bar,[168,3,4,7,0],[36,48],
  "Double the weights to get a whole-number ratio.","Seven parts correspond to 84, so one part is 12.","Multiply 3 and 4 by 12 to get 36 and 48.","ordered");
ask("Three prizes","Three prizes are in the ratio 2 to 5 to 9. The largest exceeds the middle prize by $36. What is the total in dollars?",bar,[144,2,5,9,0],144,
  "Compare the last two weights.","Their difference is 4 parts, so a part is $9.","The 16 parts total $144.");
ask("Reduced counts","A box is split in the ratio 6 to 10. The second group has 15 items. How many are in the first group?",gap,known(6,10,15,1),9,
  "Simplify the ratio before judging the count.","The ratio is 3 to 5. Five simplified parts are worth 15.","Three simplified parts give 9 items. An original part was 1.5, yet both groups are whole.");

section("Angles and shared terms",reader,20,[14,15,16,17,19,20],
  "A triangle has 180° altogether. An n-sided polygon has (n − 2) × 180°. A strictly convex polygon has all angles below 180°. To join two ratios, first express their shared quantity using the same number of parts.",
  ["Join two comparisons","If A to B is 2 to 3 and B to C is 4 to 5, make B equal to 12 parts. Scale the first comparison to 8 to 12 and the second to 12 to 15. The combined ratio is 8 to 12 to 15."]);
ask("Triangle angles","The angles of a triangle are in ratio 2 to 3 to 4. Give them in degrees, smallest first.",windowLab,[3,2,3,4,1,1,0],[40,60,80],
  "Share 180° in nine parts.","One part is 20°.","Multiply by 2, 3 and 4 to get 40°, 60° and 80°.","ordered");
ask("Use the angle difference","The smaller and larger angles in a pair are in ratio 4 to 7. The gap is 39°. Find the two angles in degrees, smaller first.",gap,known(4,7,39),[52,91],
  "The difference is three parts.","Each part measures 39° ÷ 3 = 13°.","The angles are 52° and 91°. Their difference is 39°.","ordered");
ask("Complete the triangle","Two angles of a triangle are in ratio 4 to 7 and differ by 39°. Find the third angle in degrees.",gap,known(4,7,39),37,
  "Recover the sum of the first two angles.","Their eleven parts each measure 13°, giving 143°.","The remaining angle is 180° − 143° = 37°.");
ask("Link the steps","Walkers A and B count steps in ratio 3 to 5. B and C count steps in ratio 2 to 3. Give A, B, C in the simplest combined ratio.",bar,[310,6,10,15,0],[6,10,15],
  "Find a common multiple of 5 and 2.","Make B ten parts. The first comparison becomes 6 to 10 and the second 10 to 15.","The simplest combined ratio is 6 to 10 to 15.","ordered");
ask("Compare two recipes","Red to yellow is 2 to 5 in mix A and 3 to 7 in mix B. Which mix has the larger fraction of red?", "s9CompareRates",[2,5,3,7,0,0],"B",
  "Use red as successes and yellow as misses in the lab.","The red fractions are 2/7 and 3/10.","Compare 20/70 and 21/70. B has the larger red fraction.",["A","B","Equal"]);
ask("Match a common amount","Ribbon X to Y is 4 to 9 and Y to Z is 3 to 2. If X is 28 cm long, how long is Z in cm?",bar,[133,4,9,6,0],42,
  "Scale the second comparison to nine parts of Y.","The combined ratio is 4 to 9 to 6, with 28 ÷ 4 = 7 cm per part.","Z is 6 × 7 = 42 cm.");
ask("A pentagonal window","A strictly convex pentagonal window is proposed with interior angle weights 1, 2, 2, 3, 4. Can it have these angles?",windowLab,[5,1,2,2,3,4,0],"No",
  "Compare the largest share of 540° with a straight angle.","Twelve parts give 45° per part. The largest angle is 4 × 45° = 180°.","That corner is flat. The proposed window cannot be strictly convex.",["Yes","No"]);
section("Exit check",reader,8,[21,22,23],"Choose the correct divisor, recover a linked value and test a design.");
ask("Exit · Two shares","Two amounts are in ratio 8 to 13. The larger exceeds the smaller by 45. What is their total?",gap,known(8,13,45),189,
  "The difference is five parts.","One part is 9.","The total is 21 × 9 = 189.");
ask("Exit · Link","A to B is 3 to 4 and B to C is 6 to 5. When A is 27, find C.",bar,[93,9,12,10,0],30,
  "Find B from A first.","B = 27 × 4/3 = 36.","C is 5/6 of 36, giving 30.");
ask("Exit · Window","The interior angles of a quadrilateral are in ratio 2 to 3 to 4 to 6. What is the largest angle in degrees?",windowLab,[4,2,3,4,6,1,0],144,
  "Share the quadrilateral angle sum.","There are 15 parts of 360° ÷ 15 = 24°.","Six parts give 144°, below a straight angle.");
export const backRatio9Deck=assemble(lowerLessons[240],groups,cards,{model:gap,seed:bus},{
  hook:"When the known amount is the gap, which parts should you count?",
  objective:"Work backwards from one share or a difference, link ratios and check physical constraints.",
  success:"I can identify the given parts, recover the whole and justify whether a count or design is possible.",
  codes:"9Nf.08 · TWM.04",
  homework:"Create a four-sided window using angle weights. Give a classmate the ratio and one angle difference. Recover all the angles and check the sum and strict convexity. Describe what changes if one angle reaches 180°.",
  examples,notes:[
    ["One share","Divide the amount by its own ratio term."],
    ["Difference","Use the difference between the relevant terms."],
    ["People","Check the final counts are whole."],
    ["Link","Make the shared term agree before combining ratios."],
    ["Corners","Check the sum and the largest angle in a proposed design."]
  ]
});
