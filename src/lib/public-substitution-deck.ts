import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {SubstitutionModel} from "./public-substitution-tools";

const {groups,cards,examples,section,ask}=lessonCards<SubstitutionModel>();
const sub="intro-algebra-substitution",formula="intro-algebra-formulae";
const signed=(n:number)=>n<0?"("+n+")":String(n);
const plus=(n:number)=>n<0?String(n):"+"+n;
const times=(n:number)=>"\\times "+signed(n);

// 1–10. Put the whole input into one reserved place.
section("Replace a letter",sub,5,[1,7],"Substitute the complete number before doing the arithmetic.",
  ["Negative input","For ~6x+1~ with ~x=-3~, write ~6(-3)+1~. The product is −18, so the value is −17. Brackets keep the sign with the input."]);
ask("The missing label","A number machine outputs ~5x+8~. What is the output for ~x=7~?","plugIn",[7,5,8],43,
  "Read 5x as five times x.","Replace ~x~ to get ~5\\times7+8~.","The product is 35. Adding 8 gives 43.");
ask("The constant remains","Evaluate ~9x-13~ at ~x=0~.","plugIn",[0,9,-13],-13,
  "Only terms containing the input are affected by setting it to zero.","The product ~9\\times0~ is zero.","The value is ~0-13=-13~.");
ask("Keep the minus","Evaluate ~7x-4~ for ~x=-5~.","plugIn",[-5,7,-4],-39,
  "Write the negative input inside brackets.","The product is ~7(-5)=-35~.","Subtract 4 to obtain −39.");
ask("A negative coefficient","For ~x=6~, find ~11-4x~.","plugIn",[6,-4,11],-13,
  "Multiply before subtracting.","The term ~4x~ has value 24.","The difference is ~11-24=-13~.");
ask("Two negatives","The rule is ~8-3x~. Evaluate it for ~x=-4~.","plugIn",[-4,-3,8],20,
  "Subtract a negative product.","The product is ~3(-4)=-12~.","Now ~8-(-12)=20~.");
ask("Which first line?","Select all correct ways to substitute ~x=-2~ into ~6-5x~.","plugIn",[-2,-5,6],"~6-5(-2)~|~6+(-5)(-2)~",
  "The subtraction can also be written using a negative coefficient.","The expression becomes ~6-5(-2)~. Equivalently it is ~6+(-5)(-2)~.","Both give 16. The other cards either lose the sign or change the grouping.",["~6-5(-2)~","~6-5(2)~","~(6-5)(-2)~","~6+(-5)(-2)~"]);
ask("A fractional input","Evaluate ~8x-7~ when ~x=-\\frac34~.","plugIn",[-0.75,8,-7],-13,
  "Cancel the denominator against the coefficient first.","The product is ~8\\times(-\\frac34)=-6~.","Then ~-6-7=-13~.");
ask("A decimal setting","For ~t=2.5~, calculate ~3.5t+1.25~.","plugIn",[2.5,3.5,1.25],10,
  "Keep the digits in the product before adding.","Substitution gives ~3.5\\times2.5+1.25~.","The product is 8.75, so the output is 10.");
ask("Reverse the input","A rule gives ~4x+3~. Enter the outputs for ~x=5~ and ~x=-5~ in order.","plugIn",[5,4,3],[23,-17],
  "Change only the input sign. Keep the constant positive.","At 5 the output is ~20+3=23~.","At −5 it is ~-20+3=-17~. The outputs are not opposites because of the 3.","ordered");
ask("Test two values","Which of −3, 0 and 3 make ~2-6x~ positive? Select every suitable input.","plugIn",[-3,-6,2],"−3|0",
  "A positive output is strictly greater than zero.","The three results are 20, 2 and −16 in the listed order.","Only −3 and 0 give positive results.",["−3","0","3"]);

// 11–22. Contrast repeated occurrences, the base and a signed coefficient.
section("Signs and squares",sub,6,[11,17,22],"Use brackets for a negative input and distinguish a square from its negative.",
  ["Two appearances","In ~x^2-3x+2~ replace both letters by −2. The result is ~(-2)^2-3(-2)+2=4+6+2=12~."]);
const quad:[string,string,number[],number][]=[
  ["Follow both branches","x^2+4x-1",[-3,1,4,-1],-4],
  ["A negative square term","-x^2+7",[-5,-1,0,7],-18],
  ["Subtract a negative term","2x^2-5x+3",[-2,2,-5,3],21],
  ["A half-unit input","4x^2+2x-6",[1.5,4,2,-6],6],
  ["A negative half","2x^2-6x+1",[-0.5,2,-6,1],4.5],
  ["A zero coefficient","3x^2-12",[2,3,0,-12],0]
];
for(const [title,rule,seed,value] of quad){
  const [x,a,b,c]=seed;
  ask(title,"Find the value of ~"+rule+"~ when ~x="+x+"~.","quadInput",seed,value,
    "Calculate the square of the input before using its coefficient.",
    "The square is ~"+signed(x)+"^2="+x*x+"~. The square term is ~"+a+times(x*x)+"="+a*x*x+"~.",
    "Add the remaining terms to get ~"+a*x*x+plus(b*x)+plus(c)+"="+value+"~.");
}
ask("Which sign was squared?","When ~x=-4~, find ~-x^2~ and ~(-x)^2~, in that order.","quadInput",[-4,-1,0,0],[-16,16],
  "In the first expression apply the leading minus after squaring.","The first result is ~-((-4)^2)=-16~.","For the second, ~-x=4~. Squaring gives 16.","ordered");
