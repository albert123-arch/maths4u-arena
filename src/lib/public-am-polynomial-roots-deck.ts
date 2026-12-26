import {additionalLessons} from "./public-additional-lessons";
import type {AmPolynomialRootsModel} from "./public-am-polynomial-roots-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmPolynomialRootsModel>();
const degree="amPowerSlots",combine="amPolyCollect",pair="amRootPair",triple="amRootTriple",probe="amFactorProbe";
const rows=(p:number[],q:number[],subtract=false)=>[...p,...q,Number(subtract),0];
const product=(roots:number[],k=1)=>[...roots,Math.abs(k),Number(k<0),0];
const test=(a:number,b:number,c:number,d:number,x:number)=>[a,b,c,d,x,0];

section("Recognise a polynomial",undefined,9,[1,2,4],
  "A polynomial in x is a finite sum of terms ~ax^n~ with constant coefficients a and whole-number powers ~n=0,1,2,\\ldots~. A constant term uses power zero. Collect like powers first. The highest power with a non-zero coefficient gives the degree. A non-zero constant has degree zero. We leave the degree of the zero polynomial undefined.",
  ["A missing column","Write ~6-5x^3+2x~ in descending powers as ~-5x^3+0x^2+2x+6~. Its coefficient row is ~-5,0,2,6~. The leading coefficient is ~-5~ and the degree is 3. A negative coefficient is allowed. A negative power such as ~x^{-1}~ is different."]);
ask("Which expressions are polynomials?","Select every polynomial in x. Look carefully at where the variable occurs.",degree,[0,1,0,3,1],"~3-4x^2~|~x^3/5+2~",
  "A constant denominator is allowed. Check whether a power of x is negative or fractional.","The terms in ~3-4x^2~ have powers 0 and 2. Also ~x^3/5=(1/5)x^3~, so ~x^3/5+2~ is a polynomial.",
  "The other expressions contain ~\\sqrt{x}=x^{1/2}~ or ~2/x=2x^{-1}~. Neither power is allowed.",
  ["~3-4x^2~","~x^2+3+2\\sqrt{x}~","~x^3/5+2~","~x^2+3+2/x~"]);
ask("Find the surviving degree","What is the degree of ~2x^3-5x^2+7-2x^3~ after collecting like terms?",degree,[2,-5,0,7,4],2,
  "Check whether the highest powers really survive.","The cubic terms cancel because ~2x^3-2x^3=0~. The expression becomes ~-5x^2+7~.",
  "The coefficient of ~x^2~ is non-zero, so the degree is 2.");
ask("Keep an empty column","For ~9-3x^3+4x~, enter the coefficients of ~x^3~, ~x^2~, x and the constant term, in that order.",degree,[-3,0,4,9,0],[-3,0,4,9],
  "Give a missing power a coefficient of zero.","Arrange the terms as ~-3x^3+0x^2+4x+9~.",
  "The coefficient row is ~-3,0,4,9~. Writing the zero keeps the linear term in the right place.","ordered");
ask("A new highest power","Start with ~-7x^3+4x^2-1~ and add ~2x^4~. Give the degree followed by the leading coefficient.",degree,[-7,4,0,-1,3],[4,2],
  "Order terms by exponent, regardless of the size of their coefficients.","In descending order the result is ~2x^4-7x^3+4x^2-1~.",
  "The first term is ~2x^4~, so its exponent gives degree 4 and its coefficient is 2.","ordered");
ask("A constant survives","The expression ~2x^3-6-2x^3~ simplifies to a non-zero constant. What is its degree?",degree,[2,0,0,-6,4],0,
  "A coefficient can be negative even when the exponent is zero.","The cubic terms cancel and leave ~-6~. This is the constant term.",
  "Its power of x is zero. The degree is 0. Only the polynomial with every coefficient zero has undefined degree here.");

section("Combine coefficient rows",undefined,9,[6,7,9],
  "Line up like powers. To add polynomials add the entries in matching columns. To subtract a polynomial change the sign of every entry in its row, including the constant. Look for cancellation before stating the degree.",
  ["Subtraction can lower the degree","Let ~P=3x^3-4x+7~ and ~Q=3x^3+2x^2-x-5~. The rows of P and ~-Q~ are ~3,0,-4,7~ and ~-3,-2,1,5~. Add the entries to get ~0,-2,-3,12~. Thus ~P-Q=-2x^2-3x+12~ has degree 2."]);
