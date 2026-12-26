import {additionalLessons} from "./public-additional-lessons";
import type {AmLineCircleModel} from "./public-am-line-circle-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmLineCircleModel>();
const axis="amAxisCuts",slope="amSlopeCuts",count="amMeetCount",chord="amChordFoot",family="amMovingLine";
const start=(...v:number[])=>[...v,0];

section("Fix one coordinate",undefined,9,[1,3,5],
  "At a meeting point both equations hold. For a horizontal line ~y=k~, substitute k for y. For a vertical line ~x=k~, substitute k for x. The remaining squared difference can be positive, zero or negative. This gives two, one or no real points respectively.",
  ["A path across a circular garden","The garden edge is ~(x-2)^2+(y+1)^2=25~ and a path runs along ~y=2~. Substitution gives ~(x-2)^2=25-9=16~. Hence ~x=2\\pm4~ and the two crossings are ~(-2,2)~ and ~(6,2)~. Both heights must equal 2."]);
ask("Fixed height","The line ~y=6~ crosses ~(x+1)^2+(y-2)^2=25~. Give the two x-coordinates.",axis,start(1,0,6),[-4,2],
  "The vertical distance from the centre is 4.","Substituting gives ~(x+1)^2+16=25~, so ~x+1=\\pm3~.",
  "Subtract 1. The crossings are ~(-4,6)~ and ~(2,6)~.");
ask("Fixed horizontal position","Find both y-coordinates where ~x=2~ meets ~(x+1)^2+(y-2)^2=25~.",axis,start(1,1,2),[-2,6],
  "The known horizontal change is 3.","~9+(y-2)^2=25~, so ~y-2=\\pm4~.",
  "Adding 2 gives ~y=-2~ or ~y=6~. Each point has x-coordinate 2.");
ask("A single contact","The circle ~(x-3)^2+(y+2)^2=16~ meets ~x=7~ in one point. Enter its x- then y-coordinate.",axis,start(2,1,7),[7,-2],
  "The first square uses the entire squared radius.","~16+(y+2)^2=16~ requires ~y+2=0~.",
  "The only point is ~(7,-2)~. The vertical line is tangent there.","ordered");
ask("Which route misses?","Which line has no real point in common with ~(x-3)^2+(y+2)^2=16~?",axis,start(2,0,0),"~y=3~",
  "Compare the distance of the line from ~(3,-2)~ with the radius 4.","The lines ~x=7~ and ~y=-6~ are 4 units from the centre. The line ~x=0~ is 3 units away.",
  "The line ~y=3~ lies 5 units above the centre. Substitution would require ~(x-3)^2=-9~.",
  ["~x=7~","~y=-6~","~y=3~","~x=0~"]);
ask("A pair of exact answers","The line ~y=-1~ cuts ~(x-3)^2+(y+2)^2=16~. The two x-coordinates are ~p\\pm\\sqrt q~, where p and q are integers. Enter p and q.",axis,start(2,0,-1),[3,15],
  "Keep the square root exact.","The vertical change is 1. Thus ~(x-3)^2=16-1=15~.",
  "Hence ~x=3\\pm\\sqrt{15}~, so ~p=3~ and ~q=15~.","ordered");

section("Pair the coordinates",undefined,13,[6,7,9,11],
  "When ~y=mx+k~, replace every y by the whole expression, keeping brackets. Solve the resulting quadratic in x. Put each root back into the line separately. Pairing one root with the height of the other can give a point that fails both equations.",
  ["Two sloping crossings","Intersect ~x^2+y^2=13~ and ~y=x-1~. Expanding gives ~2x^2-2x-12=0~. Divide by 2 and factor as ~(x-3)(x+2)=0~. The points are ~(3,2)~ and ~(-2,-3)~. At the second point, ~4+9=13~ and ~-3=-2-1~."]);
ask("A rising line","The line ~y=x+1~ meets ~x^2+y^2=25~. Enter the coordinates of the point with the smaller x-value, x first.",slope,start(3,1,1),[-4,-3],
  "Expand ~(x+1)^2~ before collecting terms.","~x^2+(x+1)^2=25~ simplifies to ~x^2+x-12=0~, or ~(x+4)(x-3)=0~.",
  "The smaller root is ~-4~, so ~y=-4+1=-3~. The other point is ~(3,4)~.","ordered");
