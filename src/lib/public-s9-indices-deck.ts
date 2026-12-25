import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-indices";

const algebra="lower-0862-s9-expressions",measure="lower-0862-s9-units-volume";
const trail="s9PowerTrail",law="s9SignedIndices",split="s9SplitPower",box="s9PowerBox";
section("Follow a pattern through zero",reader,10,[1,2,4,6,8],
  "An index tells you how many copies of a base to multiply when the index is a positive integer. Step down one index by dividing by the base. This backwards step requires a non-zero base.",
  ["One step further","The values ~4^3=64~, ~4^2=16~ and ~4^1=4~ each come from dividing by four. Divide once more to get ~4^0=1~."]);
ask("A pattern of points","On a plot of ~y=3^n~ for integer n, compare the points at n = 1, 2 and 3. By what factor does the height multiply at each step to the right?",trail,[3,2,1,0],3,
  "Calculate the three heights.","They are 3, 9 and 27.","Each is three times the previous height.");
ask("A step to the left","A power ladder shows ~5^3=125~. Move one index to the left. What is the new value?",trail,[5,3,0,0],25,
  "Reverse one multiplication by five.","Lowering the index gives ~5^2~.","Divide 125 by five to get 25.");
ask("Join the factors","Write ~7^2\\times7^3~ as one power of seven. Give its index.",law,[7,2,3,0,0],5,
  "Count copies of the same base in the product.","There are two copies followed by three more.","The combined power is ~7^5~, with index 5.");
ask("Cancel equal factors","Write ~6^8\\div6^3~ as a power of six. Give the remaining index.",law,[6,8,3,1,0],5,
  "Cancel three factors against three of the eight.","The remaining number of copies is ~8-3~.","The index is 5.");
ask("Repeat a product","Express ~(2^4)^3~ as a single power of 2. Give its index.",law,[2,4,3,2,0],12,
  "Write three groups, each with four copies of 2.","The number of factors is ~4+4+4~.","This makes ~2^{12}~, with index 12.");
ask("An identity to test","For any non-zero base a, select all expressions equal to 1.",law,[3,4,4,1,0],"~a^4\\div a^4~|~a^0~",
  "Try a = 3. Then explain by cancellation which statements hold for every allowed base.",
  "Dividing a non-zero power by itself gives 1. The quotient rule gives index zero.","Both ~a^4\\div a^4~ and ~a^0~ equal 1. The other two do not always do so.",["~a^4\\div a^4~","~a^0~","~a^1~","~a^4-a^4~"]);
ask("The zero rung","Find ~9^0~ by stepping down from ~9^1~.",trail,[9,0,0,0],1,
  "Divide the previous value by the base.","Start with 9 and divide it by 9.","The answer is 1.");
ask("A restriction","The ladder argument gives ~a^0=a^1\\div a~. Which base must be excluded from this argument?",trail,[2,0,0,0],0,
  "Check the divisor on the right.","Division by zero is undefined.","The argument excludes zero. It does not assign a value to ~0^0~.");
section("Cross into negative indices",reader,8,[9,10,12,13],
  "A negative integer index gives the reciprocal of the matching positive power. The minus sign on the index does not make a positive base negative.",
  ["Another step","Starting with ~5^0=1~, divide by 5 to get ~5^{-1}=1/5~. Divide again to obtain ~5^{-2}=1/25~."]);
ask("Below one","Find the value one rung below ~8^0~ on the ladder of powers of 8.",trail,[8,0,0,0],"1/8",
  "Move backwards by dividing by 8.","The starting value is 1.","The new value is ~8^{-1}=1/8~.");
ask("More factors below the line","Evaluate ~3^2\\div3^5~ as a fraction.",law,[3,2,5,1,0],"1/27",
  "Cancel the numerator against the denominator.","Three factors of 3 remain in the denominator.","The value is ~3^{-3}=1/27~.");
ask("Read a negative index","Calculate ~4^{-3}~.",trail,[4,-3,0,0],"1/64",
  "Find the positive cube first.","The cube of 4 is 64.","Its reciprocal is ~1/64~.");
ask("Check a sign","Jia claims that ~2^{-4}=-16~. What is the correct value?",law,[2,0,4,1,0],"1/16",
  "Write the power as a quotient starting from 1.","The positive fourth power is 16.","The negative index means divide 1 by 16, giving ~1/16~.");
ask("Two negative indices","Find the value of ~5^{-3}\\div5^{-2}~.",law,[5,-3,-2,1,0],"1/5",
  "Subtract the entire second index.","The new index is ~-3-(-2)=-1~.","This gives ~5^{-1}=1/5~.");
