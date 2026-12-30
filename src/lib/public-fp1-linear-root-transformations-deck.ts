import {advancedLessons} from "./public-advanced-lessons";
import type {FP1RootsLinearModel} from "./public-fp1-linear-root-transformations-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1RootsLinearModel>();
const a="fp1RootsAffine",b="fp1RootsShiftTest",c="fp1RootsScalePowers",d="fp1RootsDepress",e="fp1RootsComposition";
const start=(...v:number[])=>[...v,0];

section("Name the new root first",undefined,10,[1,2,4],
  "Let x denote any old root of ~P(x)=0~. Write the new root as ~y=mx+h~, with ~m\\ne0~. The old equation accepts x, so solve for x and put ~x=(y-h)/m~ into P. Each new value then satisfies the resulting equation.",
  ["Construct an equation without finding the roots","Take ~x^2+x-3=0~ and ~y=3x-4~. The inverse is ~x=(y+4)/3~. Multiplying the substituted equation by nine gives ~(y+4)^2+3(y+4)-27=0~. Collecting terms gives ~y^2+11y+1=0~. As a check, the original sum was negative one. The new sum is ~3(-1)-8=-11~."]);
ask("Track three positions","The old roots are ~-2,1,3~ in that order. Apply ~y=2x+3~. Give the three new values in the original order.",
  a,start(3,0),[-1,5,9],"Apply both operations to each input separately.",
  "Doubling gives ~-4,2,6~.",
  "Adding three gives ~-1,5,9~.","ordered");
ask("Reverse the direction","A new root is given by ~y=3-2x~. Write the inverse as ~x=(a-y)/b~ with b positive. Give a and b.",
  a,start(3,1),[3,2],"Move the term containing x first.",
  "Rearranging gives ~2x=3-y~.",
  "Division by two gives ~x=(3-y)/2~.","ordered");
ask("Choose the correct substitution","The roots of ~P(x)=0~ are to become ~4x+2~. Which expression must vanish at each new root y?",
  a,start(2,0),"~P((y-2)/4)~","The argument of P must be an old root.",
  "From ~y=4x+2~ we obtain ~x=(y-2)/4~.",
  "Therefore ~P((y-2)/4)=0~ at each new root.",["~P(4y+2)~","~P((y-2)/4)~","~P((y+2)/4)~","~P(4y-2)~"]);
ask("Check the new sum","The roots of ~x^3-5x^2+2x+1=0~ are each replaced by ~4-2x~. Find the sum of the new roots.",
  a,start(4,1),2,"The constant shift is applied three times.",
  "The original sum is five.",
  "The new sum is ~3(4)-2(5)=2~.");
ask("Check when the inverse exists","For ~y=mx+h~, which value of m sends every old root to the same constant independently of x?",
  a,start(0,0),0,"Look at the difference between two outputs.",
  "For distinct inputs the difference is ~m(x_1-x_2)~.",
  "This vanishes for every pair precisely when ~m=0~. Then the inverse step is unavailable.");

section("Translate the equation",undefined,10,[6,7,9,10],
  "If a new root lies h units to the right of an old one, subtract h before evaluating the original polynomial. A quick check uses a known root. For instance, if ~P(4)=0~, a translation by two must give a polynomial that vanishes at six.",
  ["Move a cubic two units right","For ~P(x)=x^3-4x+1~ put ~x=y-2~. Then ~P(y-2)=(y-2)^3-4(y-2)+1~. The cubic contributes ~y^3-6y^2+12y-8~ and the other terms contribute ~-4y+9~. Thus the new equation is ~y^3-6y^2+8y+1=0~. The old sum zero has increased by six."]);
ask("Translate a quadratic","Increase each root of ~x^2-3x-4=0~ by two. Write the new equation as ~y^2+ay+b=0~. Give a and b.",
  b,start(2,0),[-7,6],"Substitute ~x=y-2~.",
  "Expansion gives ~y^2-4y+4-3y+6-4=0~.",
  "The coefficients are ~a=-7,b=6~. The new roots one and six check the result.","ordered");
