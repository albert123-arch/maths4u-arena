import {additionalLessons} from "./public-additional-lessons";
import type {AmSolvingModel} from "./public-am-solving-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmSolvingModel>();
const factor="amFactorTest",square="amSplitSquare",formula="amExactPair",order="ordered";
const product=(p:number,q:number,r:number,s:number)=>[p,q,r,s,0];
const target=(h:number,k:number)=>[h,k,0];
const equation=(a:number,b:number,c:number)=>[Math.abs(a),Number(a<0),b,c,0];

section("Make a product zero",undefined,10,[1,2,3,4],
  "Put zero on one side. Factor the entire expression. Each factor that can vanish gives a possible root. Test both in the original equation.",
  ["Use each factor once","Solve ~2x^2+x-6=0~. The product ~(2x-3)(x+2)~ gives the correct middle term because ~4x-3x=x~. If the product is zero, either ~2x-3=0~ or ~x+2=0~. The roots are ~3/2~ and ~-2~."]);
ask("One factor at a time","Solve ~(2x-5)(x+4)=0~. Enter both roots in either order. Use First root and Second root to test them.",factor,product(2,-5,1,4),["5/2",-4],
  "Set each factor equal to zero separately.","The first factor vanishes when ~2x=5~, giving ~x=5/2~. The second vanishes at ~x=-4~.","At either input the product has a zero factor. Both inputs solve the equation.");
ask("The root lost by division","A student divides ~3x^2=12x~ by ~x~ and gets 4. Find the full set of real solutions, in either order.",factor,product(3,0,1,-4),[0,4],
  "Try zero in the original equation before dividing.","Bring everything to the left and factor to obtain ~3x(x-4)=0~.","Either ~x=0~ or ~x=4~. Dividing by x would discard the valid root 0.");
ask("Choose the signs","Solve ~x^2+2x-35=0~. Enter the two roots in either order.",factor,product(1,7,1,-5),[-7,5],
  "Which integers have product −35 and sum 2?","The numbers 7 and −5 give ~x^2+2x-35=(x+7)(x-5)~.","Setting each factor equal to zero gives −7 and 5. The factor constants and the roots have opposite signs.");
ask("Split the middle term","Solve ~6x^2-7x-5=0~ by factorisation. Give both exact roots in either order.",factor,product(3,-5,2,1),["5/3","-1/2"],
  "Find two numbers with product ~6(-5)=-30~ and sum −7.","Use 3 and −10 to write ~3x(2x+1)-5(2x+1)=0~.","Hence ~(3x-5)(2x+1)=0~, so ~x=5/3~ or ~x=-1/2~.");
ask("A difference of squares","Solve ~9x^2=16~. Give both roots in either order.",factor,product(3,-4,3,4),["-4/3","4/3"],
  "Write both terms as squares before factoring.","We have ~(3x)^2-4^2=0~, so ~(3x-4)(3x+4)=0~.","The two signs give ~x=4/3~ and ~x=-4/3~. Squaring either gives ~16/9~.");

section("Undo a square",undefined,10,[6,7,9],
  "Isolate the square first. A positive target produces two inputs equidistant from the centre. Zero gives one input. A negative target gives no real input.",
  ["Find the centre first","For ~x^2+4x-3=0~, add 4 to both sides of ~x^2+4x=3~. Now ~(x+2)^2=7~. Both ~x+2=\\sqrt7~ and ~x+2=-\\sqrt7~ work. The exact roots are ~-2\\pm\\sqrt7~."]);
ask("Two sides of the centre","Solve ~2(x-3)^2=50~. Enter both inputs in either order.",square,target(3,25),[-2,8],
  "What target remains after dividing by 2?","We obtain ~(x-3)^2=25~, giving ~x-3=\\pm5~.","Move five units either side of 3. The two roots are −2 and 8.");
