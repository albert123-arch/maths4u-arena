import {advancedLessons} from "./public-advanced-lessons";
import type {P1CrossingsModel} from "./public-p1-crossings-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1CrossingsModel>();
const probe="p1GraphGap",move="p1MoveIntercept",pivot="p1PivotTangents",build="p1BuildSecant",windowed="p1WindowRoots";
const start=(...v:number[])=>[...v,0];


section("Read a signed gap",undefined,9,[1,3,5],
  "At a chosen x, subtract the height of the line from the height of the curve. Write ~H(x)=f(x)-g(x)~. A positive H means the curve is higher. A negative H means the line is higher. At an intersection H is zero, even if the common height is far from zero.",
  ["Where do the heights agree?","Compare ~f(x)=x^2-2~ and ~g(x)=2-x~. Their difference is ~x^2+x-4~. At ~x=1~ the gap is −2, while at ~x=2~ it is 2. The curves cross between these values. Solving ~H(x)=0~ gives ~x=(-1\\pm\\sqrt{17})/2~. Only the positive root lies between 1 and 2."]);
ask("Read the signed gap","At ~x=2~, find the height of ~y=x^2-2x-3~ minus the height of ~y=x+1~.",
  probe,start(4,1,0),-6,"Keep the order curve minus line. A signed gap can be negative.",
  "The curve has height ~4-4-3=-3~. The line has height ~2+1=3~.",
  "Subtract to obtain ~-3-3=-6~. The line is six units above the curve.");
ask("From the axis to the point","The difference between ~y=-x^2+4x+1~ and ~y=x+1~ is zero at ~x=3~. Give the common point on the original graphs in x, y order.",
  probe,start(6,2,1),[3,4],"The point on the difference graph is ~(3,0)~. Find the height on the original line.",
  "Use ~y=3+1=4~. The quadratic gives ~-9+12+1=4~ as well.",
  "The original graphs meet at ~(3,4)~. It is their difference that has height zero.","ordered");
ask("Two crossings or two intercepts?","Find both x-coordinates where ~y=x^2+x-2~ and ~y=3x+1~ intersect.",
  probe,start(6,3,1),[-1,3],"Set the difference of the two expressions equal to zero.",
  "Subtract the line to obtain ~x^2-2x-3=0~. This factors as ~(x+1)(x-3)=0~.",
  "The common x-coordinates are −1 and 3. On the line they give the distinct points ~(-1,-2)~ and ~(3,10)~.");
ask("Which graph is higher?","For which x does the line ~y=x+1~ lie strictly above ~y=x^2-2x-3~?",
  probe,start(2,1,1),"~-1<x<4~","A higher line means the difference curve minus line is negative.",
  "The difference factors as ~x^2-3x-4=(x+1)(x-4)~. It is negative when the factors have opposite signs.",
  "This is the interval between −1 and 4. Equality at the endpoints is excluded.",
  ["~x<-1~","~-1<x<4~","~-1\\le x\\le4~","~x>4~"]);
ask("A gap that stays positive","Find the least value of the height of ~y=2x^2-x+2~ minus the height of ~y=x+1~.",
  probe,start(1,4,1),"1/2","Complete the square in the difference.",
  "The signed gap is ~2x^2-2x+1=2(x-1/2)^2+1/2~.",
  "The minimum is ~1/2~ at ~x=1/2~. Since the minimum is positive, the graphs have no common point.");

section("Move the line without rotating it",undefined,12,[6,7,9,10],
  "The parameter k in ~y=x+k~ moves the entire line vertically. Intersections solve ~f(x)-x=k~. Look at the range of ~f(x)-x~. A horizontal level through its turning point gives one repeated root. Either side of that level, check which way the parabola opens.",
  ["Find all three regimes","For ~y=x^2+5x+2~ and ~y=x+k~, solve ~x^2+4x+2=k~, or ~(x+2)^2=k+2~. Two intersections require ~k>-2~. The tangent occurs at ~k=-2~, at ~(-2,-4)~. If ~k<-2~ the right side is negative and there is no common point."]);
