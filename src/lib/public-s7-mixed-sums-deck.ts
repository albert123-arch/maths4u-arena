import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-calculating-fractions";

section("Estimate and exchange",reader,12,[1,2,3,4,5,6],"Estimate a sum, add the whole and fractional parts and exchange a full group. For mixed answers enter whole part, numerator, denominator.",
  ["Two methods","For ~2\\frac34+1\\frac23~, expect just over 4. Add the three wholes. The parts give ~9/12+8/12=17/12=1\\frac5{12}~. The total is ~4\\frac5{12}~. Check by adding ~33/12+20/12~."]);
ask("No exchange","Estimate ~2\\frac15+3\\frac25~. Then enter the exact mixed answer as whole part, numerator and denominator.","s7MixedTrade",[2,1,5,3,2,5,0],[5,3,5],
  "Both fractional parts are less than a half.","The answer is between 5 and 6. Add the whole parts to get 5.","One fifth plus two fifths gives three fifths, so the sum is ~5\\frac35~.","ordered");
ask("Cross one whole","Calculate ~1\\frac58+2\\frac78~. Enter the simplest mixed answer in three boxes, whole part first.","s7MixedTrade",[1,5,8,2,7,8,0],[4,1,2],
  "The fractional parts total more than one. How many eighths do you need to trade?","The parts give ~12/8=1+4/8~. Add one to the three wholes.","Simplify ~4/8~ to ~1/2~. The total is ~4\\frac12~.","ordered");
ask("An exact whole","Estimate and then calculate ~4\\frac37+1\\frac47~. Enter the final integer only.","s7MixedTrade",[4,3,7,1,4,7,0],6,
  "Look for a complementary pair.","The fractional parts make ~7/7=1~ exactly.","Add this whole to 5 to get 6. There is no fraction left over.");
ask("Different denominators","Find ~2\\frac13+1\\frac14~. Enter the exact mixed answer as whole part, numerator and denominator.","s7MixedTrade",[2,1,3,1,1,4,0],[3,7,12],
  "Keep both whole parts aside. What common unit works for thirds and quarters?","Rename the parts as four twelfths and three twelfths.","The three wholes and seven twelfths give ~3\\frac7{12}~.","ordered");
ask("A larger carry","Calculate ~3\\frac56+2\\frac34~. Give the simplest mixed answer in three boxes.","s7MixedTrade",[3,5,6,2,3,4,0],[6,7,12],
  "Use twelfths. Both fractions are above a half.","The parts give ~10/12+9/12=19/12~.","Trade 12 twelfths for a whole and add it to 5. The answer is ~6\\frac7{12}~.","ordered");
ask("Walk round a triangle","An isosceles triangle has base ~2\\frac12~ units and two sides each ~2\\frac78~ units. Estimate its perimeter, then enter the exact mixed answer as whole part, numerator and denominator.","s7MixedWalk",[20,23,0,0],[8,1,4],
  "Walk each edge once. An estimate near 8 or 9 is reasonable.","The three sides are 20, 23 and 23 eighths. Together they make 66 eighths.","~66/8=8\\frac28=8\\frac14~ units.","ordered");

section("Check a fit",reader,11,[7,8,9,10,11],"Use an estimate to check size, then an exact calculation to decide a close fit.",
  ["Check before cutting","A wall is 5 m long. Two boards measure ~2\\frac38~ m and ~2\\frac34~ m. They need 41 eighths but the wall has only 40. They exceed its length by one eighth of a metre."]);
ask("A shared factor","Find ~2\\frac5{12}+1\\frac34~. Enter the mixed result in three boxes with the fraction simplified.","s7MixedTrade",[2,5,12,1,3,4,0],[4,1,6],
  "Rename three quarters in twelfths.","Five twelfths and nine twelfths give fourteen twelfths.","Trade one whole. The remaining two twelfths simplify to a sixth, giving ~4\\frac16~.","ordered");
ask("Check against six","Estimate ~3\\frac7{10}+2\\frac25~ relative to 6, then enter the exact mixed sum in three boxes.","s7MixedTrade",[3,7,10,2,2,5,0],[6,1,10],
  "How much more than one do the fractional parts make?","Seven tenths and four tenths make eleven tenths.","Add ~1\\frac1{10}~ to 5. The sum ~6\\frac1{10}~ is just above 6.","ordered");
