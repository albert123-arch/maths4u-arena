import {advancedLessons} from "./public-advanced-lessons";
import type {P1ChordsModel} from "./public-p1-chords-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P1ChordsModel>();
const axis="p1CutAxes",slope="p1CutSlopes",count="p1CutCount",half="p1ChordHalf",slide="p1CutTangent",angle="p1DiameterSecant";
const start=(...v:number[])=>[...v,0];


section("Slice the circle",undefined,7,[1,2,4],
  "A point of intersection must satisfy both equations. For a vertical line substitute its fixed x-coordinate. For a horizontal line fix y. The remaining square can have two real roots, one repeated root or no real roots.",
  ["Crossing a circular park","The boundary is ~(x+1)^2+(y-2)^2=25~ and a path follows ~x=2~. Substitution gives ~9+(y-2)^2=25~, so ~y-2=\\pm4~. The crossings are ~(2,-2)~ and ~(2,6)~. Their average height is 2, the centre height."]);
ask("A vertical slice","Find both y-coordinates where ~x=3~ meets ~x^2+y^2=25~.",
  axis,start(3,1,1),[-4,4],"Keep x fixed at 3 and isolate the square in y.",
  "Substitution gives ~9+y^2=25~, so ~y^2=16~. Both signs are possible.",
  "The heights are −4 and 4. Both points have x-coordinate 3.");
ask("A translated circle","Find the two x-coordinates of the intersections of ~y=2~ with ~(x-2)^2+(y+1)^2=25~.",
  axis,start(2,2,0),[-2,6],"Subtract the squared vertical gap from 25 before taking roots.",
  "The vertical gap from the centre is 3. Thus ~(x-2)^2=25-9=16~.",
  "Solve ~x-2=\\pm4~ to get ~x=-2~ and ~x=6~. Their mean is the centre coordinate 2.");
ask("Match the endpoints","Which points lie on both ~x=-5~ and ~(x+2)^2+(y-3)^2=13~? Select every correct point.",
  axis,start(-5,3,1),"~(-5,1)~|~(-5,5)~","Every answer must have first coordinate −5.",
  "Putting ~x=-5~ gives ~9+(y-3)^2=13~, so ~y-3=\\pm2~.",
  "The heights are 1 and 5. The two ordered pairs are ~(-5,1)~ and ~(-5,5)~.",
  ["~(-5,1)~","~(1,-5)~","~(-5,5)~","~(-5,-1)~"]);
ask("A single crossing","The line ~y=-6~ touches ~(x-2)^2+(y+1)^2=25~. Enter the point of contact in x, y order.",
  axis,start(-6,2,0),[2,-6],"What is left for the horizontal square when the vertical gap is 5?",
  "Putting ~y=-6~ gives ~(x-2)^2+25=25~. The only solution is ~x=2~.",
  "The unique point is ~(2,-6)~. The radius to it is vertical and the given line is horizontal.","ordered");

section("Pair the coordinates",undefined,10,[5,6,8],
  "For a line ~y=mx+c~, replace every y in the circle equation by the entire expression ~mx+c~. Solve for x. Each x gives one specific y on the line. Pairing coordinates from different roots can put a point away from the line.",
  ["A diagonal crossing","Use ~y=2x+1~ in ~x^2+y^2=10~. This gives ~5x^2+4x-9=0~, or ~(x-1)(5x+9)=0~. From ~x=1~ obtain ~y=3~. From ~x=-9/5~ obtain ~y=-13/5~. The second pair checks since ~(81+169)/25=10~."]);
ask("Keep the middle term","Use ~y=x+2~ in ~x^2+y^2=10~. Before any division, write the result as ~2x^2+bx+c=0~. Enter b then c.",
  slope,start(2,4,1),[4,-6],"Expand the whole bracket and subtract 10.",
  "The substitution is ~x^2+(x+2)^2=10~. Expansion gives ~x^2+x^2+4x+4=10~.",
  "Thus ~2x^2+4x-6=0~. The required coefficients are 4 and −6.","ordered");
ask("Which pairs survive?","Select all intersections of ~y=x+2~ and ~x^2+y^2=10~.",
  slope,start(2,4,1),"~(-3,-1)~|~(1,3)~","Factor the quadratic, then use the line for each root separately.",
  "The equation ~2x^2+4x-6=0~ simplifies to ~(x+3)(x-1)=0~. The roots are −3 and 1.",
  "The line gives heights −1 and 3 respectively. Neither point with the reversed y-sign satisfies the line.",
  ["~(-3,-1)~","~(-3,1)~","~(1,-3)~","~(1,3)~"]);