ask("Diagnose the wrong sign","A polynomial has roots ~-1,4~. A student writes ~P(y+2)=0~ to increase both roots by two. What roots does this trial give, in increasing order?",
  b,start(2,1),[-3,2],"Set the input of P equal to each old root.",
  "From ~y+2=-1~ we get ~y=-3~.",
  "From ~y+2=4~ we get ~y=2~. The trial shifts both roots left.","ordered");
ask("Read the constant directly","All roots of ~P(x)=2x^3-x+5~ are shifted right by three. Find the constant term of ~P(y-3)~.",
  b,start(3,0),-46,"Evaluate at zero in the new variable.",
  "The constant is ~P(-3)~.",
  "This is ~2(-27)+3+5=-46~.");
ask("Recover a shift from a coefficient","A monic quartic has cubic coefficient ~-6~. Adding h to each root gives a monic quartic with cubic coefficient ~-22~. Find h.",
  b,start(4,0),4,"Negate each cubic coefficient to recover the corresponding sum.",
  "The sums are six and 22.",
  "Since there are four roots, ~6+4h=22~, giving ~h=4~.");
ask("Move left with a repeated root","For ~(x-5)^2(x+2)=0~, every root is decreased by one. Which is the repeated new root?",
  b,start(1,0),4,"Transform both copies of the repeated value.",
  "The two copies of five each move to four.",
  "The other root moves to ~-3~, so the repeated value is four.");

section("Clear a scale factor correctly",undefined,11,[11,12,14,15],
  "For ~y=mx~ and a cubic, substitute ~x=y/m~ and multiply by ~m^3~. The coefficient of ~y^3~ stays the same. The lower coefficients acquire factors ~m,m^2,m^3~ in that order. For degree n use ~m^n~.",
  ["Double and reverse the roots","Take ~x^3-x^2-4x+4=0~ and ~y=-2x~. Use ~x=-y/2~ and multiply by ~(-2)^3=-8~. This gives ~y^3+2y^2-16y-32=0~. The old product was ~-4~. Multiplying all three roots by negative two changes the product to 32, consistent with the new constant."]);
ask("Separate the powers of the scale","Double all roots of ~x^3-x^2-4x+4=0~. Give the square, linear and constant coefficients of the new monic cubic, in order.",
  c,start(2,0),[-2,-16,32],"Use the successive factors two, four and eight.",
  "The equation becomes ~8[(y/2)^3-(y/2)^2-4(y/2)+4]=0~.",
  "The lower coefficients are ~-2,-16,32~.","ordered");
ask("Predict a sign change","Multiply the roots of ~x^3-x^2-4x+4=0~ by ~-3~. Find the constant of the new monic polynomial.",
  c,start(3,1),-108,"The new product is the old product multiplied by the cube of the factor.",
  "The constant of this monic cubic is the negative of the product.",
  "It acquires a factor ~(-3)^3~, giving ~4(-27)=-108~.");
ask("Rescale a non-monic quadratic","The new roots are four times the roots of ~3x^2-5x+2=0~. Keep the leading coefficient three. Find the new linear coefficient and constant.",
  c,start(4,0),[-20,32],"Multiply the substituted equation by sixteen.",
  "The result is ~3y^2-5(4)y+2(16)=0~.",
  "Thus the two coefficients are ~-20,32~.","ordered");
ask("Keep a quartic term unchanged in sign","For ~x^4-3x^2+5x-7=0~, set ~y=-2x~. Find the coefficient of ~y^2~ in the new monic equation.",
  c,start(2,1),-12,"The square coefficient acquires two powers of the scale.",
  "Multiplication by 16 clears the quartic denominator.",
  "The square term becomes ~16(-3)y^2/4=-12y^2~.");
ask("Find a scale from two products","The roots of a cubic have product ~-6~. After multiplying each root by a real number m the product is ~-750~. Find m.",
  c,start(5,0),5,"Multiply three factors of m together.",
  "We require ~-6m^3=-750~.",
  "This gives ~m^3=125~, hence ~m=5~.");