ask("A sum with gaps","Let ~P=4x^3-2x+1~ and ~Q=-x^3+5x^2-3~. Give the four coefficients of ~P+Q~ in descending powers from ~x^3~ to the constant.",combine,rows([4,0,-2,1],[-1,5,0,-3]),[3,5,-2,-2],
  "Insert a zero for each missing power before adding.","The two rows are ~4,0,-2,1~ and ~-1,5,0,-3~.",
  "Adding gives ~3,5,-2,-2~. The sum is ~3x^3+5x^2-2x-2~.","ordered");
ask("Subtract a negative term","Find the coefficient of x in ~(2x^3-3x^2+x-4)-(x^3+2x^2-6x+3)~.",combine,rows([2,-3,1,-4],[1,2,-6,3],true),7,
  "Write the two linear terms together, keeping the subtraction sign.","Subtracting the second polynomial turns its term ~-6x~ into ~+6x~.",
  "The linear terms give ~x+6x=7x~. The complete result is ~x^3-5x^2+7x-7~, so the coefficient is 7.");
ask("Make two columns vanish","Let ~P=-3x^3+5x^2-4x+8~ and ~Q=3x^3-5x^2+x+1~. Give the degree of ~P+Q~ and its leading coefficient, in order.",combine,rows([-3,5,-4,8],[3,-5,1,1]),[1,-3],
  "Check both the cubic and quadratic coefficients.","The first two columns give ~-3+3=0~ and ~5-5=0~. The others give ~-4+1=-3~ and ~8+1=9~.",
  "The sum ~-3x+9~ has degree 1 and leading coefficient ~-3~.","ordered");
ask("Recover the missing entry","For ~P=5x^3+bx^2-2~ and ~Q=2x^3-4x^2+3x~, the coefficient of ~x^2~ in ~P-Q~ is 7. Find b. Change the quadratic coefficient of P in the model to check.",combine,rows([5,0,0,-2],[2,-4,3,0],true),3,
  "Work in just the quadratic column.","The coefficient after subtraction is ~b-(-4)=b+4~.",
  "Set ~b+4=7~. Then ~b=3~, giving the required term ~7x^2~.");
ask("What must cancel?","For two cubic polynomials P and Q, which condition makes ~P-Q~ a non-zero constant?",combine,rows([2,-1,3,4],[2,-1,3,-5],true),"All non-constant coefficients match and the constants differ",
  "Look at the four differences in descending powers.","Every coefficient of ~x^3~, ~x^2~ and x must subtract to zero. The two constants must give a non-zero difference.",
  "So all non-constant coefficients must match and the constants must differ. Matching all four would give the zero polynomial.",
  ["The leading coefficients match","The constants match","All four coefficients match","All non-constant coefficients match and the constants differ"]);

section("Move between quadratic roots and factors",undefined,11,[11,12,14,15],
  "A root of ~P(x)=0~ is an input r with ~P(r)=0~. The corresponding point on the graph is ~(r,0)~. A linear factor ~x-r~ vanishes at r. In a product, set each factor equal to zero in turn. To build a quadratic with roots a and b, multiply ~(x-a)(x-b)~ and allow a non-zero scale factor.",
  ["Factor signs and the middle term","Roots ~-2~ and 3 give factors ~x+2~ and ~x-3~. Their product is ~x^2-3x+2x-6=x^2-x-6~. Multiplying the whole polynomial by 4 changes the coefficients but leaves the zeros at ~-2~ and 3."]);
ask("Turn two brackets into roots","Solve ~(x-4)(x+3)=0~. Give both roots.",pair,product([-3,4]),[-3,4],
  "Which input makes each bracket zero?","From ~x-4=0~ obtain ~x=4~. From ~x+3=0~ obtain ~x=-3~.",
  "The two roots are ~-3~ and 4. The points on the x-axis are ~(-3,0)~ and ~(4,0)~.");
ask("Rebuild the quadratic","A quadratic has leading coefficient 1 and roots ~-4~ and ~-1~. Write it as ~x^2+bx+c~. Give b and c in order.",pair,product([-4,-1]),[5,4],
  "Subtract each root inside its factor.","The factors are ~x+4~ and ~x+1~. Multiply to obtain ~x^2+x+4x+4~.",
  "Collect to get ~x^2+5x+4~. Hence ~b=5~ and ~c=4~.","ordered");