ask("Do not lose a zero root","The line ~y=2x-5~ meets ~x^2+y^2=25~ at ~(0,-5)~ and one other point. Give the other point in x, y order.",
  slope,start(-5,1,2),[4,3],"Factor out x instead of dividing by x.",
  "Substitution gives ~x^2+4x^2-20x+25=25~, so ~5x(x-4)=0~.",
  "The zero root gives the stated point. The other root ~x=4~ gives ~y=8-5=3~, so the second point is ~(4,3)~.","ordered");
ask("Pair two shifted brackets","For ~(x-2)^2+(y+1)^2=25~ and ~y=x-2~, enter the y-coordinates in order of increasing x.",
  slope,start(-2,2,1),[-4,3],"Replace ~y+1~ with ~x-1~ before expanding.",
  "The equation ~(x-2)^2+(x-1)^2=25~ reduces to ~2x^2-6x-20=0~, so ~(x+2)(x-5)=0~.",
  "For ~x=-2~ the height is −4. For ~x=5~ it is 3. This order matches increasing x.","ordered");
ask("Exact diagonal coordinates","Which point where ~y=-x~ meets ~x^2+y^2=25~ has positive x?",
  slope,start(0,1,-1),"~(5\\sqrt2/2,-5\\sqrt2/2)~","Use ~(-x)^2=x^2~ and choose the appropriate sign.",
  "Substitution gives ~2x^2=25~. With x positive, ~x=5/\\sqrt2=5\\sqrt2/2~.",
  "The line requires the opposite sign for y. Both squared coordinates are ~25/2~, so their sum is 25.",
  ["~(5/2,-5/2)~","~(5\\sqrt2/2,-5\\sqrt2/2)~","~(5\\sqrt2/2,5\\sqrt2/2)~","~(-5\\sqrt2/2,5\\sqrt2/2)~"]);

section("Count intersections before solving",undefined,10,[10,12,13],
  "For ~ax^2+bx+c=0~ with non-zero a, the discriminant ~D=b^2-4ac~ counts real roots. A positive D gives a secant, a line cutting the circle twice. Zero gives a tangent. A negative D leaves the line outside. A rescaled quadratic can have a different D with the same sign.",
  ["Move the intercept","For ~x^2+y^2=8~ and ~y=x+k~, substitution gives ~2x^2+2kx+k^2-8=0~. Its discriminant is ~4k^2-8(k^2-8)=64-4k^2~. Two crossings require ~-4<k<4~. At either endpoint the moving line touches the circle."]);
ask("Use the stated quadratic","For ~y=2x+5~ and ~x^2+y^2=10~, substitution gives ~5x^2+20x+15=0~. Find the discriminant of this equation before simplifying it.",
  count,start(5,4,2),100,"Use a = 5, b = 20 and c = 15 in the given form.",
  "Calculate ~20^2-4(5)(15)=400-300=100~.",
  "This positive value gives two intersections. Dividing the equation by 5 first would change the numerical discriminant to 4.");
ask("Move the intercept past contact","How many common points do ~y=2x+8~ and ~x^2+y^2=10~ have?",
  count,start(8,4,2),0,"Only the sign of the discriminant is needed.",
  "Substitution gives ~5x^2+32x+54=0~. Its discriminant is ~1024-1080=-56~.",
  "There are no real roots, so there are zero common points.");
ask("Two parallel tangents","Find both values of k for which ~y=2x+k~ is tangent to ~(x-1)^2+(y-2)^2=20~.",
  count,start(10,5,2),[-10,10],"Put ~u=x-1~. Then ~y-2=2u+k~.",
  "The equation is ~5u^2+4ku+k^2-20=0~. For a repeated root, ~16k^2-20(k^2-20)=0~.",
  "Hence ~400-4k^2=0~, so ~k^2=100~. The values −10 and 10 give tangents on opposite sides.");
ask("Count the integer settings","For how many integer values of k does ~y=x+k~ cut ~x^2+y^2=10~ in two distinct points?",
  count,start(4,4,1),9,"Use a strict inequality and include zero when counting.",
  "The quadratic ~2x^2+2kx+k^2-10=0~ has discriminant ~80-4k^2~. Two roots require ~k^2<20~.",
  "Since ~4^2<20<5^2~, the integers run from −4 to 4 inclusive. There are 9.");
