import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-integer-calculations",families="lower-0862-s8-factors-multiples";

section("Read a power backwards",reader,9,[1,2,3,5,7],"Compare a square root with both possible inputs to a squaring machine. Keep track of the sign of a cube.",
  ["One symbol, two different questions","The symbol ~\\sqrt{36}~ asks for the non-negative root, 6. The equation ~x^2=36~ asks for every input. Both 6 and −6 work. For a cube there is only one input, so ~\\sqrt[3]{-125}=-5~."]);
ask("The return value","Evaluate ~\\sqrt{(-14)^2}~.","s8UndoPower",[-14,2,0],14,
  "Start inside the root.","The square of −14 is 196.","The square root symbol selects the non-negative result, 14.");
ask("A cube and its root","Find ~(-6)^3~, then take the cube root of the result. Give both answers in order.","s8UndoPower",[-6,3,0],[-216,-6],
  "There are three negative factors.","Multiply 36 by −6 to get −216.","The cube root returns the signed input, −6.","ordered");
ask("Which inputs?","Which integers have a square of 121? Give the complete set.","s8UndoPower",[11,2,0],[-11,11],
  "Test an input and its opposite.","Eleven times eleven is 121.","The product of two negative elevens is also 121. The inputs are −11 and 11.");
ask("Two opposite cubes","Give the cube roots of 343 and −343, in order.","s8UndoPower",[7,3,0],[7,-7],
  "A cube has the sign of its base.","Seven cubed gives 343.","Three factors of −7 give −343, so the second root is −7.","ordered");
ask("Reverse just one sign","Give the values of ~(-4)^3~ and ~-4^3~, in order.","s8UndoPower",[-4,3,0],[-64,-64],
  "The minus sign is inside the first power and outside the second.","The negative base appears three times, giving −64.","Negating the positive cube of four also gives −64.","ordered");
ask("Try the same comparison","Give ~(-4)^2~ and ~-4^2~ in order.","s8UndoPower",[-4,2,0],[16,-16],
  "Locate the base of the square.","The first number is the product of two negative fours.","The second is the negative of sixteen. The answers are 16 and −16.","ordered");
ask("One number, two powers","Give the square root and the cube root of 64, in that order.","s8UndoPower",[8,2,0],[8,4],
  "Try two equal factors and then three equal factors.","Eight squared is 64.","Four cubed is also 64, so the two roots are eight and four.","ordered");
ask("The unit boundary","Calculate ~\\sqrt{1}~ and ~\\sqrt[3]{-1}~.","s8UndoPower",[-1,3,0],[1,-1],
  "Check by raising to the appropriate power.","The non-negative square root of one is one.","Negative one multiplied by itself three times is −1.","ordered");
ask("At zero","How many different real solutions do ~x^2=0~ and ~x^3=0~ have? Give the counts in order.","s8UndoPower",[0,2,0],[1,1],
  "Is the opposite of zero a different number?","Only zero can produce zero under either operation.","Each equation has one solution.","ordered");
const cubes=[-3,5,-9,12];
for(const a of cubes){
  ask("From "+a+" to its cube","Give the cube of "+a+" and then the cube root of the opposite of that cube.",
    "s8UndoPower",[a,3,0],[a**3,-a],"Reverse the sign after calculating the cube.",
    "The square is "+a*a+". One more multiplication by "+a+" gives "+a**3+".",
    "The opposite is "+(-(a**3))+". Its cube root is "+(-a)+".","ordered");
}

section("Equations need all the answers",reader,10,[14,16,17,19,22,25],"Decide when two, one or no real inputs are possible. Test solutions by substitution.",
  ["Look for all the inputs","Every real square is zero or positive. So ~x^2=-9~ has no real solution, ~x^2=0~ has one and ~x^2=9~ has two. A cube equation such as ~x^3=-27~ has exactly one solution, −3."]);
for(const n of [8,15,22]){
  ask("Solve a square equation for "+n*n,"Give all real solutions of ~x^2="+n*n+"~.","s8UndoPower",[n,2,0],[-n,n],
    "Test the opposite of the positive root as well.","The square root of "+n*n+" is "+n+".",
    "Substitution of both "+n+" and "+(-n)+" gives "+n*n+". These are the two solutions.");
}
ask("No negative square","Give the number of real solutions of ~x^2=-25~ and ~x^2=25~ in order.","s8UndoPower",[-5,2,0],[0,2],
  "Every square of a real number is non-negative.","No real input gives −25.","The inputs −5 and 5 both give 25. The counts are zero and two.","ordered");
