import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-equations-intervals",expressions="lower-0862-s8-expressions";

section("When is a letter an unknown?",expressions,6,[1,2,4,6],"Turn a rule into an equation by specifying its output. Test a solution on both sides.",
  ["Balance two costs","One plan costs ~4x+10~ and the other ~6x+2~. Equal prices require ~4x+10=6x+2~. Subtract ~4x~ and then two to obtain ~8=2x~. At ~x=4~ both cost 26."]);
ask("An unknown number","Which statement determines one value of x without needing additional information?","lnBalance",[5,6,0,31,4,1],"5x + 6 = 31",
  "Look for a specified value on the other side.","An expression can take many values and a formula may link two variables.","The equation with output 31 fixes x at five.",["5x + 6","y = 5x + 6","5x + 6 = 31"]);
ask("Translate a machine","A machine triples its input x and adds 11. The output is 38. Give the product before adding eleven and the input x.","lnMachine",[3,11,38,0],[27,9],
  "Undo the addition first.","The equation is ~3x+11=38~, leaving ~3x=27~.","Divide by three to find nine.","ordered");
ask("A different order","A machine adds 4 to x and then multiplies the result by five to get 65. Give the value before the multiplication, then x.","lnMachine",[5,4,65,1],[13,9],
  "Divide first because multiplication was last.","The equation ~5(x+4)=65~ gives ~x+4=13~.","Subtract four to obtain nine.","ordered");
ask("The unknown on the right","For ~37=4x+9~, give the value of ~4x~ and then x.","lnMove",[0,37,4,9,1],[28,7],
  "Removing nine from both sides leaves the product.","The equation becomes ~28=4x~.","Both sides divide by four, giving seven.","ordered");
ask("A proposed solution","For ~7x-5=3x+11~, substitute ~x=4~. Give the left value and the right value.","lnBalance",[7,-5,3,11,4,1],[23,23],
  "Match the two totals.","The left side is ~28-5=23~.","The right side is ~12+11=23~, so the proposed value works.","ordered");
ask("A letter on each side","For ~8x+3=5x+18~, give x and then the shared value of the two sides.","lnMove",[8,3,5,18,1],[5,43],
  "Remove five x from each side.","This leaves ~3x+3=18~, so ~3x=15~ and x is five.","Both sides then give 43.","ordered");

section("Track both ages",reader,10,[7,9,11,13,15,16],"Define the younger person's age now. Express a different age using the same letter and keep the age gap fixed.",
  ["Four years later","A brother is six years older than his sister. Four years from now their ages sum to 36. If her age now is x, the equation is ~x+4+x+6+4=36~. This gives ~2x=22~, so they are 11 and 17 now. Check that 15 and 21 total 36."]);
ask("Two siblings","Rina is three years older than Ali. Their ages now add to 25. Give Ali's age and then Rina's age.","s8Age",[8,3,0,0],[11,14],
  "Write Rina's age as the younger age plus three.","The equation ~2x+3=25~ gives ~2x=22~.","Ali is eleven and Rina is fourteen.","ordered");
ask("In five years","Two cousins differ in age by eight years. In five years their ages will total 46. Give the younger and older ages now.","s8Age",[10,8,5,0],[14,22],
  "The five-year change applies twice.","Their total today is ~46-10=36~. Remove the gap of eight to leave 28.","The younger is fourteen and the older is twenty-two.","ordered");
ask("A past sum","Two friends are four years apart. Three years ago their ages totalled 20. Give their current ages, younger first.","s8Age",[9,4,0,0],[11,15],
  "Move both ages forward by three years.","Their total today is 26. Twice the younger age is ~26-4=22~.","The ages are eleven and fifteen.","ordered");
ask("Double now","A parent is twice a daughter's age. They total 57 years. Give the two ages in increasing order.","lnBalance",[3,0,0,57,12,1],[19,38],
  "Use x for the daughter's age.","The relationship gives ~x+2x=57~, or ~3x=57~.","The daughter is nineteen and the parent is thirty-eight.","ordered");
ask("Double later","A coach is 24 years older than a player. In six years the coach will be twice the player's age then. Give the two ages now, player first.","s8Age",[12,24,6,0],[18,42],
  "Add six to both current ages.","The equation ~x+24+6=2(x+6)~ simplifies to ~x=18~.","The coach is 42. In six years their ages will be 24 and 48.","ordered");
ask("A ratio and a gap","Aunt Lina is three times her nephew's age and is 28 years older. Find their ages now, nephew first.","lnMove",[3,0,1,28,1],[14,42],
  "Make two expressions for the aunt's age.","The equation ~3x=x+28~ leaves ~2x=28~.","The nephew is fourteen and the aunt is 42.","ordered");
