import {additionalLessons} from "./public-additional-lessons";
import type {AmBinomialModel} from "./public-am-binomial-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmBinomialModel>();
const pascal="amPascalBuild",pick="amPickFactors",track="amPowerTrack",sign="amSignRows",two="amTwoLetters",test="amValueTest";
const start=(...v:number[])=>[...v,0];

section("Build the next row",undefined,9,[1,2,4],
  "A binomial is a sum of two terms. Multiplying ~a+b~ by itself gives ~a^2+2ab+b^2~. In Pascal’s triangle the single 1 at the top is row zero. Row n supplies the coefficients of ~(a+b)^n~. Both edges are 1. Each inside entry is the sum of the two entries just above it. Count columns from zero on the left.",
  ["From the square to the cube","Multiply ~a^2+2ab+b^2~ by ~a+b~. The contributions to ~a^2b~ are ~a^2b~ and ~2a^2b~. The same addition gives three copies of ~ab^2~. The result is ~a^3+3a^2b+3ab^2+b^3~, with coefficients 1, 3, 3, 1."]);
ask("Explain the middle of a square","In ~(a+b)(a+b)~, how many products give ~ab~ after like terms are collected?",pascal,start(2,1),2,
  "Choose a letter from the first bracket, then a letter from the second.","One route is ~a\\times b~. The other is ~b\\times a~. Both give ~ab~.",
  "There are two routes, so the square has middle term ~2ab~. The middle entry in row two is ~1+1=2~.");
ask("Fill the next line","Row three of Pascal’s triangle is 1, 3, 3, 1. Enter the three inside entries of row four, from left to right.",pascal,start(4,2),[4,6,4],
  "Add adjacent entries in the given row.","The left inside entry is ~1+3=4~. In the centre, ~3+3=6~. The right inside entry is ~3+1=4~.",
  "Restore the two outside ones to get 1, 4, 6, 4, 1. These five coefficients belong to a fourth power.","ordered");
ask("Fix a shifted row","A learner uses the coefficients 1, 4, 6, 4, 1 for ~(a+b)^5~. Which row should replace them?",pascal,start(5,2),"1, 5, 10, 10, 5, 1",
  "A fifth power needs the powers of b from zero to five inclusive.","The proposed row has only five entries. Form the next inside entries by adding adjacent values, obtaining 5, 10, 10 and 5.",
  "The required row is 1, 5, 10, 10, 5, 1. It has six entries and is symmetric.",
  ["1, 4, 6, 4, 1","1, 5, 9, 9, 5, 1","1, 5, 10, 10, 5, 1","1, 6, 15, 20, 15, 6, 1"]);
ask("Trace two parents","Find the value in row seven, column three. Enter its two parents from row six, left to right, then their sum.",pascal,start(7,3),[15,20,35],
  "Above column three are columns two and three of the previous row.","Row six is 1, 6, 15, 20, 15, 6, 1. Columns two and three contain 15 and 20.",
  "They add to ~15+20=35~. The top row and its first column both have index zero.","ordered");
ask("Test the edges","For row eight, enter the first entry, the central entry and the last entry.",pascal,start(8,4),[1,70,1],
  "Look at the two middle entries of row seven.","Their sum is ~35+35=70~. At either edge there is only one parent in the triangle.",
  "The edge entries stay 1. The requested values are 1, 70, 1.","ordered");

section("Count the choices in the brackets",undefined,9,[6,7,10],
  "To expand ~(a+b)^n~ for a positive integer n, choose one letter from each of the n brackets. If r choices are b, the remaining ~n-r~ choices are a. There are ~{}^nC_r~ ways to choose the positions of the b letters. The binomial theorem adds ~{}^nC_r a^{n-r}b^r~ for ~r=0,1,\\ldots,n~. The notation ~\\binom nr~ means the same as ~{}^nC_r~.",
  ["Two b choices in four brackets","The pairs of bracket numbers are (1, 2), (1, 3), (1, 4), (2, 3), (2, 4) and (3, 4). Each gives ~a^2b^2~, so the combined term is ~6a^2b^2~. Reversing the order in which we name a pair creates no new pattern."]);
