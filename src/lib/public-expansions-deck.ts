import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {ExpansionsModel} from "./public-expansions-tools";

type Lab=ExpansionsModel|"expandGrid"|"pairVariables"|"testIdentity";
const {groups,cards,examples,section,ask}=lessonCards<Lab>();
const single="manipulation-single-brackets",double="manipulation-double-brackets",extended="manipulation-extended-products";
function collect(title:string,expression:string,model:Lab,seed:number[],answer:string,hint:string,working:string,reason:string){
  ask(title,"Expand and simplify ~"+expression+"~.",model,seed,answer,hint,
    "Distribute to get ~"+working+"~.",reason+" The result is ~"+answer+"~.","collected");
}

section("Carry the sign",single,9,[1,3,5,8],"Treat a subtraction before a bracket as multiplication by a negative number.",
  ["Subtract a whole bracket","Expand ~5(2x+3)-2(x-4)~ as ~10x+15-2x+8~. The last product is ~(-2)(-4)=8~. Collect to get ~8x+23~."]);
ask("The last product","In ~4(3x-1)-5(2x-7)~, what signed number comes from multiplying the −7 by its outside factor?","exRows",[4,3,-1,-5,2,-7,2],35,
  "Include the sign immediately before 5.","The second outside factor is −5.","Its product with −7 is +35. The −4 from the first bracket is a separate contribution.");
collect("Combine the two expansions","4(3x-1)-5(2x-7)","exRows",[4,3,-1,-5,2,-7,1],"2x+31",
  "Use the signed products from both brackets.","12x-4-10x+35","Subtract 10x from 12x and add the two constants.");
collect("Subtract a negative term","7(x+2)-3(4-2x)","exRows",[7,1,2,-3,-2,4,1],"13x+2",
  "The x term in the second bracket is negative.","7x+14-12+6x","The two positive x terms combine.");
collect("Both outside signs negative","-3(2x-5)-4(x+1)","exRows",[-3,2,-5,-4,1,1,2],"-10x+11",
  "Track both outside minus signs.","-6x+15-4x-4","Only one constant product is positive.");
ask("Find the first error","A pupil writes ~6(x-2)-4(3x-5)=6x-12-12x-20~. Which term must change?","exRows",[6,1,-2,-4,3,-5,2],"Replace −20 by +20",
  "Work from left to right, checking one product at a time.","The first three products are 6x, −12 and −12x.","The last product is ~(-4)(-5)=20~. The correct result is ~-6x+8~.",["Replace −12 by +12","Replace −12x by +12x","Replace −20 by +20","All four terms are correct"]);
ask("A number remains","Simplify ~8(3x-2)-6(4x+1)~. Enter the constant that remains.","exRows",[8,3,-2,-6,4,1,1],-22,
  "Compare the two coefficients of x.","The variable terms ~24x-24x~ cancel.","Both constant terms are negative. Their sum is ~-16-6=-22~.");
collect("A hidden multiplier","-(4x+3)+2(5x-6)","exRows",[-1,4,3,2,5,-6,2],"6x-15",
  "Put a factor of −1 before the first bracket.","-4x-3+10x-12","The x coefficient is 6 and the constants sum to −15.");
ask("Make x disappear","In ~3(4x+5)-k(2x-1)~, choose ~k~ so that the expansion is independent of x.","exRows",[3,4,5,-2,2,-1,1],6,
  "Which coefficient must be zero?","The expansion is ~(12-2k)x+15+k~.","Solve ~12-2k=0~ to get ~k=6~. The constant is then 21.");

section("Work outwards",single,8,[9,11,13],"Simplify a bracket inside another bracket and follow every sign.",
  ["The inner factor","For ~2[3x-4(x-5)]~, work inside first. The outer bracket becomes ~2[3x-4x+20]~. Collect and double to get ~-2x+40~."]);
collect("One path or two","3[2x+4(x-3)]","exNest",[3,2,4,1,-3,1],"18x-36",
  "The 3 multiplies both the direct term and the expanded inner bracket.","3[2x+4x-12]=6x+12x-36","Add the x terms.");