ask("Leave the answer exact","Which pair solves ~(x+3)^2=12~? Compare Exact roots with Calculator view.",square,target(-3,12),"~x=-3\\pm2\\sqrt3~",
  "Take out the square factor 4 from 12.","Taking both square roots gives ~x+3=\\pm\\sqrt{12}=\\pm2\\sqrt3~.",
  "Subtract 3 from each side. The roots are ~-3+2\\sqrt3~ and ~-3-2\\sqrt3~.",
  ["~x=3\\pm2\\sqrt3~","~x=-3\\pm6~","~x=-3\\pm2\\sqrt3~","~x=-3\\pm\\sqrt3~"]);
ask("Complete and read","Complete the square to solve ~x^2-8x+7=0~. Give both real roots in either order.",square,target(4,9),[1,7],
  "Halve −8 and square the result.","Write ~x^2-8x=-7~ and add 16 to each side. This gives ~(x-4)^2=9~.","The distance from 4 is 3. Hence ~x=4-3=1~ or ~x=4+3=7~.");
ask("A fractional shift","Solve ~2x^2+6x-1=0~ by completing the square. Write the roots as ~x=(p\\pm\\sqrt q)/2~. Enter ~p~ then ~q~.",square,target(-1.5,2.75),[-3,11],
  "Divide by 2 first. The number inside the bracket is half of 3.","We get ~x^2+3x=1/2~, so ~(x+3/2)^2=1/2+9/4=11/4~.","Taking both square roots gives ~x=(-3\\pm\\sqrt{11})/2~. Thus ~p=-3~ and ~q=11~.",order);
ask("A target below zero","How many real roots does ~x^2-2x+4=0~ have? Then try Target 0 and Target 4 in the model.",square,target(1,-3),0,
  "Complete the square before deciding whether a real square root is possible.","The equation is ~(x-1)^2=-3~. A real square cannot be negative.","There are no real roots. Changing the target to zero would give one distinct root, and 4 would give two.");

section("Use the quadratic formula",undefined,12,[11,12,14,16],
  "For ax² + bx + c = 0 with a non-zero, identify −b, b² − 4ac and 2a separately. The denominator applies to the whole numerator.",
  ["Carry both signs","For ~2x^2-3x-1=0~, the formula ~x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}~ gives ~x=\\frac{3\\pm\\sqrt{9+8}}4~. The exact values are ~(3+\\sqrt{17})/4~ and ~(3-\\sqrt{17})/4~."]);
ask("Set up the three entries","For ~3x^2-5x-7=0~, give ~-b~, ~b^2-4ac~ and ~2a~ in order.",formula,equation(3,-5,-7),[5,109,6],
  "Both the middle and constant coefficients are negative.","We have ~-b=5~, ~D=(-5)^2-4(3)(-7)=25+84=109~ and ~2a=6~.","Substitution gives ~x=(5\\pm\\sqrt{109})/6~. The entries are 5, 109 and 6.",order);
ask("One denominator","Choose the pair of exact solutions to ~2x^2+3x-7=0~.",formula,equation(2,3,-7),"~x=\\frac{-3\\pm\\sqrt{65}}4~",
  "Keep the fraction bar under both terms.","The discriminant is ~3^2-4(2)(-7)=65~. The numerator starts with −3.",
  "The entire numerator is divided by ~2(2)=4~, giving ~x=\\frac{-3\\pm\\sqrt{65}}4~.",
  ["~x=-3\\pm\\frac{\\sqrt{65}}4~","~x=\\frac{3\\pm\\sqrt{65}}4~","~x=\\frac{-3\\pm\\sqrt{65}}4~","~x=\\frac{-3\\pm\\sqrt{65}}2~"]);
ask("The formula can give fractions","Solve ~5x^2+2x-3=0~ using the formula. Enter both exact roots in either order.",formula,equation(5,2,-3),["3/5",-1],
  "Work out the square root of the discriminant exactly.","Here ~D=4+60=64~ and ~x=(-2\\pm8)/10~.","Taking plus gives ~6/10=3/5~. Taking minus gives ~-10/10=-1~.");
