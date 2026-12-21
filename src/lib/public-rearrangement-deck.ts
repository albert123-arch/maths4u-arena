import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {RearrangementModel} from "./public-rearrangement-tools";

const {groups,cards,examples,section,ask}=lessonCards<RearrangementModel>();
const simple="equations-formulae",advanced="equations-advanced-formulae";

// Part 1 · Choose a subject and undo operations
section("Isolate the subject",simple,8,[1,3,5],"Identify the variable standing alone and undo one operation at a time.",
  ["Read the equals sign both ways","For ~y=3x+8~, subtract 8 from both sides and divide by 3. Now ~x=(y-8)/3~. When ~y=23~, the value ~x=5~ gives the original 23."]);
ask("Read a formula","In ~5p+3=q~, which letter is already the subject?","rrRule",[5,3,18,0],"q",
  "The subject stands alone on one side.","Rewrite the relationship as ~q=5p+3~.","The subject is q. The side of the equals sign is immaterial.",["p","q","Both","Neither"]);
ask("Undo an addition","For ~y=x+b~, make x the subject. Enter only the expression after ~x=~.","rrRule",[1,7,20,0],"y-b",
  "Undo adding b.","Subtract b from both sides.","This gives ~x=y-b~. Adding b again returns y.","expression");
ask("Undo two operations","Make x the subject of ~y=4x-9~. Enter the expression for x.","rrRule",[4,-9,19,0],"(y+9)/4",
  "Undo the subtraction before dividing.","Adding 9 gives ~y+9=4x~.","Divide the entire sum by 4 to obtain ~x=(y+9)/4~.","expression");
ask("A subtracted unknown","Make x the subject of ~y=b-x~. Enter the expression for x.","rrRule",[-1,12,5,0],"b-y",
  "First add x to both sides.","We have ~y+x=b~.","Subtract y to get ~x=b-y~.","expression");
ask("A complete numerator","Which formula gives x when ~y=5x+b~?","rrRule",[5,3,28,0],"~x=\\frac{y-b}{5}~",
  "Subtract b before dividing.","The equation becomes ~y-b=5x~.","The whole difference is divided by 5.",["~x=y-\\frac b5~","~x=\\frac{y-b}{5}~","~x=5(y-b)~","~x=\\frac{y+b}{5}~"]);
ask("The subject is negative","For ~y=7-3x~, write an expression for x in terms of y.","rrRule",[-3,7,16,0],"(7-y)/3",
  "Move −3x to the opposite side.","Add 3x, then subtract y. This gives ~3x=7-y~.","Divide by 3 to get ~x=(7-y)/3~.","expression");

section("Read the brackets",simple,8,[7,9,10,12],"Distinguish a constant outside the product from one inside a bracket.",
  ["Same letters, different order","For ~y=3(x+b)~, divide by 3 first to get ~x=y/3-b~. For ~y=3x+b~, first subtract b to get ~x=(y-b)/3~."]);
ask("The whole sum is doubled","Make x the subject of ~y=2(x+b)~. Give only the expression for x.","rrRule",[2,5,18,1],"y/2-b",
  "The 2 multiplies the whole bracket.","Dividing by 2 gives ~y/2=x+b~.","Subtract b to obtain ~x=y/2-b~.","expression");
ask("The whole difference is scaled","For ~y=6(x-4)~, give x in terms of y.","rrRule",[6,-4,12,1],"y/6+4",
  "Remove the outside factor first.","Dividing by 6 gives ~x-4=y/6~.","Add 4 to give ~x=y/6+4~.","expression");
ask("Compare the two rules","Let ~a=3~, ~b=6~ and ~y=30~. Find x first for ~y=ax+b~, then for ~y=a(x+b)~.","rrRule",[3,6,30,0],[8,4],
  "Switch the bracket in the lab without changing a, b or y.","The first rule gives ~(30-6)/3=8~.","The second gives ~30/3-6=4~. Both checks give 30.","ordered");
ask("A necessary restriction","For ~y=ax+b~, which condition allows the rearrangement ~x=(y-b)/a~?","rrRule",[0,7,7,0],"~a\\ne0~",
  "Which quantity becomes a divisor?","The line ~ax=y-b~ is valid even if a is zero.","The next step divides by a. This requires ~a\\ne0~.",["~y\\ne0~","~a\\ne0~","~b\\ne0~","No restriction"]);
ask("A zero multiplier","What values of x satisfy ~y=ax+b~ when ~a=0~, ~b=5~ and ~y=9~?","rrRule",[0,5,9,0],"No real values",
  "Try the original formula before dividing.","Substitution gives ~9=0x+5~.","The right side is always 5. No value of x can make it 9.",["Only 0","All real values","No real values","Only 4"]);