collect("Two sign reversals","-2[5x-3(2x+1)]","exNest",[-2,5,-3,2,1,1],"2x+6",
  "Start with the signed inner multiplier −3.","-2[5x-6x-3]=-10x+12x+6","The outer negative reverses both terms after collecting inside.");
ask("Sign audit","What is the constant term in ~-4[3x-2(x-6)]~?","exNest",[-4,3,-2,1,-6,2],-48,
  "Trace only the constant through the two brackets.","The inner product is ~(-2)(-6)=12~.","The outer factor gives ~-4\\times12=-48~.");
collect("Reverse the order inside","5[2x-3(4-x)]","exNest",[5,2,-3,-1,4,1],"25x-60",
  "The linear coefficient inside the small bracket is −1.","5[2x-12+3x]=10x-60+15x","The x coefficient is 10 plus 15.");
ask("Which lines agree?","Choose every expression equal to ~-3[2x-4(x+1)]~ for all x.","exNest",[-3,2,-4,1,1,1],"~-3[-2x-4]~|~6x+12~",
  "Simplify just the inner level first.","The square bracket becomes ~2x-4x-4=-2x-4~.","Multiplying both terms by −3 gives ~6x+12~.",["~-3[-2x-4]~","~-6x+12~","~6x+12~","~6x-4~"]);
collect("A negative direct term","-5[-2x+3(x-2)]","exNest",[-5,-2,3,1,-2,1],"-5x+30",
  "Simplify −2x plus 3x before using the outside multiplier.","-5[-2x+3x-6]=10x-15x+30","The total x coefficient is negative.");
ask("Find an inner constant","The constant term in ~2[7x-3(x+k)]~ is 24. Find ~k~.","exNest",[2,7,-3,1,1,2],-4,
  "Which product contains no x?","The constant term is ~2(-3)k=-6k~.","Solve ~-6k=24~ to get ~k=-4~.");

section("Collect by power",single,7,[16,18,20],"Separate squared, linear and constant terms when the outside factors differ.",
  ["Which column?","Expand ~x(2x+3)-4(x-1)~ to get ~2x^2+3x-4x+4~. Only the two x terms combine. The answer is ~2x^2-x+4~."]);
collect("Different multipliers","x(5x-4)+3(2x+7)","exMix",[5,-4,3,2,7,2],"5x^2+2x+21",
  "The first x multiplies two terms.","5x^2-4x+6x+21","The middle column gives ~-4x+6x=2x~.");
collect("A negative first term","x(3-2x)-5(x-4)","exMix",[-2,3,-5,1,-4,1],"-2x^2-2x+20",
  "Ask which part creates the square.","3x-2x^2-5x+20","Write the squared term first and collect the linear terms.");
ask("A missing column","For ~x(7x+6)-2(3x-4)~, which power or term is absent after simplifying?","exMix",[7,6,-2,3,-4,2],"The x term",
  "Collect each power separately.","The expansion is ~7x^2+6x-6x+8~.","The two x terms cancel, leaving ~7x^2+8~.",["The squared term","The x term","The constant term"]);
collect("Subtract a backwards bracket","x(4x-7)-3(2-5x)","exMix",[4,-7,-3,-5,2,2],"4x^2+8x-6",
  "The signed product of −3 and −5x is positive.","4x^2-7x-6+15x","Combine ~-7x+15x~.");
ask("Tune the multiplier","In ~x(2x-8)+k(4x+1)~, the final x coefficient must be 4. Find ~k~.","exMix",[2,-8,1,4,1,2],3,
  "Ignore the square and the constant.","The x coefficient satisfies ~-8+4k=4~.","Add 8, then divide by 4 to get ~k=3~.");
ask("Check a substitution","Evaluate ~x(3x+5)-2(x-1)~ at ~x=-2~.","exMix",[3,5,-2,1,-1,3],8,
  "Square the entire signed value if using the expanded form.","The collected expression is ~3x^2+3x+2~.","Substitution gives ~3(4)+3(-2)+2=8~.");

section("Predict the middle term",double,8,[22,25,27],"Track the two cross-products before combining them.",
  ["Keep the signs attached","For ~(2x-5)(3x+4)~, the two x terms are ~8x~ and ~-15x~. With the end products the result is ~6x^2-7x-20~."]);