ask("A coefficient inside","For ~x=3~, evaluate ~(2x)^2~ and ~2x^2~, in order.","quadInput",[3,2,0,0],[36,18],
  "Does the 2 belong to the base?","For the first expression, square the product 6 to get 36.","For the second, double the square 9 to get 18.","ordered");
ask("Compare opposite inputs","The rule is ~x^2-2x~. Enter its values for ~x=4~ and ~x=-4~, in that order.","quadInput",[4,1,-2,0],[8,24],
  "The square stays the same. The linear term changes sign.","At 4 the output is ~16-8=8~.","At −4 the output is ~16+8=24~.","ordered");
ask("A square of a difference","Work out ~(x-3)^2~ at ~x=-2~. The model shows the equivalent rule ~x^2-6x+9~.","quadInput",[-2,1,-6,9],25,
  "Finish the subtraction before squaring.","Inside the bracket, ~-2-3=-5~. Its square is 25.","Check with ~4+12+9=25~.");
ask("Diagnose the missing brackets","A learner gets −9 for ~x^2~ when ~x=-3~. Which line correctly substitutes the input?","quadInput",[-3,1,0,0],"~(-3)^2~",
  "The base must include everything that replaces x.","The input is the whole number −3. Use it twice as a factor.","Only ~(-3)^2=(-3)(-3)=9~ represents this substitution.",["~-3^2~","~(-3)^2~","~2(-3)~"]);
ask("Value or variable?","Select every value of ~x~ from the cards that gives zero in ~x^2-x-6~.","quadInput",[0,1,-1,-6],"−2|3",
  "Try each number in both appearances of x.","At −2 the result is ~4+2-6=0~. At 3 it is ~9-3-6=0~.","At −3 the result is 6 and at 2 it is −4, so neither is a solution.",["−3","−2","2","3"]);

// 23–32. Pair the right value with each letter.
section("Two independent inputs",sub,5,[23,31],"Map each letter to its own value and track signed products.",
  ["Make a key","For ~3a-2b~ with ~a=4~ and ~b=-1~, write ~3(4)-2(-1)~. The result is ~12+2=14~."]);
const pairs:[string,string,number[],number][]=[
  ["Subtract a negative","5a-3b",[4,-2,5,-3],26],
  ["Balance the terms","4a+6b",[-3,2,4,6],0],
  ["Both inputs negative","2a-7b",[-8,-3,2,-7],5],
  ["Half steps","3a+5b",[1.5,0.5,3,5],7],
  ["One term vanishes","9a-2b",[0,-6,9,-2],12],
  ["Two deductions","-4a-3b",[7,-2,-4,-3],-22]
];
for(const [title,rule,seed,value] of pairs){
  const [a,b,k,l]=seed;
  ask(title,"Evaluate ~"+rule+"~ when ~a="+a+"~ and ~b="+b+"~.","twoInputs",seed,value,
    "Match the first input with a and the second with b. Include each sign in its coefficient.",
    "The terms are ~"+k+times(a)+"="+k*a+"~ and ~"+l+times(b)+"="+l*b+"~.",
    "Combine them to get ~"+k*a+plus(l*b)+"="+value+"~.");
}
ask("Exchange the inputs","Take ~a=7~ and ~b=2~. Give ~3a+b~ and then the result after exchanging the two inputs.","twoInputs",[7,2,3,1],[23,13],
  "Keep the coefficient 3 in its original position.","The first result is ~3(7)+2=23~.","After the exchange, ~3(2)+7=13~.","ordered");
ask("A score formula","Use ~S=8w-3l~ for a score with ~w~ wins and ~l~ losses. A team wins 6 games and loses 5. Find its score.","twoInputs",[6,5,8,-3],33,
  "Write the contribution from wins and losses separately.","Six wins contribute 48. Five losses contribute −15.","The score is ~48-15=33~.");
ask("Two substitutions, one answer","When ~a=-3~ and ~b=5~, select all expressions with value −1.","twoInputs",[-3,5,2,1],"~2a+b~|~b+2a~|~a+(a+b)~",
  "Use the same input each time a letter appears.","We have ~2a+b=-6+5=-1~. Reversing the order of addition leaves the value unchanged.","Also ~a+(a+b)=-3+2=-1~. In contrast, ~a+2b=-3+10=7~.",["~2a+b~","~a+2b~","~b+2a~","~a+(a+b)~"]);
ask("Which input changed?","For the rule ~2a+5b~, the value of ~a~ increases by 3 and ~b~ decreases by 1. What is the signed change in the output?","twoInputs",[3,-1,2,5],1,
  "Put the changes in the two input boxes.","The first term increases by 6 and the second changes by −5.","The total change is ~6-5=1~.");

