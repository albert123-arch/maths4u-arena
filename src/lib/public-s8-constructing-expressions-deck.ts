import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-expressions";

section("Read the symbols",reader,8,[1,3,6,9,12],"Identify the operation represented by a letter next to a number. Recover an input when the output is known.",
  ["A variable or an unknown?","In ~4n+7~, the input can vary. In ~4n+7=31~, it must make the statement true. Subtract seven and divide by four to get ~n=6~."]);
ask("Add a fixed amount","A box holds ~x~ counters. Another 17 are added. Write the new total in terms of ~x~.","s8Route",[5,1,17,1,0,0],"x+17",
  "The original number can change.","Start with the unknown number of counters.","Adding seventeen gives ~x+17~.","expression");
ask("Repeat a length","A strip is ~s~ cm long. Write an expression in ~s~ for the length in cm of nine such strips laid end to end.","s8Route",[4,9,0,1,0,0],"9s",
  "Use x on the model to stand for the length s.","There are nine equal lengths.","Multiplying the length by nine gives ~9s~.","expression");
ask("Three parts of a rule","For ~5x-8~ with ~x=6~, give the coefficient of ~x~, the constant term with its sign and the final value.","s8Route",[6,5,-8,1,0,0],[5,-8,22],
  "A constant stays fixed as x changes.","The multiplier is five and the signed constant is −8.","The value is ~5\\times6-8=22~.","ordered");
ask("Put like terms together","A track uses ~7x~ metres of red rope and ~4x~ metres of blue rope. Write the total length in metres as one term.","s7Lengths",[3,7,0,4,0],"11x",
  "Add the two lengths in the model. Both use a common piece length.","Both lengths are multiples of x.","Adding the coefficients gives ~11x~.","collected");
ask("One fixed part","Simplify ~8p+6-3p~ by collecting like terms.","s8Route",[4,5,6,1,0,0],"5p+6",
  "Collect the terms containing p.","Eight copies minus three copies leave five.","The six stays separate. The expression is ~5p+6~.","collected");
ask("Check an expansion","Expand ~3(2x+5)~ and give the result with like terms collected.","s7Boxes",[3,2,5,0],"6x+15",
  "Multiply each term inside the bracket.","Three lots of ~2x~ make ~6x~.","Three lots of five make 15. The result is ~6x+15~.","collected");
ask("Account for the subtraction","Expand ~4(3x-2)~ and give the result in collected form.","s7Boxes",[4,3,-2,0],"12x-8",
  "The second term is negative.","Four times three copies gives twelve copies of x.","Four times −2 gives −8, so the result is ~12x-8~.","collected");
const balances=[[3,5,26],[4,-7,29],[6,8,-4],[5,-4,-19]];
for(const [a,b,target] of balances){
  const k=(target-b)/a;
  ask("Work back from "+target,"For ~"+a+"x"+(b>0?"+":"")+b+"="+target+"~, give the value of ~"+a+"x~ and then the value of ~x~.",
    "lnBalance",[a,b,0,target,1,1],[target-b,k],"Undo the constant term before dividing.",
    (b<0?"Add "+(-b):"Subtract "+b)+" on both sides, leaving ~"+a+"x="+(target-b)+"~.",
    "Divide by "+a+" to obtain ~x="+k+"~. Substitute to check the original equality.","ordered");
}
ask("A limit on a length","A ribbon of length ~x~ cm is extended by 6 cm. The new length may be at most 19 cm. Which condition must the original positive length meet?","lnBalance",[1,6,0,19,13,1],"x ≤ 13",
  "Equality is allowed for a length of exactly 19 cm.","Subtract six from both sides of ~x+6\\leq19~.","Lengths up to and including 13 cm work.",["x < 13","x ≤ 13","x ≥ 13"]);

section("What does the letter do?",reader,7,[13,15,17,19,20],"Distinguish an expression from a formula and from an equation. State what each letter represents.",
  ["Cost of a visit","For ~p~ players at 6 credits each and a 10-credit booking fee, the expression ~6p+10~ gives the total. The formula ~C=6p+10~ names the output. The equation ~6p+10=40~ specifies a total and fixes the number of players."]);
ask("Name the subject","The formula ~T=4b+3~ gives the total charge T for b books. Which letter is the subject of this formula?","s8Route",[5,4,3,1,0,0],"T",
  "Look for the quantity isolated on one side.","The number of books can vary.","The rule gives T directly. T is the subject.",["T","b","Neither letter"]);