ask("Read a pattern","In a product of five copies of ~a+b~, the choices from left to right are b, a, a, b, a. Enter the powers of a and b, then the number of patterns giving the same product.",pick,start(5,2,7),[3,2,10],
  "Count the b letters. The product does not record which brackets supplied them.","Three a choices and two b choices give ~a^3b^2~. The two b positions can be any two of five.",
  "The number of patterns is ~{}^5C_2=10~. Together they contribute ~10a^3b^2~.","ordered");
ask("Recognise like terms","Select every pattern giving the product ~a^2b^3~ when expanding five brackets. Each letter records one choice.",pick,start(5,3,1),"babba|abbab",
  "Check the number of each letter, irrespective of position.","Both babba and abbab use two a letters and three b letters. Reordering the factors gives ~a^2b^3~ in each case.",
  "The pattern aabba has three a letters. The pattern bbbab has only one. Neither has the required powers.",
  ["babba","aabba","bbbab","abbab"]);
ask("Choose positions once","In ~(a+b)^6~, how many products contribute to ~a^2b^4~ before collecting terms?",pick,start(6,4,2),15,
  "Choose the four positions for b or the two positions for a.","Four positions from six give ~{}^6C_4={}^6C_2=15~.",
  "The other two positions are then forced. Multiplying by a further choice for them would count the same pattern again.");
ask("Explain the outside terms","In ~(a+b)^6~, enter the number of patterns giving ~a^6~, then the number giving ~b^6~.",pick,start(6,0,0),[1,1],
  "Can any bracket contribute b to the first product?","To produce ~a^6~ every bracket must supply a. This is the unique pattern with zero b choices.",
  "For ~b^6~ every bracket supplies b. Thus ~{}^6C_0={}^6C_6=1~.","ordered");
ask("Replace the triangle with a calculation","For ~(a+b)^6~, enter the numerical coefficients of the three terms in the order ~a^5b~, ~a^4b^2~, ~a^3b^3~. Use combinations.",pick,start(6,3,0),[6,15,20],
  "The b exponents give the numbers of bracket positions to select.","The first two counts are ~{}^6C_1=6~ and ~{}^6C_2=6\\times5/2=15~.",
  "The third is ~{}^6C_3=6\\times5\\times4/6=20~. The same method works for larger powers without drawing every row.","ordered");

section("Raise the whole term",undefined,11,[11,12,14,15],
  "Write terms in ascending powers of x when expanding ~(a+bx)^n~. The constant comes first. In column r, the power of the first term falls to ~n-r~, while the second term contributes ~(bx)^r=b^rx^r~. Multiply the Pascal number by both numerical powers. In the models, the two magnitudes are the sizes of the numbers before applying their signs.",
  ["A non-unit multiplier","For ~(2+3x)^3~ use the row 1, 3, 3, 1. The constant is ~2^3=8~. The next coefficients are ~3\\times2^2\\times3=36~ and ~3\\times2\\times3^2=54~. The last is ~3^3=27~. The expansion is ~8+36x+54x^2+27x^3~."]);
ask("Power the multiplier too","Expand ~(1+2x)^2~. Enter the coefficients of ~1,x,x^2~ in that order.",track,start(2,1,2,0,2),[1,4,4],
  "The square of the second term is the product of two whole copies of that term.","The constant is 1 and the cross term is ~2\\times1\\times2x=4x~.",
  "The final term is ~(2x)^2=4x^2~. The expansion is ~1+4x+4x^2~.","ordered");
ask("Expand a cube in order","Expand ~(3+x)^3~. Enter the four coefficients starting with the constant.",track,start(3,3,1,0,1),[27,27,9,1],
  "Pair the Pascal row 1, 3, 3, 1 with decreasing powers of 3.","The first two terms are ~3^3=27~ and ~3\\times3^2x=27x~.",
  "The last two are ~3\\times3x^2=9x^2~ and ~x^3~. Hence ~27+27x+9x^2+x^3~.","ordered");
ask("Find a missing square","A learner writes ~(2+3x)^2=4+12x+3x^2~. Enter the corrected coefficient of ~x^2~ and the value of the corrected expansion at ~x=1~.",track,start(2,2,3,0,2),[9,25],
  "The last term comes from taking the second term in both brackets.","The last product is ~3x\\times3x=9x^2~. The corrected expansion is ~4+12x+9x^2~.",
  "At ~x=1~ this gives ~4+12+9=25~. The original bracket gives ~5^2=25~ as well.","ordered");