ask("When do the crossings merge?","Find k for which ~y=x+k~ is tangent to ~y=x^2-3x+5~.",
  move,start(4,1,0),1,"Rearrange as a square equal to an expression in k.",
  "Equating the heights gives ~x^2-4x+5=k~, or ~(x-2)^2=k-1~.",
  "A single repeated solution occurs when ~k-1=0~. Thus ~k=1~, and the graphs touch at ~(2,3)~.");
ask("Classify every vertical shift","For ~y=x+k~ and ~y=x^2-3x+5~, select every true statement.",
  move,start(8,1,1),"Two intersections for ~k>1~.|No intersection for ~k<1~.|Contact at ~(2,3)~ for ~k=1~.",
  "The sign of ~k-1~ determines how many real square roots exist.",
  "The intersection equation is ~(x-2)^2=k-1~. A positive right side gives two distinct x-values, while a negative one gives none.",
  "At ~k=1~, the only root is ~x=2~ and ~y=2+1=3~. The line touches the curve there.",
  ["Two intersections for ~k>1~.","Two intersections for ~k\\ge1~.","No intersection for ~k<1~.","Contact at ~(2,3)~ for ~k=1~."]);
ask("Reverse the opening","For which k does ~y=x+k~ meet ~y=-x^2-x+3~ at two distinct points?",
  move,start(12,2,1),"~k<4~","Look at the maximum, since the quadratic opens downwards.",
  "Rearrange to ~k=-x^2-2x+3=4-(x+1)^2~. Thus ~(x+1)^2=4-k~.",
  "For two roots, ~4-k>0~, so ~k<4~. The limiting line ~y=x+4~ touches the curve at ~(-1,3)~.",
  ["~k>4~","~k\\le4~","~k<4~","~k<3~"]);
ask("A fractional threshold","Find the least k such that ~y=x+k~ has at least one point in common with ~y=x^2+2x+1~.",
  move,start(3,3,0),"3/4","A level equal to the minimum is allowed. Use a half-unit shift in x.",
  "The equation is ~k=x^2+x+1=(x+1/2)^2+3/4~.",
  "The square is non-negative and vanishes at ~x=-1/2~. The least k is ~3/4~, with contact at ~(-1/2,1/4)~.");
ask("Specify a horizontal separation","The intersections of ~y=x+k~ with ~y=2x^2-3x+1~ differ by 2 in their x-coordinates. Find k.",
  move,start(4,4,0),1,"The root positions are symmetric about the axis of the difference graph.",
  "Rearranging gives ~2(x-1)^2=k+1~. The roots are centred on ~x=1~. A separation of 2 means each is one unit away.",
  "Put ~(x-1)^2=1~ to obtain ~2=k+1~, hence ~k=1~. The roots are 0 and 2.");
ask("Recover both heights","The line ~y=x+5~ meets ~y=x^2-3x+5~ twice. Enter the y-coordinates in increasing order of x.",
  move,start(20,1,0),[5,9],"First find the two x-coordinates, then add 5 to each.",
  "The intersection equation reduces to ~x^2-4x=x(x-4)=0~, giving ~x=0~ and ~x=4~.",
  "Substitution in the line gives heights 5 and 9 in the requested order.","ordered");

section("Rotate about a fixed intercept",undefined,12,[12,13,15,17],
  "Changing m in ~y=mx+k~ with k fixed rotates the line about ~(0,k)~. The discriminant can now be quadratic in m. Find its zeros and test the intervals on both sides. A tangent has one repeated root in x, but there may be more than one possible gradient.",
  ["Tangents from a fixed point","Set ~x^2+4x+1=mx~. The discriminant is ~(4-m)^2-4~. For contact, ~4-m=\\pm2~, giving slopes 2 and 6. With slope 2 the root is −1 and the point is ~(-1,-2)~. With slope 6 the root is 1 and the point is ~(1,6)~."]);
ask("Two slopes from the origin","Find both m for which ~y=mx~ touches ~y=x^2+2x+4~.",
  pivot,start(6,1,0),[-2,6],"Keep both signs when solving the discriminant equation.",
  "The quadratic ~x^2+(2-m)x+4=0~ has discriminant ~(2-m)^2-16~.",
  "For a repeated root require ~2-m=4~ or ~2-m=-4~. Thus ~m=-2~ or ~m=6~.");