ask("Two input values","A rule is ~R=3n+8~. Give the outputs for ~n=2~ and ~n=7~.","s8Route",[2,3,8,1,0,0],[14,29],
  "Use the same rule for both inputs.","For two, three lots of two plus eight gives 14.","For seven, three lots of seven plus eight gives 29.","ordered");
ask("Explain the difference","In which statement is a particular value of ~n~ required?","lnBalance",[4,1,0,21,2,1],"4n + 1 = 21",
  "Look for a specified output.","A bare expression has no specified result and a rule can accept many inputs.","Only ~4n+1=21~ fixes the value of n, which must be five.",["4n + 1","P = 4n + 1","4n + 1 = 21"]);
ask("A delivery price","A delivery costs 12 credits plus 4 credits per kilometre. Write the cost of ~k~ kilometres.","s8Route",[5,4,12,1,0,0],"4k+12",
  "The fixed amount is paid once.","The variable part is four times the distance.","Adding the fixed amount gives ~4k+12~.","expression");
ask("A smaller score","Nila scores ~p~ points. Ben scores 9 fewer points than Nila. Write Ben's score.","s8Route",[15,1,-9,1,0,0],"p-9",
  "Start with Nila's score.","Ben has nine fewer.","His score is ~p-9~.","expression");
ask("Keep the change","You spend ~x~ credits from a 40-credit voucher. Write the remaining balance.","s8Route",[13,1,40,1,3,0],"40-x",
  "Which amount was there at the beginning?","Begin with 40 and remove the spending.","The remaining balance is ~40-x~.","expression");
ask("Infer the number of tickets","A total cost follows ~C=8n+6~. When the total is 62, give the cost excluding the fixed fee and the number of tickets n.","lnBalance",[8,6,0,62,4,1],[56,7],
  "The six is paid only once.","The tickets alone cost ~62-6=56~.","Each costs eight, so seven tickets were bought.","ordered");
ask("Recognise an expression","Which choice is an algebraic expression with no equality or comparison?","s8Route",[5,2,9,1,0,0],"2x + 9",
  "An expression represents a value.","An equation equates two values. An inequality compares them.","Only ~2x+9~ stands alone.",["2x + 9 = 19","2x + 9","2x + 9 < 19"]);

section("Put operations in order",reader,10,[21,23,25,26,28,30],"Name the last operation, then use brackets to hold together the quantity it acts on.",
  ["Tripling a new amount","Adding five to x and tripling the result gives ~3(x+5)~. Tripling x before adding five gives ~3x+5~. For ~x=2~ these give 21 and 11, so the wording matters."]);
ask("Triple the difference","Start from ~x~, subtract seven, then triple the result. Write the expression.","s8Route",[11,3,-7,1,1,0],"3(x-7)",
  "Form the difference first.","The amount to be tripled is ~x-7~.","Three copies of it give ~3(x-7)~.","expression");
ask("Subtract after tripling","Start from ~x~, triple it and then subtract seven. Write the expression.","s8Route",[11,3,-7,1,0,0],"3x-7",
  "Decide whether seven is part of the multiplication.","Only x is tripled.","Removing seven leaves ~3x-7~.","expression");
ask("From a fixed total","Multiply ~x~ by five. Subtract the result from 32. Write the expression.","s8Route",[4,5,32,1,3,0],"32-5x",
  "The word from identifies the starting total.","The amount removed is ~5x~.","The difference is ~32-5x~.","expression");
ask("Scale a sum","A crate contains ~n~ books plus 3 folders. Write the total number of items in eight identical crates.","s8Route",[6,8,3,1,1,0],"8(n+3)",
  "Count one crate first.","One crate has ~n+3~ items.","Eight crates contain ~8(n+3)~ items.","expression");
ask("Try the same input","For ~x=11~, give the values of ~3(x-7)~ and ~3x-7~ in order.","s8Route",[11,3,-7,1,1,0],[12,26],
  "Change the order to compare two results.","The first rule triples four to obtain twelve.","The second rule gives 33 minus seven, which is 26.","ordered");
ask("A half after adding","Increase ~y~ by 12, then halve the result. Write the expression.","s8Route",[6,1,12,2,0,0],"(y+12)/2",
  "The full sum is halved.","The new amount is ~y+12~.","Divide it by two to obtain ~(y+12)/2~.","expression");