ask("When will they total 50?","Two people are now 13 and 23 years old. In how many years will their ages total 50, and how old will the younger person be then?","s8Age",[13,10,1,0],[7,20],
  "The combined age increases by two per year.","From 36 to 50 the increase is fourteen. Solve ~2t=14~.","Seven years pass. The younger person reaches twenty.","ordered");
ask("Three club members","Three members have ages ~x~, ~x+2~ and ~x+7~ years. Their ages total 48. Give the youngest and oldest ages.","lnBalance",[3,9,0,48,5,1],[13,20],
  "Add the three expressions first.","Their total is ~3x+9=48~, so x is thirteen.","The oldest is seven years older, giving twenty.","ordered");
ask("A half and a gap","One child's age is half a sibling's age. They are seven years apart. Give the older age first and then the younger age.","lnClear",[1,0,1,1,14,2,1],[14,7],
  "Let x be the older age.","Then ~x=x/2+7~. Multiplying through by two gives ~2x=x+14~.","The older child is fourteen. The younger is seven.","ordered");
ask("Three years from today","Two students are nine years apart. In three years their ages add to 37. Give the younger age today and the older age three years from now.","s8Age",[7,9,3,0],[11,23],
  "Distinguish the two dates in the requested answer.","The total today is 31. Twice the younger age today is 22.","The younger is eleven now. The older is twenty now, so will be 23.","ordered");

section("Marked sides must match",reader,12,[17,19,21,22,24,26,28],"Use matching ticks to equate lengths. Substitute the result and check that the sides meet.",
  ["Matching widths","The top of a rectangle measures ~2x+9~ cm. The bottom measures ~5x+3~ cm. Their equality gives ~3x=6~, so x is two. Both widths are thirteen centimetres. The sketch can show a gap until the trial value fits."]);
const sides=[[2,11,4,3],[5,1,2,19],[1,23,4,2],[6,4,2,14]];
for(const [a,b,c,d] of sides){
  const x=(d-b)/(a-c);
  ask("Fit widths with extras "+b+" and "+d,"Two marked equal sides measure ~"+(a===1?"":a)+"x+"+b+"~ and ~"+c+"x+"+d+"~ cm. Give x and their common length in cm.",
    "s8MatchSides",[a,b,c,d,1,0],[x,a*x+b],"Set the two length expressions equal. Remove the smaller multiple of x.",
    "Collecting gives ~"+Math.abs(a-c)+"x="+Math.abs(d-b)+"~, so ~x="+x+"~.",
    "Substitution gives "+(a*x+b)+" cm on each side. Move the trial value to check.","ordered");
}
ask("Choose a relationship","The upper side of a rectangle is divided into pieces ~x+6~ and 9. Its opposite side is ~4x~. Which equation must hold?","s8MatchSides",[1,15,4,0,2,0],"x + 15 = 4x",
  "Sum the two top pieces.","Their total is x plus fifteen.","Equal opposite widths give ~x+15=4x~.",["x + 6 = 9","x + 15 = 4x","x + 15 + 4x = 0"]);
ask("Perimeter from a match","A rectangle has widths ~x+15~ and ~4x~ cm on opposite sides. Its height is 6 cm. Give x and its perimeter in cm.","s8MatchSides",[1,15,4,0,1,0],[5,52],
  "Find the width before using the height.","Equating widths gives ~3x=15~, so x is five and the width is 20 cm.","Twice the sum of twenty and six is 52 cm.","ordered");
ask("Two equal legs","An isosceles triangle has equal legs of length x cm and a base of 14 cm. The perimeter is 50 cm. Give x and the total length of the two legs.","s7Fence",[14,11,50],[18,36],
  "Remove the base before halving.","The equation ~2x+14=50~ leaves ~2x=36~.","Each leg is eighteen centimetres. Together they measure 36 cm.","ordered");
ask("Read the matching ticks","The two equal sides of a triangle are ~4x+3~ and ~2x+17~ cm. The base is 20 cm. Give x and the perimeter in cm.","s8MatchSides",[4,3,2,17,3,0],[7,82],
  "The equal sides share a length.","Subtracting gives ~2x=14~, so x is seven and each equal side is 31 cm.","The perimeter is 31 plus 31 plus 20, or 82 cm.","ordered");
ask("Do the edges fit?","Two pieces should both span a width. Their lengths are ~3x+4~ and ~x+13~ cm. Evaluate both at ~x=4~, in order.","s8MatchSides",[3,4,1,13,4,0],[16,17],
  "This is a test of a proposed input.","The first width is ~12+4=16~.","The second is ~4+13=17~, leaving a one-centimetre discrepancy.","ordered");
