import {advancedLessons} from "./public-advanced-lessons";
import type {FP1SeriesPatternsModel} from "./public-fp1-summation-patterns-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1SeriesPatternsModel>();
const a="fp1SeriesStride",b="fp1SeriesAdjacent",c="fp1SeriesPairs",d="fp1SeriesTriples",e="fp1SeriesOmit";
const start=(...v:number[])=>[...v,0];

section("Find the base before applying the power",undefined,10,[1,2,4],
  "For bases in arithmetic progression with first base a and step d, the base at position r is ~a+(r-1)d~. With positive integer n, write ~T_n=n(n+1)/2~ for the sum of the first n integers and ~Q_n=n(n+1)(2n+1)/6~ for the sum of their squares.",
  ["A last base of 25","To add ~4^2+7^2+10^2+\\cdots+25^2~, solve ~4+3(n-1)=25~. This gives eight terms. The general term is ~(3r+1)^2=9r^2+6r+1~. Hence the sum is ~9Q_8+6T_8+8=9(204)+6(36)+8=2060~. The last base is 25, but the upper index is eight."]);
ask("Identify the running base","The bases in a sum of squares start at four and increase by three. Find the fourth base and the fourth squared term, in order.",
  a,start(4,0),[13,169],"There are three steps from the first to the fourth base.",
  "The base is ~4+3(3)=13~.",
  "Squaring the whole base gives 169.","ordered");
ask("Count positions","How many terms are in ~4^2+7^2+10^2+\\cdots+16^2~, with bases increasing by three?",
  a,start(5,1),5,"Count the gaps and then include the starting position.",
  "There are ~(16-4)/3=4~ gaps.",
  "The number of terms is one more, giving five.");
ask("Select the summand","The bases in ~4^2+7^2+10^2+\\cdots~ increase by three. Which expression gives the term at position r, starting at one?",
  a,start(6,0),"The square of the quantity three times r plus one","Substitute one and two into the proposed bases.",
  "The required base is ~4+3(r-1)=3r+1~.",
  "The entire base is squared, giving ~(3r+1)^2~.",["Three times r squared plus one","The square of three times r plus four","The square of the quantity three times r plus one","The square of the quantity four times r minus one"]);
ask("Recover the coefficients","To sum ~\\sum_{r=1}^{n}(3r+1)^2~, write the result as ~aQ_n+bT_n+n~, where ~Q_n=\\sum_{r=1}^n r^2~ and ~T_n=\\sum_{r=1}^n r~. Give a and b in order.",
  a,start(4,0),[9,6],"Expand a single square first.",
  "We obtain ~9r^2+6r+1~.",
  "Now sum each part. The two multipliers are nine and six.","ordered");
ask("Check the complete sum","Calculate ~4^2+7^2+10^2+13^2+16^2~ by using the general term ~(3r+1)^2~.",
  a,start(5,0),590,"There are five terms.",
  "The three contributions are ~9(55)~, ~6(15)~ and five.",
  "Their sum is ~495+90+5=590~.");

section("Look between the factors",undefined,10,[6,7,9,10],
  "In ~1\\cdot3+3\\cdot5+5\\cdot7+\\cdots~, each pair of odd factors surrounds an even number. At position r the midpoint is ~2r~. A difference of squares converts the product into a polynomial.",
  ["Sum products of consecutive odd numbers","The general term is ~(2r-1)(2r+1)=4r^2-1~. Through ~11\\cdot13~ the midpoint reaches 12, so ~n=6~. Adding gives ~4Q_6-6=4(91)-6=358~. Subtracting one once per product accounts for all six unit differences."]);
ask("Find the middle number","In the third product of ~1\\cdot3+3\\cdot5+5\\cdot7+\\cdots~, give the midpoint of the factors and then their product.",
  b,start(3,0),[6,35],"Read the third pair of odd numbers.",
  "The factors are five and seven. Their midpoint is six.",
  "Their product is ~6^2-1=35~.","ordered");