ask("Recover a constant","In ~y=7x+b~, make b the subject. Enter your expression for b.","rrRule",[7,-3,25,0],"y-7x",
  "Treat the product 7x as a single term.","Subtract 7x on both sides.","The result is ~b=y-7x~. For ~x=4~ and ~y=25~, this gives −3.","expression");

section("Use a measured quantity",simple,7,[13,15,16],"Connect a change of subject with a missing base, height or width.",
  ["Triangle height","If ~A=bh/2~ with positive lengths, multiply by 2 and divide by b. The height is ~h=2A/b~. Use the perpendicular height even if the triangle leans."]);
ask("Choose the missing base","A triangle has positive height h and area A. Which formula gives its base b?","rrTriangle",[12,7,25,1],"~b=\\frac{2A}{h}~",
  "Begin with ~A=bh/2~.","Multiply by 2 to get ~2A=bh~.","Divide by h to obtain ~b=2A/h~.",["~b=\\frac A{2h}~","~b=\\frac{2A}{h}~","~b=\\frac{2h}{A}~"]);
ask("A perpendicular distance","A triangle of area 63 cm² has base 14 cm. Find the perpendicular height in centimetres.","rrTriangle",[14,9,60,0],9,
  "Multiply the area by 2 before dividing by the base.","Use ~h=2A/b=126/14~.","The height is 9 cm. Check that ~14\\times9/2=63~.");
ask("Slide the vertex","A triangular sign has base 16 cm and height 11 cm. Its top vertex moves parallel to the base. Find the new area in square centimetres.","rrTriangle",[16,11,15,0],88,
  "Which quantities in the formula change?","Both b and h stay fixed. The sloping sides can change.","The area remains ~16\\times11/2=88~ square centimetres.");
ask("Find a width","For a rectangle, ~p=2(l+w)~. Make w the subject. Enter an expression using lower-case p and l.","rrRule",[2,8,30,1],"p/2-l",
  "First find the sum of the two adjacent sides.","Divide both sides by 2 to obtain ~p/2=l+w~.","Subtract l to get ~w=p/2-l~.","expression");
ask("A missing side","An artwork is a triangle of area 76.5 cm² and perpendicular height 9 cm. Find its base in centimetres.","rrTriangle",[17,9,40,1],17,
  "The base is twice the area divided by the height.","Calculate ~b=2(76.5)/9=153/9~.","The base is 17 cm.");

section("Extended · Preserve the domain",advanced,8,[18,19,21],"Record forbidden values before multiplying by a variable denominator.",
  ["Check before and after","Given ~y=10/(x+3)~, record ~x\\ne-3~ first. If ~y\\ne0~, then ~x=10/y-3~. For ~y=2~, the input x is 2 and the original denominator is 5."]);
ask("An excluded input","For ~y=\\frac{12}{x-7}~, what value of x is forbidden?","rrDiv",[12,-7,4],7,
  "The denominator cannot be zero.","Solve ~x-7=0~ to find the excluded value.","The formula is undefined at ~x=7~.");
ask("Make the denominator the subject","For ~y=\\frac{b}{x+c}~ with b and y non-zero, which expression gives x?","rrDiv",[15,2,3],"~\\frac by-c~",
  "Clear the denominator before dividing by y.","Multiplying by ~x+c~ gives ~y(x+c)=b~.","Divide by y and subtract c. The result ~x=b/y-c~ respects ~x\\ne-c~.",["~\\frac{b-c}{y}~","~\\frac by-c~","~\\frac yb-c~","~\\frac by+c~"]);
ask("Substitute and verify","For ~y=\\frac{21}{x+5}~, find x when ~y=-3~.","rrDiv",[21,5,-3],-12,
  "The denominator must be negative.","The rearranged formula gives ~x=21/(-3)-5~.","The answer is −12. Substituting gives ~21/(-7)=-3~.");
ask("An impossible output","Can ~y=\\frac{8}{x+1}~ have output zero for any real x?","rrDiv",[8,1,0],"No, the numerator is non-zero",
  "First exclude −1.","For every allowed input, multiplying the proposed equation by ~x+1~ gives ~0=8~.","This is impossible. A fraction with numerator 8 cannot equal zero.",["Yes, at x = −1","Yes, at x = 0","No, the numerator is non-zero"]);
ask("A zero numerator","Which x values give ~y=0~ in ~y=\\frac{0}{x+4}~?","rrDiv",[0,4,0],"Every real x except −4",
  "Zero can be divided by any non-zero number.","The output is zero whenever ~x+4\\ne0~.","Every real x except −4 is allowed. The excluded input would give 0/0.",["Every real x","Every real x except −4","No real x","Only −4"]);