ask("An exact half step","Equal lengths are ~3x+4~ and ~x+13~ cm. Give x and the common length in cm.","s8MatchSides",[3,4,1,13,4,0],[4.5,17.5],
  "Half-unit adjustments are possible.","Removing one x and four gives ~2x=9~, so x is 4.5.","Either length is 17.5 cm.","ordered");
ask("A frame with four equal sides","Two marked sides of a square are ~5x+2~ and ~3x+12~ cm. Give x and the perimeter in cm.","s8MatchSides",[5,2,3,12,2,0],[5,108],
  "All four sides have the same length.","Their equality gives ~2x=10~, so x is five and each side is 27 cm.","Four lengths of 27 give 108 cm.","ordered");
ask("A width made in pieces","One side of a rectangle consists of two sections each of length ~x+3~ cm and a 7 cm section. The opposite side is ~3x+4~ cm. Give x and the width in cm.","s8MatchSides",[2,13,3,4,4,0],[9,31],
  "Write the top width as a sum.","The equation ~2(x+3)+7=3x+4~ gives ~2x+13=3x+4~, so x is nine.","Both widths are 31 cm.","ordered");

section("Read a story as an equation",reader,6,[29,31,32],"Choose the unit of x. Translate both descriptions, solve and say what the answer means.",
  ["Compare two plans","A coach charges 12 credits plus 3 per session. A second coach charges 5 per session. Equal costs mean ~12+3x=5x~ for x sessions. Subtract three lots of x to get ~12=2x~. Six sessions cost 30 credits with either coach."]);
ask("Three food boxes","Three identical boxes plus a 2 kg tray weigh 23 kg. Give the total mass of the boxes and the mass of one box, in kg.","lnBalance",[3,2,0,23,4,1],[21,7],
  "Put x kg in each of three boxes.","The equation ~3x+2=23~ leaves ~3x=21~ after removing the tray.","A single box weighs 7 kg.","ordered");
ask("A rental decision","Rental A costs 7 credits plus 6 per hour. Rental B costs 31 plus 3 per hour. Give the number of hours for equal charges and the cost then.","lnMove",[6,7,3,31,1],[8,55],
  "The per-hour difference must offset the initial difference.","Equal charges give ~6x+7=3x+31~. Remove 7 and three lots of x from both sides to get ~3x=24~.","Eight hours cost ~48+7=24+31=55~ credits.","ordered");
ask("Tickets in two colours","A blue ticket costs 5 credits more than a green one. Two blue and three green tickets cost 85 credits together. Give the green price and then the blue price.","lnExpand",[1,5,10,1,0,85,1],[15,20],
  "The extra five is charged twice.","For a green ticket at x credits, ~2(x+5)+3x=85~, giving ~5x=75~.","The prices are 15 and 20. The check is ~3(15)+2(20)=85~.","ordered");
ask("Is there enough ribbon?","After cutting four equal lengths from 39 m of ribbon, 7 m remain. Give one cut length in metres and the extra metres needed to cut a fifth piece of that length.","lnBalance",[4,7,0,39,6,1],[8,1],
  "The remaining ribbon is part of the original 39 m.","From ~4x+7=39~ we have ~4x=32~, making each cut 8 m.","The remaining 7 m are 1 m short of another piece.","ordered");

section("Read the angle constraint",reader,8,[33,35,36,38,39],"Choose the total from the diagram. Decide whether the letter labels the larger or smaller angle and verify both.",
  ["Write the smaller angle as a fraction","The larger of two adjacent angles on a straight line is four times the smaller. Label the larger t. Then ~t+\\frac{t}{4}=180~, so ~5t=720~. The angles are 144° and 36°. Check the sum and the ratio."]);
ask("Complete the line","Adjacent angles on a straight line are ~x°~ and ~(3x+20)°~. Find x.","s8AnglePair",[25,3,20,0,0],40,
  "The angles together make a half-turn.","Combining ~x+3x+20=180~ leaves ~4x=160~.","So x is 40 and the other angle is 140°.");
ask("Inside a right angle","A ray splits a right angle into ~x°~ and ~(2x+9)°~. Give the angles in degrees, smaller first.","s8AnglePair",[18,2,9,1,0],[27,63],
  "One right angle contains 90 degrees.","From ~3x+9=90~ we have ~3x=81~, giving 27.","The second angle is ~2(27)+9=63~ degrees.","ordered");
