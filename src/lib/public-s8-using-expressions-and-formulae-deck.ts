import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-equations-intervals",algebra="lower-0862-s8-expressions";

section("Substitute into a rule",reader,7,[1,3,5,6,7],"Identify the output, substitute the given input and explain which part of a rule is fixed.",
  ["The price of a repair","A mechanic charges a call fee of 14 credits and 9 per hour. The formula ~C=9h+14~ makes C the subject. For three hours, ~C=9\\times3+14=41~ credits."]);
ask("The fixed term","A ferry charges ~C=7n+12~ credits for a group of n passengers. What does 12 represent?","s8Route",[4,7,12,1,0,0],"A charge for the whole group",
  "Which part stays unchanged as the group grows?","The term ~7n~ changes with the passenger count.","The extra twelve is charged once to the group.",["The number of passengers","A charge for the whole group","The price per passenger"]);
ask("Two ferry trips","A group pays ~C=7n+12~ credits. Find C for groups of 3 and 8 in order.","s8Route",[3,7,12,1,0,0],[33,68],
  "Keep the fixed amount the same.","Three fares give 21 before the fee, so the cost is 33.","Eight fares plus twelve cost 68.","ordered");
ask("A falling temperature","The rule ~T=18-4h~ gives the temperature in °C after h hours. Give T after two hours and after six hours.","s8Route",[2,4,18,1,3,0],[10,-6],
  "Subtract the entire drop.","After two hours subtract eight to get ten.","After six hours subtract 24 to get −6.","ordered");
ask("Which variable is isolated?","A sports hall uses ~A=12r+5~ for the available seats A in r rows. Which letter is the subject?","s8Route",[4,12,5,1,0,0],"A",
  "The subject appears alone on one side.","The rows are the input.","A is calculated directly from r.",["A","r","Both"]);
ask("Make a seating rule","A theatre has r rows of eight seats and a separate balcony with 17 seats. Write the right side of the formula ~S=\\ldots~ for the total seats.","s8Route",[6,8,17,1,0,0],"8r+17",
  "Use the number of rows as the input.","The rows supply ~8r~ seats.","Add the balcony once to obtain ~8r+17~.","expression");
ask("Read a packing rule","A parcel has mass ~M=6p+11~ grams for p parts. Give the empty parcel mass and the mass with nine parts, in grams.","s8Route",[9,6,11,1,0,0],[11,65],
  "An empty parcel has zero parts.","At zero the mass is eleven grams.","At nine the mass is 54 plus eleven, or 65 grams.","ordered");
ask("Distribute a stock","A class shares ~b~ boxes of 12 pens plus six spare pens equally among three teams. Write one team's share in terms of b.","s8Route",[4,12,6,3,0,0],"(12b+6)/3",
  "Count the pens before dividing.","There are ~12b+6~ pens in total.","One team receives ~(12b+6)/3~ pens.","expression");

section("Respect the brackets",algebra,7,[8,11,14,17,19],"Replace a letter with a signed number in brackets. Compare two rules that perform the same steps in a different order.",
  ["Test a negative input","At ~x=-3~, the value of ~5x+4~ is ~5(-3)+4=-11~. The value of ~5(x+4)~ is ~5(-3+4)=5~."]);
const substitutions=[[2,7,-4],[3,-2,6],[4,3,-2],[5,-6,-1],[6,2,0],[7,-3,5],[8,4,-5],[9,1,-2],[10,-2,1],[3,8,-7],[5,4,-6],[4,-5,3]];
for(const [a,b,x] of substitutions){
  const term=b<0?String(b):"+"+b;
  ask("Use "+x+" with multiplier "+a,"For ~x="+x+"~, give the values of ~"+a+"x"+term+"~ and ~"+a+"(x"+term+")~ in order.",
    "s8Route",[x,a,b,1,0,0],[a*x+b,a*(x+b)],"Choose Change order to compare the two paths after making a prediction.",
    "Multiplying first gives "+a*x+". Including the constant gives "+(a*x+b)+".",
    "The bracket gives "+(x+b)+". Multiplying this by "+a+" gives "+a*(x+b)+".","ordered");
}

