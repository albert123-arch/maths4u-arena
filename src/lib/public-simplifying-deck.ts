import {assemble,course} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";
import type {SimplifyingModel} from "./public-simplifying-tools";

const {groups,cards,examples,section,ask}=lessonCards<SimplifyingModel>();
const sums="manipulation-collect-like-terms",fractions="af-factorise-and-restrict",form="collected";
const sign=(n:number)=>n<0?String(n):"+"+n;
const signed=(n:number)=>n<0?"("+n+")":String(n);
const term=(n:number,name="x")=>n===0?"0":(n===1?"":n===-1?"-":n)+name;
const tail=(n:number,name="x")=>n===0?"":(n>0?"+":"")+term(n,name);
const power=(n:number,name="x")=>n===0?"":name+(n===1?"":"^"+n);

// 1–10
section("Which terms belong together?",sums,5,[1,7],"Match every variable and exponent, even when factors change places.",
  ["Sort the labels","In ~2xy-4x+3yx~, rewrite ~yx~ as ~xy~. The two products each contain one x and one y. Collect them to give ~5xy-4x~."]);
ask("Two pencil cases","A black case contains ~x~ pencils and a white one ~y~ pencils. Which expressions count pencils in whole numbers of black cases only?","termMatch",[2,3],"3x|8x",
  "Look for a multiple of x with no other letter.","Three black cases hold ~3x~ and eight hold ~8x~.","The term ~3y~ counts white cases. The expression ~x+2~ adds two loose pencils.",["3x","3y","x + 2","8x"]);
ask("Change the sign","Select all terms like ~-7x~.","termMatch",[2,4],"x|−2x|11x",
  "Cover the numerical part.","The letter part of ~-7x~ is x to the first power.","The coefficients 1, −2 and 11 work. A square changes the letter part.",["x","x²","−2x","11x"]);
ask("Loose units","Which two terms can be combined with the constant in ~5y+6~?","termMatch",[1,3],"−8|0.4",
  "Find the part that stays fixed when y changes.","The constant is 6. Both −8 and 0.4 are also fixed numbers.","Terms involving y have a different letter part.",["−8","−y","0.4","4y²"]);
ask("Twist the product","Select each term like ~4xy~.","termMatch",[5,6],"−yx|5xy|2yx",
  "Write both letters in alphabetical order.","Multiplication in either order gives ~yx=xy~.","Each chosen term contains x once and y once. The term ~xy^2~ contains y twice.",["−yx","5xy","xy²","2yx"]);
ask("Squares in disguise","Which terms can join ~9x^2~?","termMatch",[4,2],"−x²|3 × x × x",
  "Write a square as two factors.","The required part is ~x\\times x~.","Both ~-x^2~ and ~3x\\times x~ have that part. Two separate x terms add to ~2x~.",["−x²","x + x","3 × x × x","9x"]);
ask("The coefficient of y","What is the signed coefficient of ~y~ in ~6x-y+3~?","termLanes",[6,-1,0,0],-1,
  "Insert the invisible 1.","Write ~-y~ as ~-1\\times y~.","The coefficient is −1.");
ask("Which variable is squared?","Choose every term like ~-3x^2y~.","termMatch",[8,9],"yx²|−8x²y|4xyx",
  "Count each variable separately.","There must be two x factors and one y factor.","Reorder ~yx^2~ and ~4xyx~. Both have the required powers, as does ~-8x^2y~.",["yx²","xy²","−8x²y","4xyx"]);
ask("Read the subtractions","How many terms are there before collecting in ~8x-2y-4+5x~?","termLanes",[8,-2,5,0],4,
  "Mark each addition or subtraction.","Read the pieces as ~8x~, ~-2y~, ~-4~ and ~5x~.","There are four terms before collecting.");
ask("What can y join?","In ~3y+2xy-y^2+6~, select the term that will combine with an extra ~-5y~.","termMatch",[3,5],"3y",
  "Count copies of x as well as y.","The extra term has one y and no x.","Only ~3y~ has exactly that letter part.",["3y","2xy","−y²","6"]);
ask("One coincidence","Nila tries ~x=2~ and concludes that ~2x~ and ~x^2~ are like terms. Which inputs disprove equality for all x?","squareLane",[1,-2,0,3],"1|3|4",
  "Test each input in both rules.","At 0 and 2 the values match. At 1 they are 2 and 1.","At 3 they are 6 and 9. At 4 they are 8 and 16. Any one mismatch disproves the claim.",["0","1","2","3","4"]);

// 11–22
section("Track each sign",sums,4,[11,19],"Build a signed coefficient from positive and negative copies.",
  ["Pair the tiles","In ~4x-7x+x~, five positive tiles pair with five of the seven negative tiles. Two negative tiles remain, giving ~-2x~."]);
