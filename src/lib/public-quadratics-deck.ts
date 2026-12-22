import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {QuadraticsModel} from "./public-quadratics-tools";
import {combine} from "./public-simplifying-tools";

type Lab=QuadraticsModel|"expandGrid"|"pairVariables"|"testIdentity"|"chainBrackets"|"exCancel"|"exCubic"|"facSquares";
const {groups,cards,examples,section,ask}=lessonCards<Lab>();
const two="manipulation-double-brackets",extra="manipulation-extended-products",common="manipulation-common-factors";
const split="manipulation-grouping-identities",factor="manipulation-quadratic-cubic-factors",solve="equations-quadratic";
const grid="expandGrid",pair="pairVariables",test="testIdentity",cubic="chainBrackets",mix="exCancel",rows="exCubic";
const box="qaBox",square="qaSquare",tiles="qaSplit",signs="qaSign",zero="qaZero",shared="facSquares";
const poly=(coeffs:number[],vars:string[])=>combine(coeffs,vars).replaceAll("−","-");
const linear=(a:number,b:number,v="")=>poly([a,b],["x",v]);
const bracket=(n:number)=>"("+linear(1,n)+")";
const quad=(a:number,b:number,c:number,v="")=>poly([a,b,c],["x^2","x"+v,v?"y^2":""]);
const triple=(a:number,b:number,c:number,d:number)=>poly([a,b,c,d],["x^3","x^2","x",""]);
const signed=(n:number)=>n<0?"("+n+")":String(n);

section("Four products, three columns",two,4,[1,9],"Multiply every term in the first bracket by both terms in the second. Identify the two products that share the same power of x.",
  ["Build a tiled border","A rectangle has sides ~x+3~ and ~x+5~. Split it into a square, two strips and a corner. Its area is ~x^2+5x+3x+15=x^2+8x+15~."]);
ask("Two strips","A rectangular panel has sides ~x+2~ and ~x+7~. Start with an x by x square. Give the coefficients of the two strips, smaller first, then the area of the corner.",grid,[1,2,1,7,2],[2,7,14],
  "Each strip has length x. The corner has neither side equal to x.","The strips contribute 2x and 7x. Their coefficients are 2 and 7.","The remaining rectangle measures 2 by 7, so its area is 14.","ordered");
ask("Account for every cell","Select every product cell needed for ~(x+4)(x+6)~.",grid,[1,4,1,6,4],"x²|6x|4x|24",
  "Build a grid with rows x and 4, columns x and 6.","The x row contributes x² and 6x. The 4 row contributes 4x and 24.","The two strips combine to 10x. The number 10 alone is not a product cell.",["x²","6x","4x","10","24"]);
ask("The final corner","Which constant appears when you expand ~(x-5)(x+8)~?",grid,[1,-5,1,8,4],-40,
  "Ignore every product containing x.","Multiply the two constants, −5 and 8.","Opposite signs give −40. Substitution of zero checks it.");
ask("One shared power","Find the coefficient of x in ~(x+9)(x-3)~.",grid,[1,9,1,-3,3],6,
  "Two products are linear.","The two terms are −3x and 9x.","Their sum is 6x. Enter just the coefficient 6.");
ask("Cell order","For ~(x-7)(x-4)~, enter the coefficient of x and then the constant.",grid,[1,-7,1,-4,3],[-11,28],
  "The two negative constants contribute to a sum and a product.","Add −7 and −4 to get −11.","Multiply −7 and −4 to get 28, so the result is x² − 11x + 28.","ordered");
function expand(title:string,a:number,b:number,c:number,d:number,v=""){
  const product="("+linear(a,b,v)+")("+linear(c,d,v)+")",out=quad(a*c,a*d+b*c,b*d,v);
  const four=poly([a*c,a*d,b*c,b*d],["x^2","x"+v,"x"+v,v?"y^2":""]);
  ask(title,"Multiply out ~"+product+"~ and collect like terms.",v?pair:grid,[a,b,c,d,2],out,
    v?"Collect both xy terms. Keep x² and y² separate.":"Form four products. Add the two coefficients of x.",
    "The grid gives ~"+four+"~.","The two middle coefficients add to "+a*d+" + "+signed(b*c)+" = "+(a*d+b*c)+". This leaves ~"+out+"~.","collected");
}
expand("Longer on each side",1,4,1,9);
expand("Shorter on each side",1,-2,1,-9);
expand("A left-hand subtraction",1,-8,1,5);
expand("A small positive remainder",1,6,1,-5);
expand("Equal and opposite shifts",1,-7,1,7);
ask("A quick test at zero","A pupil claims ~(x+3)(x+7)=x^2+7x+21~. Which test value below will fail to reveal the error?",test,[3,7,7,0],"0",
  "Compare the proposed and correct middle terms.","The correct rule is x² + 10x + 21. The gap between the rules is 3x.","The gap vanishes only at x = 0. Testing zero alone can miss a wrong coefficient.",["−2","0","1","4"]);
ask("Design the wrong answer","For ~(x+4)(x-6)~ a pupil writes ~x^2-24~. Find the signed value of the missing term at x = 3.",test,[4,-6,0,3],-6,
  "Find the omitted cross products.","They give −6x + 4x = −2x.","At x = 3 the missing contribution is −6.");

section("Signed coefficients",two,4,[14,23],"Find the leading and constant terms independently. Check the sign of each mixed product before collecting.",
  ["Read a negative coefficient","For ~(3x-5)(2x+1)~ the two middle products are 3x and −10x. The result is ~6x^2-7x-5~."]);
expand("Twice the width",2,3,1,7);
expand("One negative corner",3,-4,1,2);
expand("Reverse the leading sign",-2,5,1,4);
expand("Two scaled terms",2,3,3,5);
expand("One term wins by one",3,-2,4,3);
expand("Sign before each constant",5,-3,2,-1);
expand("Negative x in the second row",2,-5,-3,1);
expand("Negative x in both brackets",-2,7,-4,3);
expand("Complete cancellation",2,5,2,-5);
expand("Coefficient larger than ten",6,11,3,-2);
ask("Supply the middle coefficient","Write ~(4x-7)(3x+2)~ in the form ~12x^2+bx-14~. Find b.",grid,[4,-7,3,2,2],-13,
  "Do not combine the constants with the x terms.","The mixed terms are 8x and −21x.","Their sum is −13x, giving b = −13.");
