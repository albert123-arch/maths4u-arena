import {additionalLessons} from "./public-additional-lessons";
import type {AmProductSystemsModel} from "./public-am-product-systems-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmProductSystemsModel>();
const sum="amPairSum",squares="amPairSquares",divide="amPairDivision",ratio="amPairRatios",terms="amPairTerms";
const start=(...v:number[])=>[...v,0];

section("Use a sum to recover a product pair",undefined,9,[1,2,4],
  "A solution must satisfy both equations with the same real values of x and y. If ~x+y=s~ and ~xy=p~, substitute ~y=s-x~ into the product. This gives ~x^2-sx+p=0~. Recover y for each x. Swapping unequal coordinates gives another solution because both equations are symmetric.",
  ["Keep both orders","For ~x+y=-2~ and ~xy=-8~, substitute to get ~x(-2-x)=-8~. Hence ~x^2+2x-8=(x+4)(x-2)=0~. At ~x=-4~ we get ~y=2~. At ~x=2~ we get ~y=-4~. Both pairs give the required sum and product."]);
ask("Reconstruct two ordered pairs","Solve ~x+y=11~ and ~xy=24~. Give both points as x then y, with smaller x first.",sum,start(11,24),[3,8,8,3],
  "Use ~y=11-x~. The two roots are possible x-values, each with its own y.","The product gives ~x(11-x)=24~, hence ~x^2-11x+24=(x-3)(x-8)=0~.",
  "For ~x=3~ the partner is 8. For ~x=8~ it is 3. Both ~(3,8)~ and ~(8,3)~ have sum 11 and product 24.","ordered");
ask("Predict opposite signs","Find the real pairs satisfying ~x+y=-7~ and ~xy=-18~. Give x then y for each point, smaller x first.",sum,start(-7,-18),[-9,2,2,-9],
  "A negative product requires opposite signs. The negative number has the greater magnitude here.","Use ~y=-7-x~. The product gives ~x^2+7x-18=(x+9)(x-2)=0~.",
  "The points are ~(-9,2)~ and ~(2,-9)~. Check ~-9+2=-7~ and ~(-9)2=-18~.","ordered");
ask("When exchange makes no change","For ~x+y=-8~ and ~xy=16~, there is just one pair. Enter x then y.",sum,start(-8,16),[-4,-4],
  "Look for a repeated root after eliminating y.","Substitute ~y=-8-x~ to find ~x^2+8x+16=(x+4)^2=0~.",
  "The pair is ~(-4,-4)~. Its coordinates are equal, so swapping them gives the very same point.","ordered");
ask("Keep the zero branch","Select every solution of ~x+y=-6~ and ~xy=0~.",sum,start(-6,0),"~(-6,0)~|~(0,-6)~",
  "Consider ~x=0~ and ~y=0~ separately before attempting division.","With ~x=0~, the sum forces ~y=-6~. With ~y=0~, the sum forces ~x=-6~.",
  "Both ~(-6,0)~ and ~(0,-6)~ work. The origin fails the sum. The pair ~(-3,-3)~ fails the product.",
  ["~(0,0)~","~(-6,0)~","~(-3,-3)~","~(0,-6)~"]);
ask("Detect an impossible product","For ~x+y=3~ and ~xy=5~, enter the discriminant of the monic quadratic in x, then the number of real pairs.",sum,start(3,5),[-11,0],
  "Put ~y=3-x~ before using the discriminant.","We obtain ~x^2-3x+5=0~, with ~D=9-20=-11~.",
  "A negative discriminant gives zero real pairs. The line misses both branches of the product curve.","ordered");

section("Eliminate a product with two squares",undefined,12,[6,8,9,10],
  "Set ~S=x+y~ and ~T=x-y~. From ~x^2+y^2=N~ and ~xy=p~ form ~S^2=N+2p~ and ~T^2=N-2p~. Each positive square gives two signs. Combine them independently, then use ~x=(S+T)/2~ and ~y=(S-T)/2~. A negative square rules out all real solutions.",
  ["Four points from two equations","Let ~x^2+y^2=10~ and ~xy=3~. Then ~S^2=16~ and ~T^2=4~. For ~S=4~, taking ~T=2~ or ~-2~ gives ~(3,1)~ or ~(1,3)~. For ~S=-4~ the pairs are ~(-1,-3)~ and ~(-3,-1)~. Each has product 3 and squared sum 10."]);
