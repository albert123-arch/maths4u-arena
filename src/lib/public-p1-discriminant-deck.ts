import {advancedLessons} from "./public-advanced-lessons";
import type {P1DiscriminantModel} from "./public-p1-discriminant-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1DiscriminantModel>();
const radical="p1Radical",evidence="p1Evidence",regions="p1Regions",contact="p1Contact",lost="p1LostDegree";
const start=(...v:number[])=>[...v,0];

const trial=(t:number,card:number,plot=0)=>start(t,card,plot);

section("What is under the square root?",undefined,10,[1,2,3,5],
  "Put the equation into ~ax^2+bx+c=0~ with ~a\\ne0~. In ~x=(-b\\pm\\sqrt{b^2-4ac})/(2a)~, call the quantity under the radical the discriminant ~D=b^2-4ac~. Its sign predicts two distinct real roots, one repeated root or no real roots. Follow the two signs as you move the constant in the model.",
  ["The two signs meet","For ~5x^2-10x+5=0~, the radical contains ~100-4(5)(5)=0~. Both choices give ~x=10/10=1~. The left side factors as ~5(x-1)^2~, so 1 is a repeated root and there is just one distinct intercept."]);
ask("Keep every sign","For ~2x^2-4x-7=0~, give the discriminant and then the number of distinct real roots.",
  radical,trial(-7,1),[72,2],"The product ac is negative. Put brackets round both negative numbers.",
  "Read ~a=2~, ~b=-4~ and ~c=-7~. Then ~D=(-4)^2-4(2)(-7)=16+56=72~.",
  "A positive D gives two different real square-root choices in the formula, hence two distinct real roots.","ordered");
ask("When the radical vanishes","Find D for ~-3x^2+6x-3=0~ and then give its repeated root.",
  radical,trial(-3,2),[0,1],"When D vanishes, use x = −b/(2a).",
  "Compute ~D=36-4(-3)(-3)=0~. There is one distinct root because the radical vanishes.",
  "Both signs give ~x=-6/(-6)=1~. Indeed the expression is ~-3(x-1)^2~.","ordered");
ask("A narrow miss","Find D for ~3x^2+8x+6=0~, followed by the number of real roots.",
  radical,trial(6,3),[-8,0],"Compare 8 squared with four times the product of 3 and 6.",
  "Here ~D=8^2-4(3)(6)=64-72=-8~.",
  "A square root of −8 is not real. The upward parabola therefore misses the x-axis.","ordered");
ask("Collect before testing","For ~4x^2+5=8x~, select every correct conclusion.",
  radical,trial(5,4),"D = −16|The quadratic stays above zero after subtracting 8x.","Subtract 8x and use the resulting coefficient of x.",
  "Move all terms left. For ~4x^2-8x+5~ the discriminant is ~64-80=-16~.",
  "There is no real zero. The expression ~4(x-1)^2+1~ is positive for every real input.",
  ["D = 64","D = −16","There is a repeated root.","The quadratic stays above zero after subtracting 8x."]);
ask("Measure the separation","The real roots of ~x^2-4x+t=0~ are 6 units apart. Find t.",
  radical,trial(0,5),-5,"Subtract the two formula values. For a monic quadratic the separation is the square root of D.",
  "The roots are ~(4\\pm\\sqrt{16-4t})/2~. Their difference is ~\\sqrt{16-4t}~.",
  "Set ~16-4t=36~. This gives ~t=-5~. The roots −1 and 5 confirm the separation.");

section("Must, may or cannot?",undefined,8,[6,7,8],
  "Make a claim about all real values of t. Try to break it by dragging t, then switch to D against t. One counterexample can disprove an always claim. To prove a claim holds for every t, use the algebra, including values between and beyond the slider stops.",
  ["A proof beats a long list","For ~3x^2+tx-2=0~, ~D=t^2+24\\ge24~. There must be two distinct real roots for every real t. Trying only a few examples would leave infinitely many values unchecked."]);
