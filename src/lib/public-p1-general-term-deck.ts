import {advancedLessons} from "./public-advanced-lessons";
import type {P1GeneralTermModel} from "./public-p1-general-term-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1GeneralTermModel>();
const order="p1OrdinalTerm",grid="p1PowerLattice",balance="p1ConstantMatch",signed="p1LaurentSteps",domain="p1ReciprocalDomain";
const start=(...v:number[])=>[...v,0];


section("Read a position in the expansion",undefined,9,[1,2,4],
  "Take the entries in the order shown. For a positive integer n, choosing B from r of the n brackets in ~(A+B)^n~ gives ~T_{r+1}=\\binom nr A^{n-r}B^r~. The subscript counts positions from one. The index r counts choices of B from zero to n. There are ~n+1~ terms before collecting.",
  ["Which entry is repeated?","The third term of ~(3-2x)^5~ has ~r=2~. Choose ~-2x~ twice and 3 three times. Then ~T_3=\\binom52 3^3(-2x)^2=1080x^2~. In ~(-2x+3)^5~ the same term uses three copies of the second entry, so it moves to position four."]);
ask("Count from the first term","Which index r gives the fourth term of ~(2-x)^6~ in the order shown?",
  order,start(4,1,0),3,"The first term contains six factors of 2. Each move replaces one of them.",
  "The term number is ~r+1~. Solve ~r+1=4~.",
  "This gives ~r=3~. Three factors supply ~-x~ and the other three supply 2.");
ask("Keep the signed entry","Give the coefficient and the exponent of x, in that order, in the fourth term of ~(2-x)^6~.",
  order,start(4,1,0),[-160,3],"Keep the minus sign inside the power of the second entry.",
  "Use ~r=3~. There are ~\\binom63=20~ ways to choose three copies of ~-x~.",
  "The term is ~20(2^3)(-x)^3=-160x^3~, giving ~-160,3~.","ordered");
ask("Count constant choices","In the expansion of ~(x+3)^5~ in the order shown, what is the numerical coefficient of the third term?",
  order,start(3,2,0),90,"The index counts choices of 3 here.",
  "For ~r=2~ the power of x is ~5-2=3~.",
  "The term is ~\\binom52 x^3(3)^2=90x^3~. Its coefficient is 90.");
ask("Reverse the two entries","The second term of ~(1-2x^2)^7~ is ~-14x^2~. At what position does it occur in ~(-2x^2+1)^7~ if the new order is used?",
  order,start(2,3,1),7,"After reversal, r counts choices of 1.",
  "The term needs one factor of ~-2x^2~, leaving six copies of 1. Hence the new index is 6.",
  "Position ~6+1=7~ gives ~\\binom76(-2x^2)=-14x^2~. Reversing changes the position only.");
ask("Check the end of the row","Select every possible index r for a term of ~(3x-2)^4~ from this list.",
  order,start(6,4,0),"~0~|~3~|~4~","Consider the least and greatest numbers of brackets that can supply the second entry.",
  "Each of four brackets supplies either ~3x~ or ~-2~. The number supplying ~-2~ is a whole number from 0 to 4.",
  "The listed possibilities are 0, 3 and 4. There is a fifth term, but its index is 4.",["~-1~","~0~","~3~","~4~","~5~"]);

section("Aim for a power of x",undefined,10,[6,8,9,10],
  "For ~(ax^p+bx^q)^n~ the exponent from ~n-r~ first entries is ~p(n-r)~. Add ~qr~ from the second entries. The result ~pn+(q-p)r~ changes by ~q-p~ each time. For distinct powers, solve for r, check that it is an integer in range, then compute ~\\binom nr a^{n-r}b^r~. A missing power has coefficient zero.",
  ["A power between two steps","In ~(x^2+3x^5)^4~ the powers are ~8+3r~. Power 14 gives ~r=2~ and coefficient ~\\binom42 3^2=54~. Power 15 would require ~r=7/3~. You cannot choose a fraction of a bracket, so its coefficient is zero."]);