ask("Slopes that cut twice","For which m does ~y=mx~ meet ~y=x^2+2x+4~ at two distinct points?",
  pivot,start(-3,1,1),"~m<-2~ or ~m>6~","The quadratic in m must be strictly positive. Try a slope between the boundary values.",
  "The discriminant is ~(m-2)^2-16=(m+2)(m-6)~. At ~m=0~ it is negative.",
  "The factors have the same sign for ~m<-2~ or ~m>6~. These two outer intervals give two crossings.",
  ["~-2<m<6~","~m\\le-2~ or ~m\\ge6~","~m<-2~ or ~m>6~","~m>2~"]);
ask("A pivot below the origin","For ~y=mx-1~ and ~y=x^2-2x+3~, find the smaller tangent gradient.",
  pivot,start(-6,2,0),-6,"Move all terms to the left. Remember to subtract the entire line.",
  "The equation becomes ~x^2-(m+2)x+4=0~. Contact requires ~(m+2)^2=16~.",
  "Thus ~m=-2\\pm4~, giving −6 and 2. The smaller gradient is −6.");
ask("No common points","For which m does ~y=mx+1~ miss the curve ~y=-x^2+2x-3~ completely?",
  pivot,start(2,3,1),"~-2<m<6~","After making the leading coefficient positive, require a negative discriminant.",
  "The equation becomes ~x^2+(m-2)x+4=0~. No real roots means ~(m-2)^2<16~.",
  "Hence ~-4<m-2<4~, so ~-2<m<6~. The boundary slopes both give contact.",
  ["~-2<m<6~","~-2\\le m\\le6~","~m<-2~ or ~m>6~","~m=2~ only"]);
ask("A point already on the curve","Every line ~y=mx+2~ passes through a point on ~y=x^2+2~. Which m gives only that one common point?",
  pivot,start(0,4,0),0,"Factor the equation without cancelling x.",
  "Equating gives ~x^2=mx~, so ~x(x-m)=0~. The roots are 0 and m.",
  "For the roots to coincide require ~m=0~. Otherwise a second distinct point occurs at ~x=m~.");
ask("When no tangent is possible","How many real gradients m make ~y=mx+4~ a tangent to ~y=x^2+3~?",
  pivot,start(0,5,1),0,"Check the smallest possible value of the discriminant as m changes.",
  "The intersection equation is ~x^2-mx-1=0~. Its discriminant is ~m^2+4~, at least 4.",
  "It cannot be zero. No real gradient produces contact, and every such line intersects twice.");

section("Construct a line from its crossings",undefined,10,[18,20,22],
  "For ~f(x)=ax^2+bx+c~, suppose a line meets the curve at horizontal coordinates u and v. Subtracting the line leaves the leading term unchanged. Thus ~f(x)-(mx+k)=a(x-u)(x-v)~. This still works when the two roots coincide, giving a tangent without a difference quotient.",
  ["Work backwards from two roots","For ~f(x)=x^2+3x-4~, request intersections at ~x=-2~ and ~x=3~. The required difference is ~(x+2)(x-3)=x^2-x-6~. Subtract this from f to get ~y=4x+2~. Check the line and curve both give −6 and 14 at the two inputs."]);
ask("Reconstruct a secant","A line cuts ~y=x^2-1~ at ~x=1~ and ~x=3~. Enter its gradient then its y-intercept.",
  build,start(3,1,0),[4,-4],"Find the two heights or use a monic difference with roots 1 and 3.",
  "The two points are ~(1,0)~ and ~(3,8)~. Their gradient is ~8/(3-1)=4~.",
  "Substitute ~(1,0)~ into ~y=4x+k~ to get ~k=-4~. The difference is ~(x-1)(x-3)~.","ordered");
ask("Read the intercept from the product","A line meets ~y=x^2-2x+3~ at ~x=-1~ and ~x=2~. Find its y-intercept.",
  build,start(2,2,1),5,"The constant term of the difference is the product of the two roots.",
  "The monic difference is ~(x+1)(x-2)=x^2-x-2~. Compare constants with ~x^2-2x+3-(mx+k)~.",
  "The constants give ~3-k=-2~, so ~k=5~. The line is ~y=-x+5~.");