section("Choose a shift to remove a term",undefined,10,[16,17,19],
  "For n roots with sum S, subtracting h from each gives the new sum ~S-nh~. Choose ~h=S/n~ to make this zero. When the equation is monic the coefficient immediately after the leading term is the negative of the new sum.",
  ["Remove the square term of a cubic","For ~x^3-9x^2+20x-12=0~, the sum is nine. Set ~y=x-3~ and substitute ~x=y+3~. In the expansion the square coefficient is ~9-9=0~. The linear coefficient is ~27-54+20=-7~, and the constant is ~27-81+60-12=-6~. The new equation is ~y^3-7y-6=0~."]);
ask("Measure a partial shift","For roots ~1,2,6~, subtract two from each. Give the new sum and the square coefficient of the new monic cubic.",
  d,start(2,0),[3,-3],"There are three shifts by two.",
  "The sum becomes ~9-3(2)=3~.",
  "The square coefficient is the negative of that sum, so it is ~-3~.","ordered");
ask("Centre a non-monic cubic","The roots of ~2x^3-18x^2+5x-7=0~ are changed to ~y=x-h~. Find h so the square term disappears.",
  d,start(3,0),3,"Divide by the leading coefficient before reading the sum.",
  "The sum is ~18/2=9~.",
  "Set ~9-3h=0~ to obtain ~h=3~.");
ask("Complete the centred equation","The original roots are ~0,3,9~. Subtract their mean from each, then write the new monic cubic as ~y^3+py+q=0~. Give p and q.",
  d,start(4,1),[-21,-20],"The mean is four.",
  "The new roots are ~-4,-1,5~. Their pair sum is ~4-20-5=-21~.",
  "Their product is 20. Hence the constant is ~-20~.","ordered");
ask("Find a signed shift for four roots","A quartic starts with ~2x^4+12x^3~. Each root is replaced by ~x-h~. Find h that removes the cubic term.",
  d,start(1,0),"-3/2","Use the mean of the four original roots.",
  "Their sum is ~-12/2=-6~.",
  "Their mean is ~-6/4=-3/2~. Subtracting it shifts the roots right.");
ask("Recognise what centring guarantees","For any monic cubic with real coefficients, what follows when its roots are shifted by subtracting their mean?",
  d,start(5,1),"The new roots sum to zero","Consider the effect on the sum alone.",
  "If the sum is S then three shifts subtract ~3(S/3)~.",
  "The resulting sum vanishes. This alone does not specify the constant, multiplicities or reality of the roots.",["All three new roots are real","The constant term is zero","Two roots must coincide","The new roots sum to zero"]);

section("Combine the operations",undefined,12,[21,22,24,26],
  "Doubling and then adding h gives ~y=2x+h~. Adding h and then doubling gives ~y=2x+2h~. Keep brackets until the order is clear. A new sum or a known root can often expose an incorrect substitution before an expansion is finished.",
  ["Distinguish two transformed cubics","The original roots are ~-2,0,3~. Doubling and then adding one gives ~-3,1,7~, so the monic equation is ~y^3-5y^2-17y+21=0~. Adding one first gives ~-2,2,8~ with monic equation ~y^3-8y^2-4y+32=0~. Compare the sums five and eight. They differ by one extra unit per root."]);
ask("Recover the effective shift","Each old root is doubled and then increased by one. If the old roots sum to one and there are three of them, find the new sum.",
  e,start(1,0),5,"Apply the rule to the total and count each addition.",
  "Doubling makes the sum two.",
  "The three additions take it to ~2+3=5~.");
ask("Keep the brackets","Add one to each root of a monic cubic with roots ~-2,0,3~, then double. Find the new constant term.",
  e,start(1,1),32,"Apply ~2(x+1)~ at each root.",
  "The images are ~-2,2,8~ with product ~-32~.",
  "The constant of the new monic cubic is 32.");
ask("Detect a new zero","After the transformation ~y=2(x+2)~, the new equation has a zero root. Which old root produced it?",
  e,start(2,1),-2,"Set the new root equal to zero.",
  "The expression in brackets must be zero.",
  "Thus ~x+2=0~ and ~x=-2~.");
ask("Recover an equation after two operations","The roots of ~x^2-3x-1=0~ are doubled and then increased by two. Give the linear coefficient and constant of the new monic quadratic.",
  e,start(2,0),[-10,12],"Use ~x=(y-2)/2~ and clear four.",
  "The equation becomes ~(y-2)^2-6(y-2)-4=0~.",
  "Collecting terms gives ~y^2-10y+12=0~.","ordered");