ask("Three degrees per move","Find the coefficient of ~x^9~ in ~(1+2x^3)^5~.",
  grid,start(9,1,0),80,"Each second entry supplies three powers of x.",
  "Set ~3r=9~, giving ~r=3~. The index lies between 0 and 5.",
  "The required term is ~\\binom53(2x^3)^3=10(8)x^9~. Its coefficient is 80.");
ask("Both entries contribute","In ~(2x+x^3)^6~, find the index and the coefficient of the term in ~x^{10}~, in that order.",
  grid,start(10,2,0),[2,240],"Replacing one factor of x with a cube increases the total exponent by two.",
  "Solve ~(6-r)+3r=10~ to get ~6+2r=10~, so ~r=2~.",
  "Four first entries supply the factor ~2^4~. The coefficient is ~\\binom62 2^4=15(16)=240~.","ordered");
ask("A gap inside the range","What is the coefficient of ~x^9~ in ~(x^3-2x)^4~?",
  grid,start(9,3,0),0,"The exponent decreases in equal steps from 12. Check the step size before using a binomial coefficient.",
  "The exponent is ~3(4-r)+r=12-2r~. Setting it equal to 9 gives ~r=3/2~.",
  "Only integer indices occur. The adjacent powers are 10 and 8, so the coefficient of ~x^9~ is zero.");
ask("A whole index too small","A student uses ~r=-1~ for ~x^{12}~ in ~(x^2+3)^5~. Find the actual coefficient of ~x^{12}~.",
  grid,start(12,4,0),0,"Test the solution against both ends of the row.",
  "The exponent equation ~2(5-r)=12~ does lead to ~r=-1~.",
  "An index cannot be negative. Even choosing ~x^2~ five times gives degree 10, so the requested coefficient is zero.");
ask("A descending sequence","Give the position and coefficient of ~x^6~ in ~(x^3-2x)^4~ in the order shown.",
  grid,start(6,3,0),[4,-32],"Use the exponent to find r. Convert the index to a position at the end.",
  "The equation ~12-2r=6~ gives ~r=3~. This is the fourth term.",
  "It equals ~\\binom43 x^3(-2x)^3=-32x^6~. The requested pair is ~4,-32~.","ordered");

section("Make the powers cancel",undefined,10,[11,13,15],
  "A term independent of x has exponent zero. For a reciprocal, use ~1/x^m=x^{-m}~ with ~x\\ne0~. In ~(ax^p+b/x^m)^n~ with positive integers p and m, balance the two contributions by solving ~p(n-r)=mr~. Check that the crossing occurs at an actual index.",
  ["A constant away from the middle","For ~(x^3+2/x)^4~, solve ~3(4-r)=r~, giving ~r=3~. The term is ~\\binom43 x^3(2/x)^3=32~. The central term, at ~r=2~, still contains ~x^4~."]);
ask("Match equal powers","Find the term independent of x in ~(x-2/x)^6~, with ~x\\ne0~.",
  balance,start(6,1,0),-160,"Both entries change the exponent. Count the reciprocal choices and keep their signs.",
  "Set ~(6-r)-r=0~, so ~r=3~. Each product contains three factors of x and three of ~-2/x~.",
  "The powers cancel. The constant is ~\\binom63(-2)^3=20(-8)=-160~.");
ask("One square against two reciprocals","In ~(2x^2+1/x)^6~, give the index and value of the constant term, in that order. Take ~x\\ne0~.",
  balance,start(6,2,0),[4,60],"Each first entry needs two second entries to cancel its exponent.",
  "Solve ~2(6-r)=r~. This gives ~3r=12~, hence ~r=4~.",
  "Two first entries remain, so the constant is ~\\binom64 2^2=15(4)=60~.","ordered");