ask("Collapse a secant to a tangent","Find the gradient and then the y-intercept of the tangent to ~y=-x^2+2x+4~ at ~x=2~. Use a repeated root.",
  build,start(2,3,1),[-2,8],"The difference must be a negative square, because the curve opens downwards.",
  "The difference is ~-(x-2)^2=-x^2+4x-4~. Subtract this from the quadratic to get ~y=-2x+8~.",
  "At ~x=2~ both heights are 4. The negative square is zero only there, so this is the tangent.","ordered");
ask("A leading coefficient other than one","Which difference graph results from subtracting the line through the points with ~x=-2~ and ~x=0~ on ~y=2x^2+x-2~ from that quadratic?",
  build,start(-2,4,1),"~y=2x(x+2)~","The leading coefficient survives subtraction of a straight line.",
  "The difference has roots −2 and 0. Hence it must be ~Ax(x+2)~ for some non-zero A.",
  "The original quadratic has leading coefficient 2 and the line has no squared term. Therefore ~A=2~.",
  ["~y=x(x+2)~","~y=2x(x-2)~","~y=2x(x+2)~","~y=-2x(x+2)~"]);
ask("How far below the line?","The line joining the points on ~y=x^2-1~ at ~x=1~ and ~x=-3~ lies above the curve between the crossings. Find the maximum vertical distance between them on that interval.",
  build,start(-3,1,1),4,"Complete the square in the difference. A vertical distance is non-negative.",
  "The signed gap is ~(x-1)(x+3)=x^2+2x-3=(x+1)^2-4~.",
  "Its minimum −4 occurs at ~x=-1~, inside the interval. The line is then 4 units above the curve.");

section("Check the permitted part of the graph",undefined,10,[23,24,25,27],
  "A finite line segment may contain fewer intersections than the full line. Solve first and test each x against the stated interval. A filled endpoint is included. A hollow endpoint is excluded. A repeated root counts as one point only when it belongs to the interval.",
  ["A boundary root","For ~y=x^2-1~ and the part of ~y=2x+2~ with ~-1<x\\le3~, solve ~x^2-2x-3=0~. This gives −1 and 3. Exclude −1 and include 3. The only permitted crossing is ~(3,8)~, even though the full line meets twice."]);
ask("Exclude the right end","Find the number of intersections of ~y=x^2-2x-3~ with the part of ~y=x+1~ where ~-2\\le x<4~.",
  windowed,start(4,1,0),1,"Factor the difference and compare each root with both endpoints.",
  "The difference is ~(x+1)(x-4)~, giving roots −1 and 4.",
  "The root −1 lies inside. The endpoint 4 is excluded, leaving only ~(-1,0)~.");
ask("Include both ends","Which common points of ~y=-x^2+4x+1~ and ~y=x+1~ have ~0\\le x\\le3~? Select all that apply.",
  windowed,start(3,2,1),"~(0,1)~|~(3,4)~","Retain both endpoints if they satisfy the equations.",
  "Subtracting the line gives ~-x^2+3x=x(3-x)=0~, so the candidates are 0 and 3.",
  "Both endpoints are included. Their common heights are 1 and 4, giving ~(0,1)~ and ~(3,4)~.",
  ["~(0,1)~","~(3,0)~","~(3,4)~","~(0,0)~"]);
ask("One root outside, one excluded","How many points of ~y=x^2+x-2~ lie on the segment ~y=3x+1~, ~0\\le x<3~?",
  windowed,start(3,3,0),0,"A positive discriminant describes the full line. Check the coordinate restriction as well.",
  "Equating gives ~x^2-2x-3=(x+1)(x-3)=0~. The candidates are −1 and 3.",
  "The first is below 0 and the second is excluded by the strict upper bound. There are no permitted points.");