ask("Recover an upper limit","A series starts with ~1\\cdot3~ and uses every consecutive odd pair through ~15\\cdot17~. How many products are present?",
  b,start(4,0),8,"Express the final midpoint as twice the position.",
  "The last midpoint is 16.",
  "Since ~2n=16~, the last index and number of products are eight.");
ask("Compare with even squares","A student replaces each of the first five products ~(2r-1)(2r+1)~ by ~(2r)^2~. How much larger is the replacement total?",
  b,start(5,1),5,"Compare the two expressions at a single index.",
  "The product is ~4r^2-1~, so replacing it adds one.",
  "Five replacements increase the total by five.");
ask("Sum the first four pairs","Calculate ~1\\cdot3+3\\cdot5+5\\cdot7+7\\cdot9~ using the midpoint squares.",
  b,start(4,0),116,"The four midpoints are the first four positive even numbers.",
  "The sum of their squares is ~4(1+4+9+16)=120~.",
  "Subtract four unit differences, giving 116.");
ask("Work with a larger gap","In ~1\\cdot5+3\\cdot7+5\\cdot9+\\cdots~, each pair surrounds its midpoint m at a distance of two. Find c so that the product equals ~m^2-c~.",
  b,start(6,0),4,"Write the factors as equal shifts from m.",
  "The product is ~(m-2)(m+2)=m^2-2^2~.",
  "Thus ~c=4~.");

section("Pair alternating cubes",undefined,11,[11,12,14,15],
  "In ~-1^3+2^3-3^3+4^3-\\cdots+(2n)^3~, there are n complete pairs. Use r to count pairs. The rth pair contributes ~(2r)^3-(2r-1)^3=12r^2-6r+1~. A negative term left at the end must be treated separately.",
  ["Reduce the degree by pairing","Summing n pairs gives ~12Q_n-6T_n+n~. Substitute to obtain ~2n(n+1)(2n+1)-3n(n+1)+n=n^2(4n+3)~. For three pairs the formula gives ~9(15)=135~. Directly the three pairs total ~7+37+91=135~."]);
ask("Locate a pair","In ~-1^3+2^3-3^3+4^3-\\cdots~, find the signed total of the second pair.",
  c,start(2,0),37,"The even base in pair two is four.",
  "Combine ~-3^3+4^3=-27+64~.",
  "The pair contributes 37.");
ask("Explain the cancellation","After expanding ~(2r)^3-(2r-1)^3~, what is the highest power of r left in the simplified polynomial?",
  c,start(3,0),2,"Check the coefficients of the two cubic terms.",
  "The second cube expands to ~8r^3-12r^2+6r-1~.",
  "The cubic terms cancel and the leading term is ~12r^2~, of degree two.");
ask("Count complete pairs","The alternating cube sum starts with ~-1^3+2^3~ and stops at ~+18^3~. What is the upper limit if r counts complete pairs?",
  c,start(4,0),9,"Each pair uses two consecutive bases.",
  "The final even base is ~2r=18~.",
  "The upper limit is nine.");
ask("Handle a leftover term","The sum ~-1^3+2^3-\\cdots+6^3~ is 135. Calculate the total when the next term ~-7^3~ is included.",
  c,start(3,0),-208,"The extra cube is outside the three completed pairs.",
  "The extra contribution is ~-343~.",
  "Thus ~135-343=-208~.");
ask("Reverse the signs","The total of n pairs starting with ~-1^3+2^3~ is ~n^2(4n+3)~. Find ~1^3-2^3+3^3-4^3+5^3-6^3+7^3-8^3~.",
  c,start(4,1),-304,"Every sign is reversed and there are four pairs.",
  "The original total is ~4^2(16+3)=304~.",
  "Changing every sign multiplies the sum by negative one, giving ~-304~.");

