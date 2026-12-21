import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {BracketsModel} from "./public-brackets-tools";

const {groups,cards,examples,section,ask}=lessonCards<BracketsModel>();
const single="manipulation-single-brackets",double="manipulation-double-brackets",extended="manipulation-extended-products";
const form="collected",signed=(n:number)=>n<0?"("+n+")":String(n);
const term=(n:number,name="")=>name&&Math.abs(n)===1?(n<0?"-":"")+name:n+name;
const plus=(n:number,name="")=>n===0?"":(n>0?"+":"")+term(n,name);
const bracket=(a:number,b:number,end="")=>"("+term(a,"x")+plus(b,end)+")";

// 1–8
section("Reach every term",single,6,[1,4,7],"Connect repeated addition to the two products in a single expansion.",
  ["Unpack each tray","Three trays each hold ~x~ plain and 4 striped beads. The total is ~3(x+4)=3x+12~. Every tray contributes four striped beads."]);
ask("Bags of counters","Each of five bags holds ~x~ blue counters and 3 white counters. Write the total without brackets.","distribute",[5,1,3,1],"5x+15",
  "Count the two colours separately.","The bags hold ~5x~ blue counters and ~5\\times3=15~ white counters.","Add the colour totals to get ~5x+15~.",form);
ask("Three identical sums","Which expressions equal ~(x+6)+(x+6)+(x+6)~ for all x?","distribute",[3,1,6,2],"3(x + 6)|3x + 18",
  "How many times does the 6 occur?","Three equal groups give ~3(x+6)~.","There are three copies of x and 18 units. Both selected expressions give this total.",["3(x + 6)","3x + 6","x + 18","3x + 18"]);
ask("Unmarked multiplication","What is the constant term when ~7(x+4)~ is expanded?","distribute",[7,1,4,1],28,
  "The constant has no variable.","Write ~7(x+4)=7x+7\\times4~.","The constant is 28.");
for(const [title,k,a,b] of [
  ["Two copies inside",4,2,5],["One unit in each pack",9,3,1],["Swap the numbers",2,7,4]
] as const){
  const result=term(k*a,"x")+plus(k*b);
  ask(title,"Expand ~"+k+bracket(a,b)+"~.","distribute",[k,a,b,1],result,
    "Multiply each term inside by the outside number.",
    "The variable term gives ~"+k+"\\times "+term(a,"x")+"="+term(k*a,"x")+"~.",
    "The constant gives ~"+k+"\\times"+b+"="+(k*b)+"~. Together these give ~"+result+"~.",form);
}
ask("The missed pack","Rafi writes ~6(2x+3)=12x+3~. How much too small is his result for any x?","distribute",[6,2,3,2],15,
  "Compare only the constants.","The correct expansion is ~12x+18~.","The x terms match, leaving a shortfall of ~18-3=15~.");
ask("Work backwards","For all x, ~k(3x+2)=21x+14~. What is k?","distribute",[1,3,2,1],7,
  "Undo either multiplication and check the other.","From ~3k=21~, divide by 3 to get ~k=7~.","The constant also agrees because ~7\\times2=14~.");

// 9–17
section("Signs belong to terms",single,6,[9,12,17],"Track the signs inside and outside the bracket.",
  ["Two negatives","Write ~-3(2x-5)~ as ~(-3)(2x)+(-3)(-5)~. The first product is negative and the second is positive. The result is ~-6x+15~."]);