ask("Add after halving","Write an expression for twelve more than half of ~y~.","s8Route",[6,1,12,2,2,0],"y/2+12",
  "Which part is halved?","Half of y is ~y/2~.","Add twelve to get ~y/2+12~.","expression");
ask("One quarter of a difference","Write an expression for one quarter of the amount left after removing 9 from ~m~.","s8Route",[21,1,-9,4,0,0],"(m-9)/4",
  "Start by finding what remains.","Removing nine leaves ~m-9~.","The required share is ~(m-9)/4~.","expression");
ask("Three steps in sequence","Double ~t~, add 5 and divide the result by 3. Write the expression.","s8Route",[8,2,5,3,0,0],"(2t+5)/3",
  "The last step acts on a sum.","The first two instructions give ~2t+5~.","Divide the whole sum by three for ~(2t+5)/3~.","expression");
ask("Compare two halves","When ~y=6~, find half of ~y+12~ and twelve more than half of ~y~, in order.","s8Route",[6,1,12,2,2,0],[9,15],
  "Begin with the first operation in each description.","Half of eighteen is nine.","Half of six plus twelve is fifteen.","ordered");

section("Translate in both directions",reader,9,[31,34,37,38,41,43],"Trace intermediate quantities, read a rule aloud and choose a value that distinguishes two competing rules.",
  ["Locate the last step","In ~(5x-2)/3~ the final operation is division by three. Start by multiplying x by five, subtract two and only then divide. With input four the intermediate amount is 18 and the output is six."]);
const paths=[[4,3,8,5],[-2,6,4,2],[8,5,-4,3],[7,2,10,4],[-5,4,-4,6],[9,3,3,5]];
for(const [x,a,b,d] of paths){
  const value=a*x+b;
  ask("Trace from "+x,"For ~x="+x+"~, give the numerator and final value of ~\\frac{"+a+"x"+(b>0?"+":"")+b+"}{"+d+"}~.",
    "s8Route",[x,a,b,d,0,0],[value,value/d],"The bar groups everything in the numerator.",
    "The product is "+a*x+". Including the signed constant gives "+value+".",
    "Divide "+value+" by "+d+" to get "+value/d+".","ordered");
}
ask("Read a fraction aloud","Which instruction always produces ~(x+8)/5~?","s8Route",[12,1,8,5,0,0],"Add eight, then divide the result by five",
  "Identify what the bar covers.","Both terms in the sum are divided by five.","Add eight first, then share the whole result equally among five.",["Add eight fifths to x","Divide x by five, then add eight","Add eight, then divide the result by five"]);
ask("A tempting match","At ~x=0~, the rules ~x+6~ and ~4x+6~ agree. Calculate their two outputs at ~x=3~ in order.","lnBalance",[1,6,4,6,3,1],[9,18],
  "Test an input where the multiplier matters.","The first gives nine.","The second gives eighteen. One matching input did not prove equivalence.","ordered");
ask("Rain tank","A tank starts with 48 litres. Each of ~h~ hours uses 3 litres. Write the remaining amount in litres.","s8Route",[6,3,48,1,3,0],"48-3h",
  "Find the total removed.","Three litres each hour gives ~3h~ litres used.","The remaining amount is ~48-3h~.","expression");
ask("A row of trays","Each tray fits ~t~ seedlings. Two spaces in each of seven trays are left empty. Write the total number planted.","s8Route",[10,7,-2,1,1,0],"7(t-2)",
  "Remove two from each tray.","One tray holds ~t-2~ seedlings.","All seven hold ~7(t-2)~ seedlings.","expression");
ask("A different row","Seven trays each fit ~t~ seedlings. Only two spaces in the entire row are left empty. Write the total planted.","s8Route",[10,7,-2,1,0,0],"7t-2",
  "Count all spaces before removing any.","The row has ~7t~ spaces.","Only two are empty, leaving ~7t-2~ seedlings.","expression");
ask("Sharing an order","A shop packs ~n~ sets of 6 pens and 12 loose pens. Four classes divide all the pens equally. Give one class's share.","s8Route",[8,6,12,4,0,0],"(6n+12)/4",
  "All the pens belong in one total.","There are ~6n+12~ pens.","One quarter of the total is ~(6n+12)/4~.","expression");
