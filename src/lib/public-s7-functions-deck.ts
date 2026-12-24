import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-functions",grid="lower-0862-s7-straight-line-graphs",rates="lower-0862-s7-rate-graphs";

section("Ordered pairs",grid,5,[1,3],"Read across first. Predict which coordinate stays fixed along a horizontal or vertical line.",
  ["Getting to a point","To reach ~(-4,2)~, move four units left from the origin, then two units up. All points directly above or below it share the coordinate ~x=-4~."]);
ask("A landing point","From the origin move three units left and four up. Give the two coordinates of the landing point in order.","s7TracePoint",[-3,4,0],[-3,4],
  "Left is a negative horizontal move.","The first move sets ~x=-3~.","The second sets ~y=4~, giving ~(-3,4)~.","ordered");
ask("Across the axis","Point P is ~(5,-2)~. Move seven units left while staying on the same horizontal line. Give the new coordinates.","s7TracePoint",[5,-2,0],[-2,-2],
  "Only the first coordinate changes.","Subtract seven from five to get ~x=-2~.","The second coordinate stays at −2, so the new point is ~(-2,-2)~.","ordered");
ask("Vertical journey","A lift on a coordinate plan starts at ~(-4,-3)~ and travels eight units straight up. Give its final x and y, then the y-coordinate where it crossed the horizontal axis.","s7TracePoint",[-4,-3,0],[-4,5,0],
  "Keep the horizontal coordinate fixed.","Add eight to −3 to get 5. The lift ends at ~(-4,5)~.","The horizontal axis consists of points with ~y=0~.","ordered");

section("Complete input and output pairs",grid,7,[4,7,9,11],"Use a rule to build pairs. Check a missing input by using the forward operation.",
  ["A row in a table","If the output is six times the input, the input −2 gives −12. The ordered pair is ~(-2,-12)~. Starting with −12, divide by six to recover the input."]);
ask("A constant shift","For ~y=x+7~, give the outputs at inputs −5, 0 and 5 in order.","s7RateOrGap",[-5,7,0,0],[2,7,12],
  "Add seven to every entry.","The first two outputs are ~-5+7=2~ and ~0+7=7~.","The last output is ~5+7=12~.","ordered");
ask("Scaling past zero","The rule is ~y=4x~. Give the y-values for x equal to −3, 0 and 2 in that order.","s7RateOrGap",[0,4,1,0],[-12,0,8],
  "Multiply each input by four.","Four lots of −3 give −12, and four lots of zero give zero.","Four lots of 2 give 8.","ordered");
ask("Missing first coordinates","The pairs ~(a,14)~ and ~(b,-1)~ satisfy ~y=x+5~. Give a and b.","s7RateOrGap",[9,5,0,0],[9,-6],
  "Reverse addition by subtracting.","The input for 14 is ~14-5=9~.","The input for −1 is ~-1-5=-6~.","ordered");
ask("A descending table","The output is −2 times the input. Give the outputs for −2, −1 and 0, followed by the change in output for a one-unit increase in input.","s7RateOrGap",[-1,-2,1,0],[4,2,0,-2],
  "Two negative factors give a positive product.","The outputs are 4, 2 and 0.","They fall by two per step, so the change is −2.","ordered");
ask("Divide to recover","In a machine with ~y=5x~, the outputs are −20, 5 and 45. Give the corresponding inputs.","s7RateOrGap",[1,5,1,0],[-4,1,9],
  "Undo multiplication by five.","Divide −20 and 5 by 5 to obtain −4 and 1.","The final input is ~45/5=9~.","ordered");
ask("Predict a fixed gap","An addition machine gives the pairs ~(-3,1)~ and ~(2,6)~. Give the fixed number added, the output for 10 and the input for output 0.","s7RateOrGap",[2,4,0,0],[4,14,-4],
  "Look for the same output minus input in both rows.","Both gaps are four, so the rule is ~y=x+4~.","Input 10 gives 14. The input −4 gives zero.","ordered");
