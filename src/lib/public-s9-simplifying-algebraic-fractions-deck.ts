import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-expressions";

const grid="s9ProductCells",board="s9IndexBoard",tiles="s9Tiles",factor="s9CommonFactor",border="s9Courtyard";
const notation=" Type one fraction using / and put brackets around a numerator or denominator with more than one term.";
section("Cancel factors and keep restrictions",reader,17,[1,2,3,4,5,7,9,10],
  "Start by ruling out the zeros of the original denominator. Factorise each complete expression. Dividing numerator and denominator by the same non-zero factor preserves the value at every allowed input. Keep the original restrictions even if a cancelled factor disappears.",
  ["A missing value","~\\frac{x^2+7x+12}{x+3}=\\frac{(x+3)(x+4)}{x+3}=x+4~ for ~x\\ne-3~. Substituting −3 gives zero over zero in the original. The shorter expression gives 1 there, so the restriction still matters."]);
ask("Find a shared factor","Which linear factor is common to ~x^2+9x+20~ and ~x^2+3x-4~?",grid,[1,4,1,5,3,0,0],"x + 4",
  "For each expression find two constants with the right signed sum and product.","The first expression is (x + 4)(x + 5). The second is (x + 4)(x − 1).","The common factor is x + 4.",["x + 5","x + 4","x − 1","x − 4"]);
const initial="~\\frac{x^2+9x+20}{x^2+3x-4}~";
ask("Preserve both exclusions","List the two excluded values of x for "+initial+". Give them in either order.",factor,[4,5,-1,2,0],[-4,1],
  "The original denominator decides the exclusions.","Factor it as (x + 4)(x − 1). The first factor vanishes at −4, the second at 1.","Exclude −4 and 1. A zero in the numerator does not rescue an undefined quotient.");
ask("Simplify the ratio","For x other than −4 and 1, simplify "+initial+"."+notation,factor,[4,5,-1,2,0],"(x+5)/(x-1)",
  "Cancel one full bracket.","Write the numerator as (x + 4)(x + 5) and the denominator as (x + 4)(x − 1).","The shared bracket is non-zero here, giving ~(x+5)/(x-1)~. Keep both exclusions.","reduced");
ask("At the cancelled zero","A pupil substitutes −4 into the reduced expression for "+initial+" and obtains −1/5. What is the value of the original fraction at −4?",factor,[4,5,-1,-4,0],"Undefined",
  "Evaluate the original denominator before using a shorter rule.","Both original expressions contain x + 4. Setting x = −4 gives zero divided by zero.","The original fraction is undefined. The number −1/5 belongs only to the extended formula.",["−1/5","0","1","Undefined"]);
ask("Reduce two powers","For non-zero x and y, reduce ~\\frac{18x^3y}{24xy^2}~ to lowest terms."+notation,board,[18,3,1,24,1,2,1,0],"3x^2/(4y)",
  "Remove the common factor 6xy.","Divide 18 and 24 by 6. Cancel one x and one y from both levels.","The reduced fraction is ~\\frac{3x^2}{4y}~. Keep the restrictions on x and y.","reduced");
ask("Keep the sign","Simplify ~\\frac{-21x^2y^3}{14xy}~ for non-zero x and y."+notation,board,[-21,2,3,14,1,1,1,0],"-3xy^2/2",
  "First cancel 7 and retain the negative sign.","The powers left on top are x and ~y^2~. The denominator becomes 2.","The reduced result is ~-3xy^2/2~.","reduced");
ask("A letter remains below","For non-zero x, reduce ~\\frac{8x^2}{12x^5}~."+notation,board,[8,2,0,12,5,0,1,0],"2/(3x^3)",
  "Factor out the smaller power of x.","Cancel ~4x^2~. Three factors of x remain below the fraction bar.","The result is ~\\frac{2}{3x^3}~.","reduced");