ask("Recognise a repeated root","The graph of ~y=x^2-6x+9~ touches the x-axis at one point. Give the repeated root.",pair,product([3,3]),3,
  "Find two equal numbers with product 9 and sum ~-6~.","Factorise as ~(x-3)(x-3)~. Both factors vanish at the same input.",
  "The root 3 occurs twice. The graph touches the axis at ~(3,0)~ and stays on the same side.");
ask("A factor starting with 2x","Find both roots of ~2x^2+5x-3=0~ by factorising.",pair,product([0.5,-3],2),["1/2",-3],
  "Split the middle term as ~6x-x~.","Group as ~2x(x+3)-(x+3)~. This gives ~(2x-1)(x+3)=0~.",
  "The two equations ~2x-1=0~ and ~x+3=0~ give ~x=1/2~ and ~x=-3~. Equivalently the product is ~2(x-1/2)(x+3)~.");
ask("Which scale fits the point?","A quadratic with roots ~-2~ and 1 passes through ~(0,6)~. Find the multiplier k in ~y=k(x+2)(x-1)~.",pair,product([-2,1]),-3,
  "The two roots fix the brackets. Use the point to fix the scale, then adjust Scale magnitude and Reverse sign.","At ~x=0~ the bracket product is ~2(-1)=-2~. The known height gives ~-2k=6~.",
  "Divide by ~-2~ to find ~k=-3~. The new curve still has the same two roots.");

section("Multiply three linear factors",undefined,12,[16,17,19,21],
  "Multiply the first two factors to form a quadratic. Multiply every term of that quadratic by each term of the third bracket. Collect the powers and check two features. The leading term comes from multiplying the leading terms. The constant comes from multiplying the constants. Use each proposed root to check your expansion.",
  ["From a pair to a cubic","Expand ~(x-2)(x+2)(x+1)~. The first pair gives ~x^2-4~. Multiplying by ~x+1~ gives ~x^3+x^2-4x-4~. The coefficient row is ~1,1,-4,-4~. Setting each original factor equal to zero gives the roots 2, ~-2~ and ~-1~."]);
ask("The missing square","Expand ~(x+1)(x-3)(x+2)~. Give the coefficients of ~x^2~ and x in order.",triple,product([-1,3,-2]),[0,-7],
  "First obtain a quadratic with linear term ~-2x~.","Multiply the first pair to get ~x^2-2x-3~. Multiply by ~x+2~ to obtain ~x^3-2x^2-3x+2x^2-4x-6~.",
  "The squares cancel, leaving ~x^3-7x-6~. The requested coefficients are 0 and ~-7~.","ordered");
ask("All four coefficients","For the product ~(x+4)(x-1)(x-2)~, enter the coefficients from the cubic term down to the constant.",triple,product([-4,1,2]),[1,1,-10,8],
  "Form the first pair and multiply the result by x and by ~-2~ separately.","The first two factors give ~x^2+3x-4~. The two contributions are ~x^3+3x^2-4x~ and ~-2x^2-6x+8~.",
  "Adding gives ~x^3+x^2-10x+8~. The four entries are ~1,1,-10,8~. The constant checks as ~4(-1)(-2)=8~.","ordered");
ask("A double factor in a cubic","A cubic with leading coefficient 1 touches the x-axis at 3 and crosses at ~-2~. What is its constant term?",triple,product([3,3,-2]),18,
  "A touch accounts for two equal factors.","The required product is ~(x-3)^2(x+2)~. The bracket ~x-3~ occurs twice.",
  "The constant is the value at zero, ~(-3)^2(2)=18~. The y-intercept is ~(0,18)~.");
ask("Recover a missing root at the origin","List every distinct root of ~x^3+x^2-6x=0~.",triple,product([-3,2,0]),[-3,0,2],
  "Take x out as a common factor. Dividing the equation by x would lose a possible root.","Write ~x(x^2+x-6)=x(x+3)(x-2)~.",
  "The factors vanish at ~x=0~, ~x=-3~ and ~x=2~ respectively. All three belong to the solution.");
ask("Check a negative scale","Which polynomial has leading coefficient ~-2~ and roots ~1/2~, ~-2~ and 3?",triple,product([0.5,-2,3],-2),"~-2x^3+3x^2+11x-6~",
  "Write the scaled first factor as ~1-2x~.","Use ~(1-2x)(x+2)(x-3)~. The last pair gives ~x^2-x-6~.",
  "Multiply by ~1-2x~ to get ~-2x^3+3x^2+11x-6~. The constant is ~1(2)(-3)=-6~.",
  ["~-2x^3+3x^2+11x-6~","~-2x^3-3x^2+11x-6~","~-2x^3+3x^2-11x+6~","~2x^3-3x^2-11x+6~"]);