for(const [title,a,b,c] of [
  ["Red tiles first",-4,6,1],["Two withdrawals",9,-2,-4],["Below zero",5,-8,-3],["A single negative",-1,7,-5],
  ["No tiles left",8,-11,3],["A late recovery",-10,-1,12],["Two equal losses",-6,4,-6],["One tile short",4,-9,4]
] as const){
  const total=a+b+c;
  ask(title,"Find the coefficient of ~x~ after collecting ~"+term(a)+tail(b)+tail(c)+"~.","zeroPairs",[a,b,c],total,
    "Keep each sign with its number. An unmarked x has coefficient 1.",
    "Add the first pair of coefficients: ~"+a+sign(b)+"="+(a+b)+"~.",
    "Include the last group. ~"+(a+b)+sign(c)+"="+total+"~, so the expression becomes ~"+term(total)+"~.");
}
ask("Repair a display","A display shows ~7x-12x+\\square x=4x~ for every x. Which number goes in the box?","zeroPairs",[7,-12,0],9,
  "Find the net count before the box.","The first two groups leave ~-5x~.","To move from −5 to 4 add 9, so the missing coefficient is 9.");
ask("Count the pairs","Lay out ~-6x+4x+5x~ as signed tiles. How many opposite pairs can you remove?","zeroPairs",[-6,4,5],6,
  "Each pair needs one of each sign.","There are nine positive tiles and six negative ones.","The six negative tiles allow six pairs. Three positive tiles remain.");
ask("A subtraction slip","Jai says ~-8x-3x=-5x~. What is the correct coefficient?","zeroPairs",[-8,-3,0],-11,
  "Subtract three from negative eight.","The terms are both negative: ~-8+(-3)=-11~.","The sum is ~-11x~. Jai added three instead.");
ask("Design a zero","What signed coefficient must follow ~-7x+11x~ so that the total is zero for every x?","zeroPairs",[-7,11,0],-4,
  "Find the opposite of the net count.","First ~-7x+11x=4x~.","Adding ~-4x~ produces four zero pairs.");

// 23–34
section("Write the shorter expression",sums,4,[24,32],"Give the full term, including its sign and variable.",
  ["Leave one copy","Collect ~9x-5x-3x=(9-5-3)x=x~. A coefficient of 1 needs no numeral. A coefficient of −1 needs a minus sign."]);
for(const [title,a,b,c,name] of [
  ["From tiles to a term",6,-11,2,"x"],["Four boxes returned",1,9,-4,"x"],["A hidden one",-1,-8,5,"y"],["A credit and two charges",12,-5,-8,"p"],
  ["Write one copy",7,2,-8,"u"],["Three equal cuts",-3,-3,-3,"t"],["A shortfall",3,-12,8,"m"],["A variable distance",-2,9,5,"d"],
  ["Two terms at once",11,-4,0,"v"],["Negative start",-9,-6,0,"k"]
] as const){
  const n=a+b+c;
  ask(title,"Simplify ~"+term(a,name)+tail(b,name)+tail(c,name)+"~.","zeroPairs",[a,b,c],term(n,name),
    "Imagine each tile carries the same variable as the question.",
    "The common letter is ~"+name+"~. Its signed count is ~"+a+sign(b)+(c?sign(c):"")+"="+n+"~.",
    "Keep one copy of the letter in the term. The result is ~"+term(n,name)+"~.",form);
}
ask("From a journey log","A robot moves ~7x~ cm east, ~12x~ cm west and ~2x~ cm east. Taking east as positive, write its displacement in centimetres.","zeroPairs",[7,-12,2],"-3x",
  "West contributes a negative term.","The displacement is ~7x-12x+2x~.","The coefficient is ~7-12+2=-3~. The displacement is ~-3x~ cm.",form);
ask("Ribbon left on a roll","A roll holds ~12r~ metres. A team uses ~r~ metres, then another ~3r~. Give the length remaining in metres.","zeroPairs",[12,-1,-3],"8r",
  "Both cuts reduce the original length.","Subtract the two cuts: ~12r-r-3r~.","Eight copies of r remain, giving ~8r~ metres.",form);

// 35–46
section("Two collections",sums,5,[35,43],"Carry the sign of every term into the correct column.",
  ["Put each letter in its own column","~3x-2y+5y-x=(3-1)x+(-2+5)y=2x+3y~. The two coefficients are independent."]);
for(const [title,a,b,c,d] of [
  ["Two positive totals",3,4,5,-1],["A negative y total",6,1,-4,-7],["Both columns negative",-8,2,5,-6],["Only y survives",9,-3,-9,4],
  ["A minus before x",-1,-1,-6,9],["Equal totals",2,6,5,1],["One of each",-5,8,6,-9],["Only x survives",4,-7,-10,7]
] as const){
  const final=(a+c?term(a+c):"")+(a+c?tail(b+d,"y"):term(b+d,"y"));
  ask(title,"Collect the like terms in ~"+term(a)+tail(b,"y")+tail(c)+tail(d,"y")+"~.","termLanes",[a,b,c,d],final,
    "Move each term with the sign immediately before it.",
    "For x use ~"+a+sign(c)+"="+(a+c)+"~. For y use ~"+b+sign(d)+"="+(b+d)+"~.",
    "Omit any column with a zero total. This gives ~"+final+"~.",form);
}
ask("Fill the second column","The expression ~5x-3y-7x+ky~ simplifies to ~-2x+6y~ for all x and y. Find ~k~.","termLanes",[5,-3,-7,0],9,
  "Compare the y coefficients.","The x terms already total ~-2x~. For the y terms, ~-3+k=6~.","Add 3 to both sides to get ~k=9~.");