ask("Pairs in reverse","A rule subtracts nine. Give the missing numbers in ~(5,a)~, ~(b,5)~ and ~(0,c)~ in the order a, b, c.","s7RateOrGap",[5,-9,0,0],[-4,14,-9],
  "For a missing input, add nine.","Five minus nine is −4. Adding nine to the output 5 gives input 14.","Zero minus nine is −9.","ordered");
ask("Two predictions","At input 2, adding six and multiplying by four both give 8. At input 3 give the two outputs in the same order, then the positive difference.","s7CompareOffers",[3,4,6,0],[9,12,3],
  "One matching pair need not settle the rule.","Addition gives ~3+6=9~ and multiplication gives ~4\\times3=12~.","The outputs now differ by 3.","ordered");

section("Name the variables",rates,4,[12,13],"Match the shapes of graphs to possible input and output variables.",
  ["A label test","A graph that falls back to zero might record distance from a starting point. It cannot show total distance already travelled because that total cannot decrease."]);
ask("Up, steady and back","A graph rises from zero, stays level above zero, then returns to zero. If the horizontal axis is time, choose all possible vertical quantities.","s7VariableStory",[1,2,0],"Distance from a gate on an out-and-back walk|Height of a raised platform above the floor",
  "Can the quantity decrease after the level part?","A walker can wait and then return. A platform can rise, pause and lower.","A running total of steps or distance cannot fall when the walker returns.",
  ["Total distance walked so far","Distance from a gate on an out-and-back walk","Height of a raised platform above the floor","Total steps taken so far"]);
ask("A straight rise through zero","A graph is a straight line increasing from the origin. Choose every relationship that has this shape for non-negative inputs.","s7VariableStory",[3,3,0],"Length in metres and the same length in centimetres|Time and volume collected from an empty start at constant flow",
  "Check both the starting value and the rate.","A conversion at a fixed rate maps zero to zero. Filling from empty at a steady rate does too.","A fixed opening fee gives a nonzero start, and draining a tank gives a fall.",
  ["Time and water remaining in a draining tank","Length in metres and the same length in centimetres","Time and volume collected from an empty start at constant flow","Ride length and cost with a fixed opening fee"]);

section("From a story to a rule",reader,11,[14,16,18,21,23,26],"Distinguish a number added once from a number used for each unit. Generalise with a letter.",
  ["Compare two promises","One person gives 6 tokens for each lap, another gives one token per lap plus six tokens. For x laps the rules are ~y=6x~ and ~y=x+6~. A test with two laps gives 12 and 8."]);
ask("At the same birthday party","Two cousins share a birthday. Jo is five years older than Kim. When Kim turns 9, give Jo’s age then, Jo’s age three years later and the age gap three years later.","s7RateOrGap",[9,5,0,0],[14,17,5],
  "Their ages both increase by three.","At the party Jo is ~9+5=14~. Three years later Jo is 17.","Kim is then 12, so the difference stays at 5.","ordered");
ask("Beads in a packet","Each identical packet has eight beads. Give the numbers of beads for 3 and 7 packets, then the number of packets containing 96 beads.","s7RateOrGap",[7,8,1,0],[24,56,12],
  "One packet always contributes eight beads.","Three packets give 24 beads and seven give 56.","Divide 96 by eight to get 12 packets.","ordered");
ask("Ticket cost","An entry costs $7 per visitor, with no other fee. Write the expression giving the cost y in dollars for x visitors. Enter the expression alone.","s7RateOrGap",[4,7,1,0],"7x",
  "The price applies to every visitor.","Two visitors pay $14 and three pay $21.","For x visitors take x lots of 7, giving ~y=7x~.","expression");
ask("From mass to count","Each sealed tub weighs 12 grams. Give the masses of 6 and 11 tubs, then the number of tubs in a 180 g batch.","s7RateOrGap",[6,12,1,0],[72,132,15],
  "A batch is made entirely of identical tubs.","The masses are ~6\\times12=72~ and ~11\\times12=132~ grams.","The count is ~180/12=15~.","ordered");