collect("A positive middle","(3x-2)(2x+5)","expandGrid",[3,-2,2,5,2],"6x^2+11x-10",
  "The cross-products are 15x and −4x.","6x^2+15x-4x-10","Their sum contributes 11x.");
collect("Two negative constants","(4x-3)(2x-5)","expandGrid",[4,-3,2,-5,3],"8x^2-26x+15",
  "The product of the two constants is positive.","8x^2-20x-6x+15","Both linear products are negative.");
collect("Reverse one factor","(5-2x)(3x+4)","expandGrid",[-2,5,3,4,1],"-6x^2+7x+20",
  "Place −2x in the linear column.","15x+20-6x^2-8x","The leading term is negative, while the collected x coefficient is positive.");
ask("Look for cancellation","Which products have no linear term after expansion?","expandGrid",[2,-3,4,6,2],"~(2x-3)(4x+6)~|~(5x+2)(5x-2)~",
  "Opposite cross-products have zero sum.","The first correct pair gives 12x and −12x. The second gives −10x and 10x.","In each case the cross-products cancel. A repeated bracket usually doubles its cross-product.",["~(2x-3)(4x+6)~","~(2x-3)(4x-6)~","~(5x+2)(5x-2)~","~(5x-2)^2~"]);
collect("Square a difference","(3x-7)^2","expandGrid",[3,-7,3,-7,4],"9x^2-42x+49",
  "Write two copies of the same bracket.","9x^2-21x-21x+49","Both middle products have the same sign.");
ask("Missing constant in a factor","The coefficient of x in ~(4x+3)(2x+k)~ is −10. What is ~k~?","expandGrid",[4,3,2,-1,2],-4,
  "One cross-product is 6x.","The coefficient equation is ~4k+6=-10~.","Subtract 6 and divide by 4 to obtain ~k=-4~.");
collect("Common scale, opposite signs","(6x-5)(6x+5)","expandGrid",[6,-5,6,5,3],"36x^2-25",
  "Write the two cross-products before cancelling.","36x^2+30x-30x-25","The opposite linear terms sum to zero.");

section("Subtract a complete product",double,8,[29,31,33,34],"Keep the second expansion together until its sign has reached every term.",
  ["Change all three signs","For ~(x+3)(x-2)-(x+1)(x-4)~, write ~x^2+x-6-(x^2-3x-4)~. The second row contributes ~-x^2+3x+4~. Collect to get ~4x-2~."]);
collect("Two leading terms cancel","(x+4)(x-3)-(x-2)(x+5)","exCancel",[4,-3,-2,5,1,1],"-2x-2",
  "Expand the second product inside brackets first.","x^2+x-12-(x^2+3x-10)","The second constant becomes +10. The squared terms cancel.");
collect("Add the two products","(x+6)(x+1)+(x-4)(x+2)","exCancel",[6,1,-4,2,0,1],"2x^2+5x-2",
  "Keep the sign between the products visible.","x^2+7x+6+x^2-2x-8","Two squared terms survive because the operation is addition.");
collect("Subtract a square","(x+2)(x+8)-(x-3)^2","exCancel",[2,8,-3,-3,1,2],"16x+7",
  "Write the square as two identical factors.","x^2+10x+16-(x^2-6x+9)","Subtracting −6x contributes +6x.");
ask("A fixed difference","Simplify ~(x+3)(x+7)-(x+4)(x+6)~. What number remains?","exCancel",[3,7,4,6,1,3],-3,
  "Compare the sums of each pair of constants.","The expansions are ~x^2+10x+21~ and ~x^2+10x+24~.","The matching terms cancel and ~21-24=-3~.");
ask("Select the signed row","A calculation ends with ~-(x+4)(x-6)~. Which row should be added to the other terms?","exCancel",[1,2,4,-6,1,2],"~-x^2+2x+24~",
  "Multiply every term of the product by −1.","The product alone is ~x^2-2x-24~.","The signed row is ~-x^2+2x+24~.",["~-x^2-2x-24~","~-x^2+2x+24~","~x^2+2x+24~","~-x^2+2x-24~"]);
