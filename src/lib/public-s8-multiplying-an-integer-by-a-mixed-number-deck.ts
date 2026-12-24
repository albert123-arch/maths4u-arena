import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-fraction-calculations";

section("Multiply both parts",reader,8,[1,2,4,5],"Estimate first. Partition the mixed number into a whole part and a fractional part. Multiply both by the integer.",
  ["Collect six thirds","For ~6\\times2\\frac13~, the whole parts give 12. Six thirds make another 2. Add to get 14. Alternatively, ~6\\times\\frac73=2\\times7=14~."]);
ask("A lower estimate","Estimate ~7\\times3\\frac16~ by rounding the mixed number to the nearest whole before multiplying.","s8Partition",[7,3,1,6,0],21,
  "Which whole number is nearer to the mixed number?","One sixth is less than half, so round down to 3.","The estimate is ~7\\times3=21~. The exact result should be slightly larger.");
ask("An upper estimate","Round the mixed number first to estimate ~9\\times4\\frac78~.","s8Partition",[9,4,7,8,0],45,
  "Seven eighths is close to one.","The mixed number rounds up to 5.","The estimate is ~9\\times5=45~. Rounding up gives an upper estimate.");
ask("Eight halves","Calculate ~8\\times3\\frac12~ mentally.","s8Partition",[8,3,1,2,0],28,
  "Take the whole parts and then half of eight.","Eight threes make 24. Eight halves make 4.","The two contributions give ~24+4=28~.");
ask("Fifteen thirds","Find ~15\\times2\\frac23~. Which part of the calculation can be simplified first?","s8Partition",[15,2,2,3,0],40,
  "Find one third of 15 before doubling.","The whole parts give 30. Two thirds of 15 is ~2\\times5=10~.","Together they give 40. Cancelling 3 first in ~15\\times8/3~ gives the same answer.");
ask("A missing partial product","A student calculates ~12\\times5\\frac34~ as ~60+3/4~. Find the correct whole-number value.","s8Partition",[12,5,3,4,0],69,
  "The twelve copies include twelve fractional parts too.","The whole parts give 60. Twelve copies of three quarters make nine wholes.","The answer is ~60+9=69~. Only one copy of the fraction was included in the proposed answer.");

section("Compare two methods",reader,10,[6,8,9,10,11],"Partition a mixed number or convert it to one improper fraction. Check the two results agree.",
  ["Two routes to the same value","~5\\times3\\frac25=5\\times3+5\\times\\frac25=15+2=17~. Written as one fraction, ~5\\times17/5=17~. Here cancelling first saves a step."]);
const parts="give the contribution from the whole parts and then the contribution from the fractional parts.";
ask("Six groups of five","For ~6\\times5\\frac13~, "+parts,"s8Partition",[6,5,1,3,0],[30,2],
  "Find six copies of each part.","The whole parts give ~6\\times5=30~.","The six thirds make 2. Their combined product is 32.","ordered");
ask("Fourteen sevenths","For ~14\\times2\\frac57~, "+parts,"s8Partition",[14,2,5,7,0],[28,10],
  "Use ~14/7=2~.","The whole parts contribute ~14\\times2=28~.","The fractions contribute ~2\\times5=10~. The product is 38.","ordered");
ask("A fractional contribution","For ~5\\times4\\frac38~, "+parts+" Give the second as a fraction.","s8Partition",[5,4,3,8,0],[20,"15/8"],
  "A contribution can contain more than one whole.","The whole parts give ~5\\times4=20~.","The five fractional pieces total ~15/8=1\\frac78~. Altogether the product is ~21\\frac78~.","ordered");
ask("Use the improper form","Write ~3\\frac56~ as an improper fraction. Enter its numerator and then the product of the mixed number with 12.","s8Partition",[12,3,5,6,1],[23,46],
  "Each of the three whole units contains six sixths.","The mixed number is ~23/6~ because ~3\\times6+5=23~.","For ~12\\times23/6~, divide 12 by 6 first. The product is 46.","ordered");