section("Evaluate each power first",algebra,10,[20,23,26,30,32,33,35],"Separate a powered term from its coefficient and compare the effect of opposite inputs.",
  ["Keep the coefficient outside","At ~x=-2~, ~3x^2+4x-1=3(4)+4(-2)-1=3~. Squaring the whole product ~3x~ instead would make the first term 36."]);
const powers=[[2,2,3,-4,-3],[3,2,-2,1,4],[-1,2,5,6,-2],[1,3,2,7,-3],[2,3,-4,0,2],
  [-2,2,-3,10,-4],[4,2,0,-7,0],[1,3,-2,3,4],[3,3,1,-1,-2],[-1,3,6,-5,3]];
const signedPart=(v:number)=>v<0?String(v):"+"+v;
for(const [a,p,b,c,x] of powers){
  const rule=(a===1?"":a===-1?"-":String(a))+"x^"+p+(b?signedPart(b).replace(/^([+-])1$/,"$1")+"x":"")+(c?signedPart(c):"");
  ask("Substitute into "+rule,"For ~x="+x+"~, give the value of ~x^"+p+"~ and then the value of ~"+rule+"~.",
    "s8Substitute",[x,a,p,b,c,0],[x**p,a*x**p+b*x+c],"Put the input in brackets before using the exponent.",
    "The power gives "+x**p+". Multiply it by "+a+" for the first term, "+a*x**p+".",
    "Include the linear contribution "+b*x+" and constant "+c+". The total is "+(a*x**p+b*x+c)+".","ordered");
}
ask("Check the meaning of 4x squared","For ~x=3~, which expression gives 36?","s8Substitute",[3,4,2,0,0,0],"4x²",
  "Compare squaring x with squaring four times x.","Four lots of nine give 36.","The square of twelve would be 144. The correct expression is ~4x^2~.",["(4x)²","4x²","4 + x²"]);
ask("Opposite inputs and squares","Give the values of ~2x^2+5x~ for ~x=3~ and ~x=-3~.","s8Substitute",[3,2,2,5,0,0],[33,3],
  "Only one term changes sign.","The square term is 18 both times.","Add fifteen to get 33, then subtract fifteen to get three.","ordered");
ask("Opposite inputs and cubes","Give the values of ~x^3-4x~ at ~x=4~ and ~x=-4~.","s8Substitute",[4,1,3,-4,0,0],[48,-48],
  "Both variable terms change sign.","At four the value is ~64-16=48~.","At −4 the value is ~-64+16=-48~.","ordered");
ask("Test an equality","A learner says ~x^2=2x~ for every integer x because the expressions agree at two. Which input disproves the claim?","s8Substitute",[2,1,2,-2,0,0],"−2",
  "Try the listed inputs in the difference of the two expressions.","At zero and two the difference is zero.","At −2 the square is four and twice the input is −4. They differ.",["0","2","−2"]);
ask("Two letters","When ~x=-3~ and ~y=4~, give ~x^2+y^2~ and ~(x+y)^2~ in order.","s8Substitute",[-3,1,2,0,16,0],[25,1],
  "In the first expression square each input separately.","The squares add to ~9+16=25~.","In the second, the sum is one and its square is one.","ordered");
ask("A signed coefficient","Given ~a=-2~ and ~x=-5~, evaluate ~ax^2~ and ~(ax)^2~.","s8Substitute",[-5,-2,2,0,0,0],[-50,100],
  "The second base includes a.","The first expression gives −2 times 25, or −50.","The product inside the bracket is ten, giving 100 when squared.","ordered");

section("Build and interpret formulae",reader,7,[36,37,40,42],"Read units, state a rule and decide whether an output is sensible in context.",
  ["Seedlings","A nursery starts with 25 seedlings and fills n trays of 12 more. The model ~S=25+12n~ counts all seedlings. It assumes every new tray is full and n is a whole number."]);