ask("Find the wrong cell","A grid for ~(3x-4)(5x-2)~ lists 15x², −6x, 20x and 8. Give the signed coefficient that should replace 20.",grid,[3,-4,5,-2,3],-20,
  "Identify which row produced 20x.","It came from multiplying −4 and 5x.","That product is −20x. The final middle term is −26x.");
ask("Recover the missing corner","The expansion of ~(2x+k)(3x-5)~ has constant 35. Find k and then the coefficient of x.",grid,[2,1,3,-5,4],[-7,-31],
  "The constant gives an equation containing only k.","Solve −5k = 35 for k = −7.","The mixed products give −10x and −21x. Together these give −31x.","ordered");
ask("Find a vanishing term","The expansion of ~(3x+4)(6x+k)~ has no x term. Find k.",grid,[3,4,6,1,2],-8,
  "Set the mixed coefficient equal to zero.","The two contributions are 3k and 24.","Solving 3k + 24 = 0 gives k = −8.");

section("Reason about the expansion",two,3,[29],"Recover unknown values by matching coefficients. A test value can disprove an identity. To prove it, compare all its terms.",
  ["Match the linear term","If ~(x+2)(x+k)=x^2-3x-10~, then ~2+k=-3~ gives k = −5. The constant 2 × (−5) = −10 confirms it."]);
ask("The wider garden","A rectangle changes from x by x to (x + 5) by (x + 8) metres. Give an expression for the increase in area in square metres. Expand and collect.",grid,[1,5,1,8,1],"13x+40",
  "Subtract the old area after expanding.","The new area is x² + 13x + 40.","Remove x² to leave 13x + 40.","collected");
ask("Change the aspect ratio","A square of side x cm is cut to height x − 3 cm and widened to x + 4 cm, where x > 3. For which x is the area unchanged?",grid,[1,-3,1,4,3],12,
  "Compare the new product with x².","The new area is x² + x − 12. Equality requires x − 12 = 0.","Thus x = 12. Both 12 × 12 and 9 × 16 equal 144.");
ask("Look for a counterexample","For ~(x-6)(x+2)~ a claim gives ~x^2+4x-12~. At x = −2, enter the original value and then the claimed value.",test,[-6,2,4,-2],[0,-16],
  "Use brackets around the input −2.","The product is (−8) × 0 = 0.","The claimed rule gives 4 − 8 − 12 = −16. The unequal results disprove the claim.","ordered");
ask("Same constant, different result","Which product has the expansion ~x^2-7x+12~?",test,[-3,-4,-7,1],"(x − 3)(x − 4)",
  "Look for a product of 12 and a sum of −7.","The required pair is −3 and −4.","Changing both signs keeps the product but changes the middle coefficient.",["(x + 3)(x + 4)","(x − 3)(x − 4)","(x − 6)(x − 2)"]);
ask("Compare the widths","The product ~(x+8)(x+p)~ contains the term ~11x~. Find p and then the constant.",grid,[1,8,1,1,3],[3,24],
  "Match the sum of the two shifts.","Use 8 + p = 11 to obtain p = 3.","The constant is 8 × 3 = 24.","ordered");
ask("Which outputs agree?","Find x where ~(x+2)(x+6)~ and ~(x+3)(x+4)~ give the same value.",mix,[2,6,3,4,1,2],0,
  "Compare all three coefficients.","The quadratics are x² + 8x + 12 and x² + 7x + 12.","Only their linear terms differ. Solving 8x = 7x gives x = 0.");
ask("A fixed difference","Expand ~(x+5)(x-1)-(x+7)(x-3)~. Find its constant value.",mix,[5,-1,7,-3,1,3],16,
  "Subtract every term of the second product.","The two products are x² + 4x − 5 and x² + 4x − 21.","Only −5 − (−21) remains. The difference is 16.");
ask("A border on all four sides","A picture measures x cm by x + 3 cm. A uniform frame 2 cm wide surrounds it. Give a simplified expression in x for the frame area in square centimetres.",mix,[4,7,0,3,1,2],"8x+28",
  "The frame adds 4 cm to each dimension.","The outer rectangle has area (x + 4)(x + 7) = x² + 11x + 28.","Subtract x(x + 3) to get 8x + 28.","collected");
ask("Which part changes?","Replace ~(x+2)(x+9)~ by ~(x+3)(x+8)~. Which coefficients change?",mix,[3,8,2,9,1,3],"Constant only",
  "Compare sums and products of the two pairs.","Both sums are 11 and each leading coefficient is 1.","The constant changes from 18 to 24.",["Coefficient of x only","Constant only","Both x and constant","All three"]);
ask("Determine a leading factor","The coefficient of x² in ~(kx-4)(3x+5)~ is 21. Find k and then the coefficient of x.",grid,[1,-4,3,5,1],[7,23],
  "First compare the leading terms.","Since 3k = 21, k = 7.","The middle coefficient is 7 × 5 − 4 × 3 = 23.","ordered");
ask("A short mental product","Use ~(x-3)(x+2)~ with x = 100 to calculate 97 × 102.",grid,[1,-3,1,2,2],9894,
  "Expand before substituting 100.","The product is x² − x − 6.","Calculate 10,000 − 100 − 6 = 9,894.");
ask("Which k works?","The identity ~(2x+3)(x+k)=2x^2+9x+9~ holds for every x. Find k.",grid,[2,3,1,1,2],3,
  "Either lower coefficient gives a test.","Match 2k + 3 to 9. This gives k = 3.","The constant 3k is then 9 too.");

section("Extended · two letters",extra,3,[40,48],"Trace the two mixed cells. Multiplying x by y and y by x gives the same type of term.",
  ["Three kinds of term","For ~(2x+3y)(x-4y)~, combine ~-8xy+3xy~. The result is ~2x^2-5xy-12y^2~."]);
expand("Two positive y terms",1,3,1,8,"y");
expand("Subtract a multiple of y",2,-3,1,5,"y");
expand("Twice and three times",2,5,3,-1,"y");
expand("Two negative y terms",3,-7,2,-2,"y");
expand("Opposite cross products",4,-3,4,3,"y");
expand("Leading negative",1,-4,-2,3,"y");
expand("One mixed unit",4,-5,3,4,"y");
ask("Check an xy coefficient","Find the coefficient of xy in ~(5x-4y)(3x+2y)~.",pair,[5,-4,3,2,2],-2,
  "Use both mixed terms.","The terms are 10xy and −12xy.","They combine to −2xy, so the coefficient is −2.");