ask("From the smaller root","Give the smaller solution of ~y^2=324~ followed by the value of ~\\sqrt{324}~.","s8UndoPower",[-18,2,0],[-18,18],
  "Find eighteen squared.","Eighteen and −18 both square to 324. The smaller is −18.","The root symbol gives 18.","ordered");
const equations=[[-8,5],[6,-10],[-11,-4],[9,2]];
for(const [x,k] of equations){
  ask("Solve for a cube of "+x**3,"Solve ~x^3="+x**3+"~. Give ~x~, then ~x+("+k+")~.",
    "s8UndoPower",[x,3,0],[x,x+k],"Find the signed number whose cube matches the right-hand side.",
    "The unique solution is "+x+" because ~("+x+")^3="+x**3+"~.",
    "Adding "+k+" gives "+(x+k)+".","ordered");
}
ask("How many answers for 729?","Give the number of real solutions of ~p^2=729~, followed by the number of real solutions of ~q^3=729~.","s8UndoPower",[9,3,0],[2,1],
  "The square and cube may come from different inputs.","The square equation has solutions −27 and 27.","Only nine has cube 729, so the counts are two and one.","ordered");
ask("Opposite inputs","For ~a=-10~, evaluate ~\\sqrt{a^2}~ and ~\\sqrt[3]{a^3}~.","s8UndoPower",[-10,2,0],[10,-10],
  "Switch between square and cube in the model.","The square root gives the distance of the input from zero, 10.","The cube root keeps the sign and returns −10.","ordered");
ask("One result, different equations","Find the positive solution of ~a^2=16~ and the solution of ~b^3=-64~. Give ~a~ and ~b~.","s8UndoPower",[-4,3,0],[4,-4],
  "Check which equation restricts the input.","Four is the positive value with square 16.","Only −4 gives a cube of −64.","ordered");
ask("Compare two sizes","For ~m=-12~, find ~m^2~ and then the positive difference between ~m^2~ and ~m^3~.","s8UndoPower",[-12,3,0],[144,1872],
  "The cube lies below zero.","The square is 144 and the cube is −1728.","The gap is ~144-(-1728)=1872~.","ordered");

section("Check the reach of a root",reader,8,[27,29,32,35],"Read the full expression covered by the root bar before applying the next operation.",
  ["Does the extra term go inside?","~\\sqrt{64}+36=44~. Extending the bar gives ~\\sqrt{64+36}=10~. The bar groups terms just like brackets."]);
ask("A sum of two roots","Evaluate ~\\sqrt{196}+\\sqrt[3]{-125}~.","s8UndoPower",[-5,3,0],9,
  "Simplify the two roots separately.","The roots are 14 and −5.","Adding them gives nine.");
ask("Root then power","Calculate ~(\\sqrt{81}-6)^3~ and ~\\sqrt{81}-6^3~ in order.","s8UndoPower",[3,3,0],[27,-207],
  "Only the first cube applies to the whole difference.","The first expression is ~3^3=27~.","The second gives ~9-216=-207~.","ordered");
ask("Either condition","List all distinct real numbers that satisfy ~x^2=49~ or ~x^3=-343~.","s8UndoPower",[-7,3,0],[-7,7],
  "Solve the equations separately, then combine the two lists.","The first equation gives −7 and 7.","The second gives −7, which is already present. List it once.");
ask("Isolate the square","Find the two solutions of ~3x^2=432~, smaller first.","s8UndoPower",[12,2,0],[-12,12],
  "Divide both sides by three.","The equation becomes ~x^2=144~.","Both −12 and 12 work.","ordered");
ask("Remove an added term","Solve ~x^2+19=119~. Give all real solutions.","s8UndoPower",[10,2,0],[-10,10],
  "Subtract nineteen first.","This gives ~x^2=100~.","The two solutions are −10 and 10.");
ask("Move the bar","Evaluate ~\\sqrt{25}+119~ and ~\\sqrt{25+119}~ in order.","s8UndoPower",[12,2,0],[124,12],
  "Read what is under each bar.","The first expression is five plus 119, giving 124.","The second is the square root of 144, which is 12.","ordered");