ask("What can vary?","A club orders ~B=6p+4~ bottles for p pairs of players. Which input is meaningful in this context?","s8Route",[5,6,4,1,0,0],"Five pairs",
  "The input counts complete pairs.","A count of pairs must be a non-negative integer.","Five pairs are possible. The other inputs are negative or fractional.",["Five pairs","Half a pair","Negative two pairs"]);
ask("Nursery stock","A nursery has 19 plants and adds ~t~ trays of nine plants. Write the right side of the formula for total stock.","s8Route",[5,9,19,1,0,0],"19+9t",
  "The initial plants stay in the stock.","Each tray contributes nine plants.","The total is ~19+9t~.","expression");
ask("Check the stock","For ~S=19+9t~, give the stock after five trays and the increase caused by two more trays.","s8Route",[5,9,19,1,0,0],[64,18],
  "The second answer is a change.","Five trays contribute 45, giving 64 in total.","Two more trays increase the stock by eighteen.","ordered");
ask("A model has limits","The rule ~R=50-6t~ models litres remaining after t minutes in a tank with no refill. Why should the model not be used at ten minutes?","s8Route",[10,6,50,1,3,0],"It predicts a negative amount of water",
  "Substitute the proposed time.","The result is 50 minus 60, or −10 litres.","The tank would already be empty. Water cannot keep flowing at that rate.",["It predicts a negative amount of water","The time must be negative","The starting volume is zero"]);
ask("Pay for the trip","One coach costs 32 credits to hire plus 5 credits per kilometre travelled. Write the total cost for ~d~ km.","s8Route",[8,5,32,1,0,0],"32+5d",
  "The fixed fee occurs once.","The distance contributes five times d.","The whole trip costs ~32+5d~.","expression");
ask("Compare two routes","For ~C=32+5d~, give the cost of a 7 km trip and the extra cost of travelling 3 km further.","s8Route",[7,5,32,1,0,0],[67,15],
  "The hire fee stays fixed.","The first trip costs 32 plus 35, or 67.","Three extra kilometres cost fifteen more credits.","ordered");
ask("One equal cost","Two booking plans cost ~4n+17~ and ~6n+5~ credits for n places. Give the total under each plan for six places.","lnBalance",[4,17,6,5,6,1],[41,41],
  "Evaluate the two rules independently.","The first gives ~24+17=41~.","The second gives ~36+5=41~. This equality is for six places.","ordered");

section("Measures and conversions",reader,9,[43,45,48,49,52,54,55],"Use consistent units and check an exact conversion against an estimate.",
  ["Height in two systems","For f feet and i extra inches use ~I=12f+i~ for total inches and ~C=2.54I~ for centimetres. Thus 4 ft 6 in gives ~I=54~ and ~C=137.16~ cm. Using 2.5 for a quick check gives 135 cm."]);
ask("A tiled rectangle","For a rectangle use ~P=2(w+h)~ and ~A=wh~. The width is 12 cm and height is 7 cm. Give P in cm and A in square centimetres.","s8Frame",[12,1,2,1,0],[38,84],
  "The perimeter follows the outline.","Twice the sum of twelve and seven gives 38 cm.","Twelve times seven gives 84 square centimetres.","ordered");
ask("Variable height","A rectangle has height ~h=w/2+4~ metres. For width 14 m, give the height in metres and the area in square metres.","s8Frame",[14,1,2,4,0],[11,154],
  "Calculate the missing dimension first.","Half of fourteen plus four gives eleven metres.","Fourteen times eleven gives 154 square metres.","ordered");
ask("A triangle panel","A triangle has base 18 cm and perpendicular height 7 cm. Give the product of base and height and then the area, both in square centimetres.","rrTriangle",[18,7,35,1],[126,63],
  "Use ~A=bh/2~.","The product is 126 square centimetres.","The triangle occupies half the matching rectangle, giving 63 square centimetres.","ordered");