ask("Read the gap backwards","Rae is seven years younger than Noor. If Noor is 19, how old is Rae? If Rae later turns 16, how old is Noor then?","s7RateOrGap",[19,-7,0,0],[12,23],
  "Subtract the gap to find the younger age.","At first Rae is ~19-7=12~.","Later Noor is ~16+7=23~.","ordered");
ask("Ages in a table","In three different years one sibling is 6, 10 and 15 years old. The other is four years younger. Give the younger ages in order.","s7RateOrGap",[10,-4,0,0],[2,6,11],
  "Each row describes the siblings at the same time.","Subtract four from 6 and 10 to get 2 and 6.","At the last reading ~15-4=11~.","ordered");
ask("Age ratio changes","One child is 8 and a cousin is 16. Give the two ages eight years from now, younger first. How many times the younger age will the older age be then?","s7RateOrGap",[16,8,0,0],[16,24,1.5],
  "Both people age by the same number of years.","Their ages become 16 and 24. The gap stays eight.","Divide 24 by 16 to get 1.5. The ratio has changed.","ordered");
ask("One missing row","Two trees were planted six years apart. The older tree is now 21 years old. Give the age of the younger tree now, the age of the younger tree in ten years and the age of the older tree then.","s7RateOrGap",[21,-6,0,0],[15,25,31],
  "Identify which age is the input.","The younger tree is ~21-6=15~ years old. Ten years later it is 25.","The older tree will be ~25+6=31~ years old.","ordered");
ask("Link two ages","Ari is nine years older than Len. If Len’s age is x years, enter the expression for Ari’s age y.","s7RateOrGap",[13,9,0,0],"x+9",
  "Should the output be larger or smaller?","Each additional year raises both ages by one.","The gap is always nine, so ~y=x+9~.","expression");
ask("Use the opposite direction","The first of two bridges opened eleven years before the second. The older bridge is x years old, with x at least 11. Enter the expression for the younger bridge’s age y.","s7RateOrGap",[20,-11,0,0],"x-11",
  "Check the year when the second bridge first opened.","At x equal to 11 the new bridge should have age zero.","The younger age is ~y=x-11~.","expression");
ask("Cut into three shares","Each strip is four units long. A maker uses three quarters of each strip. Give the lengths used from one strip and five strips, then the number of strips needed for 27 used units.","s7RateOrGap",[5,3,1,0],[3,15,9],
  "Find the useful amount per strip.","Three quarters of four are three units. Five strips provide 15 units.","Divide 27 by 3 to obtain nine strips.","ordered");
ask("The useful part","In each group of four tokens, three are metal. If x counts complete groups and y counts metal tokens, select every correct description.","s7RateOrGap",[6,3,1,0],"Multiply the group count by three|Four groups give twelve metal tokens|The output increases by three per new group",
  "The input counts complete groups.","There are three metal tokens per group, so ~y=3x~.","Four groups give twelve metal tokens. The expression ~4x~ counts all tokens.",
  ["Add three to the group count","Multiply the group count by three","Four groups give twelve metal tokens","The output increases by three per new group","Use y = 4x"]);
ask("Only the painted part","Each flag has four equal panels. Three panels are painted on each flag. For x flags enter the expression for y, the number of panels painted.","s7RateOrGap",[8,3,1,0],"3x",
  "What changes whenever another flag is made?","Every flag needs three painted panels.","For x flags, ~y=3x~. The total number of panels would be ~4x~.","expression");

section("Test the gap",reader,7,[27,31,33],"Use examples to conjecture a rule and a new input to challenge the conjecture.",
  ["A useful test","A strip x cm long is extended by 4 cm. The output increases by 1 when x increases by 1. Subtracting x from the result always leaves 4."]);