ask("Track a fourth power","For ~(2+x)^4~, enter the coefficients of ~x,x^2,x^3~ in order.",track,start(4,2,1,0,2),[32,24,8],
  "Take the inside entries of row four. Decrease the exponent of 2 at each step.","The three products are ~4\\times2^3=32~, ~6\\times2^2=24~ and ~4\\times2=8~.",
  "Including the outside terms gives ~16+32x+24x^2+8x^3+x^4~.","ordered");
ask("Multiply three factors","In the expansion of ~(2+3x)^4~, consider the term in ~x^2~. Enter the Pascal number, the numerical factor from the first term, the numerical factor from the second term and their product.",track,start(4,2,3,0,2),[6,4,9,216],
  "Choose two brackets for the second term. Use the first term in the remaining two.","The Pascal number is ~{}^4C_2=6~. The powered factors are ~2^2=4~ and ~3^2=9~.",
  "The coefficient is ~6\\times4\\times9=216~. The whole term is ~216x^2~.","ordered");

section("Predict the signs",undefined,10,[16,17,18,20],
  "Keep a negative term in brackets when raising it to a power. In ~(a-bx)^n~ with positive a and b, odd powers of x have negative coefficients and even powers have positive ones. With a negative first term, track the exponent ~n-r~ instead. If both terms change sign the whole expansion is multiplied by ~(-1)^n~.",
  ["A negative second term","For ~(2-x)^3~ the four products are ~8~, ~3\\times4(-x)~, ~3\\times2(-x)^2~ and ~(-x)^3~. The signs are positive, negative, positive, negative. Simplification gives ~8-12x+6x^2-x^3~."]);
ask("Keep the minus inside","Expand ~(1-3x)^2~. Enter the coefficients in ascending powers of x.",sign,start(2,1,3,1),[1,-6,9],
  "Check the sign of the square separately from the sign of the cross term.","Twice the product of 1 and ~-3x~ gives ~-6x~. Squaring the second term gives ~9x^2~.",
  "The expansion is ~1-6x+9x^2~. At ~x=1~ it gives 4, as does ~(-2)^2~.","ordered");
ask("Alternate through a cube","Expand ~(1-2x)^3~. Enter all four coefficients, constant first.",sign,start(3,1,2,1),[1,-6,12,-8],
  "Pair the entries 1, 3, 3, 1 with successive powers of negative two.","The coefficient of x is ~3(-2)=-6~. For ~x^2~ the coefficient is ~3(-2)^2=12~.",
  "The last coefficient is ~(-2)^3=-8~. Thus the expansion is ~1-6x+12x^2-8x^3~.","ordered");
ask("Move the negative sign","Which expansion equals ~(-2+x)^3~?",sign,start(3,2,1,2),"~-8+12x-6x^2+x^3~",
  "The exponent on negative two decreases from three to zero.","The constant is ~(-2)^3=-8~. The linear term is ~3(-2)^2x=12x~. The next term is ~3(-2)x^2=-6x^2~.",
  "The last term is ~x^3~. Hence ~-8+12x-6x^2+x^3~. Setting ~x=2~ checks that the expression vanishes.",
  ["~8-12x+6x^2-x^3~","~-8-12x-6x^2-x^3~","~-8+12x-6x^2+x^3~","~-8+6x-12x^2+x^3~"]);
ask("Change both signs","For which powers n in the list do ~(-1-2x)^n~ and ~(1+2x)^n~ have identical expansions for all x? Select every correct power.",sign,start(4,1,2,3),"2|4|6",
  "Factor out one minus sign from the whole bracket before raising it to the power.","Since ~-1-2x=-(1+2x)~, the multiplier of the expansion is ~(-1)^n~.",
  "The multiplier is 1 for 2, 4 and 6. It is negative for 3 and 5. In those cases even the constant term changes sign.",
  ["2","3","4","5","6"]);
ask("Repair two signs","A proposed expansion of ~(1-2x)^4~ is ~1+8x+24x^2+32x^3+16x^4~. Enter the two corrected coefficients in ascending order of their powers.",sign,start(4,1,2,1),[-8,-32],
  "Only the odd powers of the second term change sign.","The linear coefficient is ~4(-2)=-8~ and the cubic coefficient is ~4(-2)^3=-32~.",
  "The expansion is ~1-8x+24x^2-32x^3+16x^4~. At ~x=1~ its value is 1, matching ~(-1)^4~.","ordered");