ask("Undo a combined transformation","A new polynomial ~Q(y)~ has roots ~y=2(x+3)~ for the original roots x. Which substitution gives an equation in x for those original roots?",
  e,start(3,1),"~Q(2x+6)=0~","Now it is Q that accepts the new values.",
  "The value to enter in Q is ~y=2(x+3)~.",
  "Expanding gives ~Q(2x+6)=0~. This reverses the usual direction of the question.",["~Q(2x+6)=0~","~Q((x-6)/2)=0~","~Q(2x+3)=0~","~Q(x/2-3)=0~"]);
ask("Solve for a shift from an image","The equation ~x^2-7x+10=0~ has its smaller root sent to 8 by ~y=2x+h~. Find h and the other new root in order.",
  e,start(4,0),[4,14],"Factor the original quadratic.",
  "The old roots are two and five. The equation ~2(2)+h=8~ gives ~h=4~.",
  "The other image is ~2(5)+4=14~.","ordered");
ask("Combine a scale with centring","A monic cubic has square coefficient ~-12~. The new variable is ~y=2(x+h)~. Find h to remove the new square term.",
  e,start(2,1),-4,"Set the new sum equal to zero.",
  "The original sum is 12, so the new sum is ~2(12+3h)~.",
  "Setting the bracket to zero gives ~h=-4~.");

section("Check the final equation",undefined,7,[28,29,30],
  "Use the inverse substitution, clear the denominator to the power of the degree, and check that the degree has survived. Compare the new root sum with the coefficient next to the leading term. When possible, test a known root as a second check.",
  ["Reflect a quartic about a midpoint","For ~x^4-3x^2+2=0~ and ~y=1-x~, the inverse is ~x=1-y~. Expand ~(1-y)^4-3(1-y)^2+2~. The new equation is ~y^4-4y^3+3y^2+2y=0~. Its root sum is four, as predicted. The old root one has become zero."]);
ask("Exit · reflect a sum","The root sum of a quartic is ~-3~. Replace every root by ~2-x~. Find the new sum.",
  a,start(2,1),11,"Subtract the original sum from four copies of two.",
  "We have ~4(2)-(-3)~.",
  "This is ~8+3=11~.");
ask("Exit · remove the cubic term","In ~x^4-12x^3+5x^2-7=0~, put ~x=y+h~ to remove the cubic term. Find h.",
  b,start(3,0),3,"The new roots are ~x-h~.",
  "The old sum is 12.",
  "Four copies of h must add to 12, so ~h=3~.");
ask("Exit · change the scale","All roots of ~x^3-5x+7=0~ are multiplied by ~-2~. Give the linear coefficient and constant of the new monic cubic.",
  c,start(2,1),[-20,-56],"The linear term receives two scale factors and the constant three.",
  "The linear coefficient becomes ~-5(-2)^2=-20~.",
  "The constant becomes ~7(-2)^3=-56~.","ordered");

export const fp1RootsLinearDeck=assemble(advancedLessons.find(l=>l.id==="fp1RootsLinear")!,groups,cards,{model:a,seed:start(3,0)},{
  hook:"If you want every root to move right, why does the substitution inside the polynomial have a minus sign?",
  objective:"Construct equations for roots transformed by a shift and a non-zero scale, then verify the coefficients independently.",
  success:"I can write the inverse substitution, clear the correct denominator and select a shift that removes a specified term.",
  codes:"9231 Further Pure Mathematics 1 · 1.1 Roots of polynomial equations · Linear transformations",
  homework:"For ~x^3-6x^2+7x+2=0~, find the monic equation with roots ~3x-1~. Check its sum and product using the original coefficients. Then centre the new roots and verify the equation by transforming directly from the original cubic.",
  examples,notes:[
    ["Direction","Start with the new value and solve for the old input."],
    ["Shift","Each root contributes one copy of the added constant."],
    ["Scale","Clear the denominator using the degree of the polynomial."],
    ["Centring","Subtracting the original mean makes the new sum zero."],
    ["Check","Compare the predicted sum against the new coefficients."]
  ]
});