ask("Two readings of a tray","Each tray fits 10 seedlings. Give the totals when seven trays each have two empty spaces, then when the seven trays have two empty spaces altogether.","s8Route",[10,7,-2,1,1,0],[56,68],
  "Decide whether to remove two seven times or once.","Seven groups of eight give 56.","Seventy places minus two leaves 68.","ordered");

section("Fractions of a quantity",reader,10,[44,46,48,52,54,56,57],"Recognise equivalent forms by splitting or recombining a fraction. Use a scaled diagram to test a length relationship.",
  ["Which terms are divided?","~(4x+15)/5=4x/5+3~. Both terms of the numerator are divided by five. To check, multiply the expression back by five."]);
ask("Select an equivalent form","Which expression always has the same value as ~(3x+20)/4~?","s8Route",[8,3,20,4,0,0],"3x/4 + 5",
  "Divide 20 by four as well.","The variable term becomes three quarters of x.","The fixed part becomes five, so the expression is ~3x/4+5~.",["3x + 5","3x/4 + 20","3x/4 + 5"]);
ask("Check a proposed rewrite","At ~x=8~, find ~(3x+20)/4~ and ~3x+5~ in order.","s8Route",[8,3,20,4,0,0],[11,29],
  "The first division acts on the complete sum.","The first answer is 44 divided by four, or eleven.","The second is 24 plus five, or 29. The expressions are different.","ordered");
ask("Keep the fraction intact","For ~p=12~, give ~5p/6~ and ~5p/6+7~ in that order.","s8Route",[12,5,7,6,2,0],[10,17],
  "Complete the fractional part first.","Sixty divided by six gives ten.","Adding seven gives seventeen.","ordered");
ask("Part left over","A project uses two fifths of a rope of length ~r~ metres. Write the remaining length in metres.","s8Route",[15,3,0,5,0,0],"3r/5",
  "What fraction of the whole has not been used?","Five fifths minus two fifths leaves three fifths.","The remaining length is ~3r/5~.","expression");
ask("Three equal shares","One group receives one third of ~n~ points and then 4 bonus points. Write its score.","s8Route",[12,1,4,3,2,0],"n/3+4",
  "The bonus belongs to this group.","Take one third of the points.","The result after the bonus is ~n/3+4~.","expression");
ask("A bonus before sharing","Four bonus points are added to ~n~ points before three groups share everything. Give each group's score.","s8Route",[8,1,4,3,0,0],"(n+4)/3",
  "Now the bonus is shared too.","The full score is ~n+4~.","Divide the entire amount by three.","expression");
ask("Discounted ticket","An adult ticket costs ~a~ credits. A child pays three quarters of that price plus one credit for a printed ticket. Give the child's cost.","s8Route",[12,3,1,4,2,0],"3a/4+1",
  "The printing fee is paid in full.","Three quarters of the adult price is ~3a/4~.","The full price is ~3a/4+1~.","expression");
ask("Cut first","A board is ~b~ cm long. A 6 cm piece is removed and two thirds of what remains is painted. Give the painted length in cm.","s8Route",[21,2,-6,3,1,0],"2(b-6)/3",
  "Which quantity is multiplied by two thirds?","After cutting there are ~b-6~ cm left.","The painted part measures ~2(b-6)/3~ cm.","expression");
ask("Translate a fixed deduction","Which phrase gives ~3x/5-2~?","s8Route",[15,3,-2,5,2,0],"Two less than three fifths of x",
  "Read the final subtraction.","Three fifths of x is the starting quantity.","Subtract two after calculating the fraction.",["Three fifths of two less than x","Two less than three fifths of x","Subtract three fifths of x from two"]);
ask("The same for all inputs","Which rule equals ~2(x+6)/3~ for every x?","s8Route",[9,2,6,3,1,0],"2x/3 + 4",
  "Distribute two and then divide.","The constant becomes twelve divided by three.","The result is ~2x/3+4~.",["2x/3 + 6","2x + 4","2x/3 + 4"]);
ask("A counterexample","Which input shows that ~x/2+4~ and ~(x+4)/2~ differ?","s8Route",[0,1,4,2,0,0],"Both 0 and 8",
  "Test both suggested inputs.","At zero the results are four and two. At eight they are eight and six.","Both inputs show the difference.",["Only 0","Only 8","Both 0 and 8"]);
