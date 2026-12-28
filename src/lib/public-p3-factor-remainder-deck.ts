import {advancedLessons} from "./public-advanced-lessons";
import type {P3FactorRemainderModel} from "./public-p3-factor-remainder-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3FactorRemainderModel>();
const value="p3RemainderValue",fraction="p3DivisorRoot",factor="p3TestFactor",pair="p3MatchConditions",roots="p3RootList";
const start=(...v:number[])=>[...v,0];


section("Remove the quotient by substitution",undefined,9,[1,2,4],
  "Dividing P by ~x-r~ gives ~P(x)=(x-r)Q(x)+R~ with constant R. Substitute ~x=r~. The product vanishes, so ~R=P(r)~. Choose the input by setting the divisor equal to zero, then evaluate the original polynomial.",
  ["A negative input","Find the remainder when ~x^3-4x+7~ is divided by ~x+3~. The divisor is zero at ~-3~. Hence ~R=(-3)^3-4(-3)+7=-27+12+7=-8~. A negative remainder is valid."]);
ask("Choose the sign","Find the remainder when ~x^3-2x^2-3x+6~ is divided by ~x+2~.",
  value,start(-2,0,0),-4,"Solve for the zero of the divisor.",
  "The input is ~-2~. The four terms give ~-8,-8,6,6~.",
  "Their sum is ~-8-8+6+6=-4~. This constant is the remainder.");
ask("Keep the brackets","Find the remainder when ~2x^3+x^2-5x-2~ is divided by ~x+1~.",
  value,start(-1,1,0),2,"An even power of a negative input is positive.",
  "Use ~x=-1~. Then ~P(-1)=2(-1)^3+(-1)^2-5(-1)-2~.",
  "Collect the terms to obtain ~-2+1+5-2=2~.");
ask("Evaluate a quartic","What is the remainder on dividing ~x^4-3x^2+2x-1~ by ~x-2~?",
  value,start(2,2,0),7,"Use the same input for each occurrence of x.",
  "At ~x=2~ the divisor is zero, so the remainder is ~P(2)~.",
  "Compute ~16-12+4-1=7~.");
ask("Use a known remainder","P leaves remainder 5 on division by ~x-3~. Find the remainder when ~2P(x)-x^2~ is divided by ~x-3~.",
  value,start(3,0,-1),1,"What does the first statement tell you about P at 3?",
  "The first remainder gives ~P(3)=5~.",
  "Substitute into the new expression. Its remainder is ~2(5)-3^2=1~.");
ask("Opposite inputs","Divide ~P(x)=x^3-4x+3~ separately by ~x-1~ and ~x+1~. Give the two remainders in that order.",
  value,start(1,4,0),[0,6],"Write the required inputs in order first.",
  "The first input is 1, giving ~P(1)=1-4+3=0~.",
  "The second input is ~-1~, giving ~P(-1)=-1+4+3=6~.","ordered");

section("Use a non-monic divisor",undefined,10,[6,7,8,10],
  "For ~D(x)=ax+b~ with ~a\\ne0~, substitute ~r=-b/a~ in ~P=DQ+R~. The remainder is still exactly ~P(r)~. Scaling D by a non-zero constant changes Q but leaves its zero and the remainder unchanged.",
  ["An exact rational value","For ~P(x)=3x^2-x+2~ and divisor ~2x+1~, use ~x=-1/2~. Then ~R=3/4+1/2+2=13/4~. There is no additional division by 2."]);
ask("A half input","Divide ~x^3-2x^2-3x+6~ by ~2x-1~. Give the exact remainder.",
  fraction,start(1,0,2),"33/8","Solve the linear equation first, then use eighths.",
  "The divisor vanishes at ~1/2~. Substitute to get ~1/8-1/2-3/2+6~.",
  "With denominator 8 this becomes ~(1-4-12+48)/8=33/8~.");
ask("A negative fraction","Find the remainder on division of ~2x^3+x^2-5x-2~ by ~3x+2~.",
  fraction,start(-2,1,3),"32/27","Use a common denominator of 27.",
  "Set ~x=-2/3~. The terms give ~-16/27+4/9+10/3-2~.",
  "Their sum is ~(-16+12+90-54)/27=32/27~.");
ask("Reverse the divisor order","Find the remainder when ~2x^2-3x+1~ is divided by ~2-3x~.",
  fraction,start(2,3,3),"-1/9","The divisors with opposite signs have the same zero.",
  "Solve ~2-3x=0~ to get ~x=2/3~. The divisor ~3x-2~ gives the same input.",
  "The remainder is ~2(4/9)-3(2/3)+1=8/9-2+1=-1/9~.");