ask("Test several outer powers","For which listed values of n does ~(x-1/x^2)^n~ have a non-zero constant term? Take ~x\\ne0~.",
  balance,start(5,3,0),"~3~|~6~|~9~","Vary the outer power. Look for a rule that predicts when the two bars are equal.",
  "The exponent is ~n-r-2r=n-3r~. A constant needs ~r=n/3~.",
  "The listed multiples of three are 3, 6 and 9. Their indices are 1, 2 and 3, all in range, and each produces a non-zero coefficient.",["~2~","~3~","~5~","~6~","~9~"]);
ask("An odd outer power","Find the constant term of ~(x^2+2/x^3)^5~ for ~x\\ne0~.",
  balance,start(5,4,0),40,"Balance the two powers before deciding whether the odd value of n matters.",
  "Solve ~2(5-r)-3r=0~. This gives ~r=2~, leaving three first entries.",
  "The term is ~\\binom52(x^2)^3(2/x^3)^2=10(4)=40~.");
ask("Change one sign","For ~x\\ne0~, give the constant term in ~(3x-1/x)^4~ and then in ~(3x+1/x)^4~.",
  balance,start(4,5,0),[54,54],"After finding the index, decide whether it is even or odd.",
  "Both powers balance at ~4-r=r~, giving ~r=2~. The two second entries have the same sign as each other.",
  "Squaring either sign gives 1. Each constant is ~\\binom42 3^2=6(9)=54~.","ordered");

section("Track negative powers as well",undefined,12,[16,18,19,20],
  "A finite sum with both positive and negative integer powers of x is called a Laurent polynomial. The binomial rule is unchanged. In a term ~cx^{-m}=c/x^m~, the exponent is ~-m~ and the coefficient is c. The outer power is still a positive integer. Use ~x\\ne0~ throughout.",
  ["Pass through zero","In ~(x^2-3/x)^4~ the powers run ~8,5,2,-1,-4~. The reciprocal term of power ~-1~ occurs at ~r=3~. It is ~\\binom43 x^2(-3/x)^3=-108/x~. The row passes from 2 to ~-1~ without a constant."]);
ask("Find a reciprocal square","What is the coefficient of ~x^{-2}~ in ~(x^2-2/x)^5~ for ~x\\ne0~?",
  signed,start(-2,1,0),80,"Write the target as minus two in the exponent equation.",
  "Solve ~2(5-r)-r=-2~, or ~10-3r=-2~. This gives ~r=4~.",
  "The coefficient is ~\\binom54(-2)^4=5(16)=80~. The term is ~80/x^2~.");
ask("The negative cube","In ~(2x+1/x^2)^6~, find the position and coefficient of ~x^{-3}~, in that order. Take ~x\\ne0~.",
  signed,start(-3,2,0),[4,160],"Each replacement changes the power by minus three.",
  "The equation ~6-3r=-3~ gives ~r=3~, so the term is fourth.",
  "Its coefficient is ~\\binom63 2^3=20(8)=160~. Including the power gives ~160/x^3~.","ordered");
ask("Opposite exponents","Give the coefficients of ~x^2~ and ~x^{-2}~ respectively in ~(x-3/x)^4~ for ~x\\ne0~.",
  signed,start(2,3,0),[-12,-108],"The numbers of selections agree for complementary indices. Check the numerical factors too.",
  "Set ~4-2r=2~ and ~4-2r=-2~. These give ~r=1~ and ~r=3~ respectively.",
  "The first coefficient is ~4(-3)=-12~. The second is ~4(-3)^3=-108~ because three reciprocal factors are used.","ordered");
ask("A power skipped in both directions","Select every exponent shown that occurs in ~(2x^2-1/x^2)^5~, with ~x\\ne0~.",
  signed,start(0,4,0),"~-6~|~-2~|~6~","Each replacement changes a square to a reciprocal square.",
  "The exponent is ~2(5-r)-2r=10-4r~. Use ~r=0,1,2,3,4,5~.",
  "The full list is ~10,6,2,-2,-6,-10~. The listed matches are ~-6,-2,6~.",["~-6~","~-2~","~0~","~4~","~6~"]);