ask("Divide equal powers","Simplify ~\\frac{30x^4y^3}{5x^4y}~ where x and y are non-zero.",board,[30,4,3,5,4,1,1,0],"6y^2",
  "The equal powers of x divide to give 1.","The coefficient is 6 and the y index is 3 − 1 = 2.","The answer is ~6y^2~. The cancelled x still cannot equal zero in the original.","collected");
ask("Crossed indices","Simplify ~\\frac{15xy^4}{9x^3y^2}~ for non-zero x and y."+notation,board,[15,1,4,9,3,2,1,0],"5y^2/(3x^2)",
  "Cancel the common factor ~3xy^2~.","The number part reduces to 5/3. Two copies of y stay above the line and two copies of x below.","The result is ~\\frac{5y^2}{3x^2}~.","reduced");
ask("A misleading shortcut","A pupil says ~(x+8)/x=8~ for every non-zero x. Give the actual value of the fraction at x = 2.",board,[10,0,0,2,0,0,1,0],5,
  "Calculate the whole numerator first.","Substitution gives (2 + 8)/2 = 10/2.","The value is 5. The x in the numerator is part of a sum, so it cannot be cancelled on its own.");

section("Recover lengths and test cancellations",reader,20,[11,13,14,15,16,17,19,20,21],
  "A missing rectangular length is the area divided by the known perpendicular length. For algebraic ratios, compare the complete products above and below the line. Check a suggested simplification by expanding, then test any input excluded by the original denominator.",
  ["Recover a dimension","A rectangle has area ~2x^2+13x+15~ and height x + 5 for x positive. The factorisation is ~(x+5)(2x+3)~. Divide by x + 5 to find width ~2x+3~. Both dimensions remain positive."]);
const panel="A panel has area ~3x^2+17x+20~ cm² and height (x + 4) cm, with x positive. ";
ask("Recover the panel width",panel+"Express its width in centimetres in simplified form.",tiles,[2,4,3,5,0,0],"3x+5",
  "Seek a linear expression that gives the area when multiplied by x + 4.","The leading term needs 3x. The constant must be 5 since 4 × 5 = 20.","The proposed product (x + 4)(3x + 5) has middle coefficient 12 + 5 = 17. The width is 3x + 5.","collected");
ask("Measure the panel",panel+"Find the width in centimetres when x = 6.",tiles,[6,4,3,5,0,0],23,
  "Use the measured area divided by the height.","The area becomes 108 + 102 + 20 = 230 cm². The height is 10 cm.","230 ÷ 10 = 23 cm. The formula 3x + 5 also gives 23.");
ask("A second rectangle","A rectangle has area ~4x^2+29x+30~ cm² and height (x + 6) cm for x positive. Give its width in centimetres.",tiles,[3,6,4,5,0,0],"4x+5",
  "Use the leading term and constant to predict the missing factor.","Try 4x + 5. In (x + 6)(4x + 5) the middle terms are 5x and 24x.","The middle coefficient is 29, so the factorisation works. The width is 4x + 5.","collected");
const ratioA="~\\frac{(x-2)(x+7)}{(x-2)(x+1)}~",ratioB="~\\frac{x+6}{x+3}~",ratioC="~\\frac{x^2-16}{(x+4)^2}~",ratioD="~\\frac{x^2+x-6}{x^2+x-6}~";
ask("One repeated bracket","In "+ratioA+" which factor can be removed once from both levels for all allowed x?",factor,[-2,7,1,0,0],"x − 2",
  "Check for an identical whole bracket.","In both products x − 2 multiplies the remaining factor.","Cancel x − 2 for x other than 2 and −1. The simplified expression is (x + 7)/(x + 1).",["x + 7","x − 2","x + 1","x"]);
ask("Which inputs remain forbidden?","Give both excluded x values of "+ratioA+" even after simplification.",factor,[-2,7,1,2,0],[-1,2],
  "Solve each factor of the original denominator equal to zero.","x − 2 is zero at 2 and x + 1 is zero at −1.","Both −1 and 2 are excluded. The shorter denominator only shows one of these.");