ask("Which sign gives the smaller root?","For ~-2x^2+7x-3=0~, keep the leading coefficient negative. Enter the root from the plus sign first, then the root from the minus sign.",formula,equation(-2,7,-3),["1/2",3],
  "The common denominator is negative. Follow the signs before ordering anything.","The formula gives ~x=(-7\\pm\\sqrt{49-24})/(-4)~.","The plus sign gives ~-2/(-4)=1/2~. The minus sign gives ~-12/(-4)=3~. Here the plus sign produces the smaller root.",order);
ask("One distinct solution","Solve ~4x^2-12x+9=0~. Enter its single distinct real root.",formula,equation(4,-12,9),"3/2",
  "Check what happens to the two signs when the square root is zero.","The discriminant is ~144-4(4)(9)=0~. Both signs give ~12/8~.","The root is ~x=3/2~. The factorisation ~(2x-3)^2=0~ confirms it.");
ask("Rearrange before choosing coefficients","Solve ~3x(x+1)=2x+4~. Give both roots in either order.",formula,equation(3,1,-4),[1,"-4/3"],
  "The coefficient of x changes when you move the right side.","Collect to obtain ~3x^2+x-4=0~. The discriminant is ~1+48=49~.","Thus ~x=(-1\\pm7)/6~, giving 1 and ~-4/3~. Both satisfy the original equation.");

section("Simplify and verify",undefined,11,[17,18,20,21],
  "Take square factors out of the radical. Cancel a common factor only when it divides every term of the numerator and the denominator. Check the exact result before rounding.",
  ["Cancel all the way across","For ~3x^2-6x+1=0~, we obtain ~x=(6\\pm\\sqrt{24})/6~. Since ~\\sqrt{24}=2\\sqrt6~, divide the numerator and denominator by 2. This gives ~x=(3\\pm\\sqrt6)/3~. The denominator still applies to the whole numerator."]);
ask("Take out a square factor","Write the roots of ~x^2-4x-14=0~ as ~p\\pm q\\sqrt r~ with ~q>0~ and ~r~ a positive integer with no square factor greater than 1. Enter ~p,q,r~ in order.",square,target(2,18),[2,3,2],
  "Complete the square and use the factor 9.","The equation becomes ~(x-2)^2=18~. The square root of 18 is ~3\\sqrt2~.","The two roots are ~2\\pm3\\sqrt2~. The entries are 2, 3 and 2.",order);
ask("Cancel a common factor","Which expression gives both roots of ~4x^2+4x-1=0~ in simplified form?",formula,equation(4,4,-1),"~x=\\frac{-1\\pm\\sqrt2}{2}~",
  "Simplify the square root of 32 before cancelling.","The formula gives ~x=(-4\\pm\\sqrt{32})/8=(-4\\pm4\\sqrt2)/8~.",
  "Divide both numerator terms and the denominator by 4. This gives ~x=\\frac{-1\\pm\\sqrt2}{2}~.",
  ["~x=-1\\pm\\sqrt2~","~x=\\frac{-1\\pm\\sqrt2}{2}~","~x=-1\\pm\\frac{\\sqrt2}{2}~","~x=\\frac{1\\pm\\sqrt2}{2}~"]);
ask("Keep the exact denominator","For ~3x^2+6x-2=0~, write the two roots as ~x=(p\\pm\\sqrt q)/r~ with positive ~r~ and no square factor greater than 1 in ~q~. Enter ~p,q,r~ in order.",formula,equation(3,6,-2),[-3,15,3],
  "Factor 4 out of the discriminant.","We have ~D=36+24=60~. The formula gives ~x=(-6\\pm2\\sqrt{15})/6~.","Cancelling 2 gives ~x=(-3\\pm\\sqrt{15})/3~. Hence ~p=-3~, ~q=15~ and ~r=3~.",order);