ask("Move the vertex","A triangular banner has area ~A=bh/2~ with base 16 cm. Give the areas in square centimetres at heights 8 cm and 11 cm.","rrTriangle",[16,8,45,0],[64,88],
  "Use half the base as a common multiplier.","Half the base is eight. The first area is ~8\\times8=64~.","The second is ~8\\times11=88~.","ordered");
ask("Layer formula","A cuboid measures 9 cm by 4 cm with height 6 cm. Give the base area in square centimetres and volume in cubic centimetres.","s7BuildVolume",[9,4,6,32,0],[36,216],
  "Multiply the base area by the number of centimetre layers.","The base covers 36 square centimetres.","Six such layers give 216 cubic centimetres.","ordered");
ask("Grow a box","A box has base 7 cm by 5 cm. Use ~V=35h~ to give its volumes in cubic centimetres at heights 3 cm and 8 cm.","s7BuildVolume",[7,5,3,30,0],[105,280],
  "Use the same base area twice.","For three layers the volume is 105.","For eight layers it is 280.","ordered");
const heights=[[3,9],[4,8],[5,0],[5,7],[6,2],[7,3]];
for(const [ft,inch] of heights){
  const total=12*ft+inch,cm=254*total/100;
  ask("Convert "+ft+" ft "+inch+" in","A height is "+ft+" feet and "+inch+" additional inches. Use 12 inches per foot and 2.54 cm per inch. Give total inches and exact centimetres.",
    "s8Height",[ft,inch,0],[total,cm],"Multiply only the whole feet by twelve.",
    "The total in inches is ~12\\times"+ft+"+"+inch+"="+total+"~.",
    "Each inch gives 2.54 centimetres, so ~"+total+"\\times2.54="+cm+"~ cm.","ordered");
}
ask("Read the conversion","For ~C=2.54(12f+i)~, where f counts whole feet and i extra inches, what does the bracket represent?","s8Height",[5,4,0],"Total height in inches",
  "The outside factor converts inches to centimetres.","Twelve times the number of feet gives inches before the extra amount.","After adding i, the bracket contains all the inches.",["Total height in inches","Number of feet only","Total height in centimetres"]);

section("Turn a prism",reader,6,[56,58,59],"Distinguish the perpendicular height of a triangular end from the length of the prism.",
  ["Which height?","The end triangle has perpendicular dimensions 6 cm and 5 cm. Its area is 15 square centimetres. With a length of 8 cm between the ends, the volume is ~15\\times8=120~ cubic centimetres. Turning the solid does not change either measure."]);
ask("Find the cross-section","A right triangular prism has end base 8 cm, end height 3 cm and length 9 cm. Give its end area and volume in square and cubic centimetres respectively.","s8Prism",[8,3,9,32,0,0],[12,108],
  "Rotate to see the triangular end.","Half of eight times three gives twelve square centimetres.","Multiply by nine for 108 cubic centimetres.","ordered");
ask("A longer prism","A right triangular prism has end base 10 cm and end height 7 cm. Calculate volumes in cubic centimetres for prism lengths 4 cm and 6 cm.","s8Prism",[10,7,4,324,0,0],[140,210],
  "The end stays fixed while the length changes.","The end area is 35. Four layers give 140.","Six layers give 210.","ordered");
ask("Complete the box","A triangular prism has a right-angled end of perpendicular sides 9 cm and 4 cm. Its length is 12 cm. Give its volume, then the volume of the matching 9 by 4 by 12 cuboid, in cubic centimetres.","s8Prism",[9,4,12,26,0,0],[216,432],
  "Use Complete box after predicting both values.","The triangle has area 18, giving volume ~18\\times12=216~.","Two identical prisms fill the box, so the cuboid volume is 432.","ordered");