ask("Two kinds of tokens","Red tokens are worth ~x~ points and green ones ~y~. Win 4 red and 3 green, then spend 5 red and 2 green. Write the net change in points.","termLanes",[4,3,-5,-2],"-x+y",
  "Spending subtracts the value of each token.","The change is ~4x+3y-5x-2y~.","One red is lost and one green is gained, giving ~-x+y~.",form);
ask("Two missing numbers","For all x and y, ~ax+7y-2x+by=4x-y~. Give a and b in that order.","termLanes",[1,7,-2,1],[6,-8],
  "Match each column separately.","The x coefficient gives ~a-2=4~, so ~a=6~.","For y, ~7+b=-1~ gives ~b=-8~.","ordered");
ask("Is it always zero?","Which expressions give zero for every pair x, y?","termLanes",[3,-4,-3,4],"x − y + y − x|3x − 4y + 4y − 3x",
  "Both coefficient totals must vanish.","The first and third expressions have zero in both columns.","The other expressions leave ~x-y~ or ~2x-2y~. These can be non-zero.",["x − y + y − x","x − y","3x − 4y + 4y − 3x","2x − 2y"]);

// 47–56
section("Different powers",sums,4,[47,55],"Keep square terms, linear terms and constants in separate groups.",
  ["Three columns","Collect ~5x^2+x-2-3x^2+6~ as ~(5-3)x^2+x+(-2+6)=2x^2+x+4~. A strip of width 1 and a square are different shapes."]);
for(const [title,prompt,a,b,c,working,result] of [
  ["Keep the square","x^2+3x+4x",1,7,0,"3x+4x=7x","x^2+7x"],
  ["A negative square term","4x-6x^2-3x+2x^2",-4,1,0,"-6+2=-4,\\quad 4-3=1","-4x^2+x"],
  ["Leave the units","8+7x^2-3-5x^2",2,0,5,"7-5=2,\\quad 8-3=5","2x^2+5"],
  ["Five terms","3x^2-4x+2-x^2+x",2,-3,2,"3-1=2,\\quad -4+1=-3","2x^2-3x+2"],
  ["Cancel both strips","-x^2+6x-8-6x",-1,0,-8,"6x-6x=0","-x^2-8"],
  ["The squares disappear","9x^2+4-9x^2-2x",0,-2,4,"9x^2-9x^2=0","-2x+4"],
  ["Start with a constant","5-2x^2-2+7x-x^2",-3,7,3,"-2-1=-3,\\quad 5-2=3","-3x^2+7x+3"],
  ["Check all three columns","x^2-x+4+2x^2-5x-7",3,-6,-3,"1+2=3,\\quad -1-5=-6,\\quad 4-7=-3","3x^2-6x-3"]
] as const){
  ask(title,"Write ~"+prompt+"~ in collected form.","squareLane",[a,b,c,3],result,
    "Use separate lists for squares, single copies and plain numbers.",
    "Combine matching parts: ~"+working+"~.","The remaining terms give ~"+result+"~. Check both expressions at ~x=3~.",form);
}
ask("A misleading test","The expressions ~x^2+2x~ and ~3x~ agree at ~x=1~. What is the first value minus the second when ~x=4~?","squareLane",[1,-1,0,4],12,
  "Subtract the linear parts before substituting.","The difference is ~x^2+2x-3x=x^2-x~.","At 4 it is ~16-4=12~, so the expressions are different.");
ask("The hidden square","Find k if ~kx^2+2x-5x^2-x=x-x^2~ for all x.","squareLane",[-1,1,0,2],4,
  "Rewrite the right side in descending powers.","The coefficient of the square on the right is −1.","Hence ~k-5=-1~, giving ~k=4~.");

// 57–66
section("Build and test a perimeter",sums,5,[57,62,66],"Collect the lengths and check the expression using an example.",
  ["Walk the boundary","A rectangle has length ~4x~ and width ~x+2~. Going round gives ~4x+x+2+4x+x+2=10x+4~. At x = 3 this is 34, matching the sides 12 and 5."]);
for(const [title,a,b,c] of [
  ["Garden fence",5,2,1],["Picture mount",4,3,5],["Raised bed",9,1,4],["Solar panel",6,4,0],["Fabric border",2,2,7]
] as const){
  const w=term(b)+(c?sign(c):""),k=2*(a+b),result=term(k)+(c?sign(2*c):"");
  ask(title,"A rectangle has sides ~"+term(a)+"~ and ~"+w+"~ metres, where ~x>0~. Simplify its perimeter in metres.","edgeSum",[a,b,c,3],result,
    "Trace all four edges. Repeat the whole width.",
    "The two lengths give ~"+term(2*a)+"~ and the two widths give ~"+term(2*b)+(c?sign(2*c):"")+"~.",
    "There are ~"+k+"~ copies of x"+(c?" and "+2*c+" extra metres":"")+". The perimeter is ~"+result+"~ metres.",form);
}
ask("Find the fixed extension","A frame has length ~6x~ and width ~2x+k~. Its perimeter is ~16x+14~. Find k.","edgeSum",[6,2,0,3],7,
  "Count the edges with an extra piece.","Both widths include k, so ~2k=14~.","Each extra piece has length 7.");