ask("A root within a root","Give ~\\sqrt{\\sqrt[3]{729}}~ and ~\\sqrt[3]{\\sqrt{729}}~.","s8UndoPower",[9,3,0],[3,3],
  "Start with the shorter inner bar.","The cube root of 729 is nine, and its square root is three.","The square root of 729 is 27. The cube root of 27 is also three.","ordered");
ask("A missing sign","A number has square 225 and a negative cube. What is the number?","s8UndoPower",[-15,3,0],-15,
  "Use the cube to choose a sign.","The square condition allows 15 and −15.","Only −15 has a negative cube.");
ask("A useful factor pair","Write 400 as ~16\\times25~. Give ~\\sqrt{16}\\times\\sqrt{25}~ followed by ~\\sqrt{16\\times25}~.","powers",[4,0,2,2],[20,20],
  "Use the exact factors under the roots.","The two roots multiply to ~4\\times5=20~.","The positive square root of 400 is also 20.","ordered");

section("Why one less than a square?",reader,11,[36,38,41,44,46,47],"Use a rearrangement of tiles to justify a pattern for neighbouring whole numbers.",
  ["One tile short","Remove one corner tile from a square of side 6. A strip of five tiles can move to make a rectangle of sides 5 and 7. So ~6^2-1=5\\times7~. Test other sizes, then explain why the strip always fits."]);
ask("Next square","A square of side 8 tiles gains one row and one column to make a square of side 9. How many extra tiles does it need?","tiles",[8],17,
  "Avoid counting the new corner twice.","The old square uses 64 tiles. The new one uses 81.","Their difference is seventeen tiles.");
for(const n of [5,8,11]){
  ask("Compare neighbours of "+n,"Calculate ~"+(n-1)+"\\times"+(n+1)+"~ and ~"+n+"^2~ in order. Look for a pattern.",
    "s8Neighbours",[n,0,0],[(n-1)*(n+1),n*n],"The two factors are equally far from the middle number.",
    "The rectangle holds "+(n*n-1)+" tiles.","The square holds "+n*n+" tiles. Moving the strip leaves one corner empty.","ordered");
}
ask("Predict a difference","For a whole number ~n>1~, what is the positive difference between ~n^2~ and ~(n-1)(n+1)~?","s8Neighbours",[9,0,0],1,
  "Move the short strip from the side of the square to the bottom.","All tiles except a single corner form the rectangle.","The square therefore has one more tile.");
ask("Use a larger square","Given ~30^2=900~, calculate ~29\\times31~.","s8Neighbours",[10,1,1],899,
  "Use the model at a smaller size to justify the same rule.","The factors are the neighbours of 30.","The product is ~900-1=899~.");
ask("Find a missing neighbour","Two positive integers differ by two and have product 195. What number lies exactly between them?","s8Neighbours",[14,1,0],14,
  "Restore the missing corner tile.","The square number is ~195+1=196~.","The middle number is its positive square root, 14.");
ask("A gap in the rule","Which pair has a product exactly one below the square of 20?","s8Neighbours",[10,0,0],"19 and 21",
  "The pair must be one step either side of 20 among these options.","The neighbours multiply to 399.","The other products are 396 and 380.",["18 and 22","19 and 21","19 and 20"]);
ask("Reverse the tiling","A near-square rectangle contains 120 unit tiles. Its two whole-number side lengths differ by two. Give the lengths in increasing order.","s8Neighbours",[11,1,0],[10,12],
  "Find the next square after 120.","The missing corner would make 121 tiles, a square of side eleven.","The sides are ten and twelve.","ordered");
ask("All possible middle numbers","List all positive whole numbers ~n>1~ with ~20<(n-1)(n+1)<50~.","s8Neighbours",[6,1,0],[5,6,7],
  "Add one to both bounds and to the product.","The required squares satisfy ~21<n^2<51~.","Only 25, 36 and 49 fit. The middle numbers are 5, 6 and 7.");
ask("Convince a classmate","Which statement justifies the pattern for every whole side length greater than one?","s8Neighbours",[7,1,1],"The strip always has the same length as the shorter side",
  "An example alone cannot prove a general pattern.","The shortened edge has exactly one fewer tile than the side of the square.","The remaining block is that many tiles wide. The strip fits across it to make a new row.",["A diagram works for side seven","The strip always has the same length as the shorter side","All products of odd numbers end in nine"]);