section("Extended · Collect the subject",advanced,7,[23,24,26],"Move every term containing the subject to one side. Factorise before dividing.",
  ["Collect an x on each side","For ~y=(3x+5)/(x+1)~, first exclude −1. Then ~yx+y=3x+5~ gives ~(y-3)x=5-y~. For ~y\\ne3~, the subject is ~x=(5-y)/(y-3)~. Check it in the original fraction."]);
ask("Factor out the subject","For ~y=\\frac{ax+b}{x+c}~ with ~x\\ne-c~, which line correctly collects x before division?","rrCollect",[2,9,1,4],"~(y-a)x=b-cy~",
  "Multiply by ~x+c~.","We have ~yx+cy=ax+b~. Subtract ax and cy.","Factor out x to get ~(y-a)x=b-cy~.",["~(y+a)x=b-cy~","~(y-a)x=b-cy~","~(y-a)x=b+cy~","~(a-y)x=b-cy~"]);
ask("A variable on both sides","For ~y=\\frac{2x+9}{x+1}~, calculate x when ~y=4~.","rrCollect",[2,9,1,4],"5/2",
  "Check that the answer is different from −1.","Multiplication gives ~4x+4=2x+9~, so ~2x=5~.","Thus ~x=5/2~. The original fraction is ~14/(7/2)=4~.");
ask("When division fails","Set ~y=3~ in ~y=\\frac{3x+7}{x+2}~. How many real inputs work?","rrCollect",[3,7,2,3],"None",
  "The coefficient of x after collection is zero.","The equation becomes ~3x+6=3x+7~.","This requires ~6=7~, so there is no solution.",["None","One","All real values except −2"]);
ask("A forbidden candidate","With ~y=5~ in ~y=\\frac{2x+6}{x+3}~, the multiplied equation gives ~x=-3~. What is the correct conclusion?","rrCollect",[2,6,3,5],"No solution because −3 is excluded",
  "Substitute into the original denominator.","The value −3 makes ~x+3=0~. The original expression is undefined there.","Every other input gives 2, so none gives 5.",["The solution is −3","No solution because −3 is excluded","Every real value is a solution"]);

// Part 2 · Square roots, signs and restrictions
section("Extended · Reverse a square",advanced,8,[27,29,31],"Distinguish the two real solutions of a positive square from a single length.",
  ["Read the context","The formula ~y=x^2+4~ gives ~x^2=y-4~. When ~y=13~, both 3 and −3 work. If x represents a length, use the non-negative root."]);
ask("Two real values","Find all real x for ~y=x^2-5~ when ~y=31~.","rrSquare",[-5,31,0],[-6,6],
  "Undo subtracting 5 before taking roots.","The equation is ~x^2=36~.","Both −6 and 6 have square 36. Both are allowed.");
ask("Only a physical length","A square tile has area 81 cm². Its side length is x cm, with ~A=x^2~. Give x.","rrSquare",[0,81,1],9,
  "Use the meaning of x.","The two algebraic candidates are 9 and −9.","A side length must be positive. The answer is 9 cm.");
ask("Where the signs meet","How many different real inputs give ~y=12~ in ~y=x^2+12~?","rrSquare",[12,12,0],1,
  "Is zero a different value from negative zero?","Subtracting 12 gives ~x^2=0~.","The only input is 0, so there is exactly one distinct value.");
ask("Impossible area term","Which outputs are possible for ~y=x^2+8~ with real x?","rrSquare",[8,7,0],"8|10|17",
  "Look for a lower limit on y.","Since every real square is non-negative, we need ~y\\ge8~.","The listed values 8, 10 and 17 have non-negative differences from 8.",["−1","7","8","10","17"]);
ask("State both branches","For ~y=x^2+b~ with ~y>b~ and no sign restriction on x, choose the complete rearrangement.","rrSquare",[7,23,0],"~x=\\pm\\sqrt{y-b}~",
  "First isolate the square.","We have ~x^2=y-b>0~.","Both signs are needed, so ~x=\\pm\\sqrt{y-b}~.",["~x=\\sqrt{y-b}~","~x=\\pm\\sqrt y-b~","~x=\\pm\\sqrt{y-b}~","~x=\\pm\\sqrt{y+b}~"]);

section("Extended · Check the root sign",advanced,9,[32,34,35,36],"Read which factors are under the root. Check for an impossible negative value before squaring.",
  ["Two different roots","If ~y=3\\sqrt{x}~ and ~y=12~, then ~\\sqrt{x}=4~ gives ~x=16~. If ~y=\\sqrt{3x}~ instead, square to obtain ~3x=144~ and ~x=48~."]);