ask("A rectangular border","A frame has outer dimensions ~(x+8)~ cm by ~(x+6)~ cm and inner dimensions ~(x+4)~ cm by ~(x+2)~ cm, where ~x>0~. Give the expanded area of the border in square centimetres.","exCancel",[8,6,4,2,1,2],"8x+40",
  "Subtract the inner area from the outer area.","The difference is ~x^2+14x+48-(x^2+6x+8)~.","The result is ~8x+40~ square centimetres.","collected");
ask("Make a constant difference","For which ~k~ is ~(x+7)(x-4)-(x+k)(x+1)~ constant for every x?","exCancel",[7,-4,3,1,1,2],2,
  "The coefficients of x must match.","The first coefficient is 3 and the second is ~k+1~.","Set ~k+1=3~, giving ~k=2~. The constant difference is then −30.");

section("Test, justify and solve",double,7,[36,38,40],"Distinguish a counterexample, an identity and an equation with one solution.",
  ["A useful test","At ~x=0~, both ~(x+2)(x+5)~ and ~x^2+8x+10~ give 10. At ~x=1~ they give 18 and 19. The second test disproves the identity. Expansion explains the correct coefficient, 7."]);
ask("One check is insufficient","A pupil claims ~(x+3)(x-5)=x^2+2x-15~. At which listed values do the two sides disagree?","testIdentity",[3,-5,2,0],"−1|1|3",
  "Compare the two linear terms.","The product is ~x^2-2x-15~. Subtract the claim to get ~-4x~.","The difference is non-zero for −1, 1 and 3. Only zero hides the error.",["−1","0","1","3"]);
ask("Supply the right coefficient","Find ~p~ so that ~(x-8)(x+3)=x^2+px-24~ for every x.","testIdentity",[-8,3,1,2],-5,
  "The middle terms must combine to give px.","Expanding gives ~x^2+3x-8x-24~.","Matching the x coefficient gives ~p=-5~.");
ask("Read an equation","Solve ~3(2x-5)-2(x+3)=7~.","exRows",[3,2,-5,-2,1,3,1],7,
  "Collect the left side before moving the constant.","Expanding gives ~6x-15-2x-6=7~, so ~4x=28~.","Divide by 4 to get ~x=7~. Substitution gives ~27-20=7~.");
ask("One negative solution","Solve ~4(3-x)-2(2x+1)=34~.","exRows",[4,-1,3,-2,2,1,2],-3,
  "Check the two negative linear terms.","The equation becomes ~10-8x=34~, so ~-8x=24~.","Divide by −8 to obtain ~x=-3~. The original left side gives ~24+10~.");
ask("Quadratics with a linear difference","Solve ~(x+5)(x-1)-(x+2)(x-3)=21~.","exCancel",[5,-1,2,-3,1,2],4,
  "Expand both before trying to solve.","We have ~x^2+4x-5-(x^2-x-6)=5x+1~.","The equation is ~5x+1=21~, so ~x=4~.");
ask("True for every value","Which observation proves that two expanded quadratic expressions agree for every x?","testIdentity",[2,-6,-4,1],"All corresponding coefficients and constants agree",
  "Consider what is left after subtracting the two expressions.","If all corresponding coefficients agree, their difference is the zero expression.","A single matching value or a matching leading term is insufficient.",["The values agree at zero","All corresponding coefficients and constants agree","The coefficients of x² agree","The values agree at one"]);

section("Extended · More than one power",extended,8,[42,44,46,48],"Collect mixed products and account for every term in a linear times quadratic product.",
  ["Six contributions","For ~(x+3)(x^2-2x+5)~, the x row is ~x^3-2x^2+5x~. The constant row gives ~3x^2-6x+15~. Collect to get ~x^3+x^2-x+15~."]);
collect("A pair of variables","(3x-2y)(4x+5y)","pairVariables",[3,-2,4,5,2],"12x^2+7xy-10y^2",
  "Remember that yx and xy are equal.","12x^2+15xy-8xy-10y^2","The coefficient of the mixed term is ~15-8=7~.");
collect("A square involving y","(5x-4y)^2","pairVariables",[5,-4,5,-4,4],"25x^2-40xy+16y^2",
  "Use both copies of the bracket.","25x^2-20xy-20xy+16y^2","Combine the two mixed products.");