ask("Locate a movable root","The coefficient of ~x^2~ in ~(x+2)(x-3)(x-p)~ is ~-5~. Find p by expanding just enough of the product. Move the third root to check.",triple,product([-2,3,0]),4,
  "After expanding the first pair, only two products contribute to the square.","The first pair gives ~x^2-x-6~. In the full product the square terms are ~-px^2~ and ~-x^2~.",
  "Hence ~-p-1=-5~, which gives ~p=4~. The third root is 4.");

section("Test a proposed factor",undefined,12,[22,23,25,27],
  "The factor theorem works in both directions. If ~x-r~ is a factor of a polynomial P, substituting r gives ~P(r)=0~. Conversely, when we divide by ~x-r~, we can write ~P(x)=(x-r)Q(x)+R~ for a constant R. At ~x=r~ this gives ~P(r)=R~. A zero value therefore means exact division and proves that ~x-r~ is a factor.",
  ["A short test without division","For ~P(x)=x^3+2x^2-4x-8~, test ~x+2~. Its zero is ~-2~, so evaluate ~P(-2)=-8+8+8-8=0~. Hence ~x+2~ is a factor. Check by grouping the terms as ~x^2(x+2)-4(x+2)~."]);
ask("Choose the right input","To test whether ~x+2~ is a factor of ~P(x)=x^3+x^2-5x-6~, give the input to use followed by the value of P there.",probe,test(1,1,-5,-6,-2),[-2,0],
  "Make the proposed factor equal to zero first.","Solve ~x+2=0~ to obtain ~x=-2~. Substitution gives ~P(-2)=-8+4+10-6~.",
  "This totals 0, so ~x+2~ is a factor. Enter ~-2~ and 0 in that order.","ordered");
ask("Disprove a claim","Someone claims that ~x-3~ divides ~P(x)=x^3-4x^2+2x-1~ exactly. What value of ~P(3)~ disproves the claim?",probe,test(1,-4,2,-1,3),-4,
  "At the proposed root the polynomial would have to vanish.","Evaluate ~P(3)=27-4(9)+6-1~.",
  "The result is ~-4~. Since it is non-zero, ~x-3~ is not a factor.");
ask("Two tests at opposite inputs","For ~P(x)=x^3-4x^2-x+4~, select every factor from the four cards.",probe,test(1,-4,-1,4,1),"~x-1~|~x+1~|~x-4~",
  "Test the inputs 1 and ~-1~, then look for a common bracket by grouping.","We have ~P(1)=1-4-1+4=0~ and ~P(-1)=-1-4+1+4=0~. Thus ~x-1~ and ~x+1~ are factors.",
  "Group to get ~P(x)=x^2(x-4)-(x-4)=(x-4)(x-1)(x+1)~. The remaining factor is ~x-4~, while ~P(-4)=-120~.",
  ["~x-1~","~x+1~","~x-4~","~x+4~"]);
ask("Test a non-monic bracket","For ~P(x)=2x^3+3x^2-10x+4~, test whether ~2x-1~ is a factor. Enter the test input and the resulting value, in order.",probe,test(2,3,-10,4,0.5),["1/2",0],
  "A monic linear factor has leading coefficient 1. Here the leading coefficient is 2, so first solve ~2x-1=0~.",
  "The required input is ~1/2~. Evaluate ~P(1/2)=1/4+3/4-5+4=0~.",
  "Thus ~x-1/2~ is a factor. Since ~2x-1=2(x-1/2)~, the numerical scale can be absorbed into the other factor. The requested pair is ~1/2,0~.","ordered");
ask("Different signs, different verdicts","For ~P(x)=x^3-3x^2-2x+8~, which statement is correct?",probe,test(1,-3,-2,8,2),"Only ~x-2~ is a factor",
  "Compare 2 and ~-2~. Only the odd powers change sign.","At 2 the value is ~8-12-4+8=0~. At ~-2~ it is ~-8-12+4+8=-8~.",
  "Thus ~x-2~ is a factor and ~x+2~ is not. The factor ~x-r~ has root r, so ~x-2~ corresponds to 2.",
  ["Only ~x-2~ is a factor","Only ~x+2~ is a factor","Both are factors","Neither is a factor"]);