ask("Build the two squares","Given ~x^2+y^2=29~ and ~xy=10~, find ~(x+y)^2~, then ~(x-y)^2~. Enter the two squares in order.",squares,start(29,10),[49,9],
  "The cross term is twice the product. Keep the results squared.","Expand ~(x+y)^2=x^2+y^2+2xy=29+20=49~.",
  "Change the sign of the cross term to obtain ~(x-y)^2=29-20=9~. The possible sums are now ~\\pm7~ and differences ~\\pm3~.","ordered");
ask("Find all four sign choices","Select every real pair satisfying ~x^2+y^2=13~ and ~xy=-6~.",squares,start(13,-6),"~(-3,2)~|~(-2,3)~|~(2,-3)~|~(3,-2)~",
  "The signs must differ. Either coordinate can have the larger magnitude.","We have ~(x+y)^2=13-12=1~ and ~(x-y)^2=13+12=25~. Hence ~x+y=\\pm1~ and ~x-y=\\pm5~.",
  "For sum 1 the pairs are ~(3,-2)~ and ~(-2,3)~. For sum ~-1~ they are ~(2,-3)~ and ~(-3,2)~. Every product is ~-6~.",
  ["~(-3,2)~","~(3,2)~","~(-2,3)~","~(2,-3)~","~(-2,-3)~","~(3,-2)~"]);
ask("Apply two restrictions","For ~x^2+y^2=25~ and ~xy=-12~, find the pair with ~x>0~, ~y<0~ and the smaller of the two possible positive x-values. Enter x then y.",squares,start(25,-12),[3,-4],
  "First find the possible sum and difference. The difference must be positive in this quadrant.","Since ~(x+y)^2=1~ and ~(x-y)^2=49~, take ~x-y=7~ and ~x+y=\\pm1~.",
  "The candidate pairs are ~(4,-3)~ and ~(3,-4)~. Choose ~(3,-4)~. It gives ~9+16=25~ and product ~-12~.","ordered");
ask("Count zero only once","Solve ~x^2+y^2=32~ and ~xy=16~. Give x then y for each pair, with smaller x first.",squares,start(32,16),[-4,-4,4,4],
  "A difference whose square is zero has only one possible value.","We have ~(x-y)^2=32-32=0~, hence ~x=y~. The product now says ~x^2=16~.",
  "Both ~(-4,-4)~ and ~(4,4)~ work. Opposite signs would give a negative product.","ordered");
ask("Reject a negative square","Suppose ~x^2+y^2=14~ and ~xy=-8~. Enter the implied value of ~(x+y)^2~, then the number of real pairs.",squares,start(14,-8),[-2,0],
  "Test whether both necessary squares can be non-negative.","We would need ~(x+y)^2=14+2(-8)=-2~.",
  "This is impossible for real numbers. Even though ~(x-y)^2=30~ is possible on its own, there are zero common pairs.","ordered");

section("Decide when division is safe",undefined,10,[11,12,14,15],
  "Read ~xy^2~ as ~(xy)y~ and ~x^2y~ as ~(xy)x~. Replace the whole product by its known value. If that value is non-zero, division is safe. If it is zero, return to the original equations and check both axes. A quotient involving zero cannot justify cancelling a factor.",
  ["Spot the extra factor","Solve ~xy=6~ and ~xy^2=-12~. The second equation becomes ~6y=-12~, so ~y=-2~. The first gives ~x=6/(-2)=-3~. Check ~(-3)(-2)=6~ and ~(-3)(-2)^2=-12~."]);
ask("Cancel the known product","Solve ~xy=-10~ and ~xy^2=-20~. Enter x then y.",divide,start(-10,-20,0),[-5,2],
  "Identify the factor still present after taking out xy from the second equation.","Write ~(xy)y=-20~. Since ~xy=-10\\ne0~, division gives ~y=(-20)/(-10)=2~.",
  "The first product gives ~x=-5~. Check ~(-5)2=-10~ and ~(-5)2^2=-20~.","ordered");
ask("Which variable is squared?","Find x then y when ~xy=8~ and ~x^2y=-32~.",divide,start(8,-32,1),[-4,-2],
  "This time the extra factor is x.","Replace ~x^2y~ by ~x(xy)~ to get ~8x=-32~, so ~x=-4~.",
  "Then ~y=8/(-4)=-2~. Check ~(-4)^2(-2)=-32~. Interchanging the answers would change the second product.","ordered");