section("Keep two variables in balance",undefined,10,[21,23,25],
  "In ~(ax+by)^n~, each bracket supplies either x or y together with its multiplier. In every resulting term the exponents of x and y sum to n. Write terms in descending powers of x, starting with ~a^nx^n~ and ending with ~b^ny^n~. Keep all signs attached to their multipliers.",
  ["A cube in x and y","In ~(2x+y)^3~, choose y from zero, one, two or three brackets. The terms are ~8x^3~, ~3(2x)^2y~, ~3(2x)y^2~ and ~y^3~. The result is ~8x^3+12x^2y+6xy^2+y^3~. Each term has total degree three."]);
ask("Balance the exponents","One product in the expansion of ~(x+y)^6~ uses y from four brackets. Enter its power of x, its power of y and the number of ways to obtain this product.",two,start(6,1,1,0,4),[2,4,15],
  "Every bracket must contribute exactly one letter.","The two remaining brackets supply x. The product is ~x^2y^4~, with total degree ~2+4=6~.",
  "Choose the four y positions in ~{}^6C_4=15~ ways. Their combined term is ~15x^2y^4~.","ordered");
ask("Detect an impossible power","Select every term that appears in the expansion of ~(x+y)^5~.",two,start(5,1,1,0,2),"~5x^4y~|~10x^2y^3~",
  "First check the total degree. Then check the matching entry of row five.","Both ~5x^4y~ and ~10x^2y^3~ have total degree five and the correct coefficients for columns one and three.",
  "The degree of ~10x^3y^3~ is six. The term in ~xy^4~ has coefficient 5, so ~4xy^4~ is incorrect.",
  ["~5x^4y~","~10x^3y^3~","~4xy^4~","~10x^2y^3~"]);
ask("Expand with unlike multipliers","Expand ~(2x-3y)^3~. Enter the coefficients of ~x^3,x^2y,xy^2,y^3~ in that order.",two,start(3,2,3,1,1),[8,-36,54,-27],
  "The powers of 2 decrease while the powers of negative three increase.","The outside terms are ~8x^3~ and ~-27y^3~. The inside numerical factors are ~3\\times2^2(-3)=-36~ and ~3\\times2(-3)^2=54~.",
  "The expansion is ~8x^3-36x^2y+54xy^2-27y^3~. At ~x=y=1~ the value is ~-1~.","ordered");
ask("Simplify a middle term","Find the full term containing ~x^2y^2~ in ~(3x-2y)^4~. Enter its numerical coefficient.",two,start(4,3,2,1,2),216,
  "Both multipliers are squared. Include the number of choices of two y positions.","There are ~{}^4C_2=6~ patterns. Each contributes ~(3x)^2(-2y)^2=36x^2y^2~.",
  "The full term is ~6\\times36x^2y^2=216x^2y^2~. Its coefficient is 216.");
ask("Keep both outside terms","Expand ~(x-2y)^4~. Enter the five coefficients in descending powers of x.",two,start(4,1,2,1,3),[1,-8,24,-32,16],
  "Use row four and raise negative two to the y exponent.","Multiply 1, 4, 6, 4, 1 respectively by 1, ~-2~, 4, ~-8~, 16. This gives 1, ~-8~, 24, ~-32~, 16.",
  "The result is ~x^4-8x^3y+24x^2y^2-32xy^3+16y^4~. Each pair of exponents sums to four.","ordered");

section("Verify by substitution",undefined,5,[26],
  "A correct identity gives equal values for every substitution. A single mismatch proves that something is wrong. A match at one input may hide a mistake. Zero checks the constant, one checks the sum of the coefficients and negative one tests their alternating sum.",
  ["Why zero can mislead","The proposed expansion ~4-4x+x^2~ for ~(2+x)^2~ gives 4 at zero, which agrees. At one it gives ~4-4+1=1~ while the bracket gives 9. The linear sign must be positive. Multiplication confirms ~4+4x+x^2~."]);