ask("An almost tangent line","The line ~y=-x-6~ and the circle ~(x-2)^2+(y+1)^2=25~ look as though they touch. How many intersection points are there?",
  count,start(-6,2,-1),2,"Avoid deciding from a sketch. Expand both squares exactly.",
  "Substitute to get ~(x-2)^2+(x+5)^2=25~, giving ~2x^2+6x+4=0~.",
  "The discriminant is ~36-32=4>0~. The roots −2 and −1 confirm two different intersections.");

section("Bisect a chord by symmetry",undefined,10,[15,17,19],
  "A chord joins two points of a circle. The perpendicular from the centre C to the chord meets it at its midpoint M because the two right triangles have equal radii and share CM. For a diameter the midpoint is C itself. If the perpendicular distance is d, then the full chord length is ~2\\sqrt{r^2-d^2}~.",
  ["Use half the length","A circle of radius 13 has a chord 10 units long. Split it into halves of length 5. The distance from the centre to the chord is ~\\sqrt{13^2-5^2}=12~. Reflection in the parallel diameter gives a second chord of length 10 at the same distance."]);
ask("Double the half-chord","What is the length of the chord cut from ~x^2+y^2=25~ by ~y=-3~?",
  half,start(-3,1,0),8,"The perpendicular from the centre has length 3. Find one half of the chord.",
  "The half-length is ~\\sqrt{25-9}=4~. Its endpoints have x-coordinates −4 and 4.",
  "Double the half-length to obtain a chord of length 8.");
ask("Place a vertical chord","The line ~x=-1~ cuts ~(x-2)^2+(y+1)^2=25~. Give the midpoint of this chord in x, y order.",
  half,start(-3,2,1),[-1,-1],"The perpendicular through the centre is horizontal.",
  "The centre is ~(2,-1)~. On the perpendicular through it, the height remains −1.",
  "The chord has fixed x-coordinate −1. These lines meet at ~(-1,-1)~, the midpoint.","ordered");
ask("A tilted chord","Give the midpoint of the chord cut by ~y=x+2~ from ~x^2+y^2=10~ in x, y order.",
  half,start(2,4,2),[-1,1],"A perpendicular to the chord through the origin has gradient −1.",
  "The perpendicular is ~y=-x~. Intersect it with the chord line by solving ~-x=x+2~.",
  "Thus ~x=-1~ and ~y=1~. Averaging the endpoints ~(-3,-1)~ and ~(1,3)~ confirms this.","ordered");
ask("Two possible heights for a chord","A horizontal chord of ~(x-2)^2+(y+1)^2=25~ has length 8. Find both possible heights.",
  half,start(3,2,0),[-4,2],"Find the distance to the centre, then move that far up and down from its height.",
  "The half-length is 4, so the perpendicular distance is ~\\sqrt{25-16}=3~.",
  "The centre height is −1. The two levels ~-1-3=-4~ and ~-1+3=2~ are reflections in the horizontal diameter.");
ask("Work entirely with squares","Calculate the squared length of the chord where ~x+y=5~ meets ~(x-1)^2+(y-2)^2=20~.",
  half,start(2,5,3),72,"The perpendicular through the centre has equation ~y=x+1~. Remember that doubling a length multiplies its square by four.",
  "Combining ~y=x+1~ with ~x+y=5~ gives ~M(2,3)~. From ~C(1,2)~, ~CM^2=1^2+1^2=2~.",
  "The half-chord has squared length ~20-2=18~. The full chord has squared length ~4(18)=72~.");

section("Locate the point of contact",undefined,9,[20,21,23],
  "The shortest segment from the centre to a line is perpendicular to it. If its length equals the radius, the perpendicular foot is the only point shared by the line and the circle. To find two parallel tangents, move one radius from the centre in both perpendicular directions.",
  ["Two levels of contact","For ~(x-2)^2+(y+3)^2=16~, a vertical line is tangent when its horizontal distance from the centre is 4. The lines are ~x=-2~ and ~x=6~. Both contacts have height −3. At any other height on those lines the squared distance exceeds 16."]);