ask("A useful unit","A cable of length ~c~ metres is cut into five equal pieces. Which expression gives the length of three pieces in metres?","s8Route",[20,3,0,5,0,0],"3c/5",
  "One piece has one fifth of the length.","Multiply that length by three.","The required length is ~3c/5~.",["5c/3","3c/5","c/15"]);
ask("A scaled frame","A rectangle has width ~w~ cm. Its height is three quarters of its width. Write its perimeter in cm in terms of ~w~.","s8Frame",[12,3,4,0,0],"7w/2",
  "Include two widths and two heights.","The height is ~3w/4~.","The perimeter is ~2w+2(3w/4)=7w/2~.","expression");
ask("Cover the frame","A rectangle has width ~w~ cm and height ~3w/4~ cm. Give its area in square centimetres in terms of w.","s8Frame",[8,3,4,0,0],"3w^2/4",
  "Multiply adjacent side lengths.","The product is ~w\\times3w/4~.","This is ~3w^2/4~ square centimetres.","expression");
ask("Watch the units","The height of a rectangle is ~w/3+2~ cm. Its width is ~w~ cm. What does ~w(w/3+2)~ describe?","s8Frame",[9,1,3,2,0],"Area in square centimetres",
  "The expression multiplies two lengths.","Width times height gives area.","The unit is square centimetres.",["Area in square centimetres","Perimeter in centimetres","Height in centimetres"]);
ask("An extra strip","A sign has width ~w~ cm. Its height is half the width plus 3 cm. Write the perimeter in cm.","s8Frame",[10,1,2,3,0],"3w+6",
  "There are two copies of the extra three centimetres.","The perimeter is ~2w+2(w/2+3)~.","This simplifies to ~3w+6~.","expression");

section("Choose what is fixed",reader,11,[60,62,64,66,68,70,71],"Decide which charges repeat, state the units and test the rule with an order that has a different size.",
  ["One charge per order","Four maps at x credits and two badges at y credits make ~4x+2y~. One delivery charge of three credits gives ~4x+2y+3~. Charging three on every item instead adds eighteen credits."]);
ask("Two lengths of wire","Wire A measures ~4x+7~ cm and wire B measures ~2x+3~ cm, where ~x>0~. Write how much longer A is than B, in cm.","s7Lengths",[3,4,7,2,3],"2x+4",
  "Subtract the whole expression for B.","The variable difference is ~4x-2x~. The fixed difference is seven minus three.","Together these give ~2x+4~.","expression");
ask("An art order","One pen costs ~x~ credits and one sketchbook costs ~y~ credits. Write the price of six pens and three sketchbooks with no fee.","s8Costs",[2,7,6,3,0,0],"6x+3y",
  "Keep the prices separate.","Six pens cost ~6x~. Three sketchbooks cost ~3y~.","The total is ~6x+3y~.","expression");
ask("One collection fee","Eight prints at ~x~ credits each and two frames at ~y~ credits each attract one fee of 5 credits for the entire order. Give the total cost.","s8Costs",[3,11,8,2,5,0],"8x+2y+5",
  "The fee is independent of the item count.","The goods cost ~8x+2y~ credits.","Add five once for the total ~8x+2y+5~.","expression");
ask("An individual sleeve","Each of five cards costs ~x~ credits. A sleeve costing 2 credits is added to each card. Give the total cost.","s8Costs",[4,1,5,0,2,1],"5(x+2)",
  "Count the sleeves as well as the cards.","One protected card costs ~x+2~.","Five protected cards cost ~5(x+2)~ credits.","expression");
ask("Consecutive stops","A tram travels ~s~ km to the first station. The second leg is 6 km longer than the first. The last leg is half the first. Give the total distance in km.","s8Route",[10,5,6,2,2,0],"5s/2+6",
  "Use the first leg as the reference for both comparisons.","The sum is ~s+(s+6)+s/2~.","Combining the distances gives ~5s/2+6~ km.","expression");
ask("A fixed number left","There are ~p~ pencils in each of four boxes. Thirteen pencils are used. Write the number left.","s8Route",[8,4,-13,1,0,0],"4p-13",
  "The thirteen are removed from the total.","The four boxes start with ~4p~ pencils.","There are ~4p-13~ pencils left.","expression");
ask("Try the order","Two notebooks cost 7 credits each and three rulers cost 4 credits each. A single charge of 3 credits applies. Give the cost of the goods, then the total with the charge.","s8Costs",[7,4,2,3,3,0],[26,29],
  "Find the cost of each row.","The goods cost ~14+12=26~ credits.","One charge makes the total 29 credits.","ordered");