ask("Cancel the linear terms","The line ~y=2x~ cuts ~(x-2)^2+(y+1)^2=10~. Enter both possible values of x.",slope,start(4,2,0),[-1,1],
  "Use ~(2x+1)^2~ for the second square.","~x^2-4x+4+4x^2+4x+1=10~ gives ~5x^2=5~.",
  "Thus ~x=\\pm1~. The corresponding points are ~(-1,-2)~ and ~(1,2)~.");
ask("Keep the heights attached","Select every intersection of ~y=-2x+5~ and ~(x+1)^2+(y-2)^2=25~.",slope,start(1,-2,5),"~(-1,7)~|~(3,-1)~",
  "The higher point has the smaller x-value because the gradient is negative.","~(x+1)^2+(-2x+3)^2=25~ reduces to ~x^2-2x-3=0~. The roots are −1 and 3.",
  "Substitution into the line gives 7 at ~x=-1~ and −1 at ~x=3~. The other pairings fail the line equation.",
  ["~(-1,-1)~","~(-1,7)~","~(3,7)~","~(3,-1)~"]);
ask("An oblique diameter","A line ~y=x+3~ passes through the circle ~(x+2)^2+(y-1)^2=8~. Find the smaller x-coordinate and then the larger y-coordinate of the two intersections.",slope,start(5,1,3),[-4,3],
  "After substitution the two squares are identical.","~2(x+2)^2=8~ gives ~x=-4~ or 0. The points are ~(-4,-1)~ and ~(0,3)~.",
  "The requested values are −4 and 3. The midpoint ~(-2,1)~ is the centre, so the chord is a diameter.","ordered");
ask("Do not round the roots","Which pair lies on both ~y=x~ and ~x^2+y^2=25~? Write ~u=5\\sqrt2/2~.",slope,start(3,1,0),"~(-u,-u)~ and ~(u,u)~",
  "The two coordinates at each point must be equal.","Solving ~2x^2=25~ gives ~x=\\pm5/\\sqrt2=\\pm u~.",
  "Since ~y=x~, each point uses the same sign twice. The points are ~(-u,-u)~ and ~(u,u)~.",
  ["~(-u,u)~ and ~(u,-u)~","~(-5,-5)~ and ~(5,5)~","~(-u,-u)~ and ~(u,u)~","~(0,5)~ and ~(5,0)~"]);
ask("Recover the other crossing","One intersection of ~y=x~ and ~(x-2)^2+(y-1)^2=13~ is ~(4,4)~. Find the other point, entering x and then y.",slope,start(11,1,0),[-1,-1],
  "Use the known root 4 to help factor the quadratic.","~(x-2)^2+(x-1)^2=13~ reduces to ~x^2-3x-4=0~.",
  "Factoring as ~(x-4)(x+1)=0~ gives the other root ~x=-1~. Then ~y=-1~.","ordered");

section("Count before solving",undefined,10,[12,13,14,16],
  "For the quadratic ~Ax^2+Bx+C=0~ obtained after substitution, calculate ~\\Delta=B^2-4AC~. A positive discriminant gives two points and the segment between them is a chord. Zero gives a tangent. A negative discriminant gives no real intersection. The lower graph shows why the number of roots changes.",
  ["Test one intercept","With ~y=x+2~ and ~x^2+y^2=8~ we get ~2x^2+4x-4=0~. Its discriminant is ~16+32=48~. The line cuts the circle twice. Dividing the equation by 2 changes the discriminant to 12 but keeps the sign and both roots."]);
ask("Use the given coefficients","For ~y=x+3~ and ~x^2+y^2=8~, substitution gives ~2x^2+6x+1=0~. Enter the discriminant of this equation and then the number of distinct meeting points.",count,start(9,1,3),[28,2],
  "Use the displayed quadratic without rescaling it.","~\\Delta=6^2-4(2)(1)=36-8=28~.",
  "The value is positive, so the line meets the circle in two distinct points.","ordered");