ask("A strip of tiles","A rectangle is 8 units high and ~4\\frac14~ units wide. Split the width after 4 units. Give the area of the whole-width part and then the narrow part.","s8StripArea",[8,4,1,4,0],[32,2],
  "Both rectangles have height 8.","The wider part has area ~8\\times4=32~ square units.","The remaining quarter-width strip has area ~8\\times1/4=2~ square units. Their sum is 34.","ordered");
ask("From strips to area","Ten strips are each 1 cm high and ~2\\frac35~ cm wide. Give the combined area of the fractional-width parts, then the total area in square centimetres.","s8StripArea",[10,2,3,5,0],[6,26],
  "Stack the strips to make a height of 10 cm.","The fractional areas add to ~10\\times3/5=6~ square centimetres.","The whole-width area is 20. Adding six gives 26 square centimetres.","ordered");

const mixed="Give the whole part, numerator and denominator of the simplified mixed number.";
section("Keep the remaining fraction",reader,9,[12,14,16,18],"Cancel common factors before multiplying. Write a remaining fraction in its simplest form.",
  ["Keep the remainder","~6\\times2\\frac5{12}=6\\times29/12=29/2=14\\frac12~. Enter 14, 1 and 2 for its three parts."]);
ask("A factor of three","Calculate ~3\\times2\\frac56~. "+mixed,"s8Partition",[3,2,5,6,1],[8,1,2],
  "Cancel 3 against 6.","Use ~2\\frac56=17/6~. Three copies give ~17/2~.","Divide by two to get ~8\\frac12~.","ordered");
ask("Keep the sevenths","Calculate ~4\\times1\\frac37~. "+mixed,"s8Partition",[4,1,3,7,0],[5,5,7],
  "Multiply four wholes and four lots of three sevenths.","The fractional parts total ~12/7=1\\frac57~.","Adding the four wholes gives ~5\\frac57~.","ordered");
ask("A quarter remains","Find ~9\\times2\\frac14~. "+mixed,"s8Partition",[9,2,1,4,0],[20,1,4],
  "Collect four quarters at a time.","Nine quarters make two wholes and one quarter.","The other contribution is 18, giving ~20\\frac14~.","ordered");
ask("A half after cancellation","Find ~5\\times6\\frac7{10}~. "+mixed,"s8Partition",[5,6,7,10,1],[33,1,2],
  "Five copies of a tenth make half a unit.","Write the mixed number as ~67/10~ and multiply by 5.","Cancel 5 to obtain ~67/2=33\\frac12~.","ordered");
ask("Estimate against the exact amount","For ~7\\times4\\frac25~, give an estimate by rounding the mixed number to a whole first, then the exact result as a decimal.","s8Partition",[7,4,2,5,0],[28,30.8],
  "Two fifths is 0.4.","Rounding down to 4 gives an estimate of 28.","The fractional contribution is ~7\\times0.4=2.8~. The exact result is 30.8.","ordered");
ask("A garden strip","A strip is 5 m long and ~3\\frac34~ m wide. Find its area in square metres. "+mixed,"s8StripArea",[5,3,3,4,0],[18,3,4],
  "Add a width of three quarters to a width of three.","The two areas are 15 and ~15/4=3\\frac34~ square metres.","The complete area is ~18\\frac34~ square metres.","ordered");
ask("Unroll a mat","A mat is 6 m long and ~2\\frac58~ m wide. Enter the areas of the fractional part and of the whole mat as decimals in square metres.","s8StripArea",[6,2,5,8,1],[3.75,15.75],
  "First multiply the extra five eighths by 6.","The extra area is ~30/8=3.75~ square metres.","The main rectangle contributes 12 square metres, so the total is 15.75.","ordered");

section("Scale a quantity",reader,9,[19,21,22,24,27],"Identify what one copy represents. Keep the unit of the product clear.",
  ["Length or area?","Seven ropes of length ~2\\frac37~ m have total length 17 m. A rectangle with sides 7 m and ~2\\frac37~ m has area 17 square metres. The calculation agrees, but the units differ."]);