function partner(title:string,b:number,m:number,t:number,divide:boolean,answer:number){
  const sign=divide?"\\div":"\\times";
  ask(title,"Find the integer n in ~"+b+"^{"+m+"}"+sign+b+"^n="+b+"^{"+t+"}~.",split,[b,t,m,Number(divide),0],answer,
    divide?"Subtract n from the first index.":"Add n to the first index.",
    "The common base gives ~"+m+(divide?"-n":"+n")+"="+t+"~.",
    "Solving gives ~n="+answer+"~. Substitute to check the target index "+t+".");
}
section("Find a missing index",reader,8,[14,17,22],
  "For a fixed positive base greater than one, different integer indices give different powers. Match the indices and solve the resulting addition or subtraction.",
  ["An unknown divisor","If ~3^2\\div3^n=3^5~, then ~2-n=5~. The index n is −3. Dividing by a small reciprocal increases the result."]);
partner("Step up to five",2,3,5,false,2);
partner("Reach index zero",7,5,0,false,-5);
partner("Move left from zero",10,0,-3,false,-3);
partner("Cross zero to the right",3,-4,2,false,6);
partner("Stay below zero",5,-2,-5,false,-3);
partner("Cancel to one",6,4,0,true,4);
partner("A larger denominator",4,2,-3,true,5);
partner("Divide by a reciprocal",2,1,4,true,-3);
partner("Two steps left",8,-1,-3,true,2);
partner("Make a negative divisor index",3,-5,-2,true,-3);

section("Match equivalent powers",reader,8,[24,29,32],
  "A reciprocal of a power has the opposite index. A power of a reciprocal can also be written as a single negative power. Give an exact fraction when a decimal would repeat.",
  ["Read in either direction","The statements ~2^{-5}=1/32~ and ~1/32=2^{-5}~ express the same value. A product with this power is one if the partner is ~2^5~."]);
function indexOf(title:string,b:number,d:number,m:number){
  ask(title,"For which integer n is ~"+b+"^n=\\frac{1}{"+d+"}~?",split,[b,m,0,0,0],m,
    "Find a positive power equal to the denominator.","The denominator is ~"+b+"^{"+(-m)+"}="+d+"~.",
    "Taking the reciprocal reverses the sign of the index. Hence ~n="+m+"~.");
}
indexOf("A sixteenth in base four",4,16,-2);
indexOf("A thousandth",10,1000,-3);
indexOf("An eighty-first",3,81,-4);
indexOf("A unit fraction in base six",6,216,-3);
indexOf("One sixty-fourth in base eight",8,64,-2);
ask("The reciprocal partner","Which integer n gives ~2^{-5}\\times2^n=1~?",split,[2,0,-5,0,0],5,
  "The target index is zero.","Solve ~-5+n=0~.","The missing index is 5.");
ask("A fraction target","Find n if ~3^2\\times3^n=1/27~.",split,[3,-3,2,0,0],-5,
  "Write the right side as a signed power of 3.","The target index is −3. Hence ~2+n=-3~.","Subtract 2 to get ~n=-5~.");
ask("Whole-number target","Solve ~5^{-2}\\div5^n=125~ for integer n.",split,[5,3,-2,1,0],-5,
  "The target is the cube of 5.","The index equation is ~-2-n=3~.","The partner is −5 since ~-2-(-5)=3~.");
ask("One base, two forms","Find n if ~4^n=2^{-6}~.",split,[4,-3,0,0,0],-3,
  "Express the base 4 in powers of two.","Then ~2^{2n}=2^{-6}~.","So ~2n=-6~ and ~n=-3~.");
ask("Rewriting a decimal","Which integer n satisfies ~10^n=0.0001~?",split,[10,-4,0,0,0],-4,
  "Count decimal shifts starting at 1.","Four divisions by ten give one ten-thousandth.","The index is −4.");
section("Apply the laws to letters",algebra,11,[34,36,38,40,43,47],
  "The base can be a letter. Use non-zero bases throughout these calculations. Handle numerical coefficients separately from the indices. Substitute a number to check a result, then explain why the law works in general.",
  ["A quotient of terms","For non-zero x, ~12x^2\\div(3x^5)=4x^{2-5}=4x^{-3}~. An equivalent form with a positive index is ~4/x^3~."]);
ask("Join unlike signs","For non-zero x, simplify ~x^5\\times x^{-3}~ to ~x^n~. Give n.",law,[2,5,-3,0,0],2,
  "The negative power cancels some, but not all, factors of x.","The index is ~5+(-3)~.","This gives ~x^2~, so n is 2.");
ask("Both below zero","For non-zero y, give the index in ~y^{-4}\\times y^{-2}=y^n~.",law,[3,-4,-2,0,0],-6,
  "Add the two signed indices.","The sum is ~-4+(-2)=-6~.","The product is ~y^{-6}~, or ~1/y^6~.");