ask("A fourth power","Give the remainder when ~x^4-3x^2+2x-1~ is divided by ~4x+1~.",
  fraction,start(-1,2,4),"-431/256","The fourth power has denominator 256.",
  "The input ~-1/4~ gives ~1/256-3/16-1/2-1~.",
  "Collect the numerator ~1-48-128-256=-431~. The exact remainder is ~-431/256~.");
ask("Scale the divisor","P has remainder 7 when divided by ~2x-3~. What is the remainder for the same P divided by ~9-6x~?",
  fraction,start(3,3,2),7,"Compare the two divisor zeros.",
  "Since ~9-6x=-3(2x-3)~, both divisors vanish at ~3/2~.",
  "The first statement gives ~P(3/2)=7~. This is also the second remainder.");

section("Use zero as the factor test",undefined,10,[11,12,14],
  "The factor theorem is the zero-remainder case. If ~P(r)=0~, then ~P(x)=(x-r)Q(x)~. Conversely, a factor ~x-r~ forces ~P(r)=0~. Show the substitution and its result to justify a factor.",
  ["Choose a constant","Suppose ~x-2~ is a factor of ~x^3+3x+k~. We need ~P(2)=8+6+k=0~, so ~k=-14~. Checking gives ~8+6-14=0~, as required."]);
ask("Translate the graph","What constant k must be added to ~x^3-2x^2-3x+6~ so that ~x-1~ is a factor?",
  factor,start(1,0,0),-2,"The vertical shift must bring the point at x = 1 to the axis.",
  "At 1 the current height is ~1-2-3+6=2~.",
  "Require ~2+k=0~. Hence ~k=-2~, which gives zero remainder.");
ask("Select the linear factors","Select all listed factors of ~2x^2-3x+1~.",
  factor,start(1,3,0),"x − 1|2x − 1","Test the whole and fractional zeros.",
  "Both ~P(1)=2-3+1=0~ and ~P(1/2)=1/2-3/2+1=0~.",
  "Indeed ~P=(x-1)(2x-1)~. The negative inputs ~-1~ and ~-1/2~ give positive values, so neither other option works.",
  ["x + 1","x − 1","2x − 1","2x + 1"]);
ask("Find the other factor","Show that ~x-1~ divides ~x^3-4x+3~. Enter a and b for the quotient ~x^2+ax+b~.",
  factor,start(1,4,0),[1,-3],"Once the remainder is zero, compare coefficients.",
  "Substitute 1 to get ~1-4+3=0~. Expand ~(x-1)(x^2+ax+b)~.",
  "The square coefficient is ~a-1=0~ and the constant is ~-b=3~. Thus ~a=1~, ~b=-3~. Check ~b-a=-4~.","ordered");
ask("Factor with a fractional zero","If ~2x+1~ divides ~4x^3+kx-3~, find k.",
  fraction,start(-1,1,2),-7,"Substitute the signed half before collecting terms.",
  "We need ~4(-1/2)^3-k/2-3=0~.",
  "Multiplying by 2 gives ~-1-k-6=0~, so ~k=-7~. Substitution confirms ~-1/2+7/2-3=0~.");
ask("An unknown square coefficient","Find a if ~x+2~ is a factor of ~x^3+ax^2-3x+6~.",
  factor,start(-2,0,2),-1,"The unknown term becomes four times a.",
  "At ~x=-2~ the polynomial is ~-8+4a+6+6=4a+4~.",
  "For a factor set this to zero. Thus ~a=-1~, giving ~-8-4+6+6=0~.");

section("Combine two remainder conditions",undefined,12,[16,17,18,20],
  "Translate each remainder or factor into an equation using its own divisor zero. Keep the constant terms visible. Subtract the equations to eliminate one coefficient. Substitute back and check both original conditions.",
  ["One factor and one remainder","Let ~P=x^2+Ax+B~. If ~x-1~ is a factor and division by ~x+2~ leaves 9, then ~1+A+B=0~ and ~4-2A+B=9~. Subtract to get ~3A=-6~, so ~A=-2~ and ~B=1~. Indeed ~P=(x-1)^2~ and ~P(-2)=9~."]);
ask("Equal remainders","For ~P=x^3+Ax+B~, division by each of ~x+1~ and ~x-2~ leaves 4. Give A and B in order.",
  pair,start(0,0,0),[-3,2],"Use the two different inputs even though the outputs match.",
  "The equations ~-1-A+B=4~ and ~8+2A+B=4~ reduce to ~-A+B=5~ and ~2A+B=-4~.",
  "Subtract to obtain ~3A=-9~. Hence ~A=-3~, ~B=2~. The values are ~-1+3+2=4~ and ~8-6+2=4~.","ordered");