ask("Use a perpendicular radius","The line ~3x+4y=25~ is tangent to ~x^2+y^2=25~. Find the contact point in x, y order.",
  slide,start(5,1,0),[3,4],"Use the radius through the origin of gradient ~4/3~.",
  "The tangent gradient is ~-3/4~. Set ~y=4x/3~ in the line to obtain ~3x+16x/3=25~.",
  "This gives ~x=3~ and ~y=4~. The check ~3^2+4^2=25~ places this foot on the circle.","ordered");
ask("A pair of supporting lines","Find both values of k for which ~3x+4y=k~ touches ~(x-2)^2+(y+1)^2=25~.",
  slide,start(-5,2,0),[-23,27],"A perpendicular step of length 5 has changes 3 and 4. Try the step and its reverse.",
  "The centre is ~(2,-1)~. Moving by ~(3,4)~ or ~(-3,-4)~ gives the contacts ~(5,3)~ and ~(-1,-5)~.",
  "Substitution gives ~3(5)+4(3)=27~ and ~3(-1)+4(-5)=-23~. These lines are perpendicular to the radii.");
ask("Choose the correct side","The line ~4x-3y=-14~ touches the circle of centre ~(2,-1)~ and radius 5. Which point is the contact?",
  slide,start(-5,2,1),"~(-2,2)~","The radius direction is perpendicular to a line of gradient ~4/3~. Check the constant as well as the distance.",
  "Moving by ~(-4,3)~ from the centre gives ~(-2,2)~. The step has length 5 and gradient ~-3/4~.",
  "The point gives ~4(-2)-3(2)=-14~. The opposite move reaches ~(6,-4)~, on the other tangent.",
  ["~(6,-4)~","~(-2,2)~","~(-2,-4)~","~(2,-1)~"]);
ask("Slide inside the tangent","The line ~3x+4y=20~ cuts ~x^2+y^2=25~. Calculate the chord length.",
  slide,start(4,1,0),6,"The perpendicular from the origin lies along ~y=4x/3~.",
  "Substituting ~y=4x/3~ gives the midpoint ~(12/5,16/5)~. Its squared distance from the origin is ~(144+256)/25=16~.",
  "The half-chord measures ~\\sqrt{25-16}=3~. The full length is 6.");

section("Find a right angle on a diameter",undefined,7,[24,25,27],
  "If AB is a diameter and P is a different point on the circle, angle APB is a right angle. Joining P to the centre creates two isosceles triangles. Their base angles at A and B add to the angle at P, so that angle is half of 180°. A tangent at A alone gives no triangle.",
  ["Check with squared lengths","For diameter endpoints ~A(-4,0)~ and ~B(4,0)~, take ~P(2,2\\sqrt3)~. This lies on ~x^2+y^2=16~. The squared lengths are ~AP^2=36+12=48~ and ~BP^2=4+12=16~. Their sum 64 equals ~AB^2~, confirming a right angle at P."]);
ask("Find the third vertex","On ~x^2+y^2=25~, take the diameter from ~A(-5,0)~ to ~B(5,0)~. The line ~y=2(x+5)~ meets the circle again at P. Enter P in x, y order.",
  angle,start(2,1,0),[-3,4],"One root must be −5. Factor the quadratic and use the other root.",
  "Substitution gives ~5x^2+40x+75=0~, so ~(x+5)(x+3)=0~.",
  "The root −5 gives A. The other root −3 gives ~y=2(-3+5)=4~, hence ~P(-3,4)~.","ordered");
ask("Use a vertical diameter","The circle ~(x-2)^2+(y+1)^2=25~ has diameter ~A(2,-6)~ to ~B(2,4)~. A line through A meets it again at ~P(6,2)~. Find angle APB in degrees.",
  angle,start(2,2,0),90,"Check that P is a third point on the circle and AB goes through the centre.",
  "The midpoint of AB is ~(2,-1)~. For P, ~4^2+3^2=25~. The three points are distinct.",
  "AB is a diameter, so angle APB is 90°. As a check, PA and PB have gradients 2 and ~-1/2~.");
ask("When does the triangle vanish?","A horizontal line through ~A(-5,0)~ meets ~x^2+y^2=25~ at A and ~B(5,0)~. Why does this construction give no right-angled triangle with diameter AB?",
  angle,start(0,1,0),"The second intersection is already B.","Count distinct points. The two diameter endpoints are already vertices.",
  "Putting ~y=0~ gives ~x^2=25~, with roots −5 and 5. Both points are endpoints of the diameter.",
  "There is no third point P. The angle in a semicircle requires P to be different from A and B.",
  ["The line is a tangent.","The second intersection is already B.","The line misses the circle.","AB is not a diameter."]);