ask("Preserve a fractional input","Solve ~xy=-6~ and ~x^2y=9~. Enter x then y.",divide,start(-6,9,1),["-3/2",4],
  "Divide by the entire first product, including its sign.","Since ~xy=-6~, the second equation reads ~-6x=9~. Hence ~x=-3/2~.",
  "Now ~y=(-6)/(-3/2)=4~. The second product is ~(9/4)4=9~.","ordered");
ask("Recover the other factor exactly","The equations are ~xy=5~ and ~xy^2=15~. Give x then y as exact values.",divide,start(5,15,0),["5/3",3],
  "The quotient gives y first. Use a fraction for the other coordinate.","We have ~5y=15~, so ~y=3~. The first equation gives ~x=5/3~.",
  "Check ~(5/3)3=5~ and ~(5/3)9=15~. A rounded value of x would change both products.","ordered");
ask("Test a conflicting zero","How many real pairs satisfy ~xy=0~ and ~xy^2=-7~?",divide,start(0,-7,0),0,
  "Substitute for xy without dividing by it.","The second left side is ~(xy)y=0y=0~ for every pair allowed by the first equation.",
  "It cannot equal ~-7~. There are zero pairs. In particular, setting either x or y to zero fails the second condition.");
ask("Describe the whole solution","Which description gives all solutions of ~xy=0~ and ~x^2y=0~?",divide,start(0,0,1),"Both coordinate axes",
  "Check which pairs already make the first product zero.","From ~xy=0~, either ~x=0~ or ~y=0~. The second equation then follows because ~x^2y=x(xy)=0~.",
  "Every point on either axis works, including the origin. There are infinitely many pairs.",
  ["Only the origin","Only the x-axis","Both coordinate axes","No real pairs"]);

section("Replace a ratio and its reciprocal",undefined,12,[17,18,19,21],
  "In ~x/y+y/x~ both variables must be non-zero. Set ~t=x/y~ so the other ratio is ~1/t~. Multiply by t to obtain a quadratic. For each valid root use ~x=ty~ in the sum. Check ~t=-1~ separately before dividing by ~t+1~. In the graph the open circle marks the forbidden origin.",
  ["Use both reciprocal roots","Solve ~x/y+y/x=10/3~ and ~x+y=8~. With ~t=x/y~ we obtain ~3t^2-10t+3=(3t-1)(t-3)=0~. For ~t=3~, ~4y=8~ gives ~(6,2)~. For ~t=1/3~ the pair is ~(2,6)~. Both have non-zero coordinates and ~3+1/3=10/3~."]);
ask("Rebuild two pairs from ratios","Solve ~x/y+y/x=5/2~ and ~x+y=9~. Enter x then y for each pair, with smaller x first.",ratio,start(2,5,9),[3,6,6,3],
  "Take ~t=x/y~. The sum becomes ~(t+1)y=9~.","Both variables are non-zero. Multiply ~t+1/t=5/2~ by ~2t~ to get ~(2t-1)(t-2)=0~.",
  "For ~t=1/2~ the pair is ~(3,6)~. For ~t=2~ it is ~(6,3)~. Both have sum 9 and give ~x/y+y/x=2+1/2=5/2~.","ordered");
ask("Handle negative reciprocal roots","Solve ~x/y+y/x=-5/2~ and ~x+y=5~. Enter x then y for both pairs, with smaller x first.",ratio,start(2,-5,5),[-5,10,10,-5],
  "The signs of x and y must differ. The sum is still positive.","With ~t=x/y\\ne0~, solve ~2t^2+5t+2=(2t+1)(t+2)=0~. Thus ~t=-1/2~ or ~-2~.",
  "When ~t=-1/2~, ~y/2=5~ gives ~(-5,10)~. When ~t=-2~, ~-y=5~ gives ~(10,-5)~. Both satisfy ~x/y+y/x=-5/2~.","ordered");
ask("Two equal ratios","For ~x/y+y/x=2~ and ~x+y=-7~, give the only pair as x then y.",ratio,start(1,2,-7),["-7/2","-7/2"],
  "A repeated ratio supplies a single relation between the variables.","Set ~t=x/y\\ne0~. The equation ~t^2-2t+1=(t-1)^2=0~ forces ~x=y~.",
  "The sum gives ~2y=-7~, hence ~(-7/2,-7/2)~. Both ratios are defined and each equals 1.","ordered");