ask("Label the larger angle","Two lines cross. The larger angle t in degrees is five times the smaller angle. Give t and the smaller angle in degrees.","s8AnglePair",[21,5,0,0,0],[150,30],
  "A neighbouring pair makes 180°. In the model x labels the smaller angle.","With t as the larger measure, ~t+\\frac{t}{5}=180~. Thus ~6t=900~ and t is 150.","The smaller angle is 30°. Check that the four angles sum to 360°.","ordered");
ask("Test a sketch","Two angles fill a right angle. The larger is 18° greater than the smaller x°. A sketch labels x as 40. By how many degrees would the proposed sum exceed 90°?","s8AnglePair",[40,1,18,1,0],8,
  "Check the proposed value before solving.","The proposed angles are 40° and 58°, totalling 98°.","The excess is 8°. Solving ~2x+18=90~ instead gives 36° for the smaller angle.");
ask("Four angles at a crossing","The two sizes at a crossing are ~x°~ and ~(2x+24)°~. Give the smaller angle in degrees and the sum of the two larger angles in degrees.","s8AnglePair",[38,2,24,0,0],[52,256],
  "A small and a large angle are adjacent. Opposite angles are equal.","Solve ~3x+24=180~ to get ~x=52~. The larger angle is 128°.","Twice 128° is 256°. All four angles total 360°.","ordered");
ask("A turn with six equal shares","Two adjacent angles fill a right angle. One is five times the other. Give their difference in degrees and then the smaller angle in degrees.","s8AnglePair",[11,5,0,1,0],[60,15],
  "There are six shares altogether.","Let x be the number of degrees in the smaller angle. Then ~6x=90~ gives 15.","The angles differ by ~75-15=60~ degrees.","ordered");
ask("Inside a triangular sign","A triangle has angles ~52°~, ~x°~ and ~(2x+8)°~. Give x and the largest angle in degrees.","lnExpand",[3,1,20,2,0,90,1],[40,88],
  "Use 180° for the sum of all three interior angles.","The equation ~52+x+2x+8=180~ simplifies to ~3x=120~, so x is 40.","The third angle is 88°, greater than both 52° and 40°.","ordered");

section("Divide first or expand first?",reader,7,[40,42,43],"Decide which first step keeps the numbers small. Keep every term when expanding and compare the two methods.",
  ["Two routes to the same input","For ~4(2x-3)=28~, dividing by four gives ~2x-3=7~ and hence ~x=5~. Expanding gives ~8x-12=28~, so ~8x=40~ and again ~x=5~."]);
ask("Use the exact division","Solve ~6(2x+3)=90~. Give the value of the bracket and then x.","lnExpand",[6,2,3,1,0,90,1],[15,6],
  "Ninety divides exactly by the outer factor.","Division by six gives ~2x+3=15~.","Subtract three and halve 12 to get six.","ordered");
ask("Compare the expansion","For ~5(3x-7)=40~, expand first. Give the signed constant on the left and then the solution x.","lnExpand",[5,3,-7,1,0,40,1],[-35,5],
  "The five multiplies both terms, including the sign.","Expansion gives ~15x-35=40~, so ~15x=75~.","The solution is five. Dividing first would give ~3x-7=8~.","ordered");
ask("Remove a common multiplier","Solve ~6(2x+5)=3(3x+17)~ by dividing both sides by three. Give x and the original value of each side.","lnExpand",[6,2,5,3,3,17,1],[7,114],
  "Division by three leaves an outer factor of two on the left.","The reduced equation is ~4x+10=3x+17~, giving seven.","Check the original values with ~6(19)=3(38)=114~.","ordered");
ask("Brackets with a difference","For ~3(4x-2)=5(x+3)~, give the coefficient of x after subtracting ~5x~ from the expanded left side and then the solution.","lnExpand",[3,4,-2,5,1,3,1],[7,3],
  "Expansion keeps integer coefficients throughout.","The equation ~12x-6=5x+15~ becomes ~7x=21~.","Divide by seven for x equal to three. The original sides both equal 30.","ordered");

section("Clear fractions and compare cards",reader,7,[44,46,47,49],"Clear denominators on both sides. Compare solution sizes when a card changes and express a situation in words.",
  ["Both sides have a denominator","In ~\\frac{x+3}{2}=\\frac{2x+1}{3}~, multiply every term by six. Then ~3(x+3)=2(2x+1)~, so ~3x+9=4x+2~. Subtract ~3x+2~ and check that x equal to seven gives five on each side."]);