for(const [title,k,a,b] of [
  ["Subtract inside",5,3,-2],["A negative multiplier",-4,2,3],["Only a minus outside",-1,1,-9],
  ["The double negative",-6,3,-4],["A negative first term",3,-5,2],["All three signs",-2,-7,-6]
] as const){
  const expression=term(k,bracket(a,b)),result=term(k*a,"x")+plus(k*b);
  ask(title,"Expand ~"+expression+"~. Give the result without brackets.","distribute",[k,a,b,2],result,
    "Use the signed number outside the bracket in both products.",
    "Multiply ~"+signed(k)+"\\times("+term(a,"x")+")="+term(k*a,"x")+"~.",
    "The other product is ~"+signed(k)+"\\times"+signed(b)+"="+k*b+"~. The expansion is ~"+result+"~.",form);
}
ask("Two ways to write a loss","Select all expressions equal to ~-5(x-3)~ for every x.","distribute",[-5,1,-3,1],"15 − 5x|5(3 − x)",
  "Look for an x coefficient of −5 and a constant of 15.","Expanding gives ~-5x+15~. Reorder to get ~15-5x~.","Expanding ~5(3-x)~ gives exactly the same terms.",["−5x − 15","15 − 5x","5(3 − x)","5x − 15"]);
ask("Find the hidden sign","If ~-3(4x+b)=-12x+21~ for every x, find b.","distribute",[-3,4,0,2],-7,
  "Compare the constants.","The outside −3 multiplies b to give 21.","Divide by −3 to get ~b=-7~.");
ask("Subtract the whole price","A voucher of value ~2x+7~ is subtracted from a price of ~9x+10~. Write the new price in collected form.","distribute",[-1,2,7,1],"7x+3",
  "Put the value of the whole voucher inside a bracket after the minus.",
  "Write ~9x+10-(2x+7)=9x+10-2x-7~.","Collect to obtain ~7x+3~.",form);

// 18–26
section("Area that grows or shrinks",single,6,[18,21,25],"Explain the two terms by splitting or trimming a rectangle.",
  ["Removing a strip","A rectangle is 6 cm high. Shortening its width from ~x~ cm to ~x-2~ cm removes a strip of area 12 cm². The remaining area is ~6x-12~ cm² when ~x>2~."]);
for(const [title,h,b] of [
  ["A wider window",4,3],["Trim the margin",7,-2],["Extend the awning",5,5],["Cut the mat",9,-4]
] as const){
  const result=term(h,"x")+plus(h*b);
  ask(title,"A rectangle is "+h+" cm high and ~x"+plus(b)+"~ cm wide. Assume ~x>"+Math.max(0,-b)+"~. Give its expanded area in square centimetres.","cutStrip",[h,10,b],result,
    "Imagine the starting width is x. Identify the strip that changes.",
    "The original area is ~"+term(h,"x")+"~. The strip has area ~"+h+"\\times"+Math.abs(b)+"="+Math.abs(h*b)+"~.",
    (b>0?"Add":"Subtract")+" the strip to obtain ~"+result+"~ square centimetres.",form);
}
ask("Recover a width","A rectangle has height 8 cm and area ~8x+32~ cm² for positive x. Write its width in centimetres.","cutStrip",[8,7,0],"x+4",
  "Divide each part of the area by 8.","The two width contributions are ~8x/8=x~ and ~32/8=4~.","The width is ~x+4~ cm.",form);
ask("Which strip was removed?","A 6 m high wall loses 18 square metres when its width is shortened. How many metres were removed from the width?","cutStrip",[6,9,0],3,
  "The removed rectangle has the same height as the wall.","The removed area is 6 times the lost width.","The lost width is ~18\\div6=3~ m.");
ask("A numerical check","A panel is 3 cm high and ~x+4~ cm wide. When x = 11, what area does the expanded expression predict in square centimetres?","cutStrip",[3,11,4],45,
  "Find the two areas first.","The expansion gives ~3x+12~.","At x = 11 the total is ~33+12=45~ square centimetres.");
ask("Reverse the cut","One strip is 5 cm high and ~x+3~ cm wide. Another has the same height and width ~x-3~ cm, with ~x>3~. Find the difference in area in square centimetres.","cutStrip",[5,12,3],30,
  "Try reversing the width change in the model.","The areas are ~5x+15~ and ~5x-15~.","Subtracting removes both x terms and gives ~15-(-15)=30~ square centimetres.");