ask("Where the roots merge","Find the point of contact between ~y=x+4~ and ~x^2+y^2=8~. Give x and then y.",count,start(9,1,4),[-2,2],
  "Look for a repeated factor.","~2x^2+8x+8=0~ is ~2(x+2)^2=0~, so the repeated root is −2.",
  "There is only one point. It is ~(-2,2)~ since ~y=-2+4=2~.","ordered");
ask("One more unit","For ~y=x+5~ and ~x^2+y^2=8~, use the quadratic with leading coefficient 2. Enter its discriminant and then the number of real intersections.",count,start(9,1,5),[-36,0],
  "The new constant is ~5^2-8~.","The quadratic is ~2x^2+10x+17=0~. Hence ~\\Delta=100-136=-36~.",
  "The discriminant is negative. The line misses the circle, so there are zero intersection points.","ordered");
ask("A repeated root off the axes","Classify the line ~y=2x+1~ relative to ~(x-1)^2+(y+2)^2=5~.",count,start(8,2,1),"Tangent at ~(-1,-1)~",
  "Take care with the expression ~y+2~.","~(x-1)^2+(2x+3)^2=5~ gives ~5x^2+10x+5=0~.",
  "The left side is ~5(x+1)^2~. The repeated x-value is −1 and the line gives ~y=-1~.",
  ["No meeting points","Tangent at ~(1,3)~","Tangent at ~(-1,-1)~","Two different points"]);
ask("Start in expanded form","Intersect ~x^2+y^2+4x-1=0~ with ~y=2x~. Give the larger x-coordinate and its corresponding y-coordinate as exact values.",count,start(13,2,0),["1/5","2/5"],
  "Substitute first. There is no need to find the centre.","~5x^2+4x-1=0~ has discriminant 36, so there are two points. Factoring gives ~(5x-1)(x+1)=0~.",
  "The larger root is ~1/5~. Substitution gives ~y=2/5~. The other point is ~(-1,-2)~.","ordered");

section("From points to chord length",undefined,12,[17,18,20,22],
  "For two intersections A and B, find the chord length by taking the distance between the points. Alternatively, let M be the foot of the perpendicular from centre O to the line. The right triangles OMA and OMB have equal hypotenuses and a common side, so M bisects the chord. Hence ~AB=2\\sqrt{r^2-OM^2}~. A line through O cuts a diameter.",
  ["Use the nearer distance","The centre is ~(0,0)~ and the radius is 5. The line ~y=-4~ is 4 units from the centre. Each half of the chord measures ~\\sqrt{25-16}=3~. The full chord measures 6, agreeing with endpoints ~(-3,-4)~ and ~(3,-4)~."]);
ask("A cross-section of a pond","A straight bridge follows ~y=3~ across the pond ~x^2+y^2\\leq25~. One coordinate unit is 1 metre. How many metres of the bridge are over the pond?",chord,start(3,0,3),8,
  "Use the right triangle from the centre to the midpoint and one end of the bridge.","The perpendicular distance is 3 m and the radius is 5 m, so half the length over water is ~\\sqrt{25-9}=4~ m.",
  "Double that half to obtain 8 m.");
ask("The midpoint of a sloping chord","The line ~y=x+1~ cuts ~x^2+y^2=25~ at ~(-4,-3)~ and ~(3,4)~. Enter the midpoint coordinates, then the squared chord length.",chord,start(3,1,1),["-1/2","1/2",98],
  "Average the coordinates for the centre of the segment. Use differences for the length.","The midpoint is ~((-4+3)/2,(-3+4)/2)=(-1/2,1/2)~.",
  "The changes along the chord are 7 and 7. Its squared length is ~49+49=98~.","ordered");
ask("Distance from the centre","The line ~y=2x-6~ cuts ~(x+1)^2+(y-2)^2=25~ at ~(2,-2)~ and ~(4,2)~. Find the squared distance from the centre to the line.",chord,start(1,2,-6),20,
  "The closest point on the line is the midpoint of the chord.","The midpoint is ~(3,0)~. The centre is ~(-1,2)~.",
  "The squared distance is ~(3+1)^2+(0-2)^2=16+4=20~. This is less than 25 as required.");