ask("Read the square of y","In ~(2x-7y)(5x+4y)~, find the coefficients of x² and y² in that order.",pair,[2,-7,5,4,4],[10,-28],
  "Only matching letters can produce squares.","The leading product is 2x × 5x = 10x².","The final product is −7y × 4y = −28y².","ordered");
ask("Remove the mixed term","Choose k so that ~(3x+2y)(6x+ky)~ has no xy term.",pair,[3,2,6,1,2],-4,
  "Collect the two xy contributions.","Their coefficient is 3k + 12.","Set 3k + 12 = 0. The solution is k = −4.");
ask("One mistaken letter","Which expression equals ~(x+5y)(x-5y)~ for all x and y?",pair,[1,5,1,-5,3],"x² − 25y²",
  "The mixed terms cancel.","The outer terms are −5xy and 5xy.","The product of the y terms is −25y². This leaves x² − 25y².",["x² − 25y","x² − 25y²","x² + 25y²","x² − 10xy − 25y²"]);

section("Extended · a third factor",extra,4,[50,57],"Expand two factors first. Distribute both terms of the third bracket across every term of the quadratic. Keep a column for each power.",
  ["Start with a useful pair","In ~(x-3)(x+3)(x+4)~ the first two brackets give ~x^2-9~. Multiplying by x and then by 4 gives ~x^3+4x^2-9x-36~."]);
function three(title:string,a:number,b:number,c:number){
  const q=quad(1,a+b,a*b),out=triple(1,a+b+c,a*b+(a+b)*c,a*b*c);
  ask(title,"Multiply out ~"+bracket(a)+bracket(b)+bracket(c)+"~. Collect the coefficients of each power.",cubic,[a,b,c,3],out,
    "Expand the first two factors to make a quadratic.","The first product is ~"+q+"~. Multiply this by x, then separately by "+c+".",
    "The x² coefficient is "+(a+b)+" + "+signed(c)+". The x coefficient is "+a*b+" + "+signed((a+b)*c)+". Collect to get ~"+out+"~.","collected");
}
three("A third positive shift",1,4,6);
three("Include a negative shift",-2,5,3);
three("An opposite pair",4,-4,-1);
three("The square term disappears",2,3,-5);
three("A repeated factor",-2,-2,4);
three("Three identical factors",3,3,3);
ask("An x outside","Multiply out ~x(x-7)(x+4)~. Collect all powers.",cubic,[-7,4,0,4],"x^3-3x^2-28x",
  "Expand the two brackets first.","The quadratic is x² − 3x − 28.","Multiplication by x raises every power by one. The answer is ~x^3-3x^2-28x~.","collected");
ask("A scaled first term","Expand and simplify ~(2x-3)(x^2+4x-5)~.",rows,[2,-3,4,-5,2],"2x^3+5x^2-22x+15",
  "Use a row for 2x and another for −3.","The rows are ~2x^3+8x^2-10x~ and ~-3x^2-12x+15~.","Collect the matching powers to get ~2x^3+5x^2-22x+15~.","collected");
ask("A hidden square coefficient","Which number multiplies x² after expanding ~(x-5)(x+8)(x-6)~?",cubic,[-5,8,-6,2],-3,
  "Choose x from two factors and a constant from the third.","The three possible constants are −5, 8 and −6.","Add them to get −3.");
ask("Design a zero constant","The constant term of ~(x+2)(x-3)(x+k)~ is zero. Find k and then the coefficient of x.",cubic,[2,-3,1,5],[0,-6],
  "Multiply the constants first.","The constant is −6k. This vanishes only at k = 0.","The expression becomes x(x² − x − 6). Its x coefficient is −6.","ordered");
ask("No linear contribution","In ~(x+2)(x-6)(x+k)~, choose k to make the coefficient of x zero.",cubic,[2,-6,1,4],-3,
  "Find the quadratic made by the first two factors.","It is x² − 4x − 12. Its product with x + k has x coefficient −12 − 4k.","Solve −12 − 4k = 0 to obtain k = −3.");

section("Extended · a cuboid changes size",extra,4,[61],"Multiply the three dimensions to get volume. Rotate the model to check the three lengths. Use positive dimensions and compare the factored and expanded values.",
  ["Keep the domain","A box has sides ~x-2~, x and ~x+2~ cm. Its volume is ~x(x^2-4)=x^3-4x~ cm³. It is a physical box only for x > 2. With x = 5 the two forms both give 105 cm³."]);
ask("Pack a sensor","A sensor case has internal dimensions x + 1, x + 2 and x + 3 cm with x positive. Expand and simplify its volume in cubic centimetres.",box,[1,2,3,10,35],"x^3+6x^2+11x+6",
  "Compute the area of one face first.","The first two lengths give ~x^2+3x+2~. Multiply by x + 3.","The two rows combine to ~x^3+6x^2+11x+6~. For x = 10 the product 11 × 12 × 13 is 1716.","collected");
ask("A shallow tray","A cuboid has dimensions x − 2, x + 4 and x + 2 mm, where x > 2. Find its volume at x = 12, in mm³.",box,[-2,4,2,12,25],2240,
  "All three dimensions must be evaluated.","The dimensions are 10, 16 and 14 mm.","Their product is 10 × 16 × 14 = 2240 mm³.");
ask("When is a box possible?","The lengths are x − 6, x + 2 and x − 4 cm. Find the smallest whole number x for which the cuboid has positive dimensions.",box,[-6,2,-4,10,55],7,
  "Every length must be strictly positive.","This needs x > 6, x > −2 and x > 4. Together they require x > 6.","At x = 6 one side would vanish. The first valid integer is 7.");
ask("Compare with a cube","A crate has dimensions x − 3, x and x + 3 cm, with x > 3. How much more volume does a cube of side x cm have? Give a simplified expression.",box,[-3,0,3,12,70],"9x",
  "Pair the two unequal sides.","They multiply to x² − 9. Thus the crate has volume ~x^3-9x~.","The cube volume is x³. Subtract the crate volume to get 9x cm³.","collected");
ask("One longer edge","A cuboid has sides x + 1, x + 3 and x + 5 cm. Only the last side grows by 2 cm. Find the increase in volume, expanded in x.",box,[1,3,5,11,40],"2x^2+8x+6",
  "Think of adding a slab of thickness 2.","The slab has base (x + 1)(x + 3) = x² + 4x + 3.","Double the base area for an increase of ~2x^2+8x+6~ cm³.","collected");