ask("Three pieces of cord","Cord lengths are ~1\\frac13~, ~2\\frac16~ and ~1\\frac34~ metres. Add the first two, then the third. Enter the total as a simplified mixed number in three boxes.","s7MixedTrade",[3,1,2,1,3,4,0],[5,1,4],
  "One third and one sixth make one half.","The first pair make ~3\\frac12~ m. Add another ~1\\frac34~ m.","The parts make ~1\\frac14~, so the total is ~5\\frac14~ m.","ordered");
ask("A little room left","Two boards of lengths ~1\\frac78~ m and ~2\\frac14~ m lie end to end along a wall ~4\\frac12~ m long. Enter their total length as an improper fraction and the spare space as a fraction, in metres.","s7BoardFit",[15,18,36,0],["33/8","3/8"],
  "Convert both boards and the wall into eighths.","The boards need ~15/8+18/8=33/8~ m. The wall is ~36/8~ m.","They fit with ~3/8~ m to spare.","ordered");
ask("Too long by how much?","A shelf must fit a ~5\\frac14~ m recess. Two sections are ~2\\frac58~ m and ~2\\frac78~ m. Enter their combined length as an improper fraction, then the amount to trim in metres.","s7BoardFit",[21,23,42,0],["11/2","1/4"],
  "Compare all lengths in eighths.","The sections total ~44/8=11/2~ m. The available length is 42 eighths.","Trim two eighths, or ~1/4~ m. Rounding both sections could conceal the size of the difference.","ordered");

section("Check the carry",reader,9,[12,13,14,15],"Locate errors in a calculation. Build a sum in stages and justify each exchange.",
  ["Test a proposed answer","For ~1\\frac56+1\\frac12~, an answer below 3 fails immediately. Both fractional parts together exceed one. The exact sum is ~3\\frac13~."]);
ask("Missing whole","A learner writes ~2\\frac79+3\\frac59=5\\frac13~. Find the correct mixed answer and explain the missing step. Enter whole part, numerator and denominator.","s7MixedTrade",[2,7,9,3,5,9,0],[6,1,3],
  "Use the entire twelve ninths.","Twelve ninths are one whole and three ninths. The three ninths reduce to one third.","The extra whole raises 5 to 6. The correct answer is ~6\\frac13~.","ordered");
ask("Can we add denominators?","Someone adds the numerators and denominators in ~1\\frac12+1\\frac13~ and reports ~2\\frac25~. Enter the correct simplified mixed result in three boxes and explain the error.","s7MixedTrade",[1,1,2,1,1,3,0],[2,5,6],
  "Adding a third to a half must give more than a half.","Halves and thirds require a shared unit. Rename the parts as three sixths and two sixths.","The total is ~2\\frac56~. Combining the denominators produced an impossible fraction below one half.","ordered");
ask("Choose an efficient route","Add ~4\\frac38+3\\frac56~. Compare adding the parts separately with adding two improper fractions. Enter the simplest mixed answer in three boxes.","s7MixedTrade",[4,3,8,3,5,6,0],[8,5,24],
  "Share a denominator of 24 and keep track of seven wholes.","The parts make ~9/24+20/24=29/24~, so carry one. The answer is ~8\\frac5{24}~.","The improper route gives ~105/24+92/24=197/24~. It agrees but uses larger numerators.","ordered");
ask("Next layer of the pyramid","The bottom row is ~1\\frac14~, ~1\\frac12~, ~2\\frac16~. Each block above is the sum of its two neighbours below. Find the two middle blocks, then enter the top as a mixed number in three boxes.","s7MixedTrade",[2,3,4,3,2,3,0],[6,5,12],
  "The bottom middle value contributes twice.","The middle blocks are ~2\\frac34~ and ~3\\frac23~.","Their parts give ~9/12+8/12=17/12~. Add to the five wholes to get ~6\\frac5{12}~.","ordered");

section("Group by letter",reader,8,[16,17,19,20],"Collect lengths with the same label and spot convenient partners before adding.",
  ["Keep the labels","A ribbon box has red lengths R and blue lengths B. A list of R, B, R can be regrouped as two R lengths and one B length. Only add the colour requested."]);