ask("Use a perpendicular line","The line ~y=x+6~ meets ~x^2+y^2=20~ at A and B. Find the squared distance from the origin to the line, then ~AB^2~.",chord,start(10,1,6),[18,8],
  "The perpendicular through the origin has equation ~y=-x~.","Solving ~-x=x+6~ gives ~M(-3,3)~ and ~OM^2=9+9=18~.",
  "The half-chord has squared length ~20-18=2~. Doubling the length multiplies the square by 4, so ~AB^2=8~.","ordered");
ask("Find the diameter line","The circle is ~(x-1)^2+(y-2)^2=20~. Which equation cuts out the longest chord?",chord,start(6,2,1),"~y=2x~",
  "A longest chord passes through the centre.","Substitute the centre ~(1,2)~ into the four lines. Their y-values at ~x=1~ are 3, 2, 1 and 0 respectively.",
  "Only ~y=2x~ passes through the centre. Its chord is a diameter of length ~2\\sqrt{20}=4\\sqrt5~.",
  ["~y=2x+1~","~y=2x~","~y=2x-1~","~y=2x-2~"]);
ask("Recover two levels","Horizontal lines cut chords of length 6 on the circle ~x^2+y^2=25~. Find both possible values of the level k in ~y=k~.",chord,start(3,0,0),[-4,4],
  "Use half the given chord length.","The half-length is 3, so the squared distance from the centre is ~25-9=16~.",
  "The distance is 4. The line can lie 4 units above or below the centre, giving ~k=\\pm4~.");

section("Move a parallel line",undefined,9,[23,24,26],
  "Let ~y=mx+k~ and vary k. Find the two tangent values by setting the discriminant equal to zero. To see the pattern for centre ~(a,b)~, put ~X=x-a~, ~Y=y-b~ and ~h=ma+k-b~. Then ~Y=mX+h~. Substitution gives ~(1+m^2)X^2+2mhX+h^2-r^2=0~. Its discriminant is ~4((1+m^2)r^2-h^2)~. Between the tangent values the line cuts a chord.",
  ["An interval of intercepts","For ~x^2+y^2=20~ and ~y=2x+k~, substitution gives ~5x^2+4kx+k^2-20=0~. Then ~\\Delta=400-4k^2~. There are two intersections if ~-10<k<10~. The endpoints give tangency. Outside the closed interval there is no intersection."]);
ask("Locate the boundaries","For ~y=x+k~ and ~x^2+y^2=8~, give both values of k for which the line is a tangent.",family,start(7,1),[-4,4],
  "Find the values where the two roots become one.","Substitute to get ~2x^2+2kx+k^2-8=0~. Its discriminant is ~4k^2-8(k^2-8)=64-4k^2~.",
  "Setting this equal to zero gives ~k^2=16~, so ~k=-4~ or ~4~.");
ask("A translated centre","For which values of k does ~y=x+k~ meet ~(x+2)^2+(y-1)^2=8~ in two distinct points?",family,start(1,3),"~-1<k<7~",
  "The line through the centre has intercept 3.","Here ~h=-2+k-1=k-3~ and ~\\Delta=4(16-(k-3)^2)~.",
  "We need ~-4<k-3<4~, so ~-1<k<7~. At either endpoint the line is tangent.",
  ["~-4<k<4~","~-1\\leq k\\leq7~","~-1<k<7~","~k<-1~ or ~k>7~"]);
ask("Count contact as a meeting","The line ~y=2x+k~ must meet ~(x-1)^2+(y+2)^2=5~ at least once. Find the smallest allowed k and the largest allowed k, in order.",family,start(2,0),[-9,1],
  "At least one point allows the discriminant to be zero.","Use ~h=2+k+2=k+4~. The discriminant condition is ~25-(k+4)^2\\geq0~.",
  "Thus ~-5\\leq k+4\\leq5~ and ~-9\\leq k\\leq1~. Both endpoints are included.","ordered");