ask("Two correct methods","Select every expression that gives both roots of ~2x^2-4x-3=0~.",formula,equation(2,-4,-3),
  "~x=1\\pm\\sqrt{\\frac52}~|~x=\\frac{2\\pm\\sqrt{10}}2~",
  "Complete the square first, then check with the formula.","We have ~(x-1)^2=5/2~, giving ~x=1\\pm\\sqrt{5/2}~.",
  "The formula gives ~x=(4\\pm\\sqrt{40})/4=(2\\pm\\sqrt{10})/2~. These agree because ~\\sqrt{5/2}=\\sqrt{10}/2~.",
  ["~x=1\\pm\\sqrt{\\frac52}~","~x=\\frac{1\\pm\\sqrt{10}}2~","~x=1\\pm\\sqrt{10}~","~x=\\frac{2\\pm\\sqrt{10}}2~"]);
ask("A rounded value at the limit","Only inputs ~x\\leq2.414~ are accepted. How many solutions of ~x^2-2x-1=0~ pass this test? Treat the limit as exact.",formula,equation(1,-2,-1),1,
  "Compare ~\\sqrt2~ with 1.414 by squaring the two positive numbers.","The exact roots are ~1\\pm\\sqrt2~. Since ~1.414^2=1.999396<2~, the larger root exceeds 2.414.","The smaller root is below 1. Exactly one solution is accepted. Rounding the larger one to three decimal places would change the decision.");
ask("Check without a calculator","Let ~u=-2+\\sqrt7~. Use substitution to find the exact value of ~u^2+4u~.",square,target(-2,7),3,
  "Try adding and subtracting 4.","We know ~u+2=\\sqrt7~, so ~(u+2)^2=7~.","Expanding gives ~u^2+4u+4=7~. Subtracting 4 gives 3, confirming ~u^2+4u-3=0~.");

section("Keep only valid roots",undefined,9,[23,25,26],
  "Record any restrictions before changing the equation. Check candidates in the original expression and interpret the answers in context.",
  ["Test a denominator","Solve ~\\frac{x^2-4}{x+2}=0~. We need ~x\\ne-2~. The numerator vanishes at −2 and 2. At −2 the original fraction is undefined. At 2 it is ~0/4=0~, so the only solution is 2."]);
ask("Multiply through carefully","Solve ~x=6/(x-1)~. Give every valid real solution in either order.",factor,product(1,-3,1,2),[-2,3],
  "Exclude ~x=1~ before multiplying by the denominator.","For ~x\\ne1~, multiplying gives ~x^2-x-6=0~. Thus ~(x-3)(x+2)=0~.","Check ~6/(3-1)=3~ and ~6/(-2-1)=-2~. Both candidates work.");
ask("A positive width","A rectangular panel has width ~w~ cm and length ~(w+1)~ cm. Its area is 72 cm². Find its width in centimetres.",factor,product(1,9,1,-8),8,
  "Set the product of the lengths equal to the area.","We need ~w^2+w-72=0~, so ~(w+9)(w-8)=0~.","The candidates are −9 and 8. A width must be positive, and ~8\\times9=72~. The width is 8 cm.");
ask("Return to the ground","A ball has height ~h=7+4t-2t^2~ metres at time ~t\\geq0~ seconds. Choose the exact time when it reaches the ground.",formula,equation(-2,4,7),"~1+\\frac{3\\sqrt2}{2}~ seconds",
  "Set the height equal to zero. Keep the non-negative time.","Rearrange to ~2t^2-4t-7=0~. The formula gives ~t=(4\\pm\\sqrt{72})/4=1\\pm3\\sqrt2/2~.",
  "The minus sign gives a negative time. The valid time is ~1+3\\sqrt2/2~ seconds.",
  ["~1-\\frac{3\\sqrt2}{2}~ seconds","~1+3\\sqrt2~ seconds","~1+\\frac{3\\sqrt2}{2}~ seconds","~2+\\frac{3\\sqrt2}{2}~ seconds"]);
ask("A missing point","Solve ~\\frac{x^2-9}{x-3}=0~. The model shows the numerator. Enter the only valid solution to the original equation.",factor,product(1,-3,1,3),-3,
  "At which input does the denominator vanish?","The numerator has factors ~x-3~ and ~x+3~. Its zeros are 3 and −3.","At 3 the denominator is zero. At −3 the fraction is ~0/(-6)=0~. Only −3 works.");