ask("A gate in the fence","A rectangular garden measures ~7x~ by ~2x+3~ metres. A gate 2 m wide replaces part of one width. Simplify the length of fencing needed in metres for ~x>0~.","edgeSum",[7,2,3,2],"18x+4",
  "Find the whole boundary before allowing for the gate.","The perimeter is ~14x+4x+6=18x+6~.","Subtract the gate once to leave ~18x+4~ metres.",form);
ask("Try the measured size","A rectangle has length ~3x~ and width ~x+6~. A pupil gives its perimeter as ~8x+6~. By how much is this too small when ~x=4~?","edgeSum",[3,1,6,4],6,
  "Calculate the actual perimeter for the specified x.","The sides are 12 and 10. Their perimeter is 44.","The claim gives 38, which is 6 too small.");
ask("One walk, two routes","Compare a rectangle of sides ~4x~, ~3x+1~ and one of sides ~6x~, ~x+1~ for positive x. Which measures must match for every x?","edgeSum",[4,3,1,3],"Perimeter",
  "Make both perimeter expressions. Test the areas with x = 1.",
  "Both perimeters are ~14x+2~.","At x = 1 the areas are 16 and 12. Only the perimeter always agrees.",["Area","Perimeter","Length","Width"]);
ask("Corner cut","A square is cut from one corner of a ~5x~ by ~2x+4~ rectangle. The cut is parallel to the sides and leaves part of each edge. Simplify the new perimeter.","edgeSum",[5,2,4,2],"14x+8",
  "Compare the two lost segments with the two new segments.",
  "Each removed edge segment is replaced by one of equal length on the notch.","The perimeter stays at ~10x+4x+8=14x+8~.",form);

// 67–80
section("A product of terms",sums,4,[67,75],"Work out the sign, multiply the coefficients and attach the factors.",
  ["The order of the factors","~(-4x)(3y)=(-4)\\times3\\times x\\times y=-12xy~. The sign changes if just one coefficient changes sign."]);
for(const [title,a,b] of [
  ["Rows of cells",3,7],["Mirror one side",-4,5],["Mirror both sides",-6,-2],["A hidden negative",8,-1],
  ["A one-cell grid",-1,-1],["One long row",1,11],["Six rows of nine",6,-9],["Opposite signs",-12,4]
] as const){
  ask(title,"Multiply and simplify ~("+term(a)+")("+term(b,"y")+")~.","multiplyTiles",[a,b],term(a*b,"xy"),
    "Multiply the signed numbers. Each letter occurs once.",
    "The coefficient is ~"+signed(a)+"\\times "+signed(b)+"="+(a*b)+"~.",
    "The letter part is ~xy~, so the answer is ~"+term(a*b,"xy")+"~.",form);
}
ask("Add or multiply?","For ~4x~ and ~6y~, select the sum and the product.","multiplyTiles",[4,6],"4x + 6y|24xy",
  "A sum has two unlike terms here. A product has one.","The sum is ~4x+6y~. The terms have different letters.","The product is ~4\\times6\\times xy=24xy~.",["10xy","4x + 6y","24xy","24x + y"]);
ask("A missing factor","For every x and y, ~(-5x)(ky)=35xy~. Find k.","multiplyTiles",[-5,1],-7,
  "Match coefficients, including the minus.","We need ~-5k=35~.","Divide by −5, giving ~k=-7~.");
ask("The empty array","What is ~(-9x)(0y)~ for any real x and y?","multiplyTiles",[-9,0],0,
  "Inspect the number in the second factor.","The second factor is zero whatever the value of y.","A product with a zero factor equals zero.");
ask("Changing both signs","Choose all products that simplify to ~-18xy~.","multiplyTiles",[-2,9],"3x × (−6y)|−2y × 9x",
  "Look for opposite signs and a coefficient of magnitude 18.","The products ~3(-6)~ and ~(-2)9~ give −18.","Two negatives give a positive product. With two x factors the letter part is wrong.",["3x × (−6y)","−3x × (−6y)","−2y × 9x","−6x × 3x"]);
ask("A third multiplier","Multiply ~(-2)(3y)(-4x)~ and simplify.","multiplyTiles",[-6,-4],"24xy",
  "Put the three numbers together first.","The signed product is ~(-2)\\times3\\times(-4)=24~.","Reorder the letters to get ~24xy~.",form);
ask("Choose the possible pairs","For integers a and b, ~ax\\times by=12xy~ for all x and y. Select every possible ordered pair (a, b).","multiplyTiles",[4,3],"(-2, -6)|(1, 12)|(3, 4)",
  "Test the product of the two entries.","We need ~ab=12~. Two negative entries can work.","The products in order are 12, −12, 12 and 12.",["(-2, -6)","(-3, 4)","(1, 12)","(3, 4)"]);