section("Perimeters",formula,6,[33,40,46],"Find the actual lengths before using a perimeter rule and check whether a shape is possible.",
  ["Around a garden","A rectangle has length ~x+5~ m and width ~x~ m. At ~x=4~, use 9 and 4 in ~P=2(L+W)~. The fence needs ~2(9+4)=26~ m."]);
ask("A garden bed","A rectangle has length ~2x+3~ m and width ~x+1~ m. When ~x=5~, give its length, width and perimeter in metres, in that order.","fence",[5,2,3,1],[13,6,38],
  "Write each length before doubling the sum.","The length is ~2(5)+3=13~ m and the width is ~5+1=6~ m.","Use ~P=2(13+6)=38~ m.","ordered");
ask("A picture frame","The dimensions of a frame in centimetres are ~3x+4~ and ~x+2~. Find the perimeter in centimetres for ~x=6~.","fence",[6,3,4,2],60,
  "The four sides include two copies of each dimension.","The sides measure 22 cm and 8 cm.","The perimeter is ~2(22+8)=60~ cm.");
ask("A square mat","Every side of a square is ~x+3~ cm. Find its perimeter in centimetres when ~x=4.5~.","fence",[4.5,1,3,3],30,
  "A square uses the same length four times.","The side measures ~4.5+3=7.5~ cm.","The total is ~4\\times7.5=30~ cm.");
ask("Two perimeter rules","For length 12 m and width 7 m, choose every expression that gives the perimeter in metres.","fence",[7,1,5,0],"~2(12+7)~|~2\\times12+2\\times7~|~12+7+12+7~",
  "Count each side exactly once.","Walking around gives ~12+7+12+7=38~.","The two doubled forms give the same 38 m. The product 84 is the numerical area in square metres.",["~2(12+7)~","~12\\times7~","~2\\times12+2\\times7~","~12+7+12+7~"]);
ask("Gate in a fence","A yard has sides ~2x+1~ m and ~x+4~ m. A gate occupies 3 m of its boundary. At ~x=8~, how many metres of fencing are needed?","fence",[8,2,1,4],55,
  "Find the entire boundary and remove the gate length once.","The sides are 17 m and 12 m. The boundary is ~2(17+12)=58~ m.","The fencing length is ~58-3=55~ m.");
ask("An extra lap","A rectangular course measures ~4x~ m by ~x+5~ m. At ~x=10~, what total distance in metres is covered in three laps?","fence",[10,4,0,5],330,
  "One lap is one perimeter.","The sides are 40 m and 15 m. One lap is ~2(40+15)=110~ m.","Three laps cover ~3\\times110=330~ m.");
ask("A change without redrawing","A rectangle has dimensions ~3x+2~ and ~x+1~ centimetres. By how many centimetres does its perimeter increase as ~x~ goes from 4 to 6?","fence",[4,3,2,1],16,
  "Compare the extra length and width and remember both pairs of sides.","Length increases by 6 and width increases by 2.","The extra perimeter is ~2(6+2)=16~ cm.");
ask("A triangular sign","The sides of a triangular sign are ~x+3~, ~2x~ and ~x+5~ centimetres. Find its perimeter in centimetres for ~x=6~.","triangleSides",[9,12,11],32,
  "Substitute in all three sides. A triangle has no repeated pair unless stated.","The side lengths are 9 cm, 12 cm and 11 cm.","They form a triangle since ~9+11>12~. The perimeter is ~9+12+11=32~ cm.");
ask("An isosceles pennant","Two equal sides of a triangle each measure ~2x+1~ cm and its base measures ~x+2~ cm. Find the perimeter in centimetres at ~x=4~.","triangleSides",[9,9,6],24,
  "The expression for the equal side is used twice.","Each equal side is 9 cm and the base is 6 cm.","The total is ~9+9+6=24~ cm.");
ask("A broken model","A proposed triangle has sides ~x~, ~x+1~ and 11 cm. At ~x=5~, can these lengths enclose a triangle?","triangleSides",[5,6,11],"No, the sides lie in a straight line",
  "Compare the sum of the two shorter sides with 11.","Substitution gives 5, 6 and 11. The sum of the two shorter sides is exactly 11.","The sides meet only along a straight line. A triangle needs a strict inequality.",["Yes, the perimeter is 22 cm","No, the sides lie in a straight line","No, the two shorter sides leave a gap"]);
ask("A gap or a triangle?","The sides in centimetres would be ~x~, ~x+2~ and 15. Which values of ~x~ make a triangle? Select all.","triangleSides",[6,8,15],"7|9",
  "Test the two shorter lengths against the longest.","For 5 and 6 the two shorter lengths sum to 12 and 14 respectively.","For 7 and 9 they sum to 16 and 20. Both exceed 15, so both work.",["5","6","7","9"]);
ask("Find the missing side","A triangle has perimeter ~P=4x+7~ cm and two sides ~x+2~ and ~x+3~ cm. Determine the third side in centimetres for ~x=5~.","triangleSides",[7,8,12],12,
  "Subtract both known sides from the perimeter.","The perimeter is 27 cm. The two known sides are 7 cm and 8 cm.","The remaining length is ~27-7-8=12~ cm. Check ~7+8>12~.");