ask("Extend to a fourth power","Find all real roots of ~x^4-5x^2+4=0~. In the model read the horizontal variable as ~u=x^2~.",pair,product([1,4]),[-2,-1,1,2],
  "Solve the quadratic in u, then return to x for each solution.","The substitution gives ~u^2-5u+4=(u-1)(u-4)=0~. The two roots on the model are 1 and 4.",
  "Hence ~x^2=1~ or ~x^2=4~. The four roots are ~-2,-1,1,2~. Each gives a linear factor, so the product is ~(x+2)(x+1)(x-1)(x-2)~.");

section("Exit check",undefined,7,[28,29,30],
  "Work independently before opening the model. Keep missing coefficients in their columns, check the sign inside each linear factor and use substitution to justify any factor you claim.",
  ["Verify two descriptions","For ~P(x)=x^3-4x~, the missing square and constant give the row ~1,0,-4,0~. Factorising gives ~x(x-2)(x+2)~, so the roots are ~-2,0,2~. Check the factor ~x+2~ directly using ~P(-2)=-8+8=0~."]);
ask("Exit · subtract and classify","For ~(3x^3-2x^2+x-5)-(3x^3+x^2-6x+2)~, give the degree and then the leading coefficient of the result.",combine,rows([3,-2,1,-5],[3,1,-6,2],true),[2,-3],
  "First compare the leading columns. Then subtract the square terms.","The cubic terms cancel. The remaining terms are ~(-2-1)x^2+(1+6)x-5-2~.",
  "The result ~-3x^2+7x-7~ has degree 2 and leading coefficient ~-3~.","ordered");
ask("Exit · reconstruct a cubic","A cubic has roots ~-1~, 2 and 3 and leading coefficient ~-2~. Enter its four coefficients in descending powers.",triple,product([-1,2,3],-2),[-2,8,-2,-12],
  "Use all three factors before applying the scale.","The product is ~-2(x+1)(x-2)(x-3)~. The last pair gives ~x^2-5x+6~. Multiplication by ~x+1~ gives ~x^3-4x^2+x+6~.",
  "Multiply every term by ~-2~. The result is ~-2x^3+8x^2-2x-12~, giving ~-2,8,-2,-12~.","ordered");
ask("Exit · certify a factor","For ~P(x)=x^3-2x^2-9x+18~, select every factor among the four options.",probe,test(1,-2,-9,18,-3),"~x+3~|~x-2~|~x-3~",
  "Group the first two terms and the last two terms, then check the signs of the roots.","Factor by grouping to get ~x^2(x-2)-9(x-2)=(x-2)(x^2-9)~.",
  "Use the difference of squares to obtain ~(x-2)(x-3)(x+3)~. The inputs 2, 3 and ~-3~ all give zero. At ~-2~ the value is 20, so ~x+2~ fails.",
  ["~x+3~","~x+2~","~x-2~","~x-3~"]);

export const amPolynomialRootsDeck=assemble(additionalLessons[26],groups,cards,{model:triple,seed:product([-2,0,3])},{
  hook:"A polynomial can take any real input. How can a single substitution settle whether a proposed bracket divides it exactly?",
  objective:"Recognise and combine polynomials, multiply linear factors, and connect the roots of a polynomial to its factors in both directions.",
  success:"I can track missing powers, reconstruct a polynomial from its roots and scale, and use the correct input to prove or disprove a proposed factor.",
  codes:"0606 · 3.1 · Polynomials, roots and factors",
  homework:"Build the cubic P with roots ~-3~, 1 and 2 and leading coefficient 2. Expand it and verify the three roots. Form ~Q(x)=P(x)-2x^3+4x~. State the degree of Q and use substitution to check whether any of the original roots remain.",
  examples,notes:[
    ["Powers","Use non-negative integer powers of x. Collect terms before deciding the degree."],
    ["Rows","Insert zeros for missing powers. To subtract a polynomial, reverse every sign in its row."],
    ["Roots","A root r gives the factor ~x-r~. Set each linear factor equal to zero to recover its root."],
    ["Product","Multiply a pair of factors first. Check the leading coefficient, constant term and every known zero."],
    ["Test","The factor theorem says ~P(r)=0~ exactly when ~x-r~ divides P. To test ~ax+b~ with ~a\\ne0~, use ~r=-b/a~."]
  ]
});