const claims=["It must happen.","It may happen but need not.","It cannot happen."];
ask("Can the roots merge?","For real t, classify the claim that ~x^2+tx-4=0~ has two distinct real roots.",
  evidence,trial(-2,1,1),claims[0],"Find the smallest possible value of D as t varies.",
  "The discriminant is ~t^2-4(1)(-4)=t^2+16~. Since ~t^2\\ge0~, D is at least 16.",
  "It must happen. The D graph never reaches or crosses zero.",claims);
ask("When two signs coincide","For ~-x^2+tx-1=0~, classify the claim that the equation has a repeated real root.",
  evidence,trial(0,2),claims[1],"Try t = 2 and then t = 0.",
  "Here ~D=t^2-4~. It vanishes at ~t=2~ or ~t=-2~, so a repeated root is possible.",
  "At ~t=0~, D is −4. The claim may hold but does not always hold.",claims);
ask("A fixed zero","For ~x^2+tx=0~, classify the claim that the equation has no real roots.",
  evidence,trial(4,3),claims[2],"Factor before trying to find an exception.",
  "The equation is ~x(x+t)=0~. Zero is a root for every real t, even when ~t=0~.",
  "Equivalently ~D=t^2\\ge0~. The claim cannot hold because a real root is guaranteed.",claims);
ask("Two boundary cases","Give all values of t for which ~2x^2+tx+2=0~ has a repeated root.",
  evidence,trial(2,4,1),[-4,4],"A square has two possible real inputs for a positive target.",
  "A repeated root needs ~D=t^2-16=0~, so ~t^2=16~.",
  "Both ~t=-4~ and ~t=4~ work. The corresponding equations are ~2(x-1)^2=0~ and ~2(x+1)^2=0~.");
ask("Look for a counterexample","Select every statement that must hold for ~f(x)=-2x^2+tx+3~ for all real t.",
  evidence,trial(5,5),"There are two real zeros.|The zeros lie on opposite sides of zero.","Use the sign at the origin and the direction in which both arms extend.",
  "The discriminant is ~t^2+24>0~. There are always two distinct real zeros.",
  "At zero the height is 3. Both arms eventually fall below zero, so there is one zero on each side. The axis ~x=t/4~ is not fixed.",
  ["There are two real zeros.","Both zeros are positive.","The zeros lie on opposite sides of zero.","The axis is always x = 0."]);

section("Turn root counts into conditions",undefined,12,[11,12,13,15],
  "Keep x as the unknown and treat t as a number. Build D in terms of t. For two distinct real roots solve ~D>0~. For at least one real root solve ~D\\ge0~. Use a sign test on each side of every boundary, and distinguish the parameter axis from the x-axis.",
  ["A pair of open intervals","For ~x^2+2tx+16=0~, ~D=4(t-4)(t+4)~. At ~t=0~ this is negative, at ~t=5~ positive and at ~t=-5~ positive. Two distinct real roots require ~t<-4~ or ~t>4~. Equality gives a repeated root."]);
ask("Read the two outer regions","For which t does ~x^2+2tx+9=0~ have two distinct real roots?",
  regions,trial(0,1,1),"~t<-3~ or ~t>3~","Find where D is positive, not where it is zero.",
  "The discriminant ~4t^2-36=4(t-3)(t+3)~ vanishes at −3 and 3.",
  "The product is positive outside the two zeros. Exclude the boundaries, where the roots coincide.",
  ["~-3<t<3~","~t\\le-3~ or ~t\\ge3~","~t<-3~ or ~t>3~","~t>3~"]);
ask("At least one real solution","What is the largest t for which ~2x^2-4x+t=0~ has at least one real root?",
  regions,trial(5,2),2,"A repeated solution is allowed, so include equality.",
  "The condition is ~16-8t\\ge0~. Moving the variable term to the right gives ~8t\\le16~.",
  "Thus ~t\\le2~. The largest permitted value is 2, where ~2(x-1)^2=0~.");