ask("One third of a sum","For ~\\frac{2x+7}{3}=9~, give the numerator and then the solution x.","lnClear",[2,7,3,0,9,1,1],[27,10],
  "Multiplication by three clears the fraction.","The numerator must be 27. Remove seven to get ~2x=20~.","Divide by two. Ten gives ~27\\div 3=9~.","ordered");
ask("An input split in two ways","One half of a number equals one third of the sum of that number and nine. Give the number and then the shared value.","lnClear",[1,0,2,1,9,3,1],[18,9],
  "The second numerator includes the extra nine.","Multiplying ~\\frac{x}{2}=\\frac{x+9}{3}~ by six gives ~3x=2x+18~.","So x equals 18. Both expressions give nine.","ordered");
ask("Two different denominators","For ~\\frac{3x-2}{4}=\\frac{x+6}{2}~, give x and the common value.","lnClear",[3,-2,4,1,6,2,1],[14,10],
  "Four clears both denominators.","The result ~3x-2=2(x+6)~ gives ~3x-2=2x+12~, so x is 14.","The fractions give ~40/4=20/2=10~.","ordered");
ask("Change just the multiplier","Two cards show ~2x+4=34~ and ~5x+4=34~. Give the solutions in card order. Explain why the second is smaller.","s7EquationPairs",[34,2,0],[15,6],
  "The total after removing four stays fixed.","Both products equal 30. The first has two shares and the second has five.","The shares are 15 and 6. More equal shares of a fixed positive total means less per share.","ordered");
ask("Three cards in a row","For ~3x+b=25~ choose b from 1, 4 or 7. Give the greatest possible solution x and the smallest. Explain the equal steps.","s7EquationPairs",[25,4,0],[8,6],
  "As b increases by three, the product must decrease by three.","The three products are 24, 21 and 18.","The solutions are 8, 7 and 6, decreasing by one each time.","ordered");
ask("A story for a balance","Plan A charges 11 credits plus 4 credits per visit. Plan B costs 9 per visit with a 1-credit fee. Give the number of visits for equal costs and the shared cost.","lnBalance",[4,11,9,1,1,1],[2,19],
  "Write each fee plus its variable cost.","The equation ~4x+11=9x+1~ reduces to ~10=5x~.","Two visits cost ~8+11=18+1=19~ credits.","ordered");

section("Exit · build, solve and check",reader,4,[50,51,52],"Justify the relationship, solve it and verify both requested values.");
ask("Exit · matching measures","Two equal sides measure ~6x+1~ and ~4x+18~ mm. Give x and the side length in mm.","s8MatchSides",[6,1,4,18,5,0],[8.5,52],
  "The extra two lots of x must make up 17.","Equality gives ~2x=17~, so x is 8.5.","Check ~6(8.5)+1=4(8.5)+18=52~.","ordered");
ask("Exit · a split turn","On a straight line one angle is 30° more than twice its neighbour. Give both angles in degrees, smaller first.","s8AnglePair",[35,2,30,0,0],[50,130],
  "The smaller angle appears three times in the total, plus the extra 30°.","The equation ~3x+30=180~ gives 50.","The other angle is 130°. The sum is 180° and the difference from double is 30°.","ordered");
ask("Exit · check both descriptions","One quarter of the sum of a number and 20 equals one half of the number. Give the number and the common value.","lnClear",[1,20,4,1,0,2,1],[20,10],
  "Multiply the equality by four.","The equation becomes ~x+20=2x~, so x is 20.","One quarter of 40 and one half of 20 both give ten.","ordered");

export const formEquationsDeck=assemble(lowerLessons[97],groups,cards,{model:"s8MatchSides",seed:[2,11,4,3,1,0]},{
  hook:"Two measured sides must fit, but their rules look different. Can you predict where their ends will line up?",
  objective:"Represent stories and geometrical conditions by equations. Solve with whole or fractional coefficients and the unknown on either or both sides.",
  success:"I can explain what x represents, choose a route through brackets or fractions, and test my answer against the original conditions.",
  codes:"8Ae.01 · 8Ae.06 · 8Ae.03",
  homework:"Design two different pricing rules that agree after four visits. Show the equality and change one fee so that the new solution is a fraction. Explain what that means for whole visits.",
  examples,notes:[
    ["Name the unknown","Give a unit and time reference. For two ages the gap stays fixed."],
    ["Find the equality","Match two descriptions of a length or cost, or write a known angle total."],
    ["Keep the balance","Apply the same operation to each side, including every term."],
    ["Choose a route","Divide away a common factor, expand a bracket or clear both denominators."],
    ["Interpret","Substitute into the original relationship and answer in the requested order and units."]
  ]
});