ask("A different unit","The dimensions of a nameplate are ~2x+8~ cm and ~x+1~ cm. At ~x=6~, give the perimeter in metres.","fence",[6,2,8,1],0.54,
  "Calculate in centimetres before converting.","The sides are 20 cm and 7 cm. The perimeter is ~2(20+7)=54~ cm.","Divide by 100 to get 0.54 m.");
ask("Check a perimeter claim","The sides of a rectangle are ~2x+1~ and ~x+3~. A pupil uses ~P=2(2x+1)+(x+3)~. At ~x=7~, by how many units does the pupil underestimate the perimeter?","fence",[7,2,1,3],10,
  "Which side is counted only once?","The length is 15 and the width is 10. The correct perimeter is 50. The pupil gets 40.","One width is missing, giving an underestimate of 10 units.");

section("Several letters",formula,5,[47,54],"Assign each value to its letter, calculate a grouped numerator and check the units.",
  ["Parallel bases","For a trapezium with parallel sides 6 cm and 14 cm and perpendicular height 5 cm, ~A=\\frac12(a+b)h=\\frac12(6+14)5=50~ square centimetres."]);
const areas:[string,number,number,number,number][]=[
  ["A garden plot",7,13,8,80],["A fabric panel",4.5,9.5,6,42],["A sloping window",12,5,4,34],
  ["A small label",3,5,2.5,10],["Unequal half units",6.5,10,3,24.75]
];
for(const [title,a,b,h,answer] of areas){
  ask(title,"A trapezium has parallel sides "+a+" cm and "+b+" cm. The perpendicular height is "+h+" cm. Find its area in square centimetres using ~A=\\frac12(a+b)h~.",
    "trapeziumArea",[a,b,h],answer,"The factor of one half applies to the entire sum of the bases.",
    "The mean of the bases is ~("+a+"+"+b+")\\div2="+(a+b)/2+"~ cm.","Multiply by the height to get ~"+(a+b)/2+times(h)+"="+answer+"~ square centimetres.");
}
ask("The wrong length","A trapezium has parallel sides 9 cm and 15 cm. The perpendicular height is 8 cm and a sloping side is 10 cm. Which measurement goes in place of ~h~ in ~A=\\frac12(a+b)h~? Give the length in centimetres.","trapeziumArea",[9,15,8],8,
  "Identify the distance measured at right angles between the parallel sides.","The sloping side is not the perpendicular distance.","Use 8 cm. This gives area ~12\\times8=96~ square centimetres.");
ask("An omitted bracket","For ~a=6~, ~b=12~ and ~h=4~, compare ~\\frac12(a+b)h~ and ~\\frac12a+bh~. Give the values in order.","trapeziumArea",[6,12,4],[36,51],
  "In the first expression both bases are inside the bracket.","The first gives ~\\frac12(18)4=36~.","The second gives ~3+48=51~.","ordered");
ask("Same area?","A trapezium has bases 7 cm and 17 cm and height 5 cm. Each base is increased by 2 cm. How many square centimetres are added to the area?","trapeziumArea",[7,17,5],10,
  "Use the change in the mean base length.","The original mean is 12 and the new mean is 14. The height stays 5.","Area goes from 60 to 70 square centimetres, an increase of 10.");
ask("Two matching bases","The two bases in ~A=\\frac12(a+b)h~ both have length 9 cm. The height is 7 cm. Calculate the area in square centimetres.","trapeziumArea",[9,9,7],63,
  "What is the mean of two identical lengths?","The mean is 9 cm, so the formula becomes the rectangle rule here.","The area is ~9\\times7=63~ square centimetres.");
ask("Working backwards to check","The parallel sides of a trapezium are 8 and 16 cm. Its area is 84 square centimetres. Find the height in centimetres, then verify it by substitution.","trapeziumArea",[8,16,5],7,
  "Find the area per centimetre of height.","The mean base length is 12 cm, giving ~12h=84~.","The height is 7 cm. Check ~\\frac12(8+16)7=84~.");

section("Inputs in a table",sub,6,[57,63,68],"Use the same rule for each row and check an unexpected entry.",
  ["Follow a row","For ~y=x^2+2x-1~ and ~x=-3~, the row contains ~y=9-6-1=2~. Its graph point is ~(-3,2)~."]);