ask("One prescribed factor","Let ~P=x^3+x^2+Ax+B~. The factor ~x-1~ divides P and division by ~x+2~ leaves ~-12~. Find A and B.",
  pair,start(1,1,1),[2,-4],"The factor condition has target zero.",
  "From ~P(1)=0~ obtain ~A+B=-2~. From ~P(-2)=-12~ obtain ~-2A+B=-8~.",
  "Subtract to get ~3A=6~, so ~A=2~ and ~B=-4~. Check ~2+2-4=0~ and ~-4-4-4=-12~.","ordered");
ask("Symmetric inputs","The quartic ~P=x^4-2x^2+Ax+B~ has ~P(-1)=-3~ and ~P(1)=3~. Find A and B.",
  pair,start(-1,2,2),[3,1],"The even powers have equal values at the two inputs.",
  "The known terms give ~1-2=-1~ in both equations. Thus ~-A+B=-2~ and ~A+B=4~.",
  "Add to find ~2B=2~. Thus ~B=1~ and ~A=3~. Substitution gives ~-1-3+1=-3~ and ~-1+3+1=3~.","ordered");
ask("Division by x","For ~P=2x^3-x^2+Ax+B~, division by x leaves 3 and division by ~x-2~ leaves 7. Find A and B.",
  pair,start(0,3,3),[-4,3],"One input gives B immediately.",
  "The first condition gives ~P(0)=B=3~. The second gives ~16-4+2A+3=7~.",
  "Thus ~2A=-8~, so ~A=-4~. The values at 0 and 2 are 3 and ~12-8+3=7~.","ordered");
ask("A remainder on quadratic division","When ~x^3~ is divided by ~(x+2)(x-3)~, the remainder is ~Ax+B~. Give A and B.",
  pair,start(0,4,0),[7,6],"Evaluate the division identity at each zero of the quadratic.",
  "At ~-2~ and 3 the product term vanishes. We obtain ~-2A+B=-8~ and ~3A+B=27~.",
  "Subtracting gives ~5A=35~, so ~A=7~ and ~B=6~. Check ~-14+6=-8~ and ~21+6=27~.","ordered");

section("Recover every distinct real root",undefined,12,[21,22,23,24],
  "Verify a proposed linear factor, divide it out and solve the remaining equation. Include the root from the original factor. A repeated factor increases multiplicity but gives only one distinct root. A quadratic with negative discriminant adds no real roots.",
  ["Retain the given root","Solve ~x^3-4x^2+x+6=0~ given the factor ~x-2~. The value at 2 is ~8-16+2+6=0~. Division gives ~x^2-2x-3=(x-3)(x+1)~. Thus the three roots are ~-1,2,3~."]);
ask("Verify and divide","Given that ~x+2~ is a factor, solve ~x^3-2x^2-5x+6=0~ for all real x.",
  roots,start(-4,0,1),[-2,1,3],"Retain the known root before working on the quotient.",
  "At ~-2~ the value is ~-8-8+10+6=0~. Dividing by ~x+2~ gives ~x^2-4x+3~.",
  "This is ~(x-1)(x-3)~, so the distinct roots are ~-2,1,3~.");
ask("Keep the fractional root","Given the factor ~2x-1~, find all real roots of ~2x^3-x^2-8x+4=0~.",
  roots,start(1,1,1),[-2,"1/2",2],"Group the cubic and square terms.",
  "At ~1/2~ the value is ~1/4-1/4-4+4=0~. Grouping gives ~x^2(2x-1)-4(2x-1)~.",
  "Hence ~(2x-1)(x-2)(x+2)=0~. Keep ~1/2~ as well as ~-2~ and 2.");
ask("A repeated factor","Solve ~x^3-3x-2=0~. Enter each distinct real root once.",
  roots,start(-2,2,1),[-1,2],"Test 2 first, then inspect the quadratic.",
  "Since ~8-6-2=0~, divide by ~x-2~ to obtain ~x^2+2x+1~.",
  "This is ~(x+1)^2~. The distinct roots are ~-1~ and 2. The root ~-1~ occurs twice.");
ask("An even quartic","Find every real root of ~x^4-5x^2+4=0~.",
  roots,start(2,3,1),[-2,-1,1,2],"An even polynomial has matching values at opposite inputs.",
  "At 1 and ~-1~ the value is ~1-5+4=0~. Hence ~x^2-1~ is a factor.",
  "The quotient is ~x^2-4~. Solving the two quadratic factors gives ~-2,-1,1,2~.");