ask("Similar sums","Can the x terms in "+ratioB+" be cancelled to give 2 for all allowed x?",grid,[1,6,1,3,1,0,0],"No, x is not a factor of either sum",
  "For cancellation the entire expression on each level must have the proposed factor.","The constant terms 6 and 3 prevent factoring out x. The only excluded value is −3.","The expression is already reduced. At x = 1 it equals 7/4, different from 2.",["Yes, because x appears twice","No, x is not a factor of either sum","Yes, because 6 is twice 3"]);
ask("Check by substitution","Find the value of "+ratioB+" at x = 3 as a reduced fraction.",board,[9,0,0,6,0,0,1,0],"3/2",
  "Evaluate each sum before reducing.","The numerator is 9 and the denominator is 6.","The result is 9/6 = 3/2, another counterexample to the proposed value 2.","reduced");
ask("A repeated denominator","For x other than −4, simplify "+ratioC+"."+notation,factor,[4,-4,4,3,0],"(x-4)/(x+4)",
  "Factor the difference of two squares.","The numerator gives (x − 4)(x + 4). The denominator contains two factors of x + 4.","Only one copy cancels. The result is ~(x-4)/(x+4)~.","reduced");
ask("One forbidden number","How many distinct values of x does the denominator of "+ratioC+" exclude?",factor,[4,-4,4,-4,0],1,
  "Consider whether the two brackets give different zeros.","Both copies of x + 4 vanish at −4.","There is only one distinct excluded input.");
ask("An equal numerator and denominator","For every allowed x, what is the constant value of "+ratioD+"?",factor,[3,-2,-2,1,0],1,
  "The numerator and denominator are identical.","The denominator is non-zero on the allowed set.","A non-zero quantity divided by itself is 1.");
ask("A constant with holes","Give both values of x at which "+ratioD+" is undefined.",factor,[3,-2,-2,2,0],[-3,2],
  "Factor the common quadratic even though the reduced answer is 1.","The denominator factors as (x + 3)(x − 2).","The original fraction has no value at −3 or 2.");

section("Find the hidden product",reader,16,[22,23,24,25,26,28],
  "A difference of two squares is a product of the difference and the sum. For a square of a linear expression check both the middle term and the constant. Use these identities to expose a complete factor before cancelling.",
  ["Two ways to measure a strip","A square of side x sits inside a square of side x + 4. The border area is ~(x+4)^2-x^2=4(2x+4)~. Four identical strips of width 2 therefore have length ~4(2x+4)/8=x+2~."]);
const court="A square courtyard of side x metres has a uniform border 3 metres wide. The border is split into four identical rectangles, each taking exactly one corner. ";
ask("Find the border area",court+"Give the total border area in square metres as a simplified expression.",border,[7,3,0,0],"12x+36",
  "The outer side gains the border thickness at both ends.","The outer square has side x + 6. Subtract the inner area to obtain ~(x+6)^2-x^2~.","The difference equals ~6(2x+6)=12x+36~.","collected");
ask("Recover one strip",court+"Give the length of each rectangle in metres as an expression in x.",border,[7,3,1,0],"x+3",
  "Divide the border area by four, then divide by the width.","The total is 12x + 36. Each rectangle has area 3x + 9.","Its length is (3x + 9)/3 = x + 3. This agrees with the inner side plus one corner.","collected");
ask("Recognise a square","Find the signed number a for which ~x^2-14x+49=(x+a)^2~ for all x.",grid,[1,-7,1,-7,8,0,0],-7,
  "In the expansion the middle coefficient is 2a.","Solve 2a = −14 to get −7.","The constant (−7)² is 49, confirming the square.");