// 81–94
section("Count the copies",sums,4,[81,90],"Gather repeated factors into powers, one variable at a time.",
  ["Keep separate counts","~(3x^2y)(-2xy)=-6x^3y^2~. The three copies of x and two of y remain after the signed numbers are multiplied."]);
for(const [title,k,a,b,h,c,d] of [
  ["A square from strips",4,1,0,3,1,0],["Make a cube",-2,1,0,5,2,0],["Two y factors",7,0,1,-1,0,1],
  ["Tied counts",2,1,1,6,1,1],["Three copies of x",-1,2,1,-8,1,0],["Fourth power",3,3,0,-2,1,0],
  ["Three copies of each",4,2,1,2,1,2],["Start with y",-3,0,2,5,1,1],["Different powers",1,1,2,-1,3,0],
  ["A pair of negative factors",-5,2,2,-3,2,0],["A fifth power",2,0,2,3,0,3],["Six copies",1,3,0,-2,3,0]
] as const){
  const left=term(k,power(a)+power(b,"y")),right=term(h,power(c)+power(d,"y"));
  const result=term(k*h,power(a+c)+power(b+d,"y"));
  ask(title,"Simplify ~("+left+")("+right+")~. Use powers for repeated letters.","factorStack",[a,b,c,d],result,
    "An absent letter contributes zero copies. A single letter contributes one.",
    "The coefficient is ~"+signed(k)+"\\times "+signed(h)+"="+k*h+"~. Count ~"+a+"+"+c+"="+(a+c)+"~ copies of x and ~"+b+"+"+d+"="+(b+d)+"~ of y.",
    "Write each letter with its total number of copies as the power. This gives ~"+result+"~.",form);
}
ask("A missing exponent","For every x, ~x^2\\times x^k=x^5~. What positive integer is k?","factorStack",[2,0,1,0],3,
  "Count factors before using a rule.","Two x factors are present. Five are needed.","The missing group contains ~5-2=3~ copies of x.");
ask("Three groups of factors","Simplify ~(-2xy)(-3x)(-y^2)~.","factorStack",[1,1,1,2],"-6x^2y^3",
  "Count the negative factors as well as the letters.","Three negatives give a negative result. The magnitude of the coefficient is ~2\\times3\\times1=6~.","There are two copies of x and three of y, giving ~-6x^2y^3~.",form);

// 95–105
section("Build a rectangle",sums,4,[95,103],"Translate lengths into area and recover a missing dimension.",
  ["Count small rectangles","A panel of width ~2x~ and height ~3y~ contains six cells of area ~xy~. Its area is ~6xy~. Dividing by the width recovers the height ~3y~."]);
for(const [title,a,b] of [
  ["Mosaic board",2,7],["A fabric sample",5,4],["Window panes",8,3],["One strip",1,6]
] as const){
  ask(title,"A rectangle measures ~"+term(a)+"~ cm by ~"+term(b,"y")+"~ cm. Write its area in square centimetres.","letterBox",[a,b,2,3],term(a*b,"xy"),
    "Count cells of width x and height y.",
    "There are ~"+a+"\\times"+b+"="+a*b+"~ cells, each with area ~xy~.",
    "The area is ~"+term(a*b,"xy")+"~ square centimetres.",form);
}
ask("Reflect a square","A square tile has side ~5x~ mm. Simplify its area in square millimetres.","factorStack",[1,0,1,0],"25x^2",
  "Both side factors contain 5 and x.","Multiply ~5x\\times5x~.","The numbers give 25 and the letters give ~x^2~, so the area is ~25x^2~ square millimetres.",form);
ask("Fill the board","A board of area ~36xy~ has width ~4x~. Find its height in terms of y. Here x and y are positive.","letterBox",[4,1,2,4],"9y",
  "Divide the area by the width.","Nine cells of height y fit each of the four columns.","Check ~4x\\times9y=36xy~. The height is ~9y~.",form);
ask("Cut a panel in half","A diagonal cuts a panel of sides ~6x~ and ~5y~ into two equal triangles. Write the area of one triangle.","letterBox",[6,5,2,1],"15xy",
  "Calculate a rectangular area first.","The panel has area ~6x\\times5y=30xy~.","Half this area is ~15xy~.",form);
ask("Scale one dimension","For any positive x and y, a rectangle measures ~4x~ by ~3y~. Its width doubles and its height triples. By what factor does the area increase?","letterBox",[4,3,2,2],6,
  "Multiply the two scale factors.","The old area is ~12xy~. The new area is ~8x\\times9y=72xy~.","The scale factor for area is ~72\\div12=6~.");
ask("Combine two panels","A display joins rectangles ~3x~ by ~5y~ and ~2x~ by ~5y~ without overlap. Simplify their total area.","letterBox",[5,5,2,1],"25xy",
  "Multiply each pair of dimensions before adding.","The two areas are ~15xy~ and ~10xy~.","Both have the same letter part. Their sum is ~25xy~.",form);