ask("Compare two prisms","Prism A has triangular end base 6 cm, perpendicular height 8 cm and length 10 cm. Prism B has triangular end base 12 cm, height 5 cm and length 8 cm. Give volumes A and B in cubic centimetres.","s8Prism",[6,8,10,342,0,0],[240,240],
  "Try both sets of dimensions in the model.","A has volume ~24\\times10=240~.","B has volume ~30\\times8=240~. Different end areas can give equal volumes.","ordered");

section("Reverse the rule",reader,10,[60,62,65,66,69,72,74,78],"Change the subject by undoing operations in reverse order. Verify by substitution.",
  ["Solve for the input","From ~y=4x-7~, add seven to both sides and divide by four to get ~x=(y+7)/4~. For ~y=13~, the input is five. Substitute to check ~4(5)-7=13~."]);
const reverse=[[3,8,35],[4,-5,23],[7,6,-15],[-3,11,35],[6,-9,-33],[-5,-3,17]];
for(const [a,b,y] of reverse){
  ask("Recover x from output "+y+" with multiplier "+a,"For ~y="+a+"x"+signedPart(b)+"~ and ~y="+y+"~, give the value of ~"+a+"x~ and then x.",
    "rrRule",[a,b,y,0],[y-b,(y-b)/a],"Undo the constant first and divide by the signed coefficient.",
    "After removing the constant, the product equals ~"+y+"-("+b+")="+(y-b)+"~.",
    "Dividing by "+a+" gives ~x="+((y-b)/a)+"~. Multiplication and addition return "+y+".","ordered");
}
ask("Make x the subject","In ~y=5x+13~, make x the subject. Enter only the expression for x in terms of y.","rrRule",[5,13,38,0],"(y-13)/5",
  "Remove thirteen before dividing.","Subtracting thirteen gives ~5x=y-13~.","Divide both sides by five to get ~x=(y-13)/5~.","expression");
ask("Undo a bracket","Given ~y=4(x+7)~ with ~y=60~, give the value inside the bracket and then x.","rrRule",[4,7,60,1],[15,8],
  "The last operation is multiplication.","Divide 60 by four to get fifteen.","Remove seven to find eight.","ordered");
ask("A negative input","If ~y=6(x-5)~ and ~y=-48~, give the bracket value and then x.","rrRule",[6,-5,-48,1],[-8,-3],
  "Divide before reversing the subtraction.","The bracket equals −8.","Add five to both sides to get −3.","ordered");
ask("Undo a fixed reduction","Make t the subject of ~p=7t-9~. Enter the expression for t in terms of p.","rrRule",[7,-9,26,0],"(p+9)/7",
  "Adding nine cancels the reduction.","First obtain ~7t=p+9~.","Now divide the entire sum by seven.","expression");
ask("Recover a dimension","The perimeter of a rectangle is ~P=2(w+h)~. Given ~P=78~ cm and ~w=15~ cm, give ~w+h~ and h in cm.","rrRule",[2,15,78,1],[39,24],
  "Use division to undo doubling.","Half the perimeter is 39 cm.","Remove the known width to leave 24 cm.","ordered");
ask("Recover a time","The volume left in a tank is ~V=56-4t~ litres. If 24 litres remain, give the volume lost and time t in minutes.","rrRule",[-4,56,24,0],[32,8],
  "Find the drop first.","The change in volume is a loss of 32 litres.","At four litres per minute, this takes eight minutes.","ordered");
ask("A bracketed input","Given ~q=3(p+8)~, enter an expression for p in terms of q.","rrRule",[3,8,60,1],"q/3-8",
  "Divide both sides by three first.","This gives ~q/3=p+8~.","Remove eight to leave ~p=q/3-8~.","expression");
ask("Switch the subject","If ~a=2b+9~ and ~a=41~, give b and the value you get by putting b back into ~2b+9~.","rrRule",[2,9,41,0],[16,41],
  "Check with the forward rule.","Removing nine and halving gives sixteen.","Twice sixteen plus nine restores 41.","ordered");