ask("Always six ahead","A second counter always shows six more than the first. Give its readings when the first shows −8 and 11. Then find the first reading when the second shows 0.","s7RateOrGap",[-8,6,0,0],[-2,17,-6],
  "Add six forwards and subtract six backwards.","The two outputs are ~-8+6=-2~ and ~11+6=17~.","For output zero the input is −6.","ordered");
ask("Tare mass","A jar weighs 18 g when empty. Give the total masses in grams with 12 g and 45 g of contents. Then find the contents mass when the total is 80 g.","s7RateOrGap",[12,18,0,0],[30,63,62],
  "The jar is counted once.","Add 18 to each contents mass to get 30 g and 63 g.","A total of 80 g means ~80-18=62~ g of contents.","ordered");
ask("Move between scales","Two gauges use equal-sized units. Gauge B always reads four lower than A. Give B when A reads 3 and 17. Then find A if B reads −6.","s7RateOrGap",[3,-4,0,0],[-1,13,-2],
  "Check whether the output must be lower.","Subtract four to get −1 and 13.","Add four to −6 to recover −2 on A.","ordered");
ask("Identify the shift","A fixed addition matches ~(2,15)~, ~(6,19)~ and ~(9,22)~. Enter the fixed amount, the output for 25 and the input for 50.","s7RateOrGap",[6,13,0,0],[13,38,37],
  "Test output minus input for each pair.","Each subtraction gives 13, so ~y=x+13~.","Adding 13 to 25 gives 38. Subtracting 13 from 50 gives 37.","ordered");
ask("One pair is misleading","At input 4 both ‘add 12’ and ‘multiply by 4’ produce 16. Predict the outputs in that order for input 5, then give the difference between the two changes from 16, larger minus smaller.","s7CompareOffers",[5,4,12,0],[17,20,3],
  "Check a neighbouring input.","The outputs become 17 and 20. One change is 1 and the other is 4.","Their difference is ~4-1=3~.","ordered");
ask("Temperature adjustment","A field sensor reads three degrees below the actual temperature. If the displayed temperature is x, enter an expression for the actual temperature y.","s7RateOrGap",[-2,3,0,0],"x+3",
  "Try a display of zero.","A reading of zero means an actual temperature of three degrees.","Correct any reading by adding three, so ~y=x+3~.","expression");
ask("Only one piece is removed","An artist cuts 8 cm off one end of a cord x cm long, where x is at least 8. Enter an expression for the remaining length y in centimetres.","s7RateOrGap",[14,-8,0,0],"x-8",
  "The lost length is independent of the starting length.","A 14 cm cord leaves 6 cm and a 15 cm cord leaves 7 cm.","In both cases the rule is ~y=x-8~.","expression");

section("Which dimension changes?",reader,10,[34,37,38,41,44,47],"Translate geometric relationships into words and expressions. Test rules on a second shape.",
  ["One number, two roles","A rectangle with width x and length ~x+3~ keeps a gap of 3. With length ~3x~ the length stays three times the width. At width 2 the two lengths are 5 and 6."]);
ask("Walk around a triangle","An equilateral triangle has side length 6 cm. Give the distance in centimetres after walking one, two and three complete sides in order.","s7RateOrGap",[3,6,1,0],[6,12,18],
  "Each equal side adds the same length.","One side is 6 cm and two total 12 cm.","All three total 18 cm.","ordered");
ask("Replace the triangle","An equilateral triangle changes from side 7 cm to side 9 cm. Give the two perimeters and the increase in perimeter, all in cm.","s7RateOrGap",[7,3,1,0],[21,27,6],
  "Each of three sides grows by two.","The perimeters are ~3\\times7=21~ and ~3\\times9=27~ cm.","The total increase is ~3\\times2=6~ cm.","ordered");