ask("A non-integer boundary","When does ~x^2+2(t-1)x+2t+5=0~ have no real roots?",
  regions,trial(2,3,1),"~2-2\\sqrt2<t<2+2\\sqrt2~","Simplify D/4 and complete a square in t.",
  "Compute ~D/4=(t-1)^2-(2t+5)=t^2-4t-4=(t-2)^2-8~.",
  "No real roots means ~D<0~, so ~|t-2|<2\\sqrt2~. The interval is open.",
  ["~-2-2\\sqrt2<t<-2+2\\sqrt2~","~2-2\\sqrt2<t<2+2\\sqrt2~","~2-2\\sqrt2\\le t\\le2+2\\sqrt2~","~t>2+2\\sqrt2~"]);
ask("A boundary with no sign change","For ~x^2+2(t+1)x+4t=0~, give the unique t producing a repeated root, then the root itself.",
  regions,trial(-1,4,1),[1,-2],"Look for a perfect square in D.",
  "The discriminant is ~4[(t+1)^2-4t]=4(t-1)^2~. It is zero only when ~t=1~ and is positive on either side.",
  "At ~t=1~ the equation becomes ~x^2+4x+4=0~, so ~x=-2~ is repeated.","ordered");
ask("Count the integer choices","How many integers t make ~x^2+(t-2)x+4=0~ have no real roots?",
  regions,trial(4,5,1),7,"Find the whole open interval before counting.",
  "Solve ~(t-2)^2-16<0~ to get ~-4<t-2<4~, hence ~-2<t<6~.",
  "The integers run from −1 to 5 inclusive. There are seven. At −2 and 6 there would be a repeated root.");
ask("A negative leading coefficient","Select the condition for ~-2x^2+4x+t=0~ to have no real roots.",
  regions,trial(-2,6),"~t<-2~","Keep the minus sign in a when calculating 4ac.",
  "Compute ~D=4^2-4(-2)t=16+8t~.",
  "The condition ~16+8t<0~ gives ~t<-2~. At equality the graph just touches the axis.",
  ["~t>2~","~t<-2~","~t\\le-2~","~t>-2~"]);

section("Use a repeated root for tangency",undefined,12,[17,18,20,22],
  "At a common point the curve and the line have the same y-value. Subtract the line from the quadratic and use the discriminant of that difference. A tangent gives one repeated x-value. Substitute it into the line to find the height of contact.",
  ["A line with a fixed gradient","For ~y=x^2-2x+7~ and ~y=2x+t~, equality gives ~x^2-4x+7-t=0~. Set ~16-4(7-t)=0~, giving ~t=3~. The root is 2 and the line gives ~y=7~. The difference is ~(x-2)^2~."]);
ask("Slide a line into contact","Find t for which ~y=4x+t~ is tangent to ~y=x^2+2x+5~.",
  contact,trial(2,1),4,"Form a new quadratic by subtracting the entire line.",
  "The difference is ~x^2-2x+5-t~. For tangency set ~D=4-4(5-t)=0~.",
  "This gives ~4t=16~, so ~t=4~. At this intercept the difference is ~(x-1)^2~.");
ask("A contact on a downward curve","The line ~y=2x+t~ touches ~y=-x^2+4x+1~. Give t, then the x- and y-coordinates of contact.",
  contact,trial(4,2),[2,1,4],"Use the repeated root of the difference and then recover y.",
  "Equating gives ~-x^2+2x+1-t=0~. Solve ~4+4(1-t)=0~ to get ~t=2~.",
  "The equation is now ~-(x-1)^2=0~, giving ~x=1~. The line gives ~y=2+2=4~.","ordered");
ask("Which side has two meetings?","For which t does ~y=-2x+t~ meet ~y=2x^2-6x+3~ at two distinct points?",
  contact,trial(0,3,1),"~t>1~","The quadratic in x must have a positive discriminant.",
  "The intersection equation is ~2x^2-4x+3-t=0~. Its discriminant is ~16-8(3-t)=8(t-1)~.",
  "For two points require ~8(t-1)>0~, hence ~t>1~. Equality would give a single tangent point.",
  ["~t<1~","~t\\ge1~","~t>1~","~t<-1~"]);