ask("Count the integer routes","How many integer values of k make ~y=-2x+k~ cut a chord of positive length on ~(x-1)^2+(y-2)^2=20~?",family,start(4,4),19,
  "Find the tangent values first. Exclude both.","Here ~h=-2+k-2=k-4~. Two intersections require ~(k-4)^2<5(20)=100~, giving ~-6<k<14~.",
  "The integers run from −5 to 13 inclusive. There are ~13-(-5)+1=19~ of them.");
ask("Keep the line outside","Select the condition for ~y=3x+k~ to miss the circle ~(x-2)^2+(y+1)^2=10~.",family,start(3,0),"~k<-17~ or ~k>3~",
  "A negative discriminant gives no real meeting points.","With ~h=6+k+1=k+7~, require ~100-(k+7)^2<0~.",
  "Thus ~k+7<-10~ or ~k+7>10~. This gives ~k<-17~ or ~k>3~. The endpoints are tangent cases.",
  ["~-17<k<3~","~k\\leq-17~ or ~k\\geq3~","~k<-17~ or ~k>3~","~k<-3~ or ~k>17~"]);

section("Exit check",undefined,7,[28,29,30],
  "Choose the shortest route for a fixed coordinate, a sloping line or a moving intercept. Check both coordinates of each crossing. Decide whether the endpoints of an interval belong in your answer.",
  ["A negative gradient","On ~y=3-x~ and ~x^2+y^2=9~, substitution gives ~2x(x-3)=0~. The two points are ~(0,3)~ and ~(3,0)~. Both give 9 in the circle equation and 3 for ~x+y~."]);
ask("Exit · a vertical diameter","Where does ~x=3~ meet ~(x-3)^2+(y+2)^2=16~? Give both y-coordinates.",axis,start(2,1,3),[-6,2],
  "The horizontal difference vanishes.","~(y+2)^2=16~ gives ~y+2=\\pm4~.",
  "The heights are −6 and 2. Their difference is the diameter 8.");
ask("Exit · the higher crossing","The line ~y=x+2~ crosses ~(x+1)^2+(y-2)^2=25~ twice. Enter the x- and y-coordinates of the higher point.",slope,start(1,1,2),[3,5],
  "Here ~y-2=x~. Use the positive gradient to identify the higher point.","Substitute to obtain ~(x+1)^2+x^2=25~. This reduces to ~x^2+x-12=0~, with roots −4 and 3.",
  "The two points are ~(-4,-2)~ and ~(3,5)~. The second has the larger y-coordinate.","ordered");
ask("Exit · two limiting intercepts","Find the two values of k for which ~y=2x+k~ is tangent to ~(x+2)^2+y^2=5~.",family,start(6,4),[-1,9],
  "The intercept through the centre is 4. The tangent values are equally far from it.","Here ~h=-4+k=k-4~. A zero discriminant requires ~(k-4)^2=5(1+2^2)=25~.",
  "Solving ~k-4=\\pm5~ gives ~k=-1~ or 9.");

export const amLineCircleDeck=assemble(additionalLessons[58],groups,cards,{model:count,seed:start(9,1,3)},{
  hook:"As a straight route moves across a circular lake, when do two crossings merge into one?",
  objective:"Solve a line and circle simultaneously, classify intersections and use the geometry of the resulting chord.",
  success:"I can pair both coordinates, explain the sign of the discriminant and find the limiting positions of a moving line.",
  codes:"0606 · 8.2 · Intersections with a straight line",
  homework:"Find the crossings of ~y=2x-5~ with ~x^2+y^2=25~ and the exact chord length. Find the values of k for which ~y=x+k~ cuts ~(x-1)^2+(y-1)^2=2~ twice. Classify the line ~x=-1~ for that same circle.",
  examples,notes:[
    ["Axes","For a vertical line substitute x. For a horizontal line substitute y."],
    ["Slopes","Keep brackets around ~mx+k~ and recover the matching y-value for each root."],
    ["Discriminant","Two points, one point or none correspond to ~\\Delta>0~, ~\\Delta=0~ or ~\\Delta<0~."],
    ["Chord","With M the midpoint and O the centre, ~AB^2=4(r^2-OM^2)~."],
    ["Motion","Tangency gives the boundary. Test whether the question allows equality."]
  ]
});