ask("Choose the inverse","Which expression gives x when ~y=6x-5~?","rrRule",[6,-5,37,0],"(y + 5)/6",
  "The subtraction was carried out last.","Add five to both sides and then divide by six.","The whole sum must be divided.",["y/6 + 5","(y − 5)/6","(y + 5)/6"]);
ask("When the reversal fails","A rule is ~y=ax+9~. For which value of a is it impossible to recover a unique input x by division?","rrRule",[0,9,9,0],0,
  "Identify the divisor in the inverse rule.","The intended inverse is ~(y-9)/a~.","When a is zero, every input gives nine. There is no unique input to recover.");
ask("Verify both directions","For ~y=9-2x~, give the output when ~x=-4~ and the input when ~y=-5~.","rrRule",[-2,9,-5,0],[17,7],
  "The first calculation is forward and the second is inverse.","Subtract negative eight from nine to obtain 17.","For −5, solve ~-2x=-14~, giving seven.","ordered");
ask("Choose the correct sign","Given ~y=5-3x~, find x when ~y=20~ and when ~y=-4~.","rrRule",[-3,5,20,0],[-5,3],
  "Subtract five before dividing by negative three.","For twenty, divide fifteen by −3 to obtain −5.","For −4, divide −9 by −3 to obtain three.","ordered");
ask("A price in reverse","A ticket order costs ~c=4n+11~ credits. Make n the subject. Enter only the expression in c.","rrRule",[4,11,35,0],"(c-11)/4",
  "Subtract the fixed charge first.","The variable part is ~c-11~.","Divide by four per ticket to get ~n=(c-11)/4~.","expression");

section("Exit · work both ways",reader,4,[79,80,81],"Check a signed input, an inverse formula and a volume.");
ask("Exit · use a negative input","Evaluate ~2x^2+3x-1~ at ~x=-4~.","s8Substitute",[-4,2,2,3,-1,0],19,
  "Square the input in brackets.","Twice sixteen gives 32. Three times −4 gives −12.","The value is ~32-12-1=19~.");
ask("Exit · reverse a scale","For ~y=8(x-3)~, write x in terms of y. Enter the expression only.","rrRule",[8,-3,24,1],"y/8+3",
  "Undo the outer multiplication.","Divide both sides by eight.","Add three to obtain ~x=y/8+3~.","expression");
ask("Exit · identify the length","A right triangular prism has end base 12 cm, end height 5 cm and volume 270 cubic centimetres. Find the distance between its two ends in cm.","s8Prism",[12,5,9,35,0,0],9,
  "Calculate the cross-section first.","The triangular area is half of 60, or 30 square centimetres.","Divide 270 by 30 to obtain 9 cm.");

export const applyFormulaeDeck=assemble(lowerLessons[94],groups,cards,{model:"s8Substitute",seed:[-2,3,2,4,-1,0]},{
  hook:"If a machine shows the result but hides its starting value, which operation would you reverse first?",
  objective:"Apply and interpret mixed-operation formulae, calculate measures, compare prisms and change the subject of a linear formula.",
  success:"I can preserve signs during substitution, label units, choose the right dimensions and check an inverse by substituting back.",
  codes:"8Ae.01 · 8Ae.02 · 8Ae.05",
  homework:"Design a rule with a fixed start and a rate of change. Describe its variables and units, calculate three outputs, change the subject and use your new formula to recover all three inputs.",
  examples,notes:[
    ["Input","Use brackets around a negative value, especially under a power."],
    ["Coefficient","Raise the variable to the power before multiplying by its coefficient."],
    ["Conversion","Convert feet to inches before adding extra inches. Multiply the total by 2.54 for centimetres."],
    ["Prism","Volume equals the area of a constant cross-section times the perpendicular distance between the ends."],
    ["Change the subject","Undo operations in reverse order on both sides. Never divide by zero."],
    ["Check","Substitute a calculated input into the original formula and interpret the result in context."]
  ]
});