ask("Two steps away","The middle number is ten. What is ~10^2-8\\times12~?","s8Neighbours",[10,1,1],4,
  "The model uses a gap of one on either side. Here the gap is two.","The product is 96.","The difference is four. The one-tile conclusion needs neighbours one step away.");

section("Test an identity",reader,8,[48,49,51,52],"Check a proposed equality with a negative input, zero and a positive input. Use a counterexample when it fails.",
  ["Testing an absolute value","The distance of −8 from zero is eight. So ~\\sqrt{(-8)^2}=8~. For a real number ~a~, the notation ~|a|~ means its distance from zero. This gives the rule ~\\sqrt{a^2}=|a|~."]);
ask("Test at a negative input","Put ~t=-13~. Give ~\\sqrt{t^2}~ and ~t~ in order. Does the equality hold? Enter only the two numbers.","s8UndoPower",[-13,2,0],[13,-13],
  "The root symbol always gives a non-negative square root.","The square is 169 and its square root is 13.","The original value is −13. A single negative example disproves the claim that this works for every real input.","ordered");
ask("Repair the rule","For which real inputs does ~\\sqrt{x^2}=x~ hold?","s8UndoPower",[-6,2,0],"Zero and every positive number",
  "Test a negative value, zero and its positive opposite.","The left side is the distance from zero.","That distance equals the original number precisely for non-negative inputs.",["Every negative number","Positive numbers only","Zero and every positive number"]);
ask("A cube check","For ~a=-7~, give ~\\sqrt[3]{a^3}~ followed by ~(\\sqrt[3]{-343})^3~.","s8UndoPower",[-7,3,0],[-7,-343],
  "Begin with the innermost operation.","Cubing −7 and undoing it gives −7.","Taking the cube root of −343 and cubing it returns −343.","ordered");
ask("Break a sum rule","Which pair of positive numbers supplies a counterexample to ~\\sqrt{a+b}=\\sqrt a+\\sqrt b~ using only whole-number roots?","s8UndoPower",[5,2,0],"9 and 16",
  "Check whether each number and its sum with the other number are squares.","Nine and sixteen are squares. Their sum is 25.","The left side is five and the right side is seven. The other sums are not squares.",["4 and 9","9 and 16","1 and 4"]);
ask("Always true?","Which statement holds for every integer ~x~?","s8UndoPower",[-9,3,0],"The cube root of its cube is x",
  "Try both signs and zero.","A cube retains the sign and uniquely identifies its input.","Undoing a cube always recovers that input. A square loses the sign.",["Its cube is always positive","The square root of its square is x","The cube root of its cube is x"]);

section("Sort by the value",families,9,[53,55,56,58,61],"Classify by the result of a calculation. Here natural numbers are the positive counting numbers 1, 2, 3 and so on.",
  ["One value, several sets","~18/6=3~ is natural, an integer and rational. ~-18/6=-3~ is an integer and rational. ~-17/6~ is rational but not an integer. Every integer can be written with denominator one."]);
ask("Positive counting numbers","Using natural numbers starting at one, list the natural values among ~-2,0,\\sqrt{25},\\sqrt[3]{27},7/2~.","s8NumberSets",[7,2,0],[3,5],
  "Evaluate the two roots first.","The square root gives five and the cube root gives three.","The other values are negative, zero or fractional. The natural values are three and five.");
ask("Integers in disguise","List the distinct integer values among ~-20/4,9/2,0,\\sqrt[3]{-8},13/5~.","s8NumberSets",[-20,4,0],[-5,-2,0],
  "Check whether each division is exact.","The first fraction is −5 and the cube root is −2.","Zero is an integer too. Neither remaining fraction is a whole number.");
ask("Count each set","Consider ~-4,0,2,5,7/3~. Give the number of natural values starting at one, then the number of integers and then the number of rational values.","s8NumberSets",[0,3,0],[2,4,5],
  "The sets overlap, so count independently.","Only two and five are natural. The first four values are integers.","All five are rational, including the four integers.","ordered");