ask("A quadratic in disguise","Solve ~(2x-1)^2-(2x-1)-6=0~. The model uses the temporary variable ~u=2x-1~ in place of x. Enter the two original x-values in either order.",factor,product(1,-3,1,2),[2,"-1/2"],
  "Solve for u first and then undo the substitution.","Write ~u^2-u-6=(u-3)(u+2)=0~. This gives ~u=3~ or ~u=-2~.","Solve ~2x-1=3~ or ~2x-1=-2~ to get ~x=2~ or ~x=-1/2~.");

section("Exit check",undefined,8,[28,29,30],
  "Choose a method independently. Give exact answers and explain whether both candidates are allowed.",
  ["A quick way to check","For ~2x^2+x-1=0~, the product ~(2x-1)(x+1)~ gives roots ~1/2~ and −1. Substitution of the fraction gives ~2(1/4)+1/2-1=0~. Substitution of −1 gives ~2-1-1=0~."]);
ask("Exit · Two negative roots","Solve ~2x^2+9x+4=0~. Give both roots in either order.",factor,product(2,1,1,4),["-1/2",-4],
  "Look for two positive constants in the brackets.","The factorisation is ~(2x+1)(x+4)=0~ because the middle terms add to ~9x~.","The factors vanish at ~x=-1/2~ and ~x=-4~ respectively.");
ask("Exit · A simplified surd","The roots of ~x^2+6x-11=0~ are ~p\\pm q\\sqrt5~, where ~q>0~. Enter ~p~ and then ~q~.",square,target(-3,20),[-3,2],
  "Add 9 to each side of ~x^2+6x=11~.","Completing the square gives ~(x+3)^2=20~.","Since ~\\sqrt{20}=2\\sqrt5~, the roots are ~-3\\pm2\\sqrt5~. Thus ~p=-3~ and ~q=2~.",order);
ask("Exit · Inside the interval","Which root of ~x^2-4x+2=0~ belongs to ~1\\leq x\\leq4~?",formula,equation(1,-4,2),"~2+\\sqrt2~",
  "Use ~1<\\sqrt2<2~ to test both candidates.","We have ~(x-2)^2=2~, so the two roots are ~2-\\sqrt2~ and ~2+\\sqrt2~.",
  "The smaller root is below 1. The larger root is between 3 and 4. Only ~2+\\sqrt2~ belongs to the interval.",
  ["~2-\\sqrt2~","~2+\\sqrt2~","Both roots","Neither root"]);

export const amSolvingDeck=assemble(additionalLessons[4],groups,cards,{model:square,seed:target(1,5)},{
  hook:"Two roots can have very different meanings. How can you find both exactly and decide which ones to keep?",
  objective:"Solve quadratic equations over the reals by factorisation, completing the square or using the quadratic formula.",
  success:"I can justify my choice of method, simplify fractional and irrational roots, and check each candidate in the original problem.",
  codes:"0606 · 2.4 · Real solutions",
  homework:"Build a quadratic with roots −2 and 3/5 and integer coefficients. Solve it two ways. Change only the constant to give irrational roots and verify one by substitution.",
  examples,notes:[
    ["Zero product","For ~uv=0~, at least one factor is zero. Keep both branches and check any excluded inputs."],
    ["Undo the square","If ~(x-h)^2=k~ and ~k>0~, then ~x=h\\pm\\sqrt k~. Zero gives a repeated root. A negative target has no real solution."],
    ["Formula","For ~a\\ne0~, use ~x=\\frac{-b\\pm\\sqrt{b^2-4ac}}{2a}~ after collecting all terms on one side."],
    ["Exact answers","Remove square factors from radicals. Divide a fraction by cancelling a factor common to the whole numerator and denominator."],
    ["Final check","Test both roots in the original equation. Check denominators, intervals and units before using a decimal approximation."]
  ]
});