ask("Choose the interpretation","Which statements describe the rule that maps the side length x of an equilateral triangle to the perimeter y in the same units?","s7RateOrGap",[4,3,1,0],"Every input is tripled|One extra unit per side adds three to the perimeter|A perimeter of 30 means a side of 10",
  "Try a side of four units.","The perimeter is 12, from adding three equal sides.","An increase of one on each side adds three. Dividing the perimeter by three reverses the rule.",
  ["Every input is tripled","Every input has three added","One extra unit per side adds three to the perimeter","A perimeter of 30 means a side of 10"]);
ask("Letter for any side","The length of one edge of an equilateral triangular frame is s cm. Enter the expression for its perimeter p in centimetres.","s7RateOrGap",[10,3,1,0],"3s",
  "Trace the three equal sides.","The perimeter is ~s+s+s~.","Collect to obtain ~p=3s~.","expression");
ask("Recognise a length rule","A rectangle is 4 cm longer than it is wide. Which pairs (width, length), in cm, are possible?","s7SideRule",[3,4,1,0],"(3, 7)|(8, 12)|(12, 16)",
  "Subtract the first measurement from the second.","The differences for (3, 7), (8, 12) and (12, 16) are all four.","The pair (4, 16) has difference twelve. In (9, 5) the length is smaller.",
  ["(3, 7)","(4, 16)","(8, 12)","(9, 5)","(12, 16)"]);
ask("Add a border strip","A rectangular sign has width x cm and length 6 cm more than its width. Give the expression for its length in cm.","s7SideRule",[5,6,1,0],"x+6",
  "Try x equal to 5.","The sign would be 11 cm long.","Add 6 to any width to obtain the length ~x+6~.","expression");
ask("A constant ratio","Another rectangle has length four times its width. Which statements must hold for all positive widths?","s7SideRule",[3,4,2,0],"Length divided by width is 4|Doubling the width doubles the length",
  "Test two different widths.","A width of 3 gives length 12 and width 6 gives length 24.","The ratio is fixed at four, while the difference changes from 9 to 18.",
  ["Length minus width is 4","Length divided by width is 4","Doubling the width doubles the length","Adding one to the width adds one to the length"]);
ask("A long label","A label is five times as long as its width w. Enter the expression giving its length in the same units.","s7SideRule",[3,5,2,0],"5w",
  "Count how many widths make the length.","The long edge holds five copies of w.","Their sum is ~5w~.","expression");
ask("Area at a fixed width","A rectangle always has one side of 8 cm and the other side is x cm. Enter the expression for its area in square centimetres.","s7SideRule",[4,8,0,0],"8x",
  "A row of width one would contain eight unit squares.","Multiply the length of one side by the other.","The area is ~8\\times x=8x~ square centimetres.","expression");
ask("Which one is the length?","A drawing says ~y=x+3~, where x is the width in cm and y the length in cm. What follows? Select all true statements.","s7SideRule",[3,3,1,0],"A width of 8 gives length 11|A length of 10 gives width 7|Both sides increase by the same amount when the width grows",
  "Test the numerical pairs and then compare changes.","The pairs (8, 11) and (7, 10) both have gap three.","A fixed gap means that an increase in width is matched by the same increase in length.",
  ["A width of 8 gives length 11","The length is three times the width","A length of 10 gives width 7","Both sides increase by the same amount when the width grows"]);
ask("One rectangle, two predictions","Both ~y=x+6~ and ~y=3x~ fit width 3 and length 9. With width 4 which predictions are correct?","s7SideRule",[4,6,1,0],"The addition rule predicts 10|The multiplication rule predicts 12|The two predictions differ by 2",
  "Apply the two rules separately.","The new lengths would be ~4+6=10~ and ~3\\times4=12~.","They differ by two. A single earlier example did not determine the rule.",
  ["The addition rule predicts 10","The multiplication rule predicts 12","Both rules predict 12","The two predictions differ by 2"]);