ask("Missing dimension","The volume of a cuboid with sides x − 1, x + 2 and x + k is ~x^3+5x^2+2x-8~ for every x > 1. Find k.",box,[-1,2,1,10,15],4,
  "Compare the constants or the x² terms.","The constant is −2k. Matching −8 gives k = 4.","Check the product (x² + x − 2)(x + 4). Its x² and x coefficients are 5 and 2.");

section("Extended · square a binomial",extra,4,[67,79],"Write a square as two identical brackets. The middle term appears twice. A negative constant squares to a positive number.",
  ["Restore the corner","To find ~(x-3)^2~, remove two strips of area 3x from a square of area x². Both strips contain the same 3 by 3 corner. Put it back once to obtain ~x^2-6x+9~."]);
function squared(title:string,a:number,b:number,v=""){
  const base=linear(a,b,v),out=quad(a*a,2*a*b,b*b,v);
  ask(title,"Expand ~("+base+")^2~ and simplify.",v?pair:square,v?[a,b,a,b,2]:[a,b,11],out,
    "Write the same bracket twice. There are two equal mixed terms.",
    "Use ~("+base+")("+base+")~. The squared coefficients are "+a*a+" and "+b*b+".",
    "The middle coefficient is 2 × "+a+" × "+signed(b)+" = "+2*a*b+". Hence ~"+out+"~.","collected");
}
squared("Add a strip",1,7);
squared("Remove a strip",1,-8);
squared("Double the first side",2,3);
squared("Both terms scaled",3,-5);
squared("A unit reduction",4,-1);
squared("Five copies of x",5,6);
squared("A square with two letters",1,-4,"y");
squared("Match two equal rows",2,5,"y");
squared("A negative mixed term",3,-2,"y");
squared("A small middle correction",5,-1,"y");
ask("Square or difference?","Select every expression identical to ~(x-5)^2~.",square,[1,-5,12],"x² − 10x + 25|(5 − x)²|(x − 5)(x − 5)",
  "Reversing a difference changes its sign. What does squaring do to that sign?","The square is x² − 10x + 25. The bracket 5 − x is the opposite of x − 5.","The square of the opposite is unchanged. The expression x² − 25 is a different product.",["x² − 10x + 25","x² − 25","(5 − x)²","(x − 5)(x − 5)"]);
ask("Restore a missing term","Complete ~(4x-7)^2=16x^2+kx+49~ by finding k.",square,[4,-7,10],-56,
  "The cross product appears twice.","One cross product is −28x.","The sum is −56x, giving k = −56.");
ask("A hidden shift","If ~(x+p)^2=x^2-18x+81~, find p.",square,[1,4,10],-9,
  "The constant alone cannot decide the sign.","The middle coefficient is 2p and must be −18.","Thus p = −9. Its square is 81.");
ask("Find both missing numbers","For positive a and b, ~(ax-b)^2=25x^2-30x+9~. Enter a, then b.",square,[2,-1,12],[5,3],
  "Use the positive square roots of the two square coefficients.","The first square gives a = 5. The last gives b = 3.","Check −2 × 5 × 3 = −30.","ordered");
ask("Measure the saving","A tile is reduced from x by x to (x − 4) by (x − 4) cm, where x > 4. Give a simplified expression for the exact area removed.",square,[1,-4,12],"8x-16",
  "Remove the smaller square from the original square.","The smaller square has area x² − 8x + 16.","Subtract the entire expression from x² to get 8x − 16 square centimetres.","collected");
ask("Mental square","Use ~(100-3)^2~ to calculate 97².",square,[1,-3,10],9409,
  "Include both cross products.","The square expands to 10,000 − 600 + 9.","This gives 9409.");

section("Extended · combine two products",extra,3,[85],"Keep each expansion together until the sign between the products has been applied to every term.",
  ["Compare opposite shifts","The expression ~(x+3)^2-(x-3)^2~ gives ~x^2+6x+9-(x^2-6x+9)~. The squares cancel, leaving 12x."]);
function combineProducts(title:string,a:number,b:number,c:number,d:number,minus:boolean){
  const sign=minus?-1:1,op=minus?"-":"+";
  const first=quad(1,a+b,a*b),second=quad(1,c+d,c*d);
  const out=quad(1+sign,a+b+sign*(c+d),a*b+sign*c*d);
  const product=(p:number,q:number)=>p===q?bracket(p)+"^2":bracket(p)+bracket(q);
  ask(title,"Expand and collect ~"+product(a,b)+op+product(c,d)+"~.",mix,[a,b,c,d,Number(minus),2],out,
    minus?"Reverse all three signs in the second expansion.":"Combine terms of equal degree across the two products.",
    "First write ~("+first+")"+op+"("+second+")~.",
    (minus?"The leading terms cancel.":"The leading terms give 2x².")+" Collecting the other terms gives ~"+out+"~.","collected");
}
combineProducts("Two equal leading terms",3,5,2,-7,true);
combineProducts("One negative shift each",-1,6,3,-4,false);
combineProducts("Subtract a whole square",2,5,-3,-3,true);
combineProducts("Add two squares",4,4,-4,-4,false);
combineProducts("A pair of distances",6,6,-2,-2,true);
combineProducts("No linear term",2,5,-3,-4,false);
combineProducts("Two negative products",-4,7,6,-2,true);
combineProducts("A negative constant left",-6,1,3,3,true);
combineProducts("Combine opposite corners",4,-4,2,2,false);

section("Extended · check the algebra",extra,3,[95,100],"Use an identity to recover a parameter or to evaluate a difference. Check a proposed answer with a specific input before trusting it.",
  ["A test and a proof","One value can disprove an identity. For a proof, expand both sides. For example, ~(x+1)^2-x^2=2x+1~ follows by cancelling x² for every x."]);
ask("Recover a strip","If ~(x+7)^2-x^2=14x+k~, find k.",mix,[7,7,0,0,1,3],49,
  "Test x = 0 to isolate the constant.","The left side becomes 7².","This gives k = 49. The two mixed terms contribute 14x as required.");
ask("The wrong subtraction","A student simplifies ~(x+2)^2-(x-3)^2~ to ~x^2+4x+4-x^2-6x+9~. Give the correct simplified expression.",mix,[2,2,-3,-3,1,2],"10x-5",
  "The minus sign applies to every term of the second square.","Replace the last three terms by −x² + 6x − 9.","The x² terms cancel, giving 10x − 5.","collected");
ask("A concealed constant","The difference ~(x+a)^2-(x-4)^2~ simplifies to ~18x+9~. Find a.",mix,[1,1,-4,-4,1,2],5,
  "Compare the linear coefficients.","Use 2a + 8 = 18. This gives a = 5.","The constant check is 25 − 16 = 9.");