ask("Two tangents through the origin","Give both gradients t for which ~y=tx~ is tangent to ~y=x^2+4~.",
  contact,trial(1,4),[-4,4],"Changing the gradient changes the middle coefficient.",
  "The equation ~x^2-tx+4=0~ must have a repeated root, so ~t^2-16=0~.",
  "Thus ~t=4~ or ~t=-4~. The contact points are ~(2,8)~ and ~(-2,8)~.");
ask("Both gradients negative","The line ~y=tx+7~ touches ~y=x^2-4x+8~. Find all possible gradients.",
  contact,trial(-4,5,1),[-6,-2],"The middle coefficient of the difference is −4 − t.",
  "The difference is ~x^2-(4+t)x+1~. A repeated root requires ~(4+t)^2=4~.",
  "Solve ~4+t=2~ or ~4+t=-2~. The gradients are −2 and −6.");
ask("Choose the steeper upward line","Two lines through ~(0,3)~ are tangent to ~y=x^2+x+7~. For the positive gradient, give the gradient, then the x- and y-coordinates of contact.",
  contact,trial(2,6),[5,2,13],"Write the line as y = tx + 3 and keep only the positive solution for t.",
  "The difference is ~x^2+(1-t)x+4~. Set ~(1-t)^2-16=0~, giving ~t=-3~ or ~t=5~.",
  "For ~t=5~, the difference is ~(x-2)^2~. Hence ~x=2~ and ~y=5(2)+3=13~.","ordered");

section("Check that the quadratic survives",undefined,11,[23,25,26],
  "If a depends on t, first find where ~a=0~. Substitute each such value in the original equation. A line can have one solution without a repeated root. A constant equation can be impossible or true for all x. On the D graph, an open ring marks an input where the quadratic test does not apply.",
  ["One solution for two different reasons","For ~tx^2+4x+2=0~, ~t=0~ gives ~4x+2=0~, a line with one solution. For ~t\\ne0~, ~D=16-8t~ vanishes only at ~t=2~. Then ~2(x+1)^2=0~ has a repeated root."]);
ask("Where did the square go?","In ~tx^2+6x+3=0~, put ~t=0~. Give the number of real solutions, then the solution itself.",
  lost,trial(0,1,1),[1,-.5],"Substitute before applying any quadratic test.",
  "The squared term disappears. The equation becomes ~6x+3=0~, which is linear.",
  "There is one real solution ~x=-3/6=-1/2~. It is a simple root of a linear equation.","ordered");
ask("One distinct solution","Find every real value of t for which ~tx^2+6x+3=0~ has exactly one distinct real solution.",
  lost,trial(1,1),[0,3],"Count both the linear case and the genuine repeated root.",
  "At ~t=0~ the linear equation has one solution. For ~t\\ne0~, a single distinct root requires ~36-12t=0~.",
  "Hence ~t=3~ gives ~3(x+1)^2=0~. Together the two parameter values are 0 and 3.");
ask("Remove an interior point","For which t does ~(t-2)x^2+4x+1=0~ have two distinct real roots?",
  lost,trial(2,2,1),"~t<6~, except ~t=2~","A positive value of b² − 4ac alone is insufficient where a vanishes.",
  "For ~t\\ne2~, require ~16-4(t-2)>0~, so ~24-4t>0~ and ~t<6~.",
  "At ~t=2~ the equation is ~4x+1=0~ with only one solution. Remove that value from the interval.",
  ["~t<6~","~2<t<6~","~t\\le6~, except ~t=2~","~t<6~, except ~t=2~"]);
ask("A false contact","For ~(t+1)x^2+2(t+1)x+1=0~, the expression ~b^2-4ac~ vanishes at −1 and 0. Which t gives an actual repeated root? Then give that root.",
  lost,trial(-1,3),[0,-1],"Check the two proposed values by substitution.",
  "At ~t=-1~ the equation reduces to ~1=0~, which is impossible. There is no quadratic here.",
  "At ~t=0~ the equation is ~x^2+2x+1=0~. This is ~(x+1)^2=0~, giving a repeated root −1.","ordered");