section("Group a longer sign pattern",undefined,10,[16,17,19],
  "If the signs repeat in the order plus, plus, minus, use blocks of three. For successive squares the rth block is ~(3r-2)^2+(3r-1)^2-(3r)^2~. Always check the first block and the index of the final term.",
  ["From three squares to one quadratic","Expanding the block gives ~9r^2-18r+5~. Therefore the first n blocks sum to ~9Q_n-18T_n+5n~. For three blocks this gives ~9(14)-18(6)+15=33~. Direct addition of the blocks also gives ~-4+5+32=33~."]);
ask("Name the final indices","The signs of consecutive squares repeat plus, plus, minus from ~1^2~. Give the three bases in the second group in order.",
  d,start(2,0),[4,5,6],"The final index in group r is ~3r~.",
  "For the second group it is six.",
  "The other two precede it, giving four, five and six.","ordered");
ask("Combine a signed group","Find the third group total for the repeated pattern ~1^2+2^2-3^2+4^2+5^2-6^2+\\cdots~.",
  d,start(3,0),32,"Use the bases seven, eight and nine.",
  "The group total is ~49+64-81~.",
  "It equals 32.");
ask("Identify the linear coefficient","Expand ~(3r-2)^2+(3r-1)^2-(3r)^2~. What is the coefficient of r?",
  d,start(4,0),-18,"Collect only terms of degree one.",
  "The first square contributes ~-12r~ and the second contributes ~-6r~.",
  "The third square has no linear term. The coefficient is ~-18~.");
ask("Use the group sum","Four consecutive blocks have totals ~9r^2-18r+5~ for ~r=1,2,3,4~. Find their sum.",
  d,start(4,0),110,"Apply the first and second power sums to the block number.",
  "Use ~Q_4=30~ and ~T_4=10~.",
  "The sum is ~9(30)-18(10)+5(4)=110~.");
ask("Distinguish removal from reversal","In the second block ~4^2+5^2-6^2~, change the minus sign to a plus. By how much does the signed total increase?",
  d,start(2,1),72,"Compare the old and new contributions of the last square.",
  "The contribution changes from ~-36~ to ~+36~.",
  "The increase is ~36-(-36)=72~. Removing the last term would add only 36.");

section("Remove a subsequence",undefined,12,[21,22,24,26],
  "To sum the squares of integers from one to ~3n~ excluding multiples of three, first include all ~3n~ terms. The unwanted bases are ~3,6,\\ldots,3n~. Their squares are ~9r^2~ for ~1\\le r\\le n~, so the retained sum is ~Q_{3n}-9Q_n~.",
  ["Remove four unwanted squares","For bases one to twelve the complete sum is ~Q_{12}=12(13)(25)/6=650~. The unwanted sum is ~9Q_4=9(30)=270~. The eight retained squares therefore total 380. This matches the row totals ~5+41+113+221~."]);
ask("Count what stays","Of the squares with bases from one to nine inclusive, all multiples of three are excluded as bases. How many squares remain?",
  e,start(3,0),6,"List the removed bases.",
  "The excluded bases are three, six and nine.",
  "Nine original terms minus three exclusions leaves six.");
ask("Check a scale factor","Write the sum of squares of ~3,6,9,\\ldots,3n~ as ~cQ_n~, where ~Q_n=\\sum_{r=1}^n r^2~. Find c.",
  e,start(4,0),9,"Square the multiplier as well as the index.",
  "The rth unwanted square is ~(3r)^2=9r^2~.",
  "Summing gives ~9Q_n~, so ~c=9~.");
ask("Calculate the excluded amount","For bases one to nine, what is the sum of the squares whose bases are multiples of three?",
  e,start(3,1),126,"There are three excluded bases.",
  "Their squares are ~9,36,81~.",
  "Adding gives 126.");
ask("Recover the retained total","From the sum of all squares with bases one to nine, remove those whose bases are multiples of three. Find the resulting sum.",
  e,start(3,0),159,"Compute the full sum and subtract the unwanted one.",
  "The full sum is ~9(10)(19)/6=285~.",
  "The removed sum is ~9(1+4+9)=126~, leaving 159.");