ask("Subtract a negative","For non-zero p, write ~p^3\\div p^{-4}~ as one power of p. Enter its index.",law,[2,3,-4,1,0],7,
  "Dividing by the reciprocal has the effect of multiplying.","Subtracting −4 adds four to 3.","The simplified index is 7.");
ask("Divide two reciprocals","For non-zero k, give the index of k after simplifying ~k^{-7}\\div k^{-2}~.",law,[3,-7,-2,1,0],-5,
  "Write brackets around the divisor’s index.","The difference is ~-7-(-2)=-5~.","The quotient is ~k^{-5}~.");
ask("Raise a reciprocal","For non-zero t, simplify ~(t^{-2})^{-3}=t^n~. Find n.",law,[4,-2,-3,2,0],6,
  "A power raised to a power uses a product of indices.","The product is ~(-2)\\times(-3)~.","The index is positive six.");
ask("A coefficient product","For non-zero x, write ~3x^{-2}\\times5x^7~ in the form ~cx^n~. Give c then n.",law,[2,-2,7,0,0],[15,5],
  "Multiply the numbers and add the indices.","The coefficient is ~3\\times5=15~. The index is ~-2+7=5~.","The term is ~15x^5~.","ordered");
ask("A coefficient quotient","For non-zero x, write ~20x^2\\div(4x^6)~ as ~cx^n~. Give c then n.",law,[2,2,6,1,0],[5,-4],
  "Divide both numerical and variable parts.","The coefficient is 5. The index is ~2-6=-4~.","The result is ~5x^{-4}~.","ordered");
ask("A whole bracket","For non-zero x, simplify ~(3x^{-2})^2~ to ~cx^n~. Give c then n.",law,[2,-2,2,2,0],[9,-4],
  "The square applies to both factors.","Square 3 and multiply the index −2 by 2.","The result is ~9x^{-4}~.","ordered");
ask("Complete cancellation","For non-zero y, simplify ~8y^{-3}\\times 2y^3~ to a number.",law,[2,-3,3,0,0],16,
  "Check the final index before using the coefficient.","The powers multiply to ~y^0=1~.","Only ~8\\times2=16~ remains.");
ask("Two different letters","For non-zero x and y, simplify ~x^{-3}y^4\\times x^5y^{-6}~. Give the index of x followed by the index of y.",law,[2,-3,5,0,0],[2,-2],
  "Group like bases before applying the law.","For x use ~-3+5=2~. For y use ~4+(-6)=-2~.","This gives ~x^2y^{-2}~.","ordered");
ask("Division by a term","For non-zero a and b, simplify ~a^{-1}b^2\\div(a^2b^{-3})~. Give the indices of a and b respectively.",law,[3,-1,2,1,0],[-3,5],
  "Subtract each divisor index from the one above it.","For a use ~-1-2=-3~. For b use ~2-(-3)=5~.","The result is ~a^{-3}b^5~.","ordered");
ask("A negative base in brackets","Find ~(-3)^{-2}~.",trail,[3,-2,0,0],"1/9",
  "The brackets make −3 the base. Square it before taking the reciprocal.","The product of two factors of −3 is 9.","Its reciprocal is ~1/9~.");
ask("Outside the power","Evaluate ~-3^{-2}~, with no brackets around the minus sign.",trail,[3,-2,0,0],"-1/9",
  "The leading minus is outside the power.","The power ~3^{-2}~ is ~1/9~.","Applying the leading minus gives ~-1/9~.");
ask("Spot a wrong law","A learner writes ~2^3+2^4=2^7~. Evaluate the left side.",law,[2,3,4,0,0],24,
  "The model combines powers by multiplication. Compare that with the plus sign in the question.",
  "On the left, add 8 and 16.","The sum is 24. The right side 128 would be the product.");
section("Check a generalisation",algebra,4,[49],
  "Test a proposed rule with an example. A counterexample can refute a claim. To justify a rule for every allowed input, use the index laws.",
  ["What stays fixed?","For non-zero a, changing the indices from 2 and 3 to 1 and 4 keeps the product at ~a^5~. In general, ~a^{m-1}a^{n+1}=a^{m+n}~."]);
ask("A ladder challenge","A power of 3 has value ~1/81~. After moving six rungs towards larger indices, what is its new value?",trail,[3,-4,0,1],9,
  "Start at index −4 and add six.","The new index is 2.","The new value is ~3^2=9~.");
ask("Count the matching cards","Choose each of m and n independently from −2, −1, 0, 1, 2. How many ordered pairs satisfy ~2^m\\times2^n=2~?",law,[2,-1,2,0,0],4,
  "Identify the pairs with index sum one.","They are (−1, 2), (0, 1), (1, 0) and (2, −1).","All four work. Starting with −2 would require 3, which is outside the list.");