ask("Recover the other gradient","AB is the diameter from ~(-5,0)~ to ~(5,0)~. A line through B of gradient −2 meets the circle again at P. Find the gradient of AP.",
  angle,start(-2,1,1),"1/2","Use the right angle at the third point. Check that the line is neither tangent nor the diameter.",
  "The tangent at B is vertical and the diameter horizontal. A line of gradient −2 therefore gives a distinct third point P.",
  "Since AP is perpendicular to BP, ~-2m=-1~ gives ~m=1/2~. The point ~(3,4)~ also gives ~4/8=1/2~ from A.");

section("Exit check",undefined,7,[28,29,30],
  "Choose a method to suit the question. Use substitution for coordinates, perpendicular distance for a chord and either a repeated root or a perpendicular radius for contact.",
  ["A repeated root checked geometrically","For ~x^2+y^2=8~ and ~y=4-x~, substitution gives ~2(x-2)^2=0~. The contact is ~(2,2)~. Its radius has gradient 1 and the line has gradient −1, agreeing with the repeated root."]);
ask("Keep the greater x-coordinate","The line ~y=-x+2~ meets ~(x+2)^2+(y-3)^2=13~ twice. Give the point with the greater x-coordinate in x, y order.",
  slope,start(2,3,-1),[1,1],"Replace ~y-3~ with ~-x-1~ and use both roots before choosing.",
  "Solve ~(x+2)^2+(x+1)^2=13~. This gives ~2x^2+6x-8=0~, or ~(x+4)(x-1)=0~.",
  "The greater root is 1. Then ~y=-1+2=1~, so the point is ~(1,1)~.","ordered");
ask("Square the whole chord","For ~(x+2)^2+(y-3)^2=13~ find the squared length of the chord on ~x+y=4~.",
  half,start(3,3,3),34,"Find the perpendicular through the centre before using Pythagoras.",
  "The perpendicular ~y=x+5~ meets the chord at ~(-1/2,9/2)~. The squared distance from ~(-2,3)~ is ~2(3/2)^2=9/2~.",
  "The squared half-length is ~13-9/2=17/2~. Multiplying by 4 gives a squared length of 34.");
ask("Solve at the boundary","The line ~y=2x+10~ touches ~(x-1)^2+(y-2)^2=20~. Give the contact point in x, y order.",
  count,start(10,5,2),[-3,4],"After substitution, look for a perfect square.",
  "Expand ~(x-1)^2+(2x+8)^2=20~ to obtain ~5x^2+30x+45=0~, or ~5(x+3)^2=0~.",
  "The repeated root is −3. The line gives ~y=2(-3)+10=4~, so the contact is ~(-3,4)~.","ordered");

export const p1ChordsDeck=assemble(advancedLessons.find(l=>l.id==="p1Chords")!,groups,cards,{model:axis,seed:start(3,1,1)},{
  hook:"A straight path moves across a circular park. Can you predict the last position that touches the park, and how much of the path is inside before then?",
  objective:"Solve line and circle equations together, classify intersections and use symmetry to find chords, tangents and right angles.",
  success:"I can pair both coordinates correctly, identify a repeated root and check a chord or tangent using the radius.",
  codes:"9709 P1 · 1.3 Coordinate geometry · Line and circle intersections",
  homework:"Find both intersections of ~y=x+1~ with ~x^2+y^2=13~. A circle has radius 10 and a chord of length 16. Find the perpendicular distance from its centre to that chord. Find both constants k for which ~y=x+k~ is tangent to ~x^2+y^2=18~.",
  examples,notes:[
    ["Substitution","Keep brackets around the whole line expression. For a vertical line, solve for y."],
    ["Pairing","Use each root in the line to find the matching second coordinate."],
    ["Discriminant","Positive gives two intersections, zero gives tangency and negative gives none."],
    ["Chord","The perpendicular from the centre halves a chord. A full squared length is four times a squared half-length."],
    ["Contact","The radius to the contact point is perpendicular to the tangent."],
    ["Semicircle","A diameter subtends a right angle at a third point on the circle."]
  ]
});