ask("Which table is addition?","Which lists could result from adding one fixed number to the inputs 1, 2, 3 in order?","s7RateOrGap",[2,4,0,0],"5, 6, 7|−2, −1, 0|1, 2, 3",
  "Calculate output minus input in each row.","The lists beginning with 5, −2 and 1 have gaps 4, −3 and 0 respectively.","The list 2, 4, 6 comes from multiplication by two. Its gaps are 1, 2 and 3.",
  ["5, 6, 7","2, 4, 6","−2, −1, 0","1, 2, 3"]);
ask("Which rule fits both?","From the rules shown choose the one that gives ~(-2,6)~ and ~(3,-9)~.","s7RateOrGap",[-2,-3,1,0],"y = −3x",
  "A rule must work for both inputs.","Adding eight fits the first pair only. Subtracting twelve fits the second only.","Multiplication by −3 gives both outputs, since ~-3(-2)=6~ and ~-3(3)=-9~.",
  ["y = x + 8","y = −3x","y = 3x","y = x − 12"]);
ask("Two outputs equal","The rules ~y=3x~ and ~y=x+8~ use the same input. Which pair lies on both rules?","s7CompareOffers",[4,3,8,0],"(4, 12)",
  "Evaluate both rules for each proposed input.","At 4 the two calculations give ~3\\times4=12~ and ~4+8=12~.","At 3 they give 9 and 11. At 5 they give 15 and 13.",
  ["(3, 9)","(3, 11)","(4, 12)","(5, 15)"]);

section("Use and reverse a rate",reader,10,[48,49,52,54,55],"State units, calculate a rate and undo the operation. Decide whether a table defines a function.",
  ["Unit cost","Five identical folders cost $20. Each costs $4, so ~y=4x~ dollars for x folders. Given $36, divide by four to recover the input of nine folders."]);
ask("Seed packets","Six identical packets cost $30. Give the price in dollars for one packet and nine packets, then the number of packets exactly $70 buys.","s7RateOrGap",[9,5,1,0],[5,45,14],
  "Divide the total cost by six.","Each packet is $5, so nine cost $45.","Divide 70 by 5 to get 14 packets.","ordered");
ask("Pay per print","Eight copies cost 96 cents with no opening fee. If each copy costs the same, give the expression for the total cost in cents of n copies.","s7RateOrGap",[8,12,1,0],"12n",
  "Find the cost in cents for one copy.","Each copy costs ~96/8=12~ cents.","The cost for n copies is ~12n~ cents.","expression");
ask("Convert both ways","A game exchanges one star for nine points. Give the points for 12 stars, the stars for 144 points and the extra points from adding two stars.","s7RateOrGap",[12,9,1,0],[108,16,18],
  "One direction multiplies and the other divides.","Twelve stars give ~12\\times9=108~ points. Reversing 144 points gives 16 stars.","Two stars add ~2\\times9=18~ points.","ordered");
ask("Recover the input","A craft kit contains six hooks. A box holds h hooks in complete kits. Enter the expression for the number of kits in terms of h.","s7RateOrGap",[5,6,1,0],"h/6",
  "An input of 18 hooks must give three kits.","Multiply the kit count by six to get the hook count.","Reverse that operation to obtain ~h/6~ kits.","expression");
ask("A ribbon price","Five metres of ribbon cost $15 at a constant rate. Give the price per metre in dollars, the length in metres bought for $42 and the cost in dollars of 2.5 metres.","s7RateOrGap",[5,3,1,0],[3,14,7.5],
  "The length need not be a whole number.","The price is $3 per metre, so $42 buys ~42/3=14~ metres.","Multiply 2.5 by 3 to obtain $7.50.","ordered");
ask("A small conversion chart","One scoop fills 15 ml. Give the volumes in ml for 4 and 10 scoops, then the number of scoops for 375 ml.","s7RateOrGap",[10,15,1,0],[60,150,25],
  "Divide by 15 to go from volume to scoops.","Four and ten scoops give 60 ml and 150 ml.","Divide 375 by 15 to obtain 25 scoops.","ordered");