ask("Outside the radical","For ~y=4\\sqrt{x}+3~ and ~y\\ge3~, make x the subject. Enter the expression for x.","rrRoot",[4,3,15,0],"((y-3)/4)^2",
  "Isolate the whole square root before squaring.","Subtract 3 and divide by 4 to get ~\\sqrt{x}=(y-3)/4~.","Square both sides. The answer is ~x=((y-3)/4)^2~.","expression");
ask("Inside the radical","For ~y=\\sqrt{4x}+3~ and ~y\\ge3~, make x the subject. Enter the expression for x.","rrRoot",[4,3,15,1],"(y-3)^2/4",
  "Here the factor 4 is inside the root.","Subtracting 3 gives ~\\sqrt{4x}=y-3~. Squaring gives ~4x=(y-3)^2~.","Divide by 4 to get ~x=(y-3)^2/4~.","expression");
ask("Compare two readings","When ~y=13~, find x first for ~y=2\\sqrt x+5~ and then for ~y=\\sqrt{2x}+5~.","rrRoot",[2,5,13,0],[16,32],
  "Both start by subtracting 5. The next operation differs.","Outside the radical, ~2\\sqrt x=8~ gives ~\\sqrt x=4~ and ~x=16~.","Inside the radical, ~\\sqrt{2x}=8~ gives ~2x=64~ and ~x=32~.","ordered");
ask("Reject a false answer","For ~y=\\sqrt{x}+7~ and ~y=4~, a pupil squares both sides of ~\\sqrt{x}=-3~ and claims ~x=9~. What follows?","rrRoot",[1,7,4,0],"No real solution",
  "A principal square root is non-negative.","The equation already requires a negative principal square root. Squaring hides that condition.","Substitution of 9 gives ~3+7=10~, so 9 fails. There is no real solution.",["The solution is 9","The solution is −9","No real solution","Both 9 and −9 work"]);
ask("A sensor scale","A sensor follows ~y=\\sqrt{5x}-2~ for non-negative x. Find x when the reading is 8.","rrRoot",[5,-2,8,1],20,
  "Undo the subtraction before squaring.","We have ~\\sqrt{5x}=10~, so ~5x=100~.","The input is 20. Check that ~\\sqrt{5(20)}-2=8~.");

section("Exit check",simple,5,[37,38,39],"Undo the operations, exclude an invalid input and check a root in context.");
ask("Exit · A linear formula","Make x the subject of ~y=8-5x~. Enter your expression for x.","rrRule",[-5,8,3,0],"(8-y)/5",
  "Move the x term to the opposite side.","We have ~5x=8-y~.","Divide by 5 to obtain ~x=(8-y)/5~.","expression");
ask("Exit · Denominator check","For ~y=\\frac{15}{x-2}~, find x when ~y=5~.","rrDiv",[15,-2,5],5,
  "The input 2 is forbidden.","We have ~x-2=15/5=3~.","Therefore ~x=5~. The denominator is 3, so the formula is defined.");
ask("Exit · Root check","For ~y=3\\sqrt{x}-1~ and ~y=14~, find x.","rrRoot",[3,-1,14,0],25,
  "First add 1 and divide by 3.","This gives ~\\sqrt{x}=5~.","Squaring gives 25. The original output is ~3(5)-1=14~.");

export const rearrangementDeck=assemble(course[35],groups,cards,{model:"rrTriangle",seed:[12,7,25,0]},{
  hook:"The area of a triangle stays fixed as you slide its top vertex parallel to the base. If you know the area and the base, can you recover the height without knowing the sloping sides?",
  objective:"Make a chosen variable the subject of a formula, identify restrictions and check the new form in the original relationship.",
  success:"I can reverse operations, collect a repeated subject and justify the sign of a root or an excluded value.",
  codes:"C2.5 / E2.5 · C2.1 / E2.1",
  homework:"Start with a rule of the form y = ax + b. Rearrange it for x, test two inputs and describe the case a = 0. Then compare two rules with the same factor inside and outside a square root.",
  examples,
  notes:[
    ["Subject","The subject is a single variable standing alone on one side. The expression on the other side must be free of that variable."],
    ["Reverse operations","Read the order of operations on the subject, then undo them in reverse order. Apply the same reversible operation to both sides."],
    ["Division","Record any forbidden denominator values before clearing a fraction. A new division needs a non-zero divisor. Check a zero divisor in the original relationship separately."],
    ["Repeated subject","Move all terms containing the subject to one side. Factor it out before dividing by its coefficient."],
    ["Square","For real x, ~x^2=t~ has two solutions for positive t, one for zero and none for negative t. A physical length cannot be negative."],
    ["Principal root","The symbol ~\\sqrt x~ denotes the non-negative root. A negative value for an isolated principal root signals no solution. Test any squared result in the original formula."]
  ]
});