ask("Make a banner","A rectangular banner is 12 m long and ~1\\frac5{12}~ m high. Find its area in square metres.","s8StripArea",[12,1,5,12,0],17,
  "Treat the length as twelve one-metre sections.","Each section contributes one whole square metre and five twelfths more.","The area is ~12+12\\times5/12=17~ square metres.");
ask("Widen a path","A path is 16 m long. Its width increases from 2 m to ~2\\frac38~ m. Give the increase in area and the new area in square metres.","s8StripArea",[16,2,3,8,1],[6,38],
  "Use just the width increase for the extra area.","The new strip adds ~16\\times3/8=6~ square metres.","The original area was ~16\\times2=32~ square metres. The new area is 38.","ordered");
ask("Cover a display","A display measures 9 cm by ~5\\frac16~ cm. Give its area and the unused area of a 50 square centimetre sheet, assuming only area matters. Use decimals.","s8StripArea",[9,5,1,6,0],[46.5,3.5],
  "Find the display area before subtracting it from the sheet area.","The display requires ~45+9/6=46.5~ square centimetres.","The area difference is ~50-46.5=3.5~ square centimetres.","ordered");
ask("Fill twelve containers","Each container holds ~1\\frac5{12}~ litres. How many litres fill twelve containers?","s8Partition",[12,1,5,12,0],17,
  "How much do the twelve partial litres contribute?","Twelve whole litres are needed. The twelve fractions together give 5 litres.","The total is 17 litres. Volume stays in litres.");
ask("One batch or many?","A batch needs ~2\\frac35~ kg of clay. What mass in kilograms is needed for ten identical batches?","s8Partition",[10,2,3,5,1],26,
  "Find ten copies of three fifths.","Ten whole parts give 20 kg and ten lots of three fifths give 6 kg.","The total is 26 kg.");
ask("Hiking stages","Eight equal stages are each ~3\\frac5{12}~ km. Find the total distance in kilometres. "+mixed,"s8Partition",[8,3,5,12,1],[27,1,3],
  "Cancel a factor of four from 8 and 12.","The whole parts total 24 km. The fractional parts give ~40/12=10/3~ km.","Add ~3\\frac13~ to 24 to get ~27\\frac13~ km.","ordered");
ask("Seven bottles","Seven bottles each contain ~1\\frac38~ litres. Give the total number of litres. "+mixed,"s8Partition",[7,1,3,8,0],[9,5,8],
  "Each bottle holds eleven eighths of a litre.","Seven lots of eleven eighths make ~77/8~ litres.","Nine litres use 72 eighths. The result is ~9\\frac58~ litres.","ordered");
ask("A useful cancellation","Which multiplier from 5, 8 and 12 makes it especially quick to calculate ~2\\frac7{12}~ times an integer by cancelling the entire denominator?","s8Partition",[12,2,7,12,1],12,
  "The improper fraction is ~31/12~.","Only 12 among these three choices contains 12 as a factor.","With multiplier 12, the result is exactly 31.");
ask("Choose a smaller calculation","To find ~18\\times1\\frac56~, one pupil uses ~18\\times11/6~. What integer should replace 18 after cancelling the 6?","s8Partition",[18,1,5,6,1],3,
  "Reduce the multiplier before multiplying by 11.","~18/6=3~.","The new multiplier is 3. Now ~3\\times11=33~.");

section("Compare strategies",reader,6,[28,29,31],"Use a nearby whole, a partition or an improper fraction. Explain which operations your method saves.",
  ["Work down from a whole","~8\\times4\\frac78=8\\times5-8\\times\\frac18=40-1=39~. The missing eighth makes a particularly small correction."]);
ask("Ten copies just below four","For ~10\\times3\\frac9{10}~, give the product using 4 instead, then the exact answer.","s8Partition",[10,3,9,10,0],[40,39],
  "Each copy is one tenth below 4.","Ten fours give 40.","Remove ten tenths, exactly 1. The product is 39.","ordered");
ask("A small correction","Find ~14\\times5\\frac67~ using six as a starting point. Enter the amount to subtract from ~14\\times6~ and then the exact answer.","s8Partition",[14,5,6,7,0],[2,82],
  "Each copy is one seventh short of six.","Fourteen sevenths make a correction of 2.","The exact result is ~84-2=82~.","ordered");