ask("Compare two neighbouring terms","For ~x\\ne0~, divide the coefficient of ~x^{-1}~ by the coefficient of x in ~(x+2/x)^7~. Give the ratio as a number.",
  signed,start(-1,5,0),2,"Find the two indices on either side of zero. Divide the coefficients only.",
  "Solve ~7-2r=-1~ and ~7-2r=1~. The indices are 4 and 3, with equal choice counts of 35.",
  "The quotient is ~35(2^4)/[35(2^3)]=2~. The powers of x are separate from these coefficients.");

section("Evaluate a term and check its domain",undefined,13,[21,24,26,27],
  "First identify the original domain. Then find the coefficient and exponent separately. Substitute only if the input belongs to that domain. A coefficient stays fixed when x changes. A term’s value can change. A constant in an expansion with reciprocals gives no permission to substitute zero into the original bracket.",
  ["One term and the whole expression","In ~(2x-1/x)^3~ at ~x=2~, the term with ~r=2~ is ~3(2x)(-1/x)^2=6/x~. Its coefficient is 6, its value is 3, and the whole expression is ~(4-1/2)^3=343/8~. These answer three different questions."]);
ask("The same coefficient at a new input","Find the value of the term in ~x^{-2}~ in ~(x+1/x)^4~ at ~x=2~.",
  domain,start(2,1,3),1,"Compute the coefficient first. Then divide it by the square of the input.",
  "The index satisfies ~4-2r=-2~, so ~r=3~. The term is ~\\binom43 x^{-2}=4/x^2~.",
  "The input 2 is allowed. Substitution gives ~4/2^2=1~.");
ask("An odd negative exponent","Evaluate the last term in the expansion of ~(x^2+2/x)^3~ in the order shown at ~x=-2~.",
  domain,start(-2,2,3),-1,"The last term takes the reciprocal from all three brackets.",
  "Here ~r=3~ and ~T_4=(2/x)^3=8/x^3~.",
  "At ~x=-2~ the denominator is ~(-2)^3=-8~, so the value is ~8/(-8)=-1~.");
ask("A constant with a restriction","Select all true statements about the expansion of ~(x-1/x^2)^6~.",
  domain,start(0,3,2),"The constant term is 15.|The original expression excludes zero.","A factor that cancels in one product can still be present in the original bracket.",
  "The constant occurs at ~6-3r=0~, so ~r=2~ and its value is ~\\binom62(-1)^2=15~.",
  "The original expression includes division by ~x^2~. It has no value at zero, while negative real inputs are allowed.",
  ["The constant term is 15.","The whole expression equals 15 at zero.","Only positive inputs are allowed.","The original expression excludes zero."]);
ask("Separate the coefficient from the value","In ~(x+1/x)^5~, give the coefficient of ~x^{-1}~ followed by the value of that term at ~x=-2~.",
  domain,start(-2,4,3),[10,-5],"The coefficient is a fixed number. Evaluate its product with the reciprocal separately.",
  "The equation ~5-2r=-1~ gives ~r=3~. The term is ~\\binom53/x=10/x~.",
  "The coefficient is 10. The value at the given input is ~10/(-2)=-5~.","ordered");
ask("Recover the possible inputs","For which real values of x does the term in ~x^{-2}~ of ~(2x-1/x)^4~ equal ~-2~? Give all values.",
  domain,start(2,5,3),[-2,2],"Write an equation for one term. A square can have two real roots.",
  "At ~r=3~ the term is ~4(2x)(-1/x)^3=-8/x^2~. Set ~-8/x^2=-2~ with ~x\\ne0~.",
  "Multiplying by ~x^2~ gives ~x^2=4~. Both ~-2~ and 2 are allowed and give ~-2~.");