const tables:[string,string,number[],number[]][]=[
  ["An increasing line","3x-2",[0,0,3,-2],[-5,-2,1]],
  ["A decreasing line","8-2x",[3,0,-2,8],[4,2,0]],
  ["Opposite inputs","x^2+4",[0,1,0,4],[5,4,5]],
  ["Shift the square","x^2-4x+3",[2,1,-4,3],[0,-1,0]],
  ["A negative leading term","6-x^2",[-1,-1,0,6],[2,5,6]],
  ["Positive and negative terms","2x^2+x-3",[0,2,1,-3],[-2,-3,0]]
];
for(const [title,rule,seed,answers] of tables){
  const [x,a,b,c]=seed;
  const pair=(t:number)=>[a?a+times(t)+"^2":"",b?(a&&b>0?"+":"")+b+times(t):"",plus(c)].join("");
  ask(title,"Complete the outputs of ~y="+rule+"~ for ~x="+(x-1)+", "+x+", "+(x+1)+"~ in this order.","valueTable",seed,answers,
    "Use the same expression for each row. Put brackets around any negative input.",
    "For the first two inputs, ~"+pair(x-1)+"="+answers[0]+"~ and ~"+pair(x)+"="+answers[1]+"~.",
    "For the final input, ~"+pair(x+1)+"="+answers[2]+"~. The outputs in order are "+answers.join(", ")+".","ordered");
}
ask("Repair the table","For ~y=x^2-3x+1~, a table lists ~(-1,5)~, ~(0,1)~, ~(1,-3)~ and ~(2,-1)~. Give the input in the incorrect pair and then its corrected output.","valueTable",[0,1,-3,1],[1,-1],
  "Evaluate the two terms containing x in each row.","The outputs for −1, 0, 1 and 2 are 5, 1, −1 and −1.","The incorrect row is at ~x=1~. The output should be ~1-3+1=-1~.","ordered");
ask("Read the ordered pair","For ~y=4-3x~, which point lies on the graph?","valueTable",[1,0,-3,4],"~(2,-2)~",
  "Substitute the first coordinate and compare with the second.","The outputs at 1, 2 and 3 are 1, −2 and −5.","Only ~(2,-2)~ matches both coordinates.",["~(1,7)~","~(2,-2)~","~(3,5)~"]);
ask("Equal outputs","For ~y=x^2-2x~, which two integer inputs from −2 to 4 inclusive give an output of 3? Give both inputs.","valueTable",[1,1,-2,0],[-1,3],
  "The rule can be written as ~y=(x-1)^2-1~.","For output 3, the square ~(x-1)^2~ must be 4.","The two possibilities are ~x-1=-2~ and ~x-1=2~, giving −1 and 3.");
ask("A constant change","For ~y=7-4x~, by how much does the output change when the input moves from 2 to 5? Give the signed change.","valueTable",[3,0,-4,7],-12,
  "Find the final output minus the initial output.","At 2 the output is −1 and at 5 it is −13.","The change is ~-13-(-1)=-12~. This is three steps of −4.");
ask("An input from the output","A table for ~y=5x+3~ contains a row with output −17. Find the input.","valueTable",[-3,0,5,3],-4,
  "Undo the addition and then divide by the coefficient.","The product ~5x~ must be −20.","The input is −4. Substitution gives ~5(-4)+3=-17~.");
ask("Predict a pattern","For the rule ~y=x^2~, the inputs 1, 2, 3 and 4 give 1, 4, 9 and 16. What is the next output and what is its increase from 16?","valueTable",[3,1,0,0],[25,9],
  "Use the rule for the next input, then subtract.","At ~x=5~ the output is ~5^2=25~.","The increase is ~25-16=9~. The successive increases are 3, 5, 7 and 9.","ordered");

section("Can we substitute?",sub,5,[69,74],"Identify an excluded input by testing the entire denominator.",
  ["A forbidden value","For ~\\frac{10}{x+1}~, the denominator is zero at ~x=-1~. There is no numerical output there. At ~x=0~ the expression has value 10."]);
ask("The missing entry","For ~y=\\frac{12}{x-3}~, which input must be excluded?","excluded",[0,3,12],3,
  "Find the value that makes the denominator zero.","Solving ~x-3=0~ gives 3.","Division by zero is undefined, so exclude 3.");
ask("A negative exclusion","Which value is not allowed in ~\\frac{5}{x+7}~?","excluded",[2,-7,5],-7,
  "Ask what must be added to 7 to give zero.","The equation ~x+7=0~ gives ~x=-7~.","The numerator stays 5. The zero denominator prevents division.");
ask("Either side of a gap","Find the outputs of ~y=\\frac{18}{x-2}~ for inputs 1 and 3, in order.","excluded",[1,2,18],[-18,18],
  "Compare the signs of the two denominators.","At 1 the divisor is −1 and the output is −18.","At 3 the divisor is 1 and the output is 18.","ordered");
ask("Zero above","Evaluate ~\\frac{0}{x-4}~ for ~x=2~.","excluded",[2,4,0],0,
  "Check that the denominator is non-zero.","The denominator is ~2-4=-2~.","Zero divided by −2 is zero.");
ask("Zero in both places","For ~\\frac{0}{x-4}~, what happens at ~x=4~?","excluded",[4,4,0],"There is no defined value",
  "A zero numerator does not remove the need to check the denominator.","The substitution gives ~0\\div0~.","Every number multiplied by zero gives zero, so there is no unique quotient. Division by zero is undefined.",["The answer is 0","The answer is 1","There is no defined value"]);
ask("Read all the cards","For ~y=\\frac{6}{x+2}~, select every input listed that gives a negative output.","excluded",[-3,-2,6],"−5|−3",
  "The numerator is positive. What sign must the divisor have?","The denominator is negative at −5 and −3. The corresponding outputs are −2 and −6.","At −2 the value is undefined. For 0 and 2 the results are positive.",["−5","−3","−2","0","2"]);