ask("Choose a sensible bound","The number ~4\\frac29~ lies between two consecutive integers. Multiply the lower and upper integers by 11 and give the two resulting bounds in order.","s8Partition",[11,4,2,9,0],[44,55],
  "Choose the integers on either side of the mixed number.","The lower product is ~11\\times4=44~.","The upper product is ~11\\times5=55~. The exact product lies strictly between these.","ordered");
ask("Test an estimate","A pupil estimates ~8\\times6\\frac7{16}~ by rounding the mixed number to 6. Give the estimate and then the exact difference between the estimate and the product.","s8Partition",[8,6,7,16,0],[48,3.5],
  "The discarded fractional part appears eight times.","The estimate is ~8\\times6=48~.","The difference is ~8\\times7/16=7/2=3.5~. The exact result is 51.5.","ordered");

section("When is the product whole?",reader,9,[32,34,36,37,38],"Predict the first positive whole-number multiplier. Reduce the fractional part before looking for a pattern.",
  ["A hidden smaller step","For ~2\\frac6{10}=2\\frac35~, the first positive multiplier giving an integer is 5. The product is 13. Every positive multiple of five works because the 5 in the reduced denominator cancels."]);
const hit="Give the smallest positive integer multiplier that makes the product a whole number, then the product it gives.";
ask("Thirds","Start with ~4\\frac23~. "+hit,"s8WholeHit",[1,4,2,3,0],[3,14],
  "Only the fractional part can prevent a whole result.","Three copies of two thirds give 2. One and two copies still have a fractional part.","The first multiplier is 3 and the product is ~12+2=14~.","ordered");
ask("Eighths in disguise","Start with ~3\\frac68~. "+hit,"s8WholeHit",[1,3,6,8,0],[4,15],
  "Cancel a factor of two before deciding.","The fractional part is three quarters. Four copies are needed to make the first positive integer product.","~4\\times3+4\\times3/4=12+3=15~.","ordered");
ask("Reduce twelfths","Start with ~1\\frac8{12}~. "+hit,"s8WholeHit",[1,1,8,12,0],[3,5],
  "Eight twelfths is equivalent to two thirds.","The mixed number becomes ~5/3~. Its numerator has no factor of 3.","The multiplier must therefore contain 3. The first is 3 and the result is 5.","ordered");
ask("Coprime parts","Start with ~2\\frac7{15}~. "+hit,"s8WholeHit",[1,2,7,15,0],[15,37],
  "Seven and fifteen have no common factor above 1.","To make ~7n/15~ an integer, n must supply every factor of 15.","The first n is 15. It gives ~15\\times2+7=37~.","ordered");
ask("What changes the interval?","Compare ~2\\frac35~ and ~8\\frac35~. Does changing only the whole part change the first positive integer multiplier giving a whole product?","s8WholeHit",[1,2,3,5,1],"No",
  "The whole parts already give integers for any integer multiplier.","Only the three fifths can leave a fractional part.","Both first work at 5. The products differ, but the multiplier is unchanged.",["Yes","No"]);
ask("Two consecutive hits","For ~3\\frac9{12}~, give the first two positive multipliers that produce whole-number answers in increasing order.","s8WholeHit",[1,3,9,12,0],[4,8],
  "Simplify the fractional part.","Nine twelfths is three quarters, so the multiplier must be a multiple of four.","The first two positive possibilities are 4 and 8. Their products are 15 and 30.","ordered");
ask("Count the whole results","For the multipliers 1 through 24 inclusive, how many give a whole number when multiplying ~1\\frac56~?","s8WholeHit",[1,1,5,6,0],4,
  "The fraction is already in lowest terms.","Only multiples of six clear the denominator.","The four choices are 6, 12, 18 and 24.");

section("Check a design",reader,5,[39,42,43],"Check a proposed total and work backwards from a whole product.",
  ["Equal areas","A 6 by ~2\\frac12~ rectangle has area 15 square units. A 5 by 3 rectangle also has area 15. Different side lengths can give the same area."]);