ask("Rule out a ratio","Let ~t=x/y~. For ~x/y+y/x=3/2~ and ~x+y=6~, give the discriminant after multiplying the ratio equation by ~2t~, then the number of real pairs.",ratio,start(2,3,6),[-7,0],
  "First test whether the required real ratio exists.","Multiplying ~t+1/t=3/2~ by ~2t~ gives ~2t^2-3t+2=0~. The discriminant is ~9-16=-7~.",
  "There is no real t and hence no real pair. The sum alone cannot overcome this restriction.","ordered");
ask("Check a denominator before dividing","Which set gives all solutions of ~x/y+y/x=-2~ and ~x+y=0~?",ratio,start(1,-2,0),"~(u,-u)~ for every real ~u\\ne0~",
  "Test ~t=-1~ before dividing the sum by ~1+t~. The original denominators must stay non-zero.","The ratio equation gives ~(t+1)^2=0~. Thus ~x=-y~ and the sum equation already holds.",
  "Every non-zero u gives ratios ~-1~ and ~-1~ at ~(u,-u)~. The origin would make both fractions undefined.",
  ["Only ~(0,0)~","~(u,-u)~ for every real ~u~","~(u,-u)~ for every real ~u\\ne0~","No real pairs"]);

section("Use products in a geometric sequence",undefined,10,[22,24,26],
  "Start with a first term a and multiply by a fixed real number r each time. The next terms are ~ar,ar^2,ar^3~. Think of two given terms as simultaneous equations. Dividing by a non-zero earlier term gives r for one step, but ~r^2~ for two steps. Test every possible sign in the original terms.",
  ["Identify the first term","The second term of a geometric sequence is ~-4~ and the third is 8. Thus ~ar=-4~ and ~ar^2=8~. Dividing gives ~r=8/(-4)=-2~. The starting value is ~a=(-4)/(-2)=2~. Check the sequence ~2,-4,8~."]);
ask("Step backwards through a sequence","A geometric sequence has second term 12 and third term ~-18~. Enter its first term a, then the common ratio r.",terms,start(12,-18,1),[-8,"-3/2"],
  "The two known terms are adjacent. Divide the later one by the earlier one.","Since ~ar=12~ and ~ar^2=-18~, division gives ~r=-18/12=-3/2~.",
  "Working backwards gives ~a=12/(-3/2)=-8~. Multiplying twice checks the three terms ~-8,12,-18~.","ordered");
ask("Extend in both directions","The second and third terms of a geometric sequence are ~-6~ and ~-2~. Give its first and fourth terms, in order.",terms,start(-6,-2,1),[-18,"-2/3"],
  "A negative term followed by another negative term gives a positive ratio.","The common ratio is ~(-2)/(-6)=1/3~. Divide the second term by it to find ~a=-18~.",
  "Multiply the third term by it to get the fourth term ~(-2)(1/3)=-2/3~. The four terms are ~-18,-6,-2,-2/3~.","ordered");
ask("Allow both progressions","A geometric sequence has second term 8 and fourth term 32. Enter a then r for each possible sequence, starting with the negative ratio.",terms,start(8,32,2),[-4,-2,4,2],
  "Two multiplications separate the given terms. Do not lose the negative ratio.","Use ~ar=8~ and ~ar^3=32~. Dividing gives ~r^2=4~, so ~r=-2~ or ~2~.",
  "Then ~a=8/r~. The possibilities are ~(-4,-2)~ and ~(4,2)~, giving fourth terms ~(-4)(-8)=32~ and ~4(8)=32~.","ordered");
ask("Apply the first-term condition","A geometric sequence starts with a negative number. Its second term is ~-3~ and its fourth term is ~-27~. Enter the common ratio and the third term, in order.",terms,start(-3,-27,2),[3,-9],
  "Compare the signs of the first and second terms before choosing a square root.","From ~ar=-3~ and ~ar^3=-27~ we find ~r^2=9~. The first two terms have the same sign, so ~r=3~.",
  "This gives ~a=-1~ and third term ~(-3)3=-9~. The fourth term checks as ~(-9)3=-27~.","ordered");
ask("Challenge a sequence claim","Someone claims a real geometric sequence has second term ~-4~ and fourth term 16. Give the implied value of ~r^2~, then the number of possible real sequences.",terms,start(-4,16,2),[-4,0],
  "The number of multiplications matters. The known terms are two steps apart.","The conditions are ~ar=-4~ and ~ar^3=16~. Dividing gives ~r^2=16/(-4)=-4~.",
  "A real common ratio has a non-negative square. No real sequence meets the claim.","ordered");