ask("Which expression stays fixed?","Select every expression independent of x.",mix,[3,-3,5,-5,1,1],"(x + 3)(x − 3) − x²|(x + 2)² − x(x + 4)",
  "Expand each expression and look for cancellation of both variable powers.","In order the results are −9, 12x, 4 and 2x² + 2.","Only −9 and 4 are constant.",["(x + 3)(x − 3) − x²","(x + 3)² − (x − 3)²","(x + 2)² − x(x + 4)","(x + 1)² + (x − 1)²"]);
ask("Two nearby squares","Find 103² − 97² by simplifying ~(x+3)^2-(x-3)^2~ before setting x = 100.",mix,[3,3,-3,-3,1,2],1200,
  "The constant and quadratic terms cancel.","The remaining terms are 6x − (−6x) = 12x.","At x = 100 this gives 1200.");
ask("Missing term in a proof","A pupil claims ~(x+2)^2=x^2+4~. Find the only value of x at which this equation holds.",test,[2,2,0,2],0,
  "Compare the two sides after expansion.","The left side is x² + 4x + 4. The right side lacks 4x.","The two values match only if 4x = 0, giving x = 0.");
ask("Frame around a square","A square photograph has side x cm. A border 3 cm wide surrounds it. Give the expanded area of the border alone.",square,[1,6,12],"12x+36",
  "Add 3 cm at both ends of a side.","The outer square has area (x + 6)² = x² + 12x + 36.","Subtract the photograph area x², leaving 12x + 36 square centimetres.","collected");
ask("Cancel a square term","For which k is ~(3x+5)^2-k(x-1)^2~ linear in x?",square,[3,5,10],9,
  "Set the coefficient of x² to zero.","That coefficient is 9 − k, so k = 9.","The remaining expression is 48x + 16. Its linear coefficient is non-zero.");
ask("A fixed signed gap","Simplify ~(2x+3)^2-(2x-3)^2~. Then find the value of x that makes the difference 60.",square,[2,3,10],"5/2",
  "The terms with x² and the constants cancel.","The cross terms are 12x and −12x, so the difference is 24x.","Solve 24x = 60 to obtain x = 5/2.");

section("Extended · the sum and the product",factor,4,[101,109],"For a quadratic beginning with x², look for two integers whose product is the constant and whose sum is the coefficient of x.",
  ["Use signs to shorten the search","For ~x^2-9x+14~, the product is positive so the signs agree. The sum is negative, so both numbers are negative. The pair −7 and −2 gives ~(x-7)(x-2)~."]);
function findPair(title:string,s:number,p:number,a:number,b:number){
  ask(title,"Find two integers with sum "+s+" and product "+p+". Enter the smaller first.",signs,[1,p<0?-1:1,s,p],[a,b],
    "List the factor pairs of "+Math.abs(p)+". Decide the signs from the product.",
    (p<0?"The signs differ.":"The signs agree.")+" Try "+a+" and "+b+". Their product is "+p+".",
    "Their sum is "+a+" + "+signed(b)+" = "+s+". The order required is "+a+", "+b+".","ordered");
}
findPair("Two conditions",13,36,4,9);
findPair("A negative total",-11,28,-7,-4);
findPair("The larger magnitude is positive",5,-36,-4,9);
findPair("The larger magnitude is negative",-7,-30,-10,3);
findPair("Opposite signs and close magnitudes",-1,-56,-8,7);
ask("Predict the signs","A quadratic ~x^2+bx+c~ has integer factors ~(x+p)(x+q)~. If b is negative and c is positive, what must hold?",signs,[3,-4,-8,15],"Both shifts are negative",
  "Read the product before the sum.","Since pq is positive, both numbers have the same sign.","Their sum is negative, so both are negative.",["Both shifts are positive","Both shifts are negative","One shift is zero","Their signs differ"]);
function monic(title:string,a:number,b:number){
  const s=a+b,p=a*b,source=quad(1,s,p),answer=bracket(a)+bracket(b);
  ask(title,"Write ~"+source+"~ as a product of two linear factors.",signs,[1,p<0?-1:1,s,p],answer,
    "Find two integers with product "+p+" and sum "+s+".",
    "Use "+a+" and "+b+". Their product is "+p+" and their sum is "+s+".",
    "The factors are ~"+answer+"~. Expanding gives ~"+source+"~.","factorised");
}
monic("A small positive sum",2,5);
monic("Two distinct positive shifts",3,8);
monic("Make nineteen",7,12);
monic("Start with an even product",4,10);
monic("Just one more",1,13);
monic("Same sign, negative sum",-2,-7);
monic("Choose between factor pairs",-4,-9);
monic("A large negative total",-5,-12);
monic("One small factor",-1,-11);
monic("A repeated shift",6,6);
monic("A negative repeated shift",-7,-7);
ask("Spot a false factorisation","For ~x^2-13x+40~ a student proposes ~(x-4)(x-10)~. Which coefficient is incorrect after expansion?",signs,[-4,-10,-13,40],"Coefficient of x",
  "Check product and sum separately.","The product 40 is right but the sum is −14.","The coefficient of x should be −13. The pair −5 and −8 works.",["Coefficient of x²","Coefficient of x","Constant","None"]);

section("Extended · opposite signs and decisions",factor,5,[120,135],"A negative constant calls for opposite signs. Give the sign of the linear coefficient to the number of greater magnitude. Verify the result.",
  ["Choose which number is negative","For ~x^2+2x-35~, the magnitudes 5 and 7 differ by 2. The sum must be positive. Choose 7 and −5 and write ~(x+7)(x-5)~."]);
monic("A difference of three",8,-5);
monic("A difference of one",-8,9);
monic("The positive shift dominates",11,-4);
monic("One negative unit",15,-1);
monic("A negative middle term",-6,2);
monic("A wider gap",-12,5);
monic("An odd product",-9,7);
monic("Both magnitudes even",-14,6);
monic("One step below zero",-10,9);
monic("Equal magnitudes",-11,11);
ask("A factor is supplied","The polynomial ~x^2+5x-24~ has a factor x + 8. Write the other linear factor as an expression.",signs,[8,1,5,-24],"x-3",
  "The constants must multiply to −24.","Divide −24 by 8 to get −3.","Since 8 − 3 = 5, the other factor is x − 3.","expression");