ask("Expose a hidden error","A learner writes ~(1-2x)^3=1+6x+12x^2-8x^3~. Which test inputs from the list reveal the error? Select all that apply.",test,start(3,1,2,1,0,1),"~-1~|~1~|~2~",
  "Compare the proposed linear coefficient with the correct one.","The correct linear term is ~-6x~, so the proposed expression differs from the true value by ~12x~.",
  "Only zero hides the error. Substituting ~-1~, 1 or 2 gives a nonzero difference in each case.",
  ["~-1~","~0~","~1~","~2~"]);
ask("Check the sum without collecting","In ~(3-2x)^5~, enter the sum of all coefficients, then the value of the expansion at ~x=-1~.",test,start(5,3,2,1,1,0),[1,3125],
  "Use one for the sum of the coefficients. Keep brackets around the negative input.","At one the bracket gives ~(3-2)^5=1~. All powers of one are one, so this is the coefficient sum.",
  "At negative one it gives ~(3-2(-1))^5=5^5=3125~. The signs of the odd powers of x have reversed.","ordered");

section("Exit check",undefined,6,[28,29,30],
  "Choose a Pascal row, track both powers and keep each sign attached to its term. Verify the result at an input that tests the terms you are unsure about.",
  ["Check a fourth power","Row four gives ~(1-x)^4=1-4x+6x^2-4x^3+x^4~. At ~x=1~ the terms give ~1-4+6-4+1=0~. At ~x=-1~ all five terms are positive and sum to ~16=2^4~."]);
ask("Exit · build a row","In ~(a+b)^8~, how many terms remain after collecting like terms, and what is the coefficient of ~a^5b^3~? Give the answers in order.",pascal,start(8,3),[9,56],
  "Count from exponent zero to eight. Choose three positions for b.","There are nine powers of b, including zero. For ~a^5b^3~ choose three of the eight brackets.",
  "The coefficient is ~{}^8C_3=8\\times7\\times6/6=56~. This agrees with column three of row eight.","ordered");
ask("Exit · expand a signed cube","Expand ~(3x-y)^3~. Enter the four coefficients in descending powers of x.",two,start(3,3,1,1,1),[27,-27,9,-1],
  "Keep the minus sign with y throughout the expansion.","The outside terms are ~27x^3~ and ~-y^3~. The middle coefficients are ~3\\times9(-1)=-27~ and ~3\\times3(-1)^2=9~.",
  "The expansion is ~27x^3-27x^2y+9xy^2-y^3~. At ~x=y=1~ it gives 8, matching ~2^3~.","ordered");
ask("Exit · test and repair","Someone proposes ~16+32x+24x^2-8x^3+x^4~ for ~(2-x)^4~. Enter the bracket value at ~x=1~, the proposed value there and the corrected linear coefficient.",test,start(4,2,1,1,1,1),[1,65,-32],
  "Test the two expressions separately. Then use the four possible positions for one negative x.","At ~x=1~ the bracket gives ~1^4=1~. The proposed expression gives ~16+32+24-8+1=65~.",
  "The linear coefficient must be ~4\\times2^3(-1)=-32~. The corrected expansion ~16-32x+24x^2-8x^3+x^4~ gives 1.","ordered");

export const amBinomialDeck=assemble(additionalLessons[41],groups,cards,{model:pascal,seed:start(4,2)},{
  hook:"Why does expanding ~(a+b)^4~ give six copies of ~a^2b^2~?",
  objective:"Build Pascal’s triangle from multiplication, connect its entries to combinations and expand positive integer powers of a binomial.",
  success:"I can track both exponents, raise a whole signed term to a power, simplify the coefficients and test a proposed expansion.",
  codes:"0606 · 12.1 · The binomial theorem",
  homework:"Expand ~(2+3x)^4~ in ascending powers of x and ~(2x-y)^3~ in descending powers of x. Check the first at ~x=-1~ and the second at ~x=y=1~. Finally explain how to find the coefficient of ~a^7b^3~ in ~(a+b)^{10}~ without drawing ten rows.",
  examples,notes:[
    ["Rows","Start Pascal’s triangle at row zero. Each inside entry is the sum of the two above."],
    ["Choices","Choose the positions of b. The term from r such choices is ~{}^nC_r a^{n-r} b^r~."],
    ["Powers","Raise the whole term, including its sign and numerical multiplier."],
    ["Degree","In ~(ax+by)^n~, each term has total degree n."],
    ["Check","One different value disproves an expansion. One matching value is only a check."]
  ]
});