ask("Change the fee","Five items cost 6 credits each. A fee is 2 credits. Give the total if the fee applies once, then if it applies to each item.","s8Costs",[6,1,5,0,2,0],[32,40],
  "Compare one fee with five fees.","The items cost 30 credits. Adding two once gives 32.","Five fees add ten, giving 40.","ordered");
ask("The two dimensions","A rectangle has width 16 cm and height three quarters of its width plus 2 cm. Give the height and perimeter in cm.","s8Frame",[16,3,4,2,0],[14,60],
  "Use the width to calculate the height.","Three quarters of sixteen is twelve, and two more makes fourteen.","The perimeter is ~2(16+14)=60~ cm.","ordered");
ask("Test the scale","A panel has width 8 cm and height half its width. Give the original area and the area after doubling both dimensions, in square centimetres.","s8Frame",[8,1,2,0,0],[32,128],
  "Double the width in the model. The height follows the same rule.","The first area is ~8\\times4=32~.","The new area is ~16\\times8=128~. Both dimensions doubled, so area quadrupled.","ordered");
ask("Check a price list","You pay ~3(x+2)+4y~ credits. Three items have price x and four items have price y. What does the 2 represent?","s8Costs",[5,3,3,4,2,2],"An extra two credits on each x item",
  "Expand the bracket.","The total becomes ~3x+6+4y~.","Three extras of two credits have been added to the three x items.",["A single two-credit fee","An extra two credits on each x item","Two extra y items"]);
ask("Choose a matching story","Which story gives ~60-4n~ for the amount left?","s8Route",[7,4,60,1,3,0],"Start with 60 and spend four per visit for n visits",
  "Read the minus sign and the product separately.","The starting quantity is sixty and the amount spent is four times n.","Four per visit for n visits removes exactly that amount.",["Spend sixty from four times n","Start with 60 and spend four per visit for n visits","Start with 60 and spend four just once"]);

section("Exit · make the structure clear",reader,5,[72,73,74],"Write a bracketed expression, a scaled length and a price rule.");
ask("Exit · which amount is shared?","Add 7 to ~x~, multiply the result by 3 and share the new total equally among four people. Give one share.","s8Route",[5,3,7,4,1,0],"3(x+7)/4",
  "Keep the sum together.","Three copies of the sum make ~3(x+7)~.","Dividing by four gives ~3(x+7)/4~.","expression");
ask("Exit · border length","A rectangle has width ~w~ and height one fifth of ~w~. Write the perimeter.","s8Frame",[10,1,5,0,0],"12w/5",
  "There are two of each dimension.","The perimeter is ~2w+2w/5~.","Convert to fifths for ~12w/5~.","expression");
ask("Exit · a single charge","One parcel holds 2 items priced ~x~ each and 7 priced ~y~ each. Shipping costs 9 once. Write the total price.","s8Costs",[3,2,2,7,9,0],"2x+7y+9",
  "Keep the two prices distinct.","The goods cost ~2x+7y~.","Add nine once to obtain ~2x+7y+9~.","expression");

export const buildExpressionsDeck=assemble(lowerLessons[93],groups,cards,{model:"s8Route",seed:[6,3,4,2,1,0]},{
  hook:"Does five more than triple a number give the same result as tripling a number after adding five? Use a trial value, then explain the difference.",
  objective:"Interpret the role of a letter and translate between words and expressions, including brackets and fractional coefficients.",
  success:"I can explain which terms a multiplier or fraction acts on and check a formula against its context.",
  codes:"8Ae.01 · 8Ae.02 · 8Ae.04",
  homework:"Invent a price list for two types of item. Model three orders using the same two letters. Compare one fixed fee with a charge on every item. Write a story for each rule and test it with prices of your choice.",
  examples,notes:[
    ["Letters","A variable can take different values. An unknown must satisfy a given condition. A subject is isolated in a formula."],
    ["Fixed part","A constant can represent a starting amount or a one-off charge."],
    ["Brackets","Keep a sum or difference together when the next operation applies to all of it."],
    ["Fraction bar","Everything above the bar is divided by the denominator."],
    ["Testing","Different outputs for one input disprove an identity. Use arithmetic laws to show why expressions always agree."],
    ["Dimensions","Add sides for a perimeter. Multiply lengths for an area and use square units."]
  ]
});