ask("Recognise exact starting values","The second term is 6 and the fourth is 12 in a geometric sequence. Select every possible pair ~(a,r)~ of first term and common ratio.",terms,start(6,12,2),"~(-3\\sqrt{2},-\\sqrt{2})~|~(3\\sqrt{2},\\sqrt{2})~",
  "Compute ~r^2~ first, then use ~a=6/r~. Check the sign of the product.","We obtain ~r^2=12/6=2~, so ~r=\\pm\\sqrt{2}~. Since ~6/\\sqrt{2}=3\\sqrt{2}~, the magnitudes are fixed.",
  "The signs must agree. Both selected pairs give ~ar=6~ and ~ar^3=(ar)r^2=12~.",
  ["~(3\\sqrt{2},-\\sqrt{2})~","~(-3\\sqrt{2},-\\sqrt{2})~","~(3,2)~","~(3\\sqrt{2},\\sqrt{2})~"]);

section("Exit check",undefined,7,[28,29,30],
  "Identify a combination to eliminate. State every restriction before dividing. Use both original conditions to check the final pairs and make sure every possible sign has been considered.",
  ["Put the conditions together","Suppose ~xy=-4~ and ~x^2+y^2=17~. Then ~(x+y)^2=9~ and ~(x-y)^2=25~. The pairs are ~(4,-1),(-1,4),(1,-4),(-4,1)~. Each gives a sum of squares of 17 and product ~-4~."]);
ask("Find every input","For ~x^2+y^2=20~ and ~xy=8~, enter all distinct possible x-values in any order.",squares,start(20,8),[-4,-2,2,4],
  "Consider both signs of the sum and both signs of the difference.","Compute ~(x+y)^2=36~ and ~(x-y)^2=4~. Thus ~2x=(x+y)+(x-y)=\\pm6\\pm2~, with independent signs.",
  "Halving gives ~-4,-2,2,4~. Their partners from ~y=8/x~ are ~-2,-4,4,2~, each giving ~x^2+y^2=20~.");
ask("Recover a unique pair","Solve ~xy=10~ and ~x^2y=-25~. Give x then y exactly.",divide,start(10,-25,1),["-5/2",-4],
  "Both variables are non-zero. Factor the second left side as ~x(xy)~.","We obtain ~10x=-25~, so ~x=-5/2~. Then ~y=10/(-5/2)=-4~.",
  "The checks are ~(-5/2)(-4)=10~ and ~(25/4)(-4)=-25~.","ordered");
ask("Check both reciprocal solutions","Solve ~x/y+y/x=-13/6~ and ~x+y=2~. Enter x then y for each pair, starting with smaller x.",ratio,start(6,-13,2),[-4,6,6,-4],
  "Let ~t=x/y~. Keep both roots of the ratio quadratic and require ~xy\\ne0~.","Multiplication by ~6t~ gives ~6t^2+13t+6=(3t+2)(2t+3)=0~. Thus ~t=-2/3~ or ~-3/2~.",
  "From ~(1+t)y=2~ the pairs are ~(-4,6)~ and ~(6,-4)~. Both work because ~-2/3-3/2=-13/6~ and both sums are 2.","ordered");

export const amProductSystemsDeck=assemble(additionalLessons[33],groups,cards,{model:sum,seed:start(-2,-8)},{
  hook:"Two points have the same sum and product. Which point would you keep if you also knew the value of x times the square of y?",
  objective:"Solve pairs of non-linear equations by substitution and elimination, including equations with products, ratios and repeated multiplication.",
  success:"I can justify division, keep every admissible sign and use the original equations to reject invalid pairs.",
  codes:"0606 · 5.1 · Non-linear simultaneous equations",
  homework:"Solve ~x^2+y^2=41~ and ~xy=-20~ for every real pair. Then solve ~x/y+y/x=13/6~ and ~x+y=15~, checking the denominators. Finally, two terms of a geometric sequence are ~ar=9~ and ~ar^3=4~. Find both possible sequences through the fourth term.",
  examples,notes:[
    ["Sum","If ~x+y=s~ and ~xy=p~, then ~x^2-sx+p=0~ and ~y=s-x~."],
    ["Squares","Form ~(x+y)^2~ and ~(x-y)^2~. Test all permitted signs independently."],
    ["Division","Use ~(xy)y~ or ~(xy)x~. Check whether the known product could be zero."],
    ["Ratios","For ~t=x/y~ require ~xy\\ne0~. Check ~t=-1~ before dividing by ~t+1~."],
    ["Sequences","Moving two terms forward multiplies by ~r^2~. A positive square allows two real signs."]
  ]
});