ask("Red ribbon only","A list in metres reads R ~2\\frac15~, B ~1\\frac13~, R ~1\\frac35~. Find the total length labelled R and enter it in three mixed-number boxes.","s7MixedTrade",[2,1,5,1,3,5,0],[3,4,5],
  "Pick the first and last entries.","The whole parts of the R lengths total 3 and the fractional parts total four fifths.","The red total is ~3\\frac45~ m. The blue length does not belong in it.","ordered");
ask("Blue ribbon only","A box contains B ~1\\frac7{10}~, R ~2\\frac35~, B ~2\\frac12~ metres. Enter the total labelled B in three mixed-number boxes.","s7MixedTrade",[1,7,10,2,1,2,0],[4,1,5],
  "Use the entries on either side of the R length.","The B entries give three wholes and twelve tenths.","Carry one whole and simplify the two tenths. The total is ~4\\frac15~ m.","ordered");
ask("Complete a pair","Lengths in metres are P ~1\\frac5{12}~, Q ~3\\frac14~, P ~2\\frac7{12}~, Q ~1\\frac34~. Enter the P total and the Q total in metres.","s7MixedTrade",[1,5,12,2,7,12,0],[4,5],
  "Look for a pair of fractions making one whole in each group.","The P parts add to twelve twelfths. Combined with three wholes this is 4 m.","The Q parts add to four quarters. Combined with four wholes this is 5 m.","ordered");
ask("A useful rearrangement","Add ~1\\frac27+2\\frac13+3\\frac57~ metres. Which two terms would you combine first? Enter just the total as a simplified mixed number in three boxes.","s7MixedTrade",[1,2,7,3,5,7,0],[7,1,3],
  "The order of addition can change without changing the sum.","The first and last terms make exactly 5 because the sevenths make a whole.","Adding the middle term gives ~7\\frac13~ m. No denominator of 21 was necessary.","ordered");
ask("Labelled lengths of x","A length x is the unit for two pieces, one ~3/4~ of x and the other ~2/3~ of x. Enter their combined number of x units as a mixed number in three boxes.","s7Strips",[3,4,2,3,0],[1,5,12],
  "The same reference length x is used twice.","Three quarters and two thirds give ~9/12+8/12=17/12~.","The total length is ~1\\frac5{12}~ times x.","ordered");

section("Can one part reach three?",reader,14,[21,22,23,24,25,26],"Convince a partner that an upper limit need not be an attainable value.",
  ["The rules of the challenge","Take three numbers, each with a positive whole part and a non-zero proper fraction. Their sum must be at most 5. For example, ~1\\frac14+1\\frac14+2\\frac12=5~. Is ~2\\frac12~ as large as one entry can get?"]);
ask("Mark the open ends","Three mixed numbers each have a whole part of at least one and a non-zero fractional part. Their sum is at most 5. Enter the two consecutive odd integer boundaries between which each number must lie, lower first.","s7NearThree",[4,0],[1,3],
  "The two other numbers both exceed one.","Any chosen entry is above 1. The other two together use more than 2.","Less than 3 is left. The boundaries are 1 and 3 and neither can be included.","ordered");
ask("Why exclude three?","Three mixed numbers each exceed 1 and total at most 5. Why can no one entry reach 3?","s7NearThree",[8,0],"The other two together exceed 2",
  "Try reserving 3 from a total of 5.","At most 2 would remain. The other two entries must each exceed 1.","Their sum must exceed 2. That contradiction rules out 3 and any larger value.",["Every entry must be below 2","The other two together exceed 2","Three mixed numbers can never total an integer"]);
ask("Disprove a proposed maximum","Three mixed numbers above one must total at most 5. Which list shows that one entry can be larger than two and a half?","s7NearThree",[8,0],"1 1/8, 1 1/8, 2 3/4",
  "Check both the total and the largest number.","The first two eighths add to a quarter. With three quarters they complete one whole.","~1\\frac18+1\\frac18+2\\frac34=5~. The entry ~2\\frac34~ exceeds ~2\\frac12~.",["1 1/4, 1 1/4, 2 1/2","1 1/8, 1 1/8, 2 3/4","1 1/2, 1 1/2, 2 3/4"]);
ask("Shrink the gap","The first two entries are both ~1\\frac1{20}~. The total must equal 5. Find the third entry in simplest mixed form. Enter whole part, numerator and denominator.","s7NearThree",[20,0],[2,9,10],
  "Calculate how far the first two go beyond 2.","Their sum is ~2\\frac1{10}~. To total 5, the remaining entry must be one tenth below 3.","The third entry is ~2\\frac9{10}~. Adding all three confirms the result.","ordered");