collect("A cubic with a negative constant","(x-2)(x^2+5x+3)","exCubic",[1,-2,5,3,2],"x^3+3x^2-7x-6",
  "Multiply the whole quadratic first by x, then by −2.","x^3+5x^2+3x-2x^2-10x-6","The squared coefficient is 3 and the linear coefficient is −7.");
collect("Two middle columns","(2x+3)(x^2-4x+5)","exCubic",[2,3,-4,5,3],"2x^3-5x^2-2x+15",
  "The 2x multiplies all three terms.","2x^3-8x^2+10x+3x^2-12x+15","Add the contributions within each power.");
collect("Two missing powers","(x-4)(x^2+4x+16)","exCubic",[1,-4,4,16,2],"x^3-64",
  "Look for two pairs of opposite terms.","x^3+4x^2+16x-4x^2-16x-64","Both middle columns cancel.");
ask("Find a cubic coefficient","What is the coefficient of x in ~(3x-2)(x^2-5x-6)~?","exCubic",[3,-2,-5,-6,3],-8,
  "Which two products give exactly one x?","They are ~3x(-6)=-18x~ and ~(-2)(-5x)=10x~.","The linear coefficient is ~-18+10=-8~.");
ask("Eliminate the squared term","Choose ~k~ so that ~(2x+k)(x^2-3x+7)~ has no squared term.","exCubic",[2,2,-3,7,2],6,
  "Find the two products that give x squared.","The squared term is ~-6x^2+kx^2~.","Set ~-6+k=0~, giving ~k=6~.");

section("Exit check",double,5,[49,50,51],"Check the sign, collect every power and solve after cancellation.");
collect("Exit · Signed rows","5(3x-2)-2(4x-9)","exRows",[5,3,-2,-2,4,-9,2],"7x+8",
  "The last constant comes from two negatives.","15x-10-8x+18","Combine each pair of like terms.");
collect("Exit · Four products","(4x+7)(2x-3)","expandGrid",[4,7,2,-3,3],"8x^2+2x-21",
  "Check both middle products.","8x^2-12x+14x-21","The linear coefficient is 2.");
ask("Exit · Solve after expanding","Solve ~(x+6)(x-1)-(x+2)(x+1)=10~.","exCancel",[6,-1,2,1,1,2],9,
  "The leading terms are identical.","Subtract to obtain ~x^2+5x-6-(x^2+3x+2)=2x-8~.","Solve ~2x-8=10~ to get ~x=9~. The original difference is ~120-110=10~.");

export const expansionsDeck=assemble(course[32],groups,cards,{model:"exRows",seed:[4,3,-1,-5,2,-7,2]},{
  hook:"The final number inside a bracket is negative. How can subtracting that bracket make the constant part of the answer larger?",
  objective:"Expand signed and nested products, collect equal powers and use the result to justify identities or solve equations.",
  success:"I can trace a product through every sign, explain a missing term, write a collected expression and check a solution by substitution.",
  codes:"C2.1 / E2.1 · C2.2 / E2.2 · C2.5 / E2.5",
  homework:"Build two products of the form ~(x+a)(x+b)~ with the same sum of constants but different constant products. Subtract the products, explain why the answer is constant and check at two values of x.",
  examples,
  notes:[
    ["Signed multiplier","Write the sign with the number outside the bracket. For example ~-3(2x-5)=-6x+15~. An unmarked minus before a bracket means a multiplier of −1."],
    ["Nested brackets","Simplify the inner bracket first. Apply the outer factor to every term still inside. A direct term may pass through fewer multipliers."],
    ["Like terms","Add coefficients only when the variable parts and their powers match. A zero coefficient removes that term."],
    ["Two factors","Every term in the first factor multiplies every term in the second. Include both cross-products when squaring a bracket."],
    ["Subtract a product","Keep the entire second expansion grouped. Reverse all its signs when subtracting, including the constant."],
    ["Identities and equations","An identity holds for all allowed values. One counterexample disproves it. For an equation, solve after collecting terms and check in the original statement."],
    ["Extended","In two variables, xy and yx are the same product. For a linear factor times a quadratic, place all six products in columns by power before collecting."]
  ]
});