ask("Compare two rectangles","A rectangle has dimensions 8 m by ~2\\frac58~ m. Another is 6 m by ~3\\frac14~ m. Give their areas in order as decimals or integers in square metres.","s8StripArea",[8,2,5,8,1],[21,19.5],
  "Change the model’s four measurements for the second rectangle.","The first area is ~16+5=21~ square metres.","The second area is ~18+6/4=19.5~ square metres.","ordered");
ask("Double the height","A rectangle is 4 m high and ~2\\frac38~ m wide. Enter the original area and then the area after doubling only the height, in square metres.","s8StripArea",[4,2,3,8,0],[9.5,19],
  "Use the same width throughout.","The initial area is ~8+12/8=9.5~ square metres.","Doubling only the height doubles the area to 19 square metres.","ordered");
ask("Recover a numerator","The equation ~8\\times(3+n/8)=29~ is true. Find n.","s8Partition",[8,3,1,8,0],5,
  "The whole parts already account for 24.","Subtract 24 from 29. The missing fractional contribution is 5.","Eight copies of ~n/8~ make n, so ~n=5~. Test that setting.");
ask("Correct a faulty method","For ~6\\times3\\frac12~ a learner gives ~18\\frac12~. How much must be added to this answer to obtain the true product? Give a decimal.","s8Partition",[6,3,1,2,0],2.5,
  "Count how many half-units were missed.","The six halves should contribute 3, giving a product of 21.","The proposed answer includes only one half. The missing five halves total 2.5.");
ask("A common multiplier","Find the smallest positive integer that gives whole products with both ~2\\frac14~ and ~1\\frac16~.","s8WholeHit",[1,2,1,4,1],12,
  "Compare the multipliers for quarters and sixths.","The first number needs a multiple of 4. The second needs a multiple of 6.","The first shared multiple is 12. Check the products 27 and 14.");

section("Exit · explain the shortcut",reader,4,[44,45,46],"Partition, simplify and explain how to predict a whole result.");
ask("Exit · mental product","Calculate ~18\\times2\\frac49~.","s8Partition",[18,2,4,9,0],44,
  "Divide 18 by 9 first.","The fractional contribution is ~2\\times4=8~.","Add it to the 36 from the whole parts to get 44.");
ask("Exit · keep the fraction","Calculate ~3\\times4\\frac58~. "+mixed,"s8Partition",[3,4,5,8,0],[13,7,8],
  "Three lots of five eighths give fifteen eighths.","The whole parts give 12 and the fractional parts give ~1\\frac78~.","The product is ~13\\frac78~.","ordered");
ask("Exit · first multiplier","What is the least positive integer multiplier that turns ~6\\frac6{15}~ into a whole number?","s8WholeHit",[1,6,6,15,0],5,
  "Simplify before looking at possible multipliers.","Six fifteenths reduces to two fifths.","A multiplier of 5 gives ~30+2=32~. No smaller positive integer cancels the denominator.");

export const scaleMixedDeck=assemble(lowerLessons[120],groups,cards,{model:"s8Partition",seed:[6,2,2,3,0]},{
  hook:"Six identical strips each contain two full units and two thirds. Can the extra pieces make complete units without any waste?",
  objective:"Estimate and multiply an integer by a mixed number using partitioning, cancellation and area models. Predict whole-number products.",
  success:"I can compare two methods, justify a useful simplification and check whether my product fits an estimate and the units.",
  codes:"8Nf.03",
  homework:"Choose three mixed numbers with different fractional parts. Find each first whole product, then estimate and calculate seven copies by two methods. Explain which method you would use again and why.",
  examples,notes:[
    ["Estimate","Round the mixed number and multiply. Check whether rounding raised or lowered the total."],
    ["Partition","Multiply the whole part and the fractional part by the same integer, then add."],
    ["Improper fraction","Multiply the whole part by the denominator and add the numerator. Keep the denominator."],
    ["Whole products","In lowest terms the fractional denominator gives the smallest positive multiplier that clears the fraction."],
    ["Units","Counting lengths gives a length. Multiplying lengths to find area gives square units."]
  ]
});