ask("Two workshops","A workshop gives four points for every item made. Another gives one point per item plus nine bonus points once. Give the two point totals for five items, then the number of items that earns equal totals.","s7CompareOffers",[5,4,9,0],[20,14,3],
  "The first rule catches up by three points per item.","For five items the totals are 20 and 14.","The nine-point head start disappears after three items. Each total is then 12.","ordered");
ask("A single value per input","The allowed inputs are 1, 2 and 3. Select all lists of pairs that define a function on exactly these inputs.","s7ArrowSets",[3,2,0],"(1, 6), (2, 6), (3, 6)|(1, 3), (2, 2), (3, 1)",
  "Check each input separately. The lab offers a different example with four inputs to practise on.","Every input must occur with exactly one output. Outputs may repeat.","The constant list and the reversed list both work. The other lists either miss 3 or give 2 two outputs.",
  ["(1, 6), (2, 6), (3, 6)","(1, 4), (2, 7), (2, 8), (3, 9)","(1, 5), (2, 4)","(1, 3), (2, 2), (3, 1)"]);

section("Independent check",reader,6,[56,57,58],"Explain a fixed difference, reverse a rate and test two possible rules.");
ask("Exit · a new clock","A wall clock is always seven minutes fast. The correct time is x minutes after two, with x between 0 and 50. Enter an expression for the number of minutes after two on the wall clock.","s7RateOrGap",[17,7,0,0],"x+7",
  "A fast clock displays a later time.","At 17 minutes past two it displays 24 minutes past two.","The clock always adds seven, giving ~x+7~.","expression");
ask("Exit · forward and back","Four identical pots hold 36 small plants altogether, with equal numbers in each pot. Give the plants per pot, the number in seven pots and the number of full pots for 135 plants at the same rate.","s7RateOrGap",[7,9,1,0],[9,63,15],
  "Find a rate before changing direction.","Each pot holds ~36/4=9~ plants. Seven pots hold 63.","Divide 135 by nine to recover 15 pots.","ordered");
ask("Exit · a test case","A machine sends input 3 to output 15. It either adds 12 or multiplies by 5. At input 6 give the two predicted outputs in order. If the actual output is 30, give its output at input 0 too.","s7CompareOffers",[6,5,12,0],[18,30,0],
  "Compare the predictions at 6 before deciding.","Adding twelve gives 18, while multiplying by five gives 30.","The multiplication rule fits the test. For input zero it gives zero.","ordered");

export const contextFunctionsDeck=assemble(lowerLessons[53],groups,cards,{model:"s7RateOrGap",seed:[3,3,0,0]},{
  hook:"‘Three more’ and ‘three times’ sound similar. How could a second reading help you decide which rule is in use?",
  objective:"Connect coordinates, tables, descriptions and rules for two variables. Identify a constant difference or a constant rate and use it in either direction.",
  success:"I can name the input and output, write a rule, predict a new pair and explain why one matching pair may be insufficient.",
  codes:"7As.04 · TWM.02 · TWM.03 · Readiness 7As.05, 7As.06, 7As.07",
  homework:"Write a situation for each of ~y=x+8~ and ~y=3x~. Give the variables units. Predict when the two values will match, make a table containing the matching pair and two other pairs, then challenge a partner to identify each rule from two rows.",
  examples,notes:[
    ["Order","An ordered pair records input first and output second. Move horizontally, then vertically."],
    ["Function","Each allowed input must have exactly one output. Outputs can be shared."],
    ["Fixed gap","For ~y=x+c~ the difference ~y-x~ is c. A negative c means a subtraction."],
    ["Fixed rate","For ~y=mx~ multiply by m for every input. A zero input gives zero."],
    ["Reverse","Subtract the fixed addition or divide by a nonzero multiplier. Check by going forwards."],
    ["Test","Try another input where your two conjectures give different predictions. Check that the input makes sense in the story."]
  ]
});
