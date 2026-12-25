import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-ratio-models";

const compare="s9CompareRates",bar="s8ShareBar",walk="s8RatioWalk";
const match=(a:number,b:number,c:number,d:number)=>[a,b,c,d,0,0];
const part=(n:number,a:number,b:number,c=0)=>[n,a,b,c,0];
section("Compare like with like",reader,17,[1,2,3,5,6,8,9],
  "A ratio compares two quantities in order. For a fraction of the whole, add the parts for the denominator. Compare success rates using successes divided by all attempts. Enter ratio terms in the stated order.",
  ["When more is less","A scores 9 times and misses 6. B scores 8 times and misses 2. The rates are 9/15 = 60% and 8/10 = 80%. B has fewer successes but a higher success rate."]);
ask("Part or whole","On a shelf 12 books are fiction and 8 are poetry. Write fiction to poetry in the simplest whole-number ratio.",bar,part(20,12,8),[3,2],
  "Compare the two groups directly.","Divide both entries by their highest common factor, 4.","This gives 3 to 2. These are the two groups, not the total.","ordered");
ask("Colour fraction","A pattern has blue to gold beads in the ratio 7 to 5. What fraction of the beads is gold? Give the simplest fraction.",bar,part(60,7,5),"5/12",
  "Count all the parts first.","There are 7 + 5 = 12 equal parts.","Gold occupies 5 of the 12 parts, giving 5/12.","reduced");
ask("Return to a ratio","A bag contains only blue and gold beads. If 7/12 are blue, write gold to blue in simplest whole numbers.",bar,part(36,7,5),[5,7],
  "Use the fraction left after removing blue.","Gold is 1 − 7/12 = 5/12 of the bag.","Compare 5 twelfths to 7 twelfths, in that order.","ordered");
const darts=match(15,9,14,6);
ask("First player","Player A hits 15 targets and misses 9. Find the percentage of attempts that hit.",compare,darts,62.5,
  "Include misses in the number of attempts.","There are 24 attempts. The hit fraction is 15/24 = 5/8.","Multiply by 100 to get 62.5%.");
ask("Compare the players","A has 15 hits and 9 misses. B has 14 hits and 6 misses. Who has the higher hit rate?",compare,darts,"B",
  "Compare fractions with their own totals.","A hits 15/24 = 62.5%. B hits 14/20 = 70%.","B has the higher rate despite one fewer hit.",["A","B","Equal"]);
ask("Three colours","Divide 96 mosaic pieces among teal, white and grey in the ratio 1.5 to 2 to 2.5. Give the three counts in order.",bar,part(96,3,4,5),[24,32,40],
  "Double every ratio term before sharing.","The equivalent ratio 3 to 4 to 5 contains 12 parts. Each is worth 8.","The counts are 24, 32 and 40. They add to 96.","ordered");
const serves=match(18,12,24,16);
ask("Serve record","A makes 18 successful serves in 30 attempts. Write successes to misses in simplest form.",compare,serves,[3,2],
  "Find the misses before reducing.","There are 30 − 18 = 12 misses.","Divide 18 and 12 by 6 to get 3 to 2.","ordered");
ask("A longer match","A succeeds 18 times in 30 serves and B succeeds 24 times in 40. Compare the success rates.",compare,serves,"Equal",
  "Simplify both fractions.","18/30 and 24/40 both simplify to 3/5.","Each player succeeds on 60% of serves.",["A higher","B higher","Equal"]);
ask("Change the record","A has 18 successful serves from 30. A then makes 2 more successful serves. Give the new success percentage.",compare,match(20,12,24,16),62.5,
  "The total number of attempts also changes.","The new fraction is 20/32 = 5/8.","The updated rate is 62.5%.");

section("Share and interpret",reader,18,[10,11,13,15,16,17],
  "Divide a total by the sum of the ratio terms to find one part. A percentage of the whole and a percentage compared with one share have different denominators.",
  ["A mural","Paints are mixed in the ratio 2 to 3 to 5. For 750 ml there are 10 parts of 75 ml, so the volumes are 150, 225 and 375 ml. The last paint is 50% of the mix but 250% of the first."]);
ask("Club funding","Share $420 between art and sport in the ratio 3 to 4. Give both amounts in dollars.",bar,part(420,3,4),[180,240],
  "Find the value of seven parts.","A part is worth 420 ÷ 7 = 60 dollars.","The shares are $180 and $240, totalling $420.","ordered");
ask("Lighting panels","Split 360 lights between three panels in the ratio 0.75 to 1 to 1.25. Enter the counts in order.",bar,part(360,3,4,5),[90,120,150],
  "Multiply all terms by 4.","Now there are 3 + 4 + 5 = 12 parts of 30.","The panels need 90, 120 and 150 lights.","ordered");
const team=part(160,3,5);
ask("Smaller percentage","Junior and senior entries are in the ratio 3 to 5. What percentage of all entries is junior?",bar,team,37.5,
  "The whole corresponds to eight parts.","Junior entries form 3/8 of all entries.","This is 37.5%.");
ask("Compare to the larger share","Junior to senior entries are 3 to 5. Express the junior count as a percentage of the senior count.",bar,team,60,
  "Use seniors alone for the denominator.","The fraction is 3/5.","This corresponds to 60%.");
ask("Explain the shortfall","With junior to senior counts in the ratio 3 to 5, by what percentage is the junior count smaller than the senior count?",bar,team,40,
  "Measure the missing parts against the senior count.","The difference is 5 − 3 = 2 parts compared with 5 senior parts.","The shortfall is 2/5 or 40%.");