ask("Choose a valid size","For a rectangle with sides ~4~ and ~x-5~, which values of x give two positive lengths?","cutStrip",[4,9,-5],"6|10",
  "A width of zero will give no rectangle.","We need ~x-5>0~, hence ~x>5~.","Only 6 and 10 satisfy this condition.",["3","5","6","10"]);

// 27–36
section("A letter outside",single,5,[27,32],"Decide when a product gives a square, a mixed term or a linear term.",
  ["Use both copies of x","~2x(4x+3y)=8x^2+6xy~. The first product includes x twice. The second includes one x and one y."]);
for(const [title,k,a,b,by] of [
  ["A single x outside",1,1,7,0],["A strip and a square",3,2,-5,0],["Start with minus x",-1,6,-2,0],
  ["Start with two negatives",-4,-2,3,0],["Introduce a second letter",2,3,4,1],["One negative product",5,1,-3,1],
  ["A negative mixed factor",-3,2,-4,1],["Two negative terms inside",4,-1,-1,1]
] as const){
  const end=by?"y":"",left=term(k*a,"x^2"),right=term(k*b,"x"+end),answer=left+plus(k*b,"x"+end);
  ask(title,"Expand ~"+term(k,"x")+bracket(a,b,end)+"~. Use powers for repeated factors.","letterSpread",[k,a,b,by,1],answer,
    "Write the outside x in each product. Count the letters in that product.",
    "The first product is ~("+term(k,"x")+")("+term(a,"x")+")="+left+"~.",
    "The other product is ~"+right+"~. The complete expansion is ~"+answer+"~.",form);
}
ask("Trace the second term","Which term in ~-2x(7x-5y)~ contains y after expansion?","letterSpread",[-2,7,-5,1,1],"10xy",
  "Follow the path from the multiplier to the y term.","The y term is ~-5y~.","The product is ~(-2x)(-5y)=10xy~.",form);
ask("Identify the missing coefficient","For all x and y, ~3x(kx+5y)=-12x^2+15xy~. Find k.","letterSpread",[3,1,5,1,1],-4,
  "The first product supplies the square.","Compare the coefficients of ~x^2~ to obtain ~3k=-12~.","Dividing by 3 gives ~k=-4~.");

// 37–44
section("A longer bracket",single,6,[37,40,43],"Expand three terms and collect any terms outside the bracket.",
  ["Use three paths","~2(3x-4y+5)-x=6x-8y+10-x~. Now combine the two x terms to get ~5x-8y+10~."]);
for(const [title,k,a,b,c] of [
  ["Three deliveries",4,1,2,3],["A negative middle term",3,5,-2,1],["A negative factor outside",-2,4,1,-5],
  ["Reverse every sign",-1,-3,7,-8],["Two subtractions",6,1,-1,-2]
] as const){
  const inside=term(a,"x")+plus(b,"y")+plus(c),answer=term(k*a,"x")+plus(k*b,"y")+plus(k*c);
  ask(title,"Write ~"+term(k,"("+inside+")")+"~ without brackets.","threeTerms",[k,a,b,c,2],answer,
    "Point to each term once, with its sign.",
    "The first two products are ~"+term(k*a,"x")+"~ and ~"+term(k*b,"y")+"~.",
    "The constant gives ~"+signed(k)+"\\times"+signed(c)+"="+(k*c)+"~. Assemble ~"+answer+"~.",form);
}
ask("An extra x term","Expand and simplify ~5(2x-y+3)-4x~.","threeTerms",[5,2,-1,3,1],"6x-5y+15",
  "The final term is outside the bracket.","First write ~10x-5y+15-4x~.","The x coefficient is ~10-4=6~. The result is ~6x-5y+15~.",form);
ask("Which term disappears?","Expand ~8y-4(x+2y-3)~. Which type of term cancels completely?","threeTerms",[-4,1,2,-3,2],"y term",
  "Follow the product that includes y.","The expansion gives ~8y-4x-8y+12~.","The opposite y terms cancel, leaving ~-4x+12~.",["x term","y term","Constant","All terms"]);