ask("An identity instead of a parabola","At ~t=1~, which statement describes ~(t-1)(x^2+4x+1)=0~?",
  lost,trial(1,4,1),"Every real x is a solution.","Can you divide by the outside factor when t equals 1?",
  "Substituting 1 multiplies the whole expression by zero. The resulting equation is ~0=0~.",
  "Every real input works. Cancelling the zero factor would wrongly leave only the two roots of the bracket.",
  ["There is no solution.","There are exactly two solutions.","Every real x is a solution.","Zero is a repeated root."]);

section("Exit check",undefined,7,[28,29,30],
  "Separate the parameter from the unknown. Decide whether you need a sign, a zero or a direct check of a lower-degree equation. Give exact answers first and then compare them with the model.",
  ["Read an endpoint carefully","For ~x^2-6x+t=0~, at least one real root requires ~36-4t\\ge0~, or ~t\\le9~. At the included endpoint the two solutions coincide at ~x=3~."]);
ask("Inside the gap","For ~x^2+2(t-1)x+4=0~ there are no real roots when ~p<t<q~. Find p and q, in order.",
  regions,trial(1,7),[-1,3],"Divide the discriminant by 4 before solving the strict inequality.",
  "No real roots means ~4(t-1)^2-16<0~, so ~(t-1)^2<4~.",
  "Solve ~-2<t-1<2~ to get ~-1<t<3~. Both boundaries give a repeated root.","ordered");
ask("Recover the tangent point","For a tangent ~y=2x+t~ to ~y=2x^2+6x+3~, give t and the coordinates of contact, in the order t, x, y.",
  contact,trial(-2,7),[1,-1,-1],"Set the discriminant of the difference to zero.",
  "The difference is ~2x^2+4x+3-t~. Solve ~16-8(3-t)=0~, giving ~t=1~.",
  "The difference is now ~2(x+1)^2~. At ~x=-1~ the line has ~y=2(-1)+1=-1~.","ordered");
ask("One solution, two mechanisms","For ~(t+2)x^2-8x+4=0~, find both parameter values giving exactly one distinct real solution. Enter the linear case t and its root first, then the quadratic case t and its root.",
  lost,trial(-3,5,1),[-2,.5,2,1],"One pair comes from a vanishing leading coefficient and the other from a vanishing discriminant.",
  "The linear case is ~t=-2~. Then ~-8x+4=0~ gives ~x=1/2~.",
  "For ~t\\ne-2~, solve ~64-16(t+2)=0~, giving ~t=2~. The equation becomes ~4(x-1)^2=0~, with repeated root 1.","ordered");

export const p1DiscriminantDeck=assemble(advancedLessons.find(l=>l.id==="p1Discriminant")!,groups,cards,{model:radical,seed:trial(1,1)},{
  hook:"A line and a parabola can each meet the x-axis at just one point. What makes a repeated root different from a linear solution?",
  objective:"Use the discriminant to count real roots, find parameter conditions and identify a tangent, checking the degree first.",
  success:"I can link the sign of D to the quadratic formula, prove or disprove a claim and handle a lost squared term separately.",
  codes:"9709 P1 · 1.1 Quadratics · The discriminant",
  homework:"Find the t-values giving no real roots for ~x^2+2tx+25=0~. Find the tangent ~y=3x+t~ to ~y=x^2+x+6~. Then find all t giving exactly one real solution of ~(t-1)x^2+2x+1=0~.",
  examples,notes:[
    ["Degree","The quadratic test requires ~a\\ne0~. Substitute any exceptional t first."],
    ["Formula","The radical in the quadratic formula is ~\\sqrt{D}~, with ~D=b^2-4ac~."],
    ["Real roots","Positive D gives two distinct real roots. Zero gives a repeated root. Negative D gives none."],
    ["Contact","Set curve minus line equal to zero. Find its repeated root and then substitute for y."],
    ["Claims","One counterexample disproves an always claim. Algebra can prove the full range of cases."]
  ]
});