ask("A walk with four edges","A rectangle has sides ~2\\frac38~ and ~3\\frac14~ units. Estimate its perimeter and then enter the exact mixed answer in three boxes. Explain how grouping opposite sides changes the calculation.","s7MixedWalk",[19,26,1,0],[11,1,4],
  "Each side occurs twice. Twice the sum of two adjacent sides is the full perimeter.","Expect about 11 units. One pair gives ~5\\frac58~. Double to get ~11\\frac14~.","Grouping opposite sides gives ~4\\frac34+6\\frac12~, the same length.","ordered");
ask("Does the slider prove a maximum?","For three mixed numbers above one totalling 5, choose the first two as one plus a small unit fraction each. The model stops at hundredths. Does that create a largest possible third number in mathematics?","s7NearThree",[100,1],"No, smaller positive parts bring it closer to 3",
  "Try halving each extra fraction, then returning the saved amount to the third number.","With hundredths, the third is two hundredths below 3. With ~1/200~ extra in each of the first two numbers, the gap is just one hundredth.","The denominator can keep doubling. The gap halves every time and stays positive. There is no largest entry when denominators are unrestricted.",["Yes, the model covers every fraction","Yes, the third can equal 3","No, smaller positive parts bring it closer to 3"]);

section("Exit check",reader,6,[27,28,29],"Check a carry, a physical fit and a bound without using rounded answers.");
ask("Exit · twelfths","Find ~2\\frac56+1\\frac5{12}~ and enter the simplified mixed answer in three boxes.","s7MixedTrade",[2,5,6,1,5,12,0],[4,1,4],
  "Write both fractional parts in twelfths.","Ten twelfths and five twelfths make fifteen twelfths.","Trade one whole and simplify three twelfths to a quarter. The answer is ~4\\frac14~.","ordered");
ask("Exit · trim a board","Two boards are ~1\\frac34~ m and ~2\\frac58~ m long. The wall measures ~4\\frac14~ m. How much length must be removed? Enter a fraction of a metre in lowest terms.","s7BoardFit",[14,21,34,1],"1/8",
  "Compare all three lengths in eighths.","The boards need 35 eighths and the wall provides 34 eighths.","Trim one eighth of a metre.","simplest");
ask("Exit · close to three","Three mixed numbers total 5. Two of them equal ~1\\frac1{40}~ each. What is the exact gap from the third number up to 3? Give a fraction in lowest terms.","s7NearThree",[40,0],"1/20",
  "The extra parts above one reduce what is left for the last number.","Two fortieths have been used in addition to the first two wholes.","The gap to three is ~2/40=1/20~.","simplest");

export const mixedSumsDeck=assemble(lowerLessons[33],groups,cards,{model:"s7MixedTrade",seed:[1,5,8,2,7,8,0]},{
  hook:"Can you share five metres among three people, give each more than one metre and still give someone nearly three metres?",
  objective:"Estimate and add mixed numbers, exchange whole groups, simplify fractional parts and justify a strict bound on a sum.",
  success:"I can compare two methods, spot a lost whole, check an exact fit and explain why getting nearer to three is different from reaching it.",
  codes:"7Nf.02 · 7Nf.04 · TWM.04 · TWM.07",
  homework:"Create two pairs of board lengths for a six-metre wall. One pair should fit exactly and the other should leave one twelfth of a metre. Give estimates and simplified mixed sums. Then find three mixed numbers above one totalling five with the largest above 2.95 and justify your construction.",
  examples,notes:[
    ["Estimate","Locate each mixed number between consecutive wholes. Predict whether the fractional parts together will exceed one."],
    ["Common unit","Rename the fractional parts using a common denominator. Add the whole parts separately."],
    ["Exchange","If the fractional parts make at least one, pass each complete group to the whole part. Reduce the remainder."],
    ["Check","Convert to improper fractions for a second method. A perimeter counts every outside edge once."],
    ["Group","Reorder positive addends to bring together equal units or parts that make one whole."],
    ["Bound","If two numbers each exceed 1, their sum exceeds 2. A total no greater than 5 forces the third number below 3."]
  ]
});