ask("Only one real root","Given the factor ~x+2~, solve ~x^3+2x^2+4x+8=0~ over the reals.",
  roots,start(-4,5,1),-2,"Check whether the remaining quadratic has any real zeros.",
  "Group to get ~x^2(x+2)+4(x+2)=(x+2)(x^2+4)~.",
  "For real x, ~x^2+4\\ge4~. Only the linear factor can vanish, so ~x=-2~.");
ask("Extract two known factors","The polynomial ~2x^4-9x^3+9x^2+x-3~ has factors ~2x+1~ and ~x-3~. Find all distinct real zeros.",
  roots,start(2,4,1),["-1/2",1,3],"Multiply the two known factors and divide by the quadratic.",
  "The known product is ~2x^2-5x-3~. The first quotient term ~x^2~ leaves ~-4x^3+12x^2+x-3~.",
  "The term ~-2x~ then leaves ~2x^2-5x-3~, so the quotient is ~x^2-2x+1=(x-1)^2~. The roots are ~-1/2,1,3~.");
ask("A lost root","A pupil solves ~x^3-9x=0~ by dividing by x and gets two roots. What solution was lost?",
  roots,start(0,6,1),0,"Which input makes the cancelled factor vanish?",
  "Factor the original expression as ~x(x-3)(x+3)~.",
  "Its roots are ~-3,0,3~. Dividing by x assumes ~x\\ne0~, so the missing solution is zero.");

section("Select the right test",undefined,7,[28,29,30],
  "Start by identifying the divisor zero and the value required there. A factor means zero, while a stated remainder sets a particular height. If the question asks for roots, continue after the first verified factor.",
  ["Compare two divisors","If ~P(2)=-5~, then division by ~3x-6~ leaves ~-5~. To make ~x-2~ a factor of ~P(x)+c~, solve ~P(2)+c=0~. Thus ~c=5~."]);
ask("Exit · exact remainder","Find the remainder when ~6x^3-2x+5~ is divided by ~3x-1~.",
  fraction,start(1,1,3),"41/9","The divisor is zero at a positive third.",
  "Evaluate at ~1/3~ to get ~6/27-2/3+5~.",
  "This is ~2/9-6/9+45/9=41/9~.");
ask("Exit · two unknowns","For ~P=x^3+Ax+B~, the remainders for ~x+2~ and ~x-3~ are ~-12~ and 28 respectively. Find A and B.",
  pair,start(0,4,1),[1,-2],"Write both substitution equations before subtracting.",
  "The equations are ~-8-2A+B=-12~ and ~27+3A+B=28~. Hence ~-2A+B=-4~ and ~3A+B=1~.",
  "Subtract to give ~5A=5~. Thus ~A=1~ and ~B=-2~. The two values are ~-8-2-2=-12~ and ~27+3-2=28~.","ordered");
ask("Exit · all roots","Find all real roots of ~2x^3+3x^2-8x-12=0~ given that ~x-2~ is a factor.",
  roots,start(4,7,1),[-2,"-3/2",2],"Check the given factor, then factorise the quotient.",
  "Substitution gives ~16+12-16-12=0~. Divide by ~x-2~ to obtain ~2x^2+7x+6~.",
  "The quotient is ~(2x+3)(x+2)~. Include the original root to get ~-2,-3/2,2~.");

export const p3FactorRemainderDeck=assemble(advancedLessons.find(l=>l.id==="p3FactorRemainder")!,groups,cards,{model:factor,seed:start(1,0,0)},{
  hook:"How can one substitution decide whether a polynomial divides exactly, even when the divisor begins with 3x?",
  objective:"Find remainders, prove a factor, determine unknown coefficients and solve equations for all distinct real roots.",
  success:"I can justify the input, use exact substitution, recover coefficients from conditions and retain every real root.",
  codes:"9709 P3 · 3.1 Algebra · Factor and remainder theorems",
  homework:"Find the remainder of ~4x^3-3x^2+x+1~ on division by ~2x+3~. Find A and B if ~x^3+Ax+B~ has factor ~x+1~ and remainder 12 for ~x-2~. Solve ~3x^3-x^2-12x+4=0~ by verifying a fractional root first.",
  examples,notes:[
    ["Remainder","At a divisor zero the product DQ vanishes."],
    ["Non-monic divisor","Solve the linear equation first and keep the exact fraction."],
    ["Factor","A linear divisor is a factor exactly when its remainder is zero."],
    ["Unknown coefficients","Use one equation for each independent condition."],
    ["Roots","Include the given root and solve the quotient. List repeated roots once when distinct values are requested."]
  ]
});