ask("Paint around a hole","A rectangle measures ~8x~ by ~6y~. A smaller rectangle measuring ~3x~ by ~2y~ is cut out. Give the remaining area.","letterBox",[8,6,1,1],"42xy",
  "Find the area of the hole separately.","The outer area is ~48xy~ and the hole has area ~6xy~.","The difference is ~42xy~.",form);
ask("Rebuild a total","A rectangular mat contains 7 equal columns and 3 equal rows. Each cell has dimensions ~x~ cm by ~y~ cm. For ~x=2~ and ~y=4~, find the total area in square centimetres.","letterBox",[7,3,2,4],168,
  "Multiply the number of cells by the area of one cell.","The mat has 21 cells and each has area ~2\\times4=8~ square centimetres.","The total area is ~21\\times8=168~ square centimetres.");

// 106–119
section("Divide factors · Extended",fractions,5,[106,115],"Reduce a number ratio and cancel equal non-zero factors.",
  ["One x left","For ~x\\ne0~, ~\\frac{18x^2}{6x}=\\frac{18}{6}\\times\\frac{x\\times x}{x}=3x~. Check by multiplying the answer by ~6x~."]);
for(const [title,a,b,m,n] of [
  ["One pair of letters",8,2,2,1],["A negative top",-12,3,3,1],["A negative divisor",10,-5,3,2],
  ["Two negative numbers",-9,-3,2,1],["Return to one copy",7,7,3,2],["A squared result",6,-6,3,1],
  ["Divide by a number",12,4,2,0],["Keep all three copies",-8,2,3,0]
] as const){
  const top=term(a,power(m)),base=term(b,power(n)),result=term(a/b,power(m-n));
  ask(title,"Simplify ~\\frac{"+top+"}{"+base+"}~"+(n?" for ~x\\ne0~.":"."),
    "reduceTerm",[a,b,m,n],result,
    "Divide the signed numbers and count the unpaired copies of x.",
    "The numerical part is ~"+signed(a)+"\\div "+signed(b)+"="+a/b+"~. "+(n?"Cancel "+n+" non-zero x "+(n===1?"factor":"factors")+".":"There is no x below the bar."),
    "There "+(m-n===1?"is one copy":"are "+(m-n)+" copies")+" of x left above the bar. This gives ~"+result+"~.",form);
}
ask("No letter left","For ~x\\ne0~, what number is ~\\frac{-12x^2}{-4x^2}~?","reduceTerm",[-12,-4,2,2],3,
  "Check the minus signs first.","The common factor ~x^2~ is non-zero. It divides out completely.","Both numbers are negative. Their quotient is 3.");
ask("More copies below","For ~x\\ne0~, which expression equals ~\\frac{10x}{5x^3}~?","reduceTerm",[10,5,1,3],"2 / x²",
  "Pair the single x above the bar with one below.","The number ratio is 2. There are two unpaired factors of x below.","The quotient is ~\\frac{2}{x^2}~.",["2x²","2 / x²","5 / x","2 / x"]);
ask("Reduce the number part","For non-zero x, simplify ~\\frac{9x^3}{12x^3}~. Give a fraction in lowest terms.","reduceTerm",[9,12,3,3],"3/4",
  "The complete cubes match.","Cancel ~x^3~ to leave ~9/12~.","Divide both numbers by 3 to obtain ~3/4~.","simplest");
ask("A fraction of a strip","When ~x\\ne0~, which is the simplest form of ~\\frac{6x^2}{8x}~?","reduceTerm",[6,8,2,1],"3x / 4",
  "Use a common numerical factor as well as x.","Divide the top and bottom by ~2x~.","The top becomes ~3x~ and the bottom becomes 4.",["6x / 8","3x / 4","3 / (4x)","3x² / 4"]);
ask("Two types of factor","For ~x\\ne0~ and ~y\\ne0~, simplify ~\\frac{12x^3y^2}{4xy}~.","reduceTerm",[12,4,3,1],"3x^2y",
  "Use the model for x, then repeat the cancellation for y.",
  "The number ratio is 3 and ~x^3/x=x^2~.","One of the two y factors remains. The simplified quotient is ~3x^2y~.",form);
ask("Which factor is left?","For non-zero x and y, simplify ~\\frac{-10xy^3}{-5xy}~.","reduceTerm",[-10,-5,1,1],"2y^2",
  "The single x above is matched by the single x below.",
  "Divide the numbers to get 2 and cancel the common x.","The quotient of the y factors is ~y^2~, giving ~2y^2~.",form);

// 120–131
section("Keep the excluded input · Extended",fractions,5,[120,127],"Read restrictions from the original denominator before cancelling.",
  ["Why keep the ring?","~\\frac{5(x-4)}{x-4}~ gives 5 wherever ~x-4\\ne0~. At x = 4 the original fraction is ~0/0~, which has no value. Write 5 with ~x\\ne4~."]);