ask("Check the constant","An expansion of ~-6(2x-3y+k)~ ends in ~-24~. Find k.","threeTerms",[-6,2,-3,1,3],4,
  "Look at the only product without a variable.","The constant product is ~-6k=-24~.","Both signs are negative, so division gives ~k=4~.");

// 45–54
section("Expand, then collect",single,6,[45,49,53],"Write each expansion on its own row and align like terms.",
  ["Keep the second multiplier signed","~4(x+2)-3(x-5)=4x+8-3x+15~. Add the x terms and the constants in separate columns to get ~x+23~."]);
for(const [title,a,b,c,d] of [
  ["Two positive multipliers",4,2,3,5],["Subtract the second group",5,3,-2,7],["A second subtraction",3,-5,-7,-1],
  ["Small negative terms",-2,4,-3,6],["The constants cancel",6,-2,4,3],["A single minus",2,-3,-1,4]
] as const){
  const left=term(a,bracket(1,b)),right=term(c,bracket(1,d));
  const answer=term(a+c,"x")+plus(a*b+c*d);
  ask(title,"Expand and collect ~"+left+(c>0?"+":"")+right+"~.","joinRows",[a,b,c,d],answer,
    "Expand each group on its own line. Keep the sign before the second group.",
    "The groups give ~"+term(a,"x")+plus(a*b)+"~ and ~"+term(c,"x")+plus(c*d)+"~.",
    "The total x coefficient is "+(a+c)+" and the constant total is "+(a*b+c*d)+". The result is ~"+answer+"~.",form);
}
ask("No x term left","Simplify ~7(x+4)-7(x-3)~ to a single number.","joinRows",[7,4,-7,-3],49,
  "Check the signs of the two constants.","The expansion gives ~7x+28-7x+21~.","The x terms cancel, leaving 49.");
ask("A difference of fees","Group A buys four tickets at ~x+7~ dollars each. Group B buys two at ~x+3~ dollars each. Write A’s total minus B’s total in dollars.","joinRows",[4,7,-2,3],"2x+22",
  "Use one bracket for each ticket price.","The difference is ~4(x+7)-2(x+3)~.","Collect ~4x+28-2x-6~ to get ~2x+22~.",form);
ask("Which multiplier cancels x?","For ~8(x-2)+k(x+4)~ to be constant, what must k be?","joinRows",[8,-2,1,4],-8,
  "The x coefficient must vanish.","The variable terms combine to give ~(8+k)x~.","Set ~8+k=0~, giving ~k=-8~.");
ask("Combine a perimeter","A rectangle has length ~3(x+2)~ cm and width ~2(x-1)~ cm, where ~x>1~. Expand and collect its perimeter in centimetres.","joinRows",[6,2,4,-1],"10x+8",
  "Count two lengths and two widths.","The perimeter is ~6(x+2)+4(x-1)~.","The expansion gives ~6x+12+4x-4=10x+8~ cm.",form);

// 55–67
section("Four products in a grid",double,7,[55,58,63,66],"Account for the four products of two linear brackets.",
  ["Read the mixed cells","For ~(2x+3)(x-4)~, the four products are ~2x^2~, ~3x~, ~-8x~ and ~-12~. The middle terms give ~-5x~, so the expansion is ~2x^2-5x-12~."]);
ask("Find the missing cell","In the expansion of ~(x+5)(x+3)~, three cells give ~x^2~, ~3x~ and ~15~. Which product is missing?","expandGrid",[1,5,1,3,1],"5x",
  "The two mixed cells use one x each.","One cell uses 3 times x. The other uses 5 times x.","The missing product is ~5x~.",form);
ask("Count all four products","Choose every cell product in a grid for ~(2x-3)(x+5)~ before collecting.","expandGrid",[2,-3,1,5,1],"2x²|−3x|10x|−15",
  "Multiply each row label by both column labels.","The first row is ~2x^2~ and ~-3x~. The second is ~10x~ and ~-15~.","The term ~7x~ appears only after combining two cells.",["2x²","−3x","7x","10x","−15"]);