ask("Change in percentage points","Juniors make up 3 parts in 8 entries. The target is 50% of entries. What is the gap in percentage points?",bar,team,12.5,
  "Subtract the current percentage from the target.","The current share is 3/8 = 37.5%.","The gap is 50 − 37.5 = 12.5 percentage points.");
ask("Goals per attempt","A scores 21 goals in 35 shots and B scores 19 in 25. How many percentage points higher is B’s scoring rate?",compare,match(21,14,19,6),16,
  "Use the total shots for each team.","A scores on 60% of shots and B on 76%.","The difference is 76 − 60 = 16 percentage points.");
ask("Whole pieces only","A design requires orange, black and silver pieces in the ratio 3 to 5 to 6. How many complete sets of 14 can be made from a stock of 200 uncoloured pieces?",bar,part(200,3,5,6),14,
  "Only complete groups count.","Fourteen sets use 196 pieces. Fifteen need 210.","Make 14 sets and leave 4 pieces unused.");
section("A fixed total",reader,17,[18,19,20,21,22,23],
  "Changing one share in a fixed total changes another. For side lengths, use the entire perimeter and check that the two shorter sides add to more than the longest.",
  ["Check a proposed frame","A triangular frame in ratio 2 to 3 to 4 has perimeter 72 cm. Each part is 8 cm. The sides are 16, 24 and 32 cm. Since 16 + 24 exceeds 32, the triangle can close."]);
ask("Game counters","A game has 84 counters, red to yellow in the ratio 2 to 5. Give the number of red counters.",bar,part(84,2,5),24,
  "Split into seven equal parts.","Each part has 84 ÷ 7 = 12 counters.","Red takes two parts, or 24 counters.");
ask("New target","Keep 84 counters. The new red to yellow ratio is to be 3 to 4. How many red counters are needed now?",bar,part(84,3,4),36,
  "The total number of parts is still seven.","There are 12 counters per part.","Red needs three parts, or 36.");
ask("Recolour the counters","Starting with 24 red and 60 yellow counters, how many yellow counters must be recoloured red to reach the ratio 3 to 4?",bar,part(84,3,4),12,
  "Compare the current and target red counts.","The target is 3/7 of 84 = 36 red counters.","Recolour 36 − 24 = 12. There are then 36 red and 48 yellow.");
ask("Test the lengths","Can side lengths in the ratio 3 to 4 to 7 form a non-flat triangle?",walk,part(70,3,4,7),"No",
  "Check the sum of the two shortest lengths.","Here 3 + 4 equals 7.","The sides would lie in a straight line. A triangle needs a strict inequality.",["Yes","No"]);
ask("Cut a wire","A wire 90 cm long forms a triangle with sides in the ratio 4 to 5 to 6. Give the three lengths in increasing order in cm.",walk,part(90,4,5,6),[24,30,36],
  "Use 15 parts for the full perimeter.","Each part is 6 cm.","The sides are 24, 30 and 36 cm and the two shorter sides together exceed 36 cm.","ordered");
ask("Margin to spare","For the 90 cm perimeter split in ratio 4 to 5 to 6, how many centimetres longer are the two shorter sides combined than the longest?",walk,part(90,4,5,6),18,
  "Compare the ratio parts before calculating lengths.","There are 4 + 5 − 6 = 3 extra parts.","At 6 cm per part the difference is 18 cm.");
section("Exit check",reader,8,[24,25,26],"Distinguish rates, shares and the feasibility of a design.");
ask("Exit · Hit rates","A hits 16 of 20 targets and B hits 27 of 36. Which player has the greater hit rate?",compare,match(16,4,27,9),"A",
  "Compare hits with total attempts.","The fractions simplify to 4/5 and 3/4.","A’s 80% exceeds B’s 75%.",["A","B","Equal"]);
ask("Exit · Decimal weights","Share 126 grams in the ratio 1.5 to 2 to 1. Give the three masses in grams.",bar,part(126,3,4,2),[42,56,28],
  "Use weights 3, 4 and 2.","Nine parts share 126 g, giving 14 g per part.","The masses are 42 g, 56 g and 28 g.","ordered");
ask("Exit · Test a claim","A student claims that doubling every side of a 2 to 5 to 8 design will let it form a triangle. Does this work?",walk,part(30,2,5,8),"No",
  "Compare 2 + 5 with 8.","The two short sides together are too short.","After doubling, 4 + 10 is still less than 16. Scaling cannot fix this.",["Yes","No"]);
export const ratio9Deck=assemble(lowerLessons[239],groups,cards,{model:compare,seed:darts},{
  hook:"Can the player with more hits have a lower success rate?",
  objective:"Connect equivalent ratios, fractions and percentages and apply them to sharing and design.",
  success:"I can justify my denominator, preserve a fixed total and decide whether lengths can form a triangle.",
  codes:"9Nf.08 · TWM.04",
  homework:"Create a three-colour mosaic using a ratio with decimal terms. Give a matching whole-number ratio and choose a total that works. Test the same ratio as triangle sides and justify your decision.",
  examples,notes:[
    ["Order","Match each ratio term to its named quantity."],
    ["Equivalence","Multiply all terms by one common positive number."],
    ["Share","Divide the total by the sum of the parts."],
    ["Rate","Compare successes with all attempts."],
    ["Lengths","The two shorter sides must add to more than the longest."]
  ]
});