ask("Keep the fraction","For ~x=8~, evaluate ~\\frac{7}{x-2}~ exactly.","excluded",[8,2,7],"7/6",
  "Reduce the denominator before writing a decimal.","The divisor is ~8-2=6~.","The quotient is ~\\frac76~. Keep this fraction to avoid a rounding error.");
ask("Two minus signs","Calculate ~\\frac{-15}{x+4}~ when ~x=-9~.","excluded",[-9,-4,-15],3,
  "Work out the sign of the denominator.","The divisor is ~-9+4=-5~.","Dividing −15 by −5 gives 3.");
ask("A missing input","The rule ~y=\\frac{20}{x-1}~ gives output 5. Find the input.","excluded",[0,1,20],5,
  "What divisor turns 20 into 5?","The denominator must be 4, so ~x-1=4~.","The input is 5. Check ~20\\div(5-1)=5~.");
ask("A removable factor?","At which value of ~x~ is ~\\frac{3(x-5)}{x-5}~ undefined, even though it equals 3 for every other input?","cancelRatio",[6,5,3],5,
  "Use the original denominator before cancelling.","The denominator ~x-5~ is zero at 5. The original expression then has the form ~0\\div0~.","Cancellation assumes a non-zero common factor. The excluded input is 5.");

section("Costs and units",formula,5,[79,85],"Read what each variable measures and check the fixed charge is counted once.",
  ["One invoice","A parcel service uses ~C=pn+f~ dollars. At $1.50 per item with 8 items and a $3 fee, ~C=1.50(8)+3=15~ dollars."]);
const invoices:[string,string,number[],string][]=[
  ["Printing","posters",[12,1.25,4.5],"19.50"],
  ["Bookbinding","books",[7,2.8,5.9],"25.50"],
  ["Fruit order","baskets",[9,3.45,2],"33.05"],
  ["A small component","washers",[35,0.18,1.5],"7.80"],
  ["A reserved machine","parts",[0,4.7,7],"7.00"]
];
for(const [title,item,seed,value] of invoices){
  const [n,p,f]=seed,subtotal=(Math.round(p*100)*n/100).toFixed(2);
  ask(title,"Use ~C=pn+f~ dollars for "+n+" "+item+" at $"+p.toFixed(2)+" each, with a fixed charge of $"+f.toFixed(2)+" even on an empty order. Enter the bill in dollars to two decimal places.",
    "unitBill",seed,value,"The fixed charge occurs once. Substitute the item count for n.",
    "The subtotal is ~"+p.toFixed(2)+times(n)+"="+subtotal+"~ dollars.",
    "The bill is ~"+subtotal+"+"+f.toFixed(2)+"="+value+"~ dollars.", "precision");
}
ask("A repeated fee","Four tickets cost $6.50 each plus a single $3 fee. A buyer calculates ~4(6.50+3)~. By how many dollars is this too high?","unitBill",[4,6.5,3],9,
  "Compare a single fee with four copies of the fee.","The correct total is ~26+3=29~ dollars. The proposed total is 38 dollars.","The three unnecessary fees add ~3\\times3=9~ dollars.");
ask("The same order, two prices","Seven items cost $2.40 each plus $5 delivery from A. B charges $2.90 each plus $1 delivery. How many cents cheaper is the better offer?","unitBill",[7,2.4,5],50,
  "Use the full cost for each supplier.","A charges $21.80. B charges $21.30.","B is cheaper by $0.50, or 50 cents.");
ask("A discount after delivery","A buyer orders 8 items at $3.75 each and pays $4 delivery. A voucher removes $6 from the final bill. What is paid in dollars?","unitBill",[8,3.75,4],28,
  "Use ~C=pn+f~ first. Then apply the voucher once.","The items cost $30, so delivery brings the bill to $34.","Subtracting $6 leaves $28.");
ask("A unit mismatch","Printing costs 35 cents per sheet plus $2 setup. Use ~C=pn+f~ in dollars for 18 sheets. Give dollars to two decimal places.","unitBill",[18,0.35,2],"8.30",
  "Use the same currency unit in both terms.","35 cents is $0.35. The subtotal is ~18\\times0.35=6.30~ dollars.","The bill is $8.30 after adding the setup fee.","precision");
ask("Recover the charge","Eleven tickets at $4.20 each give a final bill of $51.70 including a flat fee. What was the flat fee in dollars? Give two decimal places.","unitBill",[11,4.2,0],"5.50",
  "Subtract the subtotal from the bill.","The ticket subtotal is ~11\\times4.20=46.20~ dollars.","The fixed fee is ~51.70-46.20=5.50~ dollars.","precision");

section("Read a formula in context",formula,5,[89,95],"Check the meaning of an input, the units of the output and the scale of the result.",
  ["A row number","A display uses ~4n+2~ lamps in row ~n~, starting at row 1. At row 3 it uses 14. Increasing the row number by one adds four lamps."]);