for(const [title,a,b,c,d] of [
  ["Two extra lengths",1,2,1,7],["Opposite constants",1,-4,1,6],["Two negative constants",1,-3,1,-8],
  ["Double the first x",2,5,1,3],["Two leading coefficients",3,-2,2,1],["Watch the second column",4,1,2,-5],
  ["Equal and opposite",1,7,1,-7],["Both linear terms cancel",3,-5,3,5]
] as const){
  const final=term(a*c,"x^2")+plus(b*c+a*d,"x")+plus(b*d);
  ask(title,"Expand and simplify ~"+bracket(a,b)+bracket(c,d)+"~.","expandGrid",[a,b,c,d,2],final,
    "Multiply across both rows. Look for the two products that have just one x.",
    "The four terms are ~"+term(a*c,"x^2")+plus(b*c,"x")+plus(a*d,"x")+plus(b*d)+"~.",
    "The coefficient of x is ~"+b*c+plus(a*d)+"="+(b*c+a*d)+"~. The result is ~"+final+"~.",form);
}
ask("Square the whole sum","Expand ~(x+4)^2~.","expandGrid",[1,4,1,4,2],"x^2+8x+16",
  "Write the square as two identical brackets.","Both mixed products in ~(x+4)(x+4)~ equal ~4x~.","The result is ~x^2+8x+16~.",form);
ask("A smaller square","A square has side ~2x-3~ metres with ~x>1.5~. Give its expanded area in square metres.","expandGrid",[2,-3,2,-3,4],"4x^2-12x+9",
  "Use the same length for both dimensions.","The products are ~4x^2,-6x,-6x,9~.","The area is ~4x^2-12x+9~ square metres.",form);
ask("Determine the constant","For every x, ~(x+k)(x+3)=x^2+11x+24~. Find k.","expandGrid",[1,1,1,3,4],8,
  "The bottom-right cell gives the constant.","From ~3k=24~ we get ~k=8~.","Check the two linear coefficients: ~8+3=11~.");

// 68–76
section("Test or prove?",double,6,[68,72,76],"Use a counterexample to disprove a claim and expansion to prove an identity.",
  ["A test can miss a mistake","The proposed identity ~(x+2)(x+6)=x^2+7x+12~ passes at zero. At x = 1 the values are 21 and 20. Expansion gives ~x^2+8x+12~ for every x."]);
ask("A tempting zero","Lena claims ~(x+3)(x+5)=x^2+6x+15~. Test x = 0. Give the left and right values in order.","testIdentity",[3,5,6,0],[15,15],
  "Every term containing x vanishes in the expanded expression.","The left side gives ~3\\times5=15~.","The right side also gives 15. A single match does not prove the claim.","ordered");
ask("Move off zero","Now test ~(x+3)(x+5)=x^2+6x+15~ at x = 1. Give the two values in order.","testIdentity",[3,5,6,1],[24,22],
  "Calculate each side separately.","The product is ~4\\times6=24~.","The proposed expansion gives ~1+6+15=22~. This mismatch disproves the claim.","ordered");
ask("Correct the middle term","What number must replace k in ~(x+3)(x+5)=x^2+kx+15~ for all x?","testIdentity",[3,5,6,-1],8,
  "Find the terms containing one x.","The mixed products are ~3x~ and ~5x~.","They give ~8x~, so ~k=8~.");
ask("Find every counterexample","Which listed values disprove ~(x-2)(x+7)=x^2+9x-14~?","testIdentity",[-2,7,9,0],"−2|1|4",
  "Subtract the claim from the correct expansion.","The correct linear coefficient is 5. The difference is ~5x-9x=-4x~.","Only zero makes this difference vanish. All listed non-zero inputs disprove the claim.",["−2","0","1","4"]);
ask("Evidence for every x","Which argument proves that ~(x-6)(x+6)=x^2-36~ for every real x?","testIdentity",[-6,6,0,3],"Expand and cancel the two linear terms",
  "Find an argument that uses a general x.","Expanding gives ~x^2+6x-6x-36~.","The middle terms cancel for every x. Checking a few inputs alone cannot establish this identity.",["Test x = 0","Check x = 1 and x = 2","Expand and cancel the two linear terms"]);