for(const [title,a,b] of [
  ["A ring at a positive input",3,2],["A negative exception",7,-3],["Both factors negative",-4,-5],["A zero multiplier",0,4]
] as const){
  const block="(x"+sign(-b)+")";
  ask(title,"Which x must be excluded from ~\\frac{"+a+block+"}{"+block+"}~?","missingPoint",[a,b,1],b,
    "Set the original denominator equal to zero.","The denominator vanishes when ~x"+sign(-b)+"=0~.",
    "This excludes ~x="+b+"~. At every other real x the expression has value "+a+".");
}
ask("Zero over zero","What is the value of ~\\frac{6(x+1)}{x+1}~ at ~x=-1~?","missingPoint",[6,-1,-1],"Undefined",
  "Check the original denominator before cancelling.","At −1 both numerator and denominator are zero.","Division by zero is undefined. The rule giving 6 only works away from −1.",["0","1","6","Undefined"]);
ask("One step past the ring","Evaluate ~\\frac{-7(x-3)}{x-3}~ at x = 4.","missingPoint",[-7,3,4],-7,
  "Find the denominator first.","Here ~4-3=1~, so the expression is defined.","The quotient is ~-7\\times1\\div1=-7~.");
ask("No gap to keep","Which input must be excluded from ~\\frac{9x^2}{3}~?","reduceTerm",[9,3,2,0],"None",
  "Only a zero denominator creates a restriction here.","The denominator equals 3 at every input.","All real x are allowed, including 0.",["0","3","−3","None"]);
ask("Two gaps","Select every excluded value of x for ~\\frac{5(x+2)}{(x+2)(x-4)}~.","missingPoint",[5,-2,0],"−2|4",
  "Consider each denominator factor before cancelling anything.",
  "The first factor vanishes at −2. The second vanishes at 4. Move the ring in the model to test each gap separately.",
  "Although the first factor cancels, both −2 and 4 must be excluded.",["−4","−2","2","4"]);
ask("Recover the ring","The expression ~\\frac{9(x-k)}{x-k}~ is undefined when ~x=-4~. Find k.","missingPoint",[9,1,-4],-4,
  "A missing value makes the denominator zero.","Substitute −4 to get ~-4-k=0~.","Hence ~k=-4~, giving the factor ~x+4~.");
ask("Same outputs, same inputs?","Which statement compares ~\\frac{2x}{x}~ with the constant 2 correctly?","missingPoint",[2,0,0],"They agree for every non-zero x",
  "Test x = 0 separately.","For any non-zero x we can divide by x to get 2.","At zero only the constant has a value. The original fraction excludes zero.",["They agree for all x","They agree for every non-zero x","They agree only at zero","They never agree"]);
ask("Two variables","For ~\\frac{4xy}{2x}~, which quantities must be non-zero?","reduceTerm",[4,2,1,1],"x only",
  "Look for letters below the fraction bar.","The denominator is ~2x~, so ~x\\ne0~.","The result is ~2y~. It may equal zero, so y can be zero.",["x only","y only","Both x and y","Neither"]);
ask("Repair the rule","A calculator shows 8 for ~\\frac{8(x-5)}{x-5}~ at every input. At which single input is its display wrong?","missingPoint",[8,5,4],5,
  "Use the original fraction.","At every x other than 5 the common factor cancels.","At x = 5 the denominator is zero, so displaying 8 is incorrect.");

// 132–147
section("Check the cancellation · Extended",fractions,6,[132,140,146],"Divide the whole numerator and verify the result by multiplying back.",
  ["Both parts must be divided","For ~x\\ne0~, ~\\frac{8x^2-12x}{4x}=\\frac{8x^2}{4x}-\\frac{12x}{4x}=2x-3~. Multiplying by ~4x~ restores both terms."]);
for(const [title,a,b,c] of [
  ["A sum of two terms",3,2,2],["A difference on top",4,-5,3],["A negative leading term",-2,7,4],
  ["Two negative terms",-3,-2,5],["One copy remains",1,-6,7],["A single unit",6,1,3],
  ["A minus before the variable",-1,9,2],["A larger divisor",3,-1,9]
] as const){
  const top=term(a*c,"x^2")+tail(b*c),base=term(c),result=term(a)+sign(b);
  ask(title,"For ~x\\ne0~, simplify ~\\frac{"+top+"}{"+base+"}~.","splitTerms",[a,b,c],result,
    "Divide both terms by the entire denominator.",
    "First ~\\frac{"+term(a*c,"x^2")+"}{"+base+"}="+term(a)+"~. Then ~\\frac{"+term(b*c)+"}{"+base+"}="+b+"~.",
    "Add the signed results to get ~"+result+"~. The original condition ~x\\ne0~ still applies.",form);
}
ask("Spot the lost division","For ~x\\ne0~, Mia writes ~\\frac{12x^2+6x}{3x}=4x+6~. Which constant should replace 6?","splitTerms",[4,2,3],2,
  "Check her second division.","The second term contributes ~6x/(3x)=2~.","The correct result is ~4x+2~.");
ask("Restore the numerator","For ~x\\ne0~, dividing a numerator by ~5x~ gives ~2x-7~. Write the numerator in collected form.","splitTerms",[2,-7,5],"10x^2-35x",
  "Undo the division by multiplying both terms by the denominator.",
  "The two products are ~5x\\times2x=10x^2~ and ~5x\\times(-7)=-35x~.","The numerator is ~10x^2-35x~.",form);