ask("Find k from a factor","If x − 6 is a factor of ~x^2+kx-42~, find k.",signs,[-6,1,0,-42],1,
  "The product must be −42.","The first constant is −6, so the other is 7.","Their sum is −6 + 7 = 1. Hence k = 1.");
ask("Recover the constant","The expression ~x^2-3x+c~ has a factor x + 5. What is c?",signs,[5,1,-3,0],-40,
  "Match the sum first.","The other shift must be −8 because 5 − 8 = −3.","Their product is c = −40.");
ask("Can it split?","Which of these can be written as two linear factors with integer coefficients? Select all that apply.",signs,[1,1,4,7],"x² + 4x + 3|x² + 4x − 12",
  "Use a sum of 4. Check all possible signed factor pairs.","The constants 3 and −12 work with (1, 3) and (−2, 6). For 7 only 1 and 7 are possible positive factors, and for 5 only 1 and 5.","Only the first and fourth have a suitable integer pair.",["x² + 4x + 3","x² + 4x + 7","x² + 4x + 5","x² + 4x − 12"]);
ask("No constant","Factorise ~x^2-13x~ fully.",signs,[1,-1,-13,0],"x(x-13)",
  "Look for the shared letter before looking for two non-zero shifts.","Both terms contain x. Divide by x to find the terms in the bracket.","The product x(x − 13) has shifts 0 and −13.","factorised");
ask("Lengths from an area","A rectangle has area ~x^2+11x+24~ cm² with x positive. Its sides are x + a and x + b cm, with positive integers a < b. Enter a, then b.",signs,[2,12,11,24],[3,8],
  "List factor pairs of 24.","The pairs are (1, 24), (2, 12), (3, 8) and (4, 6).","Only 3 and 8 add to 11. The sides are x + 3 and x + 8.","ordered");
ask("Recover the perimeter","A rectangle has positive sides x + a and x + b, with area ~x^2-2x-35~ and x > 7. The numbers a and b are fixed integers. Give the simplified perimeter in x.",signs,[5,-5,-2,-35],"4x-4",
  "Factorise the area to recover both lengths.","The required shifts are −7 and 5. Both sides are positive when x > 7.","Twice their sum is 2(2x − 2) = 4x − 4.","collected");
ask("A common bracket","Which linear factor is common to ~x^2+3x-28~ and ~x^2-6x+8~?",signs,[1,-1,3,-28],"x-4",
  "Factorise both expressions.","The first is (x + 7)(x − 4) and the second is (x − 2)(x − 4).","Both include x − 4.","expression");
ask("A square with a missing middle","For which two values of b is ~x^2+bx+64~ the square of a linear expression? Enter the smaller value first.",signs,[4,4,0,64],[-16,16],
  "A repeated pair has product 64.","The shifts must both be 8 or both be −8.","Doubling the shift gives b = −16 or b = 16.","ordered");
ask("What cannot be true?","A quadratic ~x^2+bx-20~ has two integer shifts in its factors. Which proposed b is impossible?",signs,[1,-1,0,-20],"7",
  "The two shifts have opposite signs.","The possible positive differences from factor pairs of 20 are 19, 8 and 1.","Either sign is possible for each difference, but 7 is absent.",["−19","8","7","−1"]);

section("Extended · difference of two squares",split,4,[139,147],"Cut away a corner square. Rearrange the rest into a rectangle. Match the side lengths to the difference and the sum of the original side lengths.",
  ["A rectangle explains it","Remove a square of side 4 from a square of side 13. Turning the strip gives a 9 by 17 rectangle. Algebraically ~a^2-b^2=(a-b)(a+b)~."]);
ask("Turn a strip","Cut a square of side 6 cm from a corner of a square of side 17 cm. Rotate the loose strip as in the model. Enter the shorter then longer side of the new rectangle in cm.",tiles,[17,6,0],[11,23],
  "Use the difference and sum of the side lengths.","Subtract 6 from 17 to obtain 11. Add 6 to 17 to obtain 23.","The area check gives 11 × 23 = 253 = 289 − 36.","ordered");
ask("An exact subtraction","Evaluate ~51^2-49^2~ without squaring the two numbers separately.",tiles,[15,9,1],200,
  "Rewrite as a product.","The factors are 51 − 49 and 51 + 49.","Multiply 2 by 100 to get 200.");
function difference(title:string,a:number,b:number,v=""){
  const source=quad(a*a,0,-b*b,v),left=linear(a,-b,v),right=linear(a,b,v);
  const model=v?pair:grid;
  ask(title,"Use opposite middle terms to factorise ~"+source+"~ fully.",model,[a,-b,a,b,3],"("+left+")("+right+")",
    "Find a square root of each positive part before accounting for the minus sign.",
    "Write ~("+linear(a,0)+")^2-("+b+v+")^2~. Use the same two terms in each bracket.",
    "The product is ~("+left+")("+right+")~. Its mixed terms cancel.","factorised");
}
difference("A square of seven",1,7);
difference("Both terms are squares",2,5);
difference("A larger leading square",5,3);
difference("One unit less",7,1);
difference("A square of a second letter",1,6,"y");
difference("Coprime coefficients",3,8,"y");
difference("A sign between squares",4,7,"y");
difference("Two odd coefficients",5,9,"y");
ask("Which identity applies?","Which expression can be factorised as ~(3x-4y)(3x+4y)~?",pair,[3,-4,3,4,2],"9x² − 16y²",
  "The two mixed terms cancel.","The first product is 9x² and the last is −16y².","The difference is 9x² − 16y².",["9x² + 16y²","9x² − 24xy + 16y²","9x² − 16y²","3x² − 4y²"]);
ask("Why not a sum?","At x = 0, enter the values of ~x^2+36~ and ~(x-6)(x+6)~ respectively.",grid,[1,-6,1,6,4],[36,-36],
  "The sign of the constant matters.","The sum of squares gives 0 + 36 = 36.","The proposed product gives (−6) × 6 = −36. It cannot be an identity for the sum.","ordered");
ask("A missing square","The identity ~16x^2-k=(4x-9)(4x+9)~ holds for all x. Find k.",grid,[4,-9,4,9,4],81,
  "The constant in the product is negative.","Multiplying −9 by 9 gives −81.","Thus −k = −81, so k = 81.");
ask("A square frame","The outside and inside edges of a square frame measure 83 cm and 77 cm. Calculate the area of the frame in square centimetres using two factors.",tiles,[16,7,1],960,
  "Subtract the areas by using the difference of squares.","The difference of the lengths is 6 and the sum is 160.","The area is 6 × 160 = 960 square centimetres.");