ask("Compare at a negative input","At ~x=-2~, find the product ~(x-4)(x+1)~ minus the claim ~x^2+3x-4~.","testIdentity",[-4,1,3,-2],12,
  "Use brackets around the entire claim when subtracting.","At −2 the product is ~(-6)(-1)=6~ and the claim is ~4-6-4=-6~.","Their difference is ~6-(-6)=12~.");
ask("When do the values meet?","For which single input does ~(x+4)(x-3)=x^2+5x-12~ hold?","testIdentity",[4,-3,5,1],0,
  "The square and constant terms already agree.","The true expansion has linear term ~x~, so equality requires ~x=5x~.","This leaves ~4x=0~, hence ~x=0~.");
ask("Substitute a root","At x = 5, the product ~(x-5)(x+2)~ is zero. What value does the incorrect formula ~x^2-2x-10~ give there?","testIdentity",[-5,2,-2,5],5,
  "Only evaluate the proposed formula.","Substitute to obtain ~25-10-10~.","This gives 5, which differs from zero.");
ask("Design a true identity","Choose all products that equal ~x^2-x-20~ for every x.","testIdentity",[-5,4,-1,1],"(x − 5)(x + 4)|(x + 4)(x − 5)",
  "The two constants must have sum −1 and product −20.","The pair −5 and 4 meets both conditions.","Either order works. Using 5 and −4 gives the wrong sum, while using −10 and 2 gives −8.",["(x − 5)(x + 4)","(x + 5)(x − 4)","(x + 4)(x − 5)","(x − 10)(x + 2)"]);

// 77–86
section("More factors · Extended",extended,7,[77,81,85],"Track mixed terms or use a third factor to produce a cubic.",
  ["Use a pair first","In ~(x-1)(x+1)(x+4)~, the first pair gives ~x^2-1~. Multiply by x and by 4 to obtain ~x^3-x+4x^2-4=x^3+4x^2-x-4~."]);
for(const [title,a,b,c,d] of [
  ["Mixed products",2,3,1,-2],["A negative y factor",3,-1,2,5],["The same mixed term twice",2,-3,2,-3],
  ["Remove the mixed terms",4,3,4,-3]
] as const){
  const answer=term(a*c,"x^2")+plus(b*c+a*d,"xy")+plus(b*d,"y^2");
  ask(title,"Expand and collect ~"+bracket(a,b,"y")+bracket(c,d,"y")+"~.","pairVariables",[a,b,c,d,2],answer,
    "Find the two squares and put both xy products in a separate group.",
    "The grid gives ~"+term(a*c,"x^2")+plus(b*c,"xy")+plus(a*d,"xy")+plus(b*d,"y^2")+"~.",
    "The xy coefficient is ~"+b*c+plus(a*d)+"="+(b*c+a*d)+"~. This gives ~"+answer+"~.",form);
}
ask("A third linear factor","Expand and simplify ~(x+2)(x-2)(x+5)~.","chainBrackets",[2,-2,5,1],"x^3+5x^2-4x-20",
  "Start with the two opposite constants.","The pair gives ~x^2-4~. Multiply that expression by x and then by 5.",
  "The sum ~x^3-4x+5x^2-20~ gives ~x^3+5x^2-4x-20~.",form);
ask("The square coefficient","Find the coefficient of ~x^2~ in ~(x+3)(x-1)(x+4)~.","chainBrackets",[3,-1,4,2],6,
  "Find the quadratic from the first pair. Which terms will give squares?",
  "The pair gives ~x^2+2x-3~. Multiplying by ~x+4~ gives square terms ~2x^2~ and ~4x^2~.","Their combined coefficient is 6.");