ask("Common to every term?","Which expressions have x as a factor of every term?","splitTerms",[3,-2,2],"6x² − 4x|x + x³",
  "Try to remove one x from each term.",
  "We can write ~6x^2-4x=x(6x-4)~ and ~x+x^3=x(1+x^2)~.",
  "In the other expressions a constant or a y term has no x factor.",["6x² − 4x","x² + 4","2x + y","x + x³"]);
ask("Substitute to check","Ben cancels the x in ~\\frac{x+9}{x}~ and writes 10. Evaluate the original expression at x = 3.","reduceTerm",[9,1,0,1],4,
  "Calculate the whole numerator before dividing.",
  "At x = 3 the expression is ~12/3=4~.","The general form is ~1+9/x~ for ~x\\ne0~. The 9 is also divided by x.");
ask("Take the longer route","For ~x\\ne0~, collect the numerator of ~\\frac{7x^2+3x-5x^2+x}{2x}~, then simplify the whole expression.","splitTerms",[1,2,2],"x+2",
  "Collect the square terms separately from the single copies.",
  "The numerator becomes ~2x^2+4x~.","Dividing each term by ~2x~ gives ~x+2~.",form);
ask("Recover two coefficients","For all non-zero x, ~\\frac{ax^2+bx}{4x}=3x-5~. Give a and b in that order.","splitTerms",[3,-5,4],[12,-20],
  "Multiply both sides by the denominator.",
  "The numerator must be ~4x(3x-5)=12x^2-20x~.","Match coefficients to obtain ~a=12~ and ~b=-20~.","ordered");
ask("One forbidden test","Which x cannot be used to check ~\\frac{9x^2-6x}{3x}=3x-2~?","splitTerms",[3,-2,3],0,
  "Look at the left side before simplifying.",
  "At x = 0 its denominator is zero.","The right side alone would give −2, but the original equality cannot be tested there.");
ask("Check by multiplying back","Which result, multiplied by ~2x~, restores ~-8x^2+10x~?","splitTerms",[-4,5,2],"−4x + 5",
  "Find the factor paired with ~2x~ in each term.","For the square term we need ~-4x~. For the other term we need 5.",
  "Check that ~2x(-4x+5)=-8x^2+10x~.",["−4x + 10x","−4x + 5","4x − 5","−4x² + 5"]);

// 148–150
section("Exit check",sums,5,[148,149,150],"Choose the operation, simplify and explain an excluded input.");
ask("Exit · Two sorts of term","Collect ~-3x+4y+7x-9y~.","termLanes",[-3,4,7,-9],"4x-5y",
  "Move the sign with each term.","The coefficients are ~-3+7=4~ and ~4-9=-5~.","The result is ~4x-5y~.",form);
ask("Exit · A product","Simplify ~(-3xy^2)(4x^2)~.","factorStack",[1,2,2,0],"-12x^3y^2",
  "Check the sign before counting factors.","The numerical part is −12. There are three x factors and two y factors.","The product is ~-12x^3y^2~.",form);
ask("Exit · A missing value","For ~\\frac{15x^2-10x}{5x}~, give the excluded x, then the value at ~x=-2~.","splitTerms",[3,-2,5],[0,-8],
  "Find the restriction before dividing each term.",
  "The denominator vanishes at zero. For other inputs the quotient is ~3x-2~.",
  "At ~x=-2~ this gives ~3(-2)-2=-8~. The answers in order are 0 and −8.","ordered");

export const simplifyingDeck=assemble(course[10],groups,cards,{model:"termMatch",seed:[8,10]},{
  hook:"Are two terms alike if they give the same value at one input? Try matching their factors instead.",
  objective:"Collect signed terms, simplify products and use a perimeter or an area to check your reasoning. In Extended work, simplify quotients and retain the excluded inputs.",
  success:"I can explain what happens to the coefficients and the powers, and show which factors can be cancelled.",
  codes:"C2.2 / E2.2 · C2.4 / E2.4 · C2.5 / E2.5 · Extended E2.3",
  homework:"Draw two rectangles with different side expressions but the same perimeter for every positive x. Check at two values. Extended challenge: design a quotient that simplifies to 4x − 3 but excludes x = 0.",
  examples,
  notes:[
    ["Like terms","The variables and their powers must all match. For example ~xy^2~ and ~y^2x~ match, while ~x^2y~ is different."],
    ["Collect","Carry the sign with each term. Add the coefficients and keep the same letter part. Drop any group with total coefficient zero."],
    ["Multiply","Multiply the numbers and count repeated factors. Compare ~3x+4x=7x~ with ~3x\\times4x=12x^2~."],
    ["Measure","Add edge lengths for a perimeter. Multiply perpendicular side lengths for a rectangle’s area. Check the units."],
    ["Extended · divide","Exclude every zero of the original denominator. Divide out only factors common to the entire numerator and denominator."],
    ["Extended · verify","Multiply your result by the original denominator and compare all terms. Keep every restriction even if a factor disappears."]
  ]
});