section("A common factor first",common,3,[154],"Extract the greatest common factor. For Extended work check the remaining expression for another difference of squares.",
  ["Look twice","For ~3x^3-12x~, first take out ~3x~. The remaining ~x^2-4~ splits further, so the full product is ~3x(x-2)(x+2)~."]);
ask("The common part","Find the greatest positive numerical factor shared by both coefficients in ~18x^2-50~.",grid,[3,-5,3,5,1],2,
  "Use the greatest common divisor of 18 and 50.","The prime factors are 2 × 3² and 2 × 5².","Only 2 is common. This leaves 2(9x² − 25).");
ask("Two stages","Extended. Factorise ~18x^2-50~ completely.",grid,[3,-5,3,5,3],"2(3x-5)(3x+5)",
  "Extract 2 before splitting the difference.","Write ~2(9x^2-25)~. The two squares are (3x)² and 5².","Split the remaining bracket to get ~2(3x-5)(3x+5)~.","factorised");
function finish(title:string,k:number,r:number){
  const start=poly([k,-k*r*r],["x^3","x"]),outside=linear(k,0),out=outside+bracket(-r)+bracket(r);
  ask(title,"Extended. Factorise completely ~"+start+"~.",shared,[k,1,r],out,
    "Take out the common numerical factor and the lowest shared power of x.",
    "Write ~"+outside+"(x^2-"+r*r+")~. The bracket still contains a difference of squares.",
    "Use "+r+" and "+(-r)+" as opposite shifts. The full product is ~"+out+"~.","factorised");
}
finish("A shared linear term",1,8);
finish("A factor of three",3,5);
finish("A larger common factor",7,2);
finish("Keep all the factors",2,9);
ask("Two letters and a shared number","Extended. Factorise ~12x^2-27y^2~ fully.",pair,[2,-3,2,3,1],"3(2x-3y)(2x+3y)",
  "Divide both coefficients by 3.","The remaining expression is 4x² − 9y².","Split those squares to obtain ~3(2x-3y)(2x+3y)~.","factorised");
ask("Recognise an unfinished answer","Extended. A pupil gives ~5(x^2-36)~ for ~5x^2-180~. Which further step is possible?",grid,[1,-6,1,6,2],"Split into (x − 6)(x + 6)",
  "Look for two squares separated by subtraction.","The inner expression is x² − 6².","It splits into (x − 6)(x + 6). Retain the factor 5.",["Remove a factor of x","Split into (x − 6)(x + 6)","Replace by (x − 6)²","No further factorisation"]);
ask("The signs need care","Extended. Factorise ~75-3x^2~ into a positive numerical factor and two linear factors.",grid,[-1,5,1,5,4],"3(5-x)(5+x)",
  "Keep the larger constant first in the difference.","Extract 3 to leave 25 − x².","This is the difference 5² − x², so the result is 3(5 − x)(5 + x).","factorised");
ask("Read the hidden coefficient","Extended. If ~kx^3-128x=2x(x-8)(x+8)~, find k.",shared,[2,1,8],2,
  "Multiply the opposite factors first.","Their product is x² − 64. Multiplying by 2x gives 2x³ − 128x.","Comparing the x³ terms gives k = 2.");

section("Extended · the zero-product rule",solve,4,[163,170],"Once a product equals zero, set each factor equal to zero separately. Keep a zero solution. List a repeated root only once.",
  ["Never divide away a root","For ~x^2=4x~, bring the terms together and factorise as ~x(x-4)=0~. The roots are 0 and 4. Dividing by x at the outset would lose zero."]);
ask("Split the product","Solve ~(x+4)(x-7)=0~. Enter both roots in either order.",zero,[4,-7,2],[-4,7],
  "At least one bracket must be zero.","The first factor vanishes at x = −4. The second vanishes at x = 7.","At each value the product contains a zero factor. Both roots work.");
ask("Which values make zero?","Select every solution of ~(x-8)(x+2)=0~.",zero,[-8,2,3],"−2|8",
  "Set each factor equal to zero.","The equation x − 8 = 0 gives 8 and x + 2 = 0 gives −2.","Substituting −8 or 2 leaves both brackets non-zero.",["−8","−2","2","8"]);
ask("Only one place","Solve ~(x+6)^2=0~. Enter the single distinct root.",zero,[6,6,-3],-6,
  "The two brackets are identical.","Both factors become zero when x + 6 = 0.","The only distinct solution is −6. The graph touches the axis there.");
ask("A missing constant term","Solve ~x^2+7x=0~. Enter both roots.",zero,[0,7,-3],[-7,0],
  "Factor out x and keep it in the product.","Write x(x + 7) = 0.","Either x = 0 or x = −7. The first solution would be lost by dividing by x.");
function roots(title:string,a:number,b:number){
  const q=quad(1,a+b,a*b),product=bracket(a)+bracket(b);
  ask(title,"Solve ~"+q+"=0~ by factorisation. Give both distinct solutions.",zero,[a,b,0],[-a,-b],
    "Find a pair with sum "+(a+b)+" and product "+a*b+".",
    "The shifts are "+a+" and "+b+". Factorise to get ~"+product+"=0~.",
    "Set each bracket to zero. The roots are "+(-a)+" and "+(-b)+". Each makes one bracket vanish.");
}
roots("Both roots positive",-3,-8);
roots("Both roots negative",4,5);
roots("Roots of opposite signs",7,-3);
roots("A symmetric pair",-9,9);
ask("A repeated root","Solve ~x^2-10x+25=0~. Enter its one distinct solution.",zero,[-5,-5,1],5,
  "Look for two equal shifts.","The left side is (x − 5)².","The graph touches the x-axis at x = 5. Both factors give this same solution.");
ask("A fractional solution","Solve ~(2x-3)(x+4)=0~. Give both solutions in either order.",grid,[2,-3,1,4,1],[1.5,-4],
  "Solve each linear equation independently.","From 2x − 3 = 0, divide 3 by 2. The first root is 3/2.","The second factor gives x = −4. The two roots are 3/2 and −4.");

section("Extended · make one side zero",solve,4,[175,181],"Move all terms to one side first. After factorising, check the roots in the original equation and apply any restrictions from the situation.",
  ["A product equal to a number","For ~x(x+3)=10~, write ~x^2+3x-10=0~. Hence ~(x+5)(x-2)=0~ and x is −5 or 2. If x is a length, keep only 2."]);