ask("A row of lanterns","The number of lanterns in row ~n~ is ~L=5n-2~, with rows numbered from 1. How many lanterns are in row 12?","plugIn",[12,5,-2],58,
  "Substitute the row number, not the previous number of lanterns.","The product is ~5\\times12=60~.","Subtract 2 to obtain 58 lanterns.");
ask("From one row to another","The rule ~T=4n+1~ gives the number of tiles in row ~n~. How many more tiles are used in row 10 than in row 6?","plugIn",[10,4,1],16,
  "Evaluate the same rule at both row numbers.","At 10 the output is 41. At 6 the output is 25.","There are ~41-25=16~ more tiles, four extra for each of four steps.");
ask("A cooling sensor","The temperature ~t~ hours after noon is modelled by ~C=18-2.5t~ in °C for ~0\\le t\\le10~. Find the temperature in °C at 20:00.","plugIn",[8,-2.5,18],-2,
  "First convert 20:00 to hours after noon.","The input is 8. The decrease is ~2.5\\times8=20~ °C.","The temperature is ~18-20=-2~ °C.");
ask("Distance from speed","A cyclist maintains 18 km/h for 1.5 hours. Use ~d=vt~ and find the distance in kilometres.","plugIn",[18,1.5,0],27,
  "The time is already measured in hours.","Use ~d=18\\times1.5~.","One hour covers 18 km and half an hour covers 9 km. The distance is 27 km.");
ask("A weekly balance","A savings rule is ~B=12w-17~ dollars after ~w~ full weeks. What is the balance in dollars after 9 weeks?","plugIn",[9,12,-17],91,
  "The 17 is deducted once.","At 9 weeks the amount before the deduction is ~12\\times9=108~.","The balance is ~108-17=91~ dollars.");
ask("A conversion rule","A temperature conversion uses ~F=1.8C+32~. When ~C=-10~, find ~F~.","plugIn",[-10,1.8,32],14,
  "The product is negative. Keep the constant positive.","The term ~1.8(-10)~ gives −18.","The converted temperature is ~-18+32=14~ degrees Fahrenheit.");
ask("A growing pattern","Pattern ~n~ contains ~n^2+2n~ dots. Find the numbers of dots in patterns 4 and 5, then the increase.","valueTable",[4,1,2,0],[24,35,11],
  "The square and the linear term both change.","At 4 the value is ~16+8=24~. At 5 it is ~25+10=35~.","The increase is ~35-24=11~.","ordered");
ask("Is every input meaningful?","A table predicts the number of chairs for ~n~ whole tables using ~4n+2~. Which inputs represent a positive whole number of tables?","valueTable",[2,0,4,2],"1|4",
  "The context may exclude values that the algebra can still evaluate.","A whole table count is an integer and the question requires a positive count.","Only 1 and 4 fit. Zero, a negative count and half a table are excluded.",["−1","0","0.5","1","4"]);
ask("A formula under test","The perimeter of a square is given by ~P=4x~. A student substitutes an area of 36 square centimetres for ~x~. What perimeter in centimetres should the student obtain instead?","fence",[6,1,0,0],24,
  "The input to the formula is a side length.","A square of area 36 square centimetres has side ~\\sqrt{36}=6~ cm.","The perimeter is ~4\\times6=24~ cm.");
ask("A time input","The distance in kilometres is ~d=12t~ with time in hours. Find the distance in kilometres after 45 minutes.","plugIn",[0.75,12,0],9,
  "Use time in the units required by the formula.","The time is ~45\\div60=0.75~ hour.","The distance is ~12\\times0.75=9~ km.");

section("Keep a complete calculation",formula,6,[99,103,106],"Combine operations in stages and test an exceptional input before simplifying.",
  ["One grouping at a time","For ~T=\\frac{2a^2-b}{c+1}~ with ~a=-2~, ~b=5~ and ~c=2~, the numerator is ~8-5=3~ and the denominator is 3. The quotient is 1."]);
ask("A formula with a square","Calculate ~T=\\frac{3a^2+2b}{c-1}~ when ~a=-3~, ~b=-6~ and ~c=4~.","quadInput",[-3,3,0,-12],5,
  "Calculate the whole numerator using the square branch. Check the divisor separately.","The numerator is ~3(-3)^2+2(-6)=27-12=15~. The denominator is ~4-1=3~.","The result is ~15\\div3=5~.");
ask("A bracket that moves","Find ~M=2(p-q)^2+q~ for ~p=-2~ and ~q=3~.","quadInput",[-5,2,0,3],53,
  "Use the entire difference as the square input.","The difference is ~-2-3=-5~. Squaring gives 25.","Then ~2(25)+3=53~.");
ask("One letter in two positions","Evaluate ~\\frac{2x+5}{x-3}~ at ~x=-2~. Give the exact value.","excluded",[-2,3,1],"-1/5",
  "The input is negative in both places.","The numerator is ~2(-2)+5=1~. The denominator is ~-2-3=-5~.","The value is ~1\\div(-5)=-\\frac15~.");