ask("Explain the second upper limit","To remove the squares of the multiples of three up to a base of 15, which expression gives the sum to subtract? Here ~Q_m=\\sum_{r=1}^m r^2~.",
  e,start(5,0),"Nine times the sum of the first five squares","The last removed base is three times five.",
  "The excluded terms are the squares of ~3r~ for indices one to five.",
  "Squaring and summing gives ~9Q_5~, with upper index five.",["Three times the sum of the first five squares","Nine times the sum of the first fifteen squares","The sum of the first five squares","Nine times the sum of the first five squares"]);
ask("Stop between multiples","Sum the squares with bases from one to ten, excluding all bases divisible by three. Use the fact that the retained squares through nine total 159.",
  e,start(3,0),259,"Determine whether the new base is excluded.",
  "Ten is not a multiple of three, so include ~10^2~.",
  "The total becomes ~159+100=259~.");
ask("Transfer the method to cubes","Find the sum of the cubes of the positive multiples of three up to and including twelve.",
  e,start(4,0),2700,"A cube changes the multiplier.",
  "The four terms sum to ~27\\sum_{r=1}^4 r^3~.",
  "The first four cubes total ~10^2=100~, so the required sum is 2700.");

section("Check the end of the pattern",undefined,7,[28,29,30],
  "A general term should reproduce the initial terms, the last complete group and any leftover terms. Compare methods by asking which terms would be included if all signs were positive, and how many copies of each unwanted term must be subtracted.",
  ["Check a signed sum by subtraction","For the repeated signs plus, plus, minus through ~12^2~, start with ~Q_{12}=650~. Each multiple of three must change from positive to negative, so subtract twice ~9Q_4~. The result is ~650-2(270)=110~, agreeing with the four-group method."]);
ask("Exit · recover a term number","The successive bases start at four and rise by three. At what position does the term ~22^2~ appear?",
  a,start(7,0),7,"Match the base to ~3r+1~.",
  "Solve ~3r+1=22~.",
  "This gives ~r=7~.");
ask("Exit · finish an incomplete pair","Calculate ~-1^3+2^3-3^3+4^3-5^3~.",
  c,start(2,0),-81,"Group the first four terms and leave the last one separate.",
  "The two pair totals are seven and 37, giving 44.",
  "The final negative cube gives ~44-125=-81~.");
ask("Exit · account for a reversed sign","The squares from one to nine sum to 285. The squares of the multiples of three in that range sum to 126. Find the total when those three squares have negative signs instead of positive signs.",
  d,start(3,0),33,"A reversal requires two subtractions of the original positive contribution.",
  "Subtract ~2(126)~ from 285.",
  "The result is ~285-252=33~.");

export const fp1SeriesPatternsDeck=assemble(advancedLessons.find(l=>l.id==="fp1SeriesPatterns")!,groups,cards,{model:a,seed:start(4,0)},{
  hook:"Why do omitting every third square and reversing its sign produce two different sums?",
  objective:"Translate patterns into indexed terms, choose a suitable group size and account for omitted or negatively signed terms.",
  success:"I can identify the last index, simplify one group and check that every term is counted with the right sign.",
  codes:"9231 Further Pure Mathematics 1 · 1.3 Summation of series · Recognising patterns",
  homework:"The squares from one to twenty have a repeating pattern of three plus signs followed by a minus sign. Express one block of four in terms of its block number. Sum all five blocks. Check by starting with the full square sum and reversing the signs on multiples of four.",
  examples,notes:[
    ["Index","Find the position of the last base before setting the upper limit."],
    ["Product","Compare a symmetric pair of factors with the square of its midpoint."],
    ["Pairs","Opposite signs can cancel the highest powers after expansion."],
    ["Groups","Set aside any terms after the last complete block."],
    ["Exclusions","Remove one copy to omit a term and two copies to reverse a positive sign."]
  ]
});