section("Scale a piece of material",measure,7,[50,51,55],
  "Use powers of the same base for the side lengths. Add two indices for rectangular area and three for cuboid volume. Keep the length unit fixed before multiplying.",
  ["A small block","Dimensions ~2^{-1}~, ~2^{-2}~ and ~2^2~ metres give volume ~2^{-1-2+2}=2^{-1}=1/2~ m³. The result describes space even though its numerical value is below one."]);
ask("Rectangle of foil","A rectangular piece has lengths ~2^{-2}~ m and ~2^{-1}~ m. Find its area in m².",box,[2,-2,-1,0,0,30],"1/8",
  "Use the product law for powers of two.","The area is ~2^{-2-1}=2^{-3}~ square metres.","The numerical area is ~1/8~.");
ask("A fractional cube","A cube has side ~3^{-1}~ m. Find its volume in m³.",box,[3,-1,-1,-1,1,28],"1/27",
  "Use the same length in all three directions.","The volume is ~(3^{-1})^3=3^{-3}~ cubic metres.","This is ~1/27~ m³.");
ask("A longer cuboid","A block has width ~2^{-2}~ m, depth ~2^1~ m and height ~2^{-1}~ m. Find its volume in m³.",box,[2,-2,1,-1,1,32],"1/4",
  "Add three indices including their signs.","The index is ~-2+1-1=-2~.","The volume is ~2^{-2}=1/4~ m³.");
ask("Replace the width","A panel has width ~5^{-1}~ m and length ~5^2~ m. What is the area in m²?",box,[5,-1,2,0,0,35],5,
  "Estimate first. The short side is a fifth of a metre.","The new index is ~-1+2=1~.","The result is ~5^1=5~ m².");
ask("Recover the height index","A cuboid of volume 1 m³ has width ~3^{-1}~ m, depth ~3^{-1}~ m and height ~3^n~ m. Find n.",box,[3,-1,-1,0,1,38],2,
  "Use zero for the index of the numerical volume.","The index equation is ~-1-1+n=0~.","Add 2 to both sides to find n = 2. Test this height in the model.");
ask("Keep the volume","A cuboid has width ~2^{-1}~ m, depth ~2^1~ m and height ~2^{-2}~ m. Multiply its width by 2 and divide its height by 2. What is the new volume in m³?",box,[2,-1,1,-2,1,34],"1/4",
  "Change the width and height indices by opposite amounts.","The new powers have indices 0, 1 and −3. Their sum is −2.","The volume remains ~2^{-2}=1/4~ m³.");
section("Exit check",reader,4,[56,57,58],"Give an exact value or a single index. State which law justifies each simplification.");
ask("Exit · A quotient","Compute ~7^{-3}\\div7^{-1}~.",law,[7,-3,-1,1,0],"1/49",
  "Subtract the negative divisor index.","The result has index ~-3-(-1)=-2~.","The value is ~1/49~.");
ask("Exit · A missing power","Find the integer n satisfying ~6^{-2}\\times6^n=6^4~.",split,[6,4,-2,0,0],6,
  "Which number adds to −2 to give four?","The equation is ~-2+n=4~.","Therefore n = 6.");
ask("Exit · A repeated power","For non-zero x, what is the index after simplifying ~(x^3)^{-2}\\times x^4~?",law,[2,-6,4,0,0],-2,
  "Multiply the bracket indices before adding the final index.","The bracket gives ~x^{-6}~.","The resulting index is ~-6+4=-2~.");

export const stageNineIndicesDeck=assemble(lowerLessons[171],groups,cards,{model:trail,seed:[3,0,0,0]},{
  hook:"One step to the right multiplies by the base. What must happen if you keep moving left past index one?",
  objective:"Explain zero and negative integer powers, apply index laws to products, quotients and brackets and interpret fractional side lengths.",
  success:"I can use a reciprocal, match equivalent powers, check an index rule with an example and distinguish a negative base from a negative index.",
  codes:"9Ni.02 · 9Ae.02 · TWM.01 · TWM.02",
  homework:"Pick two non-zero bases greater than one. Make a chart of powers from index −3 to 3. Construct three different products and two quotients with the same value for one base. Explain why the same index equalities work for the other base.",
  examples,notes:[
    ["Non-zero base","~a^0=1~. For a positive integer n, ~a^{-n}=1/a^n~."],
    ["Multiply","~a^m a^n=a^{m+n}~."],
    ["Divide","~a^m/a^n=a^{m-n}~."],
    ["Power","~(a^m)^n=a^{mn}~."],
    ["Signs","~(-2)^2=4~ while ~-2^2=-4~."]
  ]
});