ask("Three positive constants","Expand ~(x+1)(x+2)(x+3)~ and collect terms.","chainBrackets",[1,2,3,4],"x^3+6x^2+11x+6",
  "Expand the first two brackets first.","Multiply ~x^2+3x+2~ by x, then by 3.",
  "Add ~x^3+3x^2+2x~ and ~3x^2+9x+6~ to get ~x^3+6x^2+11x+6~.",form);
ask("Focus on the final cell","What is the constant term of ~(x-4)(x+3)(x-2)~?","chainBrackets",[-4,3,-2,6],24,
  "A constant product uses no x.","The first two constants give ~(-4)\\times3=-12~.","The third gives ~(-12)(-2)=24~.");
ask("Six cells to collect","Expand and simplify ~(x+2)(x+4)(x-3)~.","chainBrackets",[2,4,-3,5],"x^3+3x^2-10x-24",
  "Use a three-column grid for the final multiplication.","The pair gives ~x^2+6x+8~. The two rows are ~x^3+6x^2+8x~ and ~-3x^2-18x-24~.",
  "The result is ~x^3+3x^2-10x-24~.",form);
ask("Choose a disappearing term","Find k so that ~(x+5)(x-2)(x+k)~ has no ~x^2~ term.","chainBrackets",[5,-2,1,4],-3,
  "Use the two cells that contribute squares.",
  "The first pair gives ~x^2+3x-10~. The square coefficient in the final expansion is ~3+k~.","Set this to zero to obtain ~k=-3~.");

// 87–89
section("Exit check",double,5,[87,88,89],"Check a negative multiplier, collect two groups and finish with a grid.");
ask("Exit · A signed factor","Expand ~-4x(3x-2y)~.","letterSpread",[-4,3,-2,1,2],"-12x^2+8xy",
  "Send the negative multiplier to both terms.","The first product is ~-12x^2~ and the second is ~8xy~.","The expansion is ~-12x^2+8xy~.",form);
ask("Exit · Two rows","Simplify ~5(x-3)-2(x-6)~.","joinRows",[5,-3,-2,-6],"3x-3",
  "Keep −2 with the second bracket.","Expanding gives ~5x-15-2x+12~.","Collect like terms to obtain ~3x-3~.",form);
ask("Exit · Two brackets","Expand and simplify ~(2x-7)(x+4)~.","expandGrid",[2,-7,1,4,1],"2x^2+x-28",
  "Find both linear products.","The four products are ~2x^2~, ~-7x~, ~8x~ and ~-28~.","Combining the mixed products gives ~2x^2+x-28~.",form);

export const bracketsDeck=assemble(course[11],groups,cards,{model:"cutStrip",seed:[4,8,3]},{
  hook:"A strip grows by 3 cm in width. How can you calculate the extra area without knowing the starting width?",
  objective:"Expand single and double brackets, trace the products on a grid and explain how to check a claim. Extended work includes two letters and three factors.",
  success:"I can account for every product, carry its sign, collect like terms and use a counterexample to challenge a proposed rule.",
  codes:"C2.2 / E2.2 · Algebraic manipulation",
  homework:"Give two different pairs of linear brackets that expand to quadratics with constant term −12. Compare the x coefficients and test at x = 2. Extended challenge: add a third bracket to remove the square term.",
  examples,
  notes:[
    ["Distribute","The outside factor multiplies every term. The pattern is ~k(a+b)=ka+kb~. Read a minus before a bracket as a factor of −1."],
    ["Area","Splitting a rectangle of height h and width ~x+a~ produces areas ~hx~ and ~ha~ for positive lengths. Trimming a strip subtracts its area."],
    ["Keep the signs","Expand each bracket separately. Group all like terms, including their signs, before combining coefficients."],
    ["Four products","In ~(ax+b)(cx+d)~, the mixed products ~adx~ and ~bcx~ give the middle term. The other terms are ~acx^2~ and ~bd~."],
    ["Test a claim","A single mismatch disproves an identity. Demonstrate an identity by expanding both sides and comparing like terms."],
    ["Extended","For two variables, collect xy and yx together. For three brackets, multiply a pair first. Put the resulting three terms across a new grid."]
  ]
});