ask("Reduce before sorting","What is the smallest of these sets that contains ~-42/7~?","s8NumberSets",[-42,7,0],"Integers",
  "Divide before choosing.","The quotient is −6, which is not a positive counting number.","The integers include −6 and form a smaller set than the rational numbers.",["Natural numbers","Integers","Rational numbers"]);
ask("A terminating decimal","Choose the smallest listed set containing 0.35.","s8NumberSets",[7,20,0],"Rational numbers",
  "Write 0.35 as a fraction.","It equals ~35/100=7/20~.","This fraction is rational and lies strictly between zero and one, so it is not an integer.",["Integers","Rational numbers","Natural numbers"]);
ask("Try a negative denominator","Which is the smallest listed set containing ~(-18)/(-6)~?","s8NumberSets",[18,6,0],"Natural numbers",
  "Move both signs before testing the division.","The quotient is positive three.","Three belongs to the natural numbers and so is also an integer and rational.",["Rational numbers","Integers","Natural numbers"]);
ask("Locate zero","In this lesson the natural numbers start at one. Which statement describes zero?","s8NumberSets",[0,5,0],"It is an integer and is rational",
  "Try writing zero as a fraction.","Zero is on the integer number line and equals ~0/5~.","It is an integer and rational. The stated convention excludes it from the natural numbers.",["It is a positive counting number","It cannot be written as a fraction","It is an integer and is rational"]);
ask("Reject the converse","Choose a rational number which is not an integer.","s8NumberSets",[11,4,0],"11/4",
  "Look for division with a non-zero remainder.","The other choices simplify to −3 and zero.","Eleven divided by four is between two and three and so is a suitable example.",["−9/3","0/7","11/4"]);
ask("A convincing explanation","Why is every integer rational?","s8NumberSets",[-8,1,0],"An integer divided by one has the same value",
  "A rational number is a quotient of integers with non-zero denominator.","Choose denominator one and use the given integer as numerator.","This works for negative integers and zero as well as positive integers.",["All integers are positive","An integer divided by one has the same value","A few integers can be written as fractions"]);

section("Exit · what comes back?",reader,5,[62,63,64],"Distinguish a root calculation from solving an equation and use a pattern beyond the diagram.");
ask("Exit · a root and a solution","Give ~\\sqrt{361}~ and the smaller solution of ~x^2=361~.","s8UndoPower",[-19,2,0],[19,-19],
  "Check nineteen squared.","The principal square root is 19.","The two solutions are −19 and 19, so the smaller is −19.","ordered");
ask("Exit · preserve the sign","Evaluate ~\\sqrt[3]{-1000}+\\sqrt{49}~.","s8UndoPower",[-10,3,0],-3,
  "Only the cube root here is negative.","The two terms are −10 and 7.","Their sum is −3.");
ask("Exit · predict the product","Use a nearby square to calculate ~39\\times41~.","s8Neighbours",[12,0,0],1599,
  "Find the middle number.","Forty squared is 1600.","The neighbours make one less than this, giving 1599.");

export const rootsAndSetsDeck=assemble(lowerLessons[90],groups,cards,{model:"s8UndoPower",seed:[-6,2,0]},{
  hook:"A machine squares its input and shows 36. Can you say what went in? What changes if it cubes its input instead?",
  objective:"Distinguish roots from solutions, investigate a square pattern and classify natural numbers, integers and rational numbers.",
  success:"I can test both signs, use a counterexample to correct a rule and explain why a whole family of numbers belongs to a larger set.",
  codes:"8Ni.06 · 8Ni.07 · 8Ni.01 · 8Ni.03 · 8Ni.04 · TWM.06 · TWM.01 · TWM.04",
  homework:"Build a table of integers from −5 to 5 with columns for square, square root of the square, cube and cube root of the cube. Explain which operations preserve the input. Give a rational non-integer and its square.",
  examples,notes:[
    ["Square root","The square root symbol gives the non-negative root. For a positive number the square equation has two opposite real solutions."],
    ["Cube root","Every real number has one real cube root, with the sign preserved."],
    ["Scope","Evaluate everything under a root bar before taking that root."],
    ["Neighbours","For an integer above one, the product of its two immediate neighbours is one less than its square."],
    ["Rational numbers","An integer divided by a non-zero integer is rational. Positive counting numbers belong to the integers, and every integer is rational."]
  ]
});