ask("Check a partial contribution","At ~x=2~, subtract the constant term from the value of the whole expansion of ~(x^2+2/x)^3~. What remains?",
  domain,start(2,2,2),113,"Use direct substitution for the whole expression and the exponent rule for its constant.",
  "The bracket gives ~4+2/2=5~, so its cube is 125. The exponent equation ~6-3r=0~ gives ~r=2~.",
  "The constant is ~\\binom32 2^2=12~. All the other terms together contribute ~125-12=113~.");
ask("Find a value without rounding","Evaluate the term with index ~r=4~ in ~(x-1/x^2)^6~ at ~x=-2~. Give an exact answer.",
  domain,start(-2,3,4),"15/64","Track the sign from the coefficient separately from the sign of the input.",
  "Choosing four second entries gives ~\\binom64 x^2(-1/x^2)^4=15x^{-6}~.",
  "The sixth power of ~-2~ is 64. The term therefore has value ~15/64~.");

section("Exit check",undefined,6,[28,29,30],
  "Choose the route that matches the question. A position fixes r directly. A target exponent gives an equation for r. A request for a value needs one more step after the coefficient and power are known.",
  ["Check an impossible target","For ~(x^3-1/x)^5~ with ~x\\ne0~, power ~-9~ would need ~15-4r=-9~, giving ~r=6~. Only five second entries are available. The smallest power is ~-5~, so the coefficient of ~x^{-9}~ is zero."]);
ask("The middle position","Find the numerical coefficient of the fifth term in ~(1+x)^8~.",
  order,start(5,5,0),70,"Which index belongs to the fifth position?",
  "Use ~r=4~. The term is ~\\binom84 x^4~.",
  "Its coefficient is ~8!/(4!4!)=70~.");
ask("Cross the origin","In ~(x^3-1/x)^6~ for ~x\\ne0~, give the index and coefficient of ~x^{-2}~, in that order.",
  signed,start(-2,6,0),[5,-6],"Each new reciprocal removes three powers and subtracts one more.",
  "Solve ~3(6-r)-r=-2~, giving ~18-4r=-2~ and ~r=5~.",
  "The index is in range. Its coefficient is ~\\binom65(-1)^5=-6~.","ordered");
ask("A term at a negative input","Find the value of the term in ~x^{-2}~ in ~(2x-1/x)^4~ at ~x=-3~.",
  domain,start(-3,5,3),"-8/9","A negative coefficient and a negative input need separate sign checks.",
  "The exponent ~4-2r=-2~ gives ~r=3~. The term is ~\\binom43(2x)(-1/x)^3=-8/x^2~.",
  "The input is allowed. Its square is 9, so the value is ~-8/9~.");

export const p1GeneralTermDeck=assemble(advancedLessons.find(l=>l.id==="p1GeneralTerm")!,groups,cards,{model:order,seed:start(3,1,0)},{
  hook:"If the first exponent is 10 and each move subtracts three, can there be a constant term? Try landing on zero before you calculate a coefficient.",
  objective:"Find a general term, test its index and use it to locate positive, zero and negative powers in finite expansions.",
  success:"I can explain why a power is absent and distinguish a term’s position, coefficient and value.",
  codes:"9709 P1 · 1.6 Series · General term and index bounds",
  homework:"Give the fourth term of ~(3x^2-1)^5~. Identify every missing integer power between 0 and 8 in ~(1+2x^2)^4~. For ~x\\ne0~, find the constant term in ~(x^2-2/x)^9~ and check its position after reversing the entries.",
  examples,notes:[
    ["Position","The term at position ~r+1~ is ~\\binom nr A^{n-r}B^r~. Use the order shown."],
    ["Power","For entries ~ax^p,bx^q~, the exponent is ~pn+(q-p)r~."],
    ["Range","Use only integer indices from 0 to n. If none works, the coefficient of the requested power is zero."],
    ["Constant","Solve for exponent zero. The numerical coefficient includes both signed factors."],
    ["Input","Check the original domain before substituting. For negative powers exclude ~x=0~."]
  ]
});