ask("Tangent outside a half-open interval","Does ~y=x^2-3x+5~ have a common point with ~y=x+1~ for ~-1\\le x<2~? Enter the number of such points.",
  windowed,start(2,4,0),0,"Check the position of the repeated root.",
  "The difference is ~x^2-4x+4=(x-2)^2~. Its only root is 2.",
  "The complete line touches the curve at ~(2,3)~, but 2 is outside the allowed half-open interval. The count is zero.");
ask("Keep an exact boundary","The curve ~y=x^2-2~ meets the x-axis. Which x-coordinate remains if ~-2\\le x\\le1~?",
  windowed,start(1,5,1),"~-\\sqrt2~","Locate the roots between consecutive integers before using the interval.",
  "The equation ~x^2=2~ has roots ~\\pm\\sqrt2~. Since ~1<\\sqrt2<2~, the positive root is too large.",
  "The negative root is between −2 and −1, so only ~-\\sqrt2~ is retained.",
  ["~\\sqrt2~","~-\\sqrt2~","~-2~","~0~"]);

section("Exit check",undefined,7,[28,29,30],
  "State what changes and what remains fixed. A vertical shift changes the constant in the difference, while a rotation changes the linear coefficient. For a segment, include the interval test in your answer.",
  ["Check an alleged tangent","Does ~y=3x-1~ touch ~y=x^2+x~? Their difference is ~x^2-2x+1=(x-1)^2~. There is one repeated root at 1, so the answer is yes. The common point is ~(1,2)~, not the point ~(1,0)~ from the difference graph."]);
ask("Set the upper limit","What is the largest real k for which ~y=x+k~ meets ~y=-x^2-x+3~ at least once?",
  move,start(16,2,1),4,"Find the maximum of the curve height minus x.",
  "Rearrange to ~k=-x^2-2x+3=4-(x+1)^2~. The square cannot be negative.",
  "Thus ~k\\le4~. At 4 the graphs touch at ~(-1,3)~, so 4 is attained.");
ask("Count the missing slopes","How many integer gradients m give no intersection between ~y=mx-1~ and ~y=x^2-2x+3~?",
  pivot,start(-2,2,0),7,"Find the open interval of gradients with negative discriminant.",
  "The difference is ~x^2-(m+2)x+4~. Require ~(m+2)^2-16<0~, giving ~-6<m<2~.",
  "The integers are −5, −4, −3, −2, −1, 0 and 1. The count is 7.");
ask("Construct at a repeated root","The tangent to ~y=2x^2+x-2~ at ~x=0~ has equation ~y=mx+k~. Enter m then k.",
  build,start(0,4,1),[1,-2],"The difference is a quadratic with a double root at zero.",
  "A double root at 0 and leading coefficient 2 give the difference ~2x^2~.",
  "Subtract ~2x^2~ from the curve to obtain the line ~y=x-2~. Its gradient is 1 and its intercept is −2.","ordered");

export const p1CrossingsDeck=assemble(advancedLessons.find(l=>l.id==="p1Crossings")!,groups,cards,{model:probe,seed:start(4,1,0)},{
  hook:"A line slides upwards, then pivots about a fixed point. When can two crossings disappear, and why can rotating the line bring them back?",
  objective:"Link intersections with roots of a difference graph and find complete parameter ranges for crossing, touching or missing a quadratic.",
  success:"I can distinguish a shared height from a zero gap, justify strict and inclusive bounds and construct a line using prescribed roots.",
  codes:"9709 P1 · 1.3 Coordinate geometry · Graphs and equations",
  homework:"Classify the intersections of ~y=x+k~ with ~y=x^2-5x+7~ for every real k. Find both tangents from the origin to ~y=x^2-4x+9~. Count the common points of ~y=x^2~ and ~y=x+2~ for ~-1\\le x<2~.",
  examples,notes:[
    ["Gap","Zeros of the difference give common x-coordinates. Use the original line for the heights."],
    ["Translation","Compare the intercept with the extreme value of the curve minus the fixed linear term."],
    ["Rotation","Check the sign of the discriminant between and beyond the critical slopes."],
    ["Construction","Prescribe two roots of the difference. Repeat a root to construct a tangent."],
    ["Restriction","Apply the stated domain to each root, including any repeated root."]
  ]
});