ask("An average of signed values","The formula is ~A=\\frac{2p+3q}{5}~. Find ~A~ if ~p=-4~ and ~q=7~.","twoInputs",[-4,7,2,3],2.6,
  "Get both terms of the numerator before dividing.","The numerator is ~2(-4)+3(7)=-8+21=13~.","Divide by 5 to get ~\\frac{13}{5}=2.6~.");
ask("The wrong sign on a square","A student says ~3-2x^2=21~ for ~x=-3~. Give the correct result and then the absolute size of the student’s error.","quadInput",[-3,-2,0,3],[-15,36],
  "The square of a negative input is positive. Its coefficient can still be negative.","The correct value is ~3-2(9)=-15~.","The difference is ~21-(-15)=36~.","ordered");
ask("A zero bottom","For ~R=\\frac{a+b}{a-b}~, select every input pair for which the formula has no value.","excluded",[2,2,4],"~(2,2)~|~(-3,-3)~|~(0,0)~",
  "Find the condition on a and b that makes the divisor zero.","The denominator ~a-b~ vanishes exactly when ~a=b~.","The equal pairs are (2, 2), (−3, −3) and (0, 0). The last one gives zero in both parts but is still excluded.",["~(2,2)~","~(2,-2)~","~(-3,-3)~","~(0,0)~","~(0,1)~"]);
ask("A changing denominator","Evaluate ~\\frac{12}{(p-q)^2}~ for ~p=2~ and ~q=5~. Give the exact answer.","excluded",[9,0,12],"4/3",
  "The bracket is the base of the power.","The difference is −3. Its square is 9, so the divisor is positive.","The result is ~\\frac{12}{9}=\\frac43~.");
ask("A rule with a restricted input","At which positive input does ~\\frac{15}{x^2-9}~ have no value?","quadInput",[3,1,0,-9],3,
  "Look for a zero of the denominator. Only a positive input is requested.","Solve ~x^2-9=0~ to obtain ~x^2=9~.","Both 3 and −3 would make the divisor zero. Only 3 is positive.");
ask("Two paths to an answer","For ~x=-1.5~, evaluate ~(x+2)^2~ and ~x^2+4x+4~. Give both answers in order.","quadInput",[-1.5,1,4,4],[0.25,0.25],
  "Use the bracket first on one path and calculate the square term first on the other.","The first path gives ~(-1.5+2)^2=0.5^2=0.25~.","The second gives ~2.25-6+4=0.25~. A match at this input is a useful check.","ordered");

section("Exit check",sub,6,[108,109,110],"Check a signed input, a perimeter and a restriction without a worked example.");
ask("Exit · Use the sign twice","Evaluate ~2x^2+3x-4~ at ~x=-4~.","quadInput",[-4,2,3,-4],16,
  "Replace both occurrences of x by the same signed number.","The square term is 32 and the linear term is −12.","The output is ~32-12-4=16~.");
ask("Exit · Border length","A rectangular card measures ~3x+1~ cm by ~x+4~ cm. What is the perimeter in centimetres when ~x=5~?","fence",[5,3,1,4],50,
  "Find both dimensions and count each twice.","The two lengths are ~3(5)+1=16~ and ~5+4=9~ cm.","The perimeter is ~2(16+9)=50~ cm.");
ask("Exit · A gap in the table","For ~y=\\frac{16}{x+4}~, enter the excluded input and then the output at ~x=-6~.","excluded",[-6,-4,16],[-4,-8],
  "Check the denominator before dividing.","The denominator is zero at −4. That input is excluded.","For −6 the denominator is −2, so the output is ~16\\div(-2)=-8~.","ordered");

export const substitutionDeck=assemble(course[9],groups,cards,{model:"plugIn",seed:[-3,6,1]},{
  hook:"A learner uses −3 twice in the same rule. How can one term be positive and the other negative?",
  objective:"Substitute whole values into expressions and formulae, calculate perimeters, build tables and spot an impossible input.",
  success:"I can show every substitution, check the units, trace an input in a table and explain a zero denominator.",
  codes:"C2.1 / E2.1 · C2.5 / E2.5 · Applications of 5.2, 2.7 and 2.10",
  homework:"Build a five-row table for ~y=x^2-3x~ with inputs from −1 to 3. For the same inputs try ~y=6\\div(x-1)~. Identify the missing output and explain why it cannot be filled.",
  examples,
  notes:[
    ["Replace every copy","Write the rule. Make a key for the letters. Substitute the same value for each occurrence of that letter."],
    ["Protect a sign","For ~x=-5~, replace ~x^2~ with ~(-5)^2~. A leading minus outside the square stays outside."],
    ["Perimeter","Substitute into each side first. For a rectangle use ~P=2(L+W)~. For a triangle add three valid lengths. Use length units."],
    ["Area","For a trapezium with parallel sides a and b and perpendicular height h, use ~A=\\frac12(a+b)h~. Area uses square units."],
    ["Tables and restrictions","Read one row at a time. Calculate a denominator before dividing. If it is zero, the formula gives no value for that input."],
    ["Interpret the answer","Convert all inputs to the units used by the formula. Test whether the input is meaningful, and check the result against a nearby value or an estimate."]
  ]
});