ask("Use the repeated factor","For x other than 7 or −2, simplify ~\\frac{x^2-14x+49}{x^2-5x-14}~."+notation,factor,[-7,-7,2,8,0],"(x-7)/(x+2)",
  "One factor of the denominator is x − 7.","The numerator is ~(x-7)^2~ and the denominator is (x − 7)(x + 2).","After cancelling one x − 7 the result is ~(x-7)/(x+2)~. Both restrictions remain.","reduced");
ask("Factor in two ways","For x other than 5 and 3, simplify ~\\frac{x^2-25}{x^2-8x+15}~."+notation,factor,[-5,5,-3,2,0],"(x+5)/(x-3)",
  "The top is a difference of squares. Use the sum and product rule below.","The factors are (x − 5)(x + 5) above and (x − 5)(x − 3) below.","The shared factor cancels, leaving ~(x+5)/(x-3)~.","reduced");
ask("Keep the original domain","At which value of x is ~\\frac{x^2-25}{x^2-8x+15}~ undefined even though its shorter form ~(x+5)/(x-3)~ is defined?",factor,[-5,5,-3,4,0],5,
  "Look for the factor that disappeared.","The original denominator has zeros at 5 and 3.","The shorter form still excludes 3. The hidden exclusion is 5.");
ask("Opposite factors","Simplify ~\\frac{4-x}{x-4}~ for x other than 4. Enter the constant result.",grid,[1,-4,1,4,6,0,0],-1,
  "Take out a minus sign from the numerator.","4 − x is −(x − 4).","Cancelling the non-zero factor x − 4 leaves −1.");

section("Exit check",reader,7,[29,30,31],
  "Reduce the fraction, preserve every original exclusion and check a length by multiplication.");
ask("Exit · Two variables","For non-zero x and y, simplify ~\\frac{28x^2y}{21xy^3}~."+notation,board,[28,2,1,21,1,3,1,0],"4x/(3y^2)",
  "Find a numerical and a letter factor together.","Cancel 7xy to leave 4x on top.","The denominator becomes ~3y^2~, giving ~\\frac{4x}{3y^2}~.","reduced");
ask("Exit · The lost restriction","The expression ~\\frac{x^2-81}{x+9}~ simplifies to x − 9. Which x value must still be excluded?",grid,[1,-9,1,9,3,0,0],-9,
  "Find where the original denominator vanishes.","The numerator is (x + 9)(x − 9).","The cancellation requires x + 9 to be non-zero, so exclude −9.");
ask("Exit · A measured width","For positive x a rectangle has area ~2x^2+15x+7~ cm² and height (x + 7) cm. Give its width in centimetres in simplified form.",tiles,[4,7,2,1,0,0],"2x+1",
  "Find a bracket giving the leading term and constant.","Multiply (x + 7) by (2x + 1). The middle terms are x and 14x.","The product agrees exactly, so the width is 2x + 1.","collected");
export const cancel9Deck=assemble(lowerLessons[212],groups,cards,{model:factor,seed:[4,5,-1,2,0]},{
  hook:"Two rules agree wherever the fraction is defined. Can the shorter rule give a value where the original one fails?",
  objective:"Factorise and reduce algebraic fractions, retain original exclusions and reconstruct dimensions from area.",
  success:"I can distinguish a term from a factor, simplify powers and justify why an excluded value stays excluded.",
  codes:"9Ae.02",
  homework:"Build a fraction with two linear factors on each level and one shared factor. Expand it for a partner to reduce. Check an allowed input and each excluded value. Then change the border thickness to 5 and derive the length of a single strip.",
  examples,notes:[
    ["Restrict","List zeros of the original denominator first."],
    ["Factorise","Find numerical factors, common powers or hidden brackets."],
    ["Cancel","Divide both complete products by the same non-zero factor."],
    ["Opposites","Reversing a difference introduces a minus sign."],
    ["Verify","Multiply back and preserve every restriction, including a cancelled zero."]
  ]
});