ask("Move the constant","Solve ~x^2+2x=35~. Enter both solutions.",zero,[7,-5,0],[-7,5],
  "Subtract 35 before factorising.","Use ~x^2+2x-35=(x+7)(x-5)~.","The roots are −7 and 5. The original left side is 35 at both inputs.");
ask("Move the linear term","Solve ~x^2+24=10x~. Enter both roots.",zero,[-4,-6,1],[4,6],
  "Put the linear term on the left.","Factorise x² − 10x + 24 as (x − 4)(x − 6).","The solutions are 4 and 6. They give 40 = 40 and 60 = 60.");
ask("Do not set these brackets to zero","Solve ~(x+1)(x+4)=18~. Enter both solutions.",zero,[7,-2,0],[-7,2],
  "Expand and subtract 18 first.","This gives x² + 5x − 14 = 0, so (x + 7)(x − 2) = 0.","The roots −7 and 2 give (−6)(−3) = 18 and 3 × 6 = 18.");
ask("A common x","Solve ~3x^2=15x~. Keep both solutions.",zero,[0,-5,2],[0,5],
  "Avoid division by x.","Subtract 15x and take out 3x. This gives 3x(x − 5) = 0.","The roots are 0 and 5. They give equal sides in the original equation.");
ask("A negative input is allowed","Solve ~2x^2+8x-10=0~. Give both solutions.",zero,[5,-1,0],[-5,1],
  "First divide the whole equation by 2.","Then x² + 4x − 5 = (x + 5)(x − 1) = 0.","Either x = −5 or x = 1. Neither value is excluded.");
ask("Two matching squares","Solve ~(x+2)^2=49~ by using a difference of squares.",zero,[9,-5,3],[-9,5],
  "Subtract 7² from both sides.","Factorise as (x + 2 − 7)(x + 2 + 7) = 0.","The roots are 5 and −9. Their shifted values are 7 and −7.");
ask("Challenge a division","Why does dividing ~x(x+6)=2x~ by x give an incomplete answer?",zero,[0,4,-2],"It excludes a valid zero solution",
  "Check x = 0 in the original equation.","Both sides are zero when x = 0. Rearranging instead gives x(x + 4) = 0.","Division by x finds −4 but excludes zero.",["It changes the sign of 6","It excludes a valid zero solution","It creates a repeated root"]);
ask("A planting bed","A rectangle of width x m and length x + 4 m has area 45 m². Find its positive width.",zero,[9,-5,0],5,
  "Write an area equation, then make one side zero.","Use ~x^2+4x-45=(x+9)(x-5)=0~. The possible roots are −9 and 5.","Reject the negative width. With x = 5 the dimensions are 5 by 9, giving area 45 m².");
ask("Two whole numbers","Two consecutive positive integers have product 56. Enter them in increasing order.",zero,[8,-7,1],[7,8],
  "Let the smaller number be x.","The equation x(x + 1) = 56 becomes (x + 8)(x − 7) = 0.","Reject −8. The two positive integers are 7 and 8.","ordered");
ask("A wide display","The width of a display is 3 cm less than its height. Its area is 54 cm². Enter width and then height in cm.",zero,[6,-9,2],[6,9],
  "Let the height be x, making the width x − 3.","Use x(x − 3) = 54, giving (x − 9)(x + 6) = 0.","Only height 9 is positive. The width is 9 − 3 = 6, and 6 × 9 = 54.","ordered");
ask("Build an equation","A monic quadratic has roots −3 and 8. Enter the coefficient of x and then the constant term.",zero,[3,-8,0],[-5,-24],
  "Monic means the x² coefficient is 1. Each factor must vanish at one root.","Use (x + 3)(x − 8).","Expanding gives x² − 5x − 24, so the two coefficients are −5 and −24.","ordered");

section("Exit check",two,4,[184,185,186],"Expand one product, reverse the process and then use the zero-product rule. Check the sign of each mixed term.");
ask("Exit · collect the terms","Expand and collect ~(3x+4)(2x-5)~.",grid,[3,4,2,-5,3],"6x^2-7x-20",
  "Use four products.","They give 6x² − 15x + 8x − 20.","Collect the x terms. The expression is ~6x^2-7x-20~.","collected");
ask("Exit · recover the factors","Extended. Factorise ~x^2-4x-45~ fully.",signs,[1,-1,-4,-45],"(x-9)(x+5)",
  "Find a signed pair with sum −4.","The numbers −9 and 5 multiply to −45 and add to −4.","Thus the product is (x − 9)(x + 5).","factorised");
ask("Exit · check both solutions","Extended. Solve ~x(x-2)=24~. Enter both roots.",zero,[4,-6,1],[-4,6],
  "Move 24 before factorising.","We need ~x^2-2x-24=(x-6)(x+4)=0~.","Thus x is 6 or −4. Both 6 × 4 and (−4) × (−6) give 24.");

export const quadraticsDeck=assemble(course[52],groups,cards,{model:grid,seed:[1,3,1,5,2]},{
  hook:"A square gains two strips and a corner. Where do those three pieces appear when you multiply two brackets?",
  objective:"Expand and collect products. Work backwards from coefficients. At Extended level, factorise quadratics and use zero products to solve equations.",
  success:"I can explain the mixed terms, check an expansion and choose a factor pair. I can test every root against the original problem.",
  codes:"C2.2 / E2.2 · E2.5",
  homework:"Design a rectangle with sides x + a and x + b. Expand its area and check two numerical cases. Extended challenge: choose the area to give an integer width, solve by factorisation and explain which roots are physically possible.",
  examples,
  notes:[
    ["Multiplication","In ~(ax+b)(cx+d)~, the middle coefficient is ~ad+bc~. Keep both signs. The leading term is ~acx^2~ and the constant is bd."],
    ["Checking","Test a value to look for errors. Agreement at a single input does not prove an identity. Match all coefficients after expanding."],
    ["Extended · three factors","Expand two first. Distribute the third across every term. When three lengths represent a cuboid, each length must be positive."],
    ["Extended · squares","Use ~(u+v)^2=u^2+2uv+v^2~ and ~(u-v)^2=u^2-2uv+v^2~. The middle sign changes and the last term remains positive for non-zero v."],
    ["Extended · factors","For ~x^2+bx+c~ seek p and q with ~p+q=b~ and ~pq=c~. Then use ~(x+p)(x+q)~. A difference of squares gives ~u^2-v^2=(u-v)(u+v)~."],
    ["Extended · solutions","A zero product means at least one factor is zero. Rearrange first, then factorise and solve every factor. Reject a root only when it fails a condition."]
  ]
});
