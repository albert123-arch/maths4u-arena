import {additionalLessons} from "./public-additional-lessons";
import type {AmRangeModel} from "./public-am-range-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmRangeModel>();
const sketch="amSketch",windowed="amRange",order="ordered";
const curve=(h:number,k:number,a:number)=>[h,k,Math.abs(a),Number(a<0)];
const draw=(h:number,k:number,a:number)=>[...curve(h,k,a),0];
const domain=(h:number,k:number,a:number,l:number,r:number,leftOpen=false,rightOpen=false)=>
  [...curve(h,k,a),(l+r)/2,(r-l)/2,Number(leftOpen),Number(rightOpen)];

section("Sketch from landmarks",undefined,9,[1,2,3,5],
  "Draw the axes first. Mark the turning point, the axis of symmetry and the intercepts before joining the points with a smooth curve.",
  ["A sketch without a table","For ~y=(x+2)^2-1~, mark the vertex ~(-2,-1)~ and draw the line ~x=-2~ lightly. Setting ~x=0~ gives ~(0,3)~. Setting ~y=0~ gives ~x+2=\\pm1~, so mark ~(-3,0)~ and ~(-1,0)~. Draw an upward curve symmetric about the line."]);
ask("Find the line of symmetry","Sketch ~y=(x-2)^2-4~. The line of symmetry has equation ~x=p~. What is ~p~?",sketch,draw(2,-4,1),2,
  "Find the input that makes the square vanish.","The smallest value is −4 when ~x-2=0~. The turning point is ~(2,-4)~.","Inputs equally far from 2 give equal squares, so the axis is ~x=2~.");
ask("At the vertical axis","For ~y=6-2(x+1)^2~, mark the vertex and find the y-coordinate where the curve crosses the y-axis. Reveal the intercepts to check.",sketch,draw(-1,6,-2),4,
  "Which coordinate is zero on the y-axis?","The maximum is 6 at ~x=-1~. At the vertical axis ~x=0~.","Substitution gives ~y=6-2(1)^2=4~. Mark ~(0,4)~ below the vertex.");
ask("Two crossings","Find both x-coordinates where ~y=2(x-1)^2-8~ crosses the horizontal axis. Enter them in either order.",sketch,draw(1,-8,2),[-1,3],
  "At each crossing the output is zero.","Solve ~2(x-1)^2=8~ to get ~(x-1)^2=4~.","Thus ~x=1-2=-1~ or ~x=1+2=3~. The crossings lie equally far from ~x=1~.");
ask("Count distinct points","A sketch of ~y=-3(x+2)^2~ touches the x-axis. How many distinct points lie on both the curve and that axis?",sketch,draw(-2,0,-3),1,
  "A repeated solution gives a single point on a sketch.","The square can vanish only at ~x=-2~. All other heights are negative.","Both roots coincide. There is one contact point, ~(-2,0)~.");
ask("Match both equation cards","A downward parabola has vertex ~(2,9)~ and passes through ~(0,5)~. Select every equation that gives this sketch.",sketch,draw(2,9,-1),
  "~y=9-(x-2)^2~|~y=(5-x)(x+1)~",
  "Use the extra point to fix the multiplier, then try expanding the cards.","The vertex gives ~y=a(x-2)^2+9~. At ~(0,5)~, ~4a+9=5~, so ~a=-1~.",
  "Expanding gives ~-x^2+4x+5=(5-x)(x+1)~. The other cards move the vertex or change the stretch.",
  ["~y=9-(x+2)^2~","~y=9-(x-2)^2~","~y=9-2(x-2)^2~","~y=(5-x)(x+1)~"]);

section("Read the range",undefined,10,[6,7,9],
  "The domain contains the allowed inputs. The range contains the outputs they produce. Imagine projecting the curve onto the y-axis.",
  ["Which heights occur?","For ~f(x)=3-(x+2)^2~ on the real line, the top point is ~(-2,3)~. The arms continue downwards, so every height up to and including 3 occurs. The range is ~y\\leq3~. The input −2 belongs to the domain and gives the height 3."]);
ask("A floor above the axis","Choose the range of ~y=2(x-3)^2+1~ when every real input is allowed.",sketch,draw(3,1,2),"~y\\geq1~",
  "List heights, starting at the lowest point.","The square contributes zero at 3 and a positive amount elsewhere.","The curve extends upwards without limit and includes the minimum. Its range is ~y\\geq1~.",
  ["~y\\geq3~","~y>1~","~y\\leq1~","~y\\geq1~"]);
ask("From expanded form to a ceiling","The range of ~y=-2x^2-8x-3~ for all real ~x~ is ~y\\leq m~. Sketch the graph and find ~m~.",sketch,draw(-2,5,-2),5,
  "Complete the square to see the highest point.","Write ~-2(x^2+4x)-3=-2(x+2)^2+5~.","The graph opens downwards and attains 5 at ~x=-2~. Hence ~m=5~.");
ask("A point with no partner","For ~y=3(x+1)^2-6~, which output has exactly one real input?",sketch,draw(-1,-6,3),-6,
  "Picture a horizontal line just touching the curve.","A level above the minimum has one point on each arm. A lower level misses the curve.","At the vertex the arms meet. The single-input output is −6, produced by ~x=-1~.");
ask("Flip the sketch","Start with ~y=2(x-1)^2-3~. Use Turn over to change just the 2 to −2. Which statements hold for the new curve?",sketch,draw(1,-3,2),
  "It has no x-intercept.|Its range is ~y\\leq-3~.",
  "Check the location of the highest point relative to the horizontal axis.","Now ~y=-2(x-1)^2-3~. Its highest possible value is −3, reached at ~x=1~.",
  "Every point is below zero. The range is ~y\\leq-3~ and there are no x-intercepts.",
  ["Its range is ~y\\geq-3~.","It has no x-intercept.","The vertex moves to ~(1,3)~.","Its range is ~y\\leq-3~."]);
ask("Recover the missing constant","A quadratic ~y=x^2-6x+c~ has range ~y\\geq-2~ on the real line. Find its y-intercept.",sketch,draw(3,-2,1),7,
  "The y-intercept is the constant in expanded form.","Complete the square to get ~y=(x-3)^2+c-9~. Its minimum is ~c-9~.",
  "Solving ~c-9=-2~ gives ~c=7~. At ~x=0~ the curve crosses the axis at ~(0,7)~.");

section("Slide a closed domain",undefined,12,[11,12,13,15],
  "Use only the solid arc. Include the turning height when the vertex lies in the domain. Compare both endpoint heights, even if the curve looks symmetric.",
  ["An interval of allowed inputs","Square brackets include the endpoint. For ~y=(x-1)^2+2~ on ~[-1,4]~, the endpoint heights are 6 and 11. The vertex at ~x=1~ gives 2. The unbroken arc covers every height from 2 to 11. Write ~2\\leq y\\leq11~ or ~[2,11]~."]);
ask("The longer arm","Sketch the solid part of ~y=(x+1)^2-2~ for ~-2\\leq x\\leq2~. Give the lowest and then the highest output.",windowed,domain(-1,-2,1,-2,2),[-2,7],
  "Which endpoint is further from the line of symmetry?","The vertex at ~x=-1~ gives −2. The endpoint heights are ~1-2=-1~ and ~9-2=7~.","Every height between the two extremes occurs. The range is ~[-2,7]~.",order);
ask("Only the left arm","The function ~f(x)=2(x-3)^2+1~ has domain ~[-1,1]~. Find the lower and upper limits of its range, in that order.",windowed,domain(3,1,2,-1,1),[9,33],
  "The turning point is outside the solid arc.","As the input moves from −1 to 1, its distance from 3 falls from 4 to 2.","So ~f(1)=2(2^2)+1=9~ and ~f(-1)=2(4^2)+1=33~. Both are included.",order);
ask("A downward arc","Find the range of ~y=8-(x-2)^2~ on ~[0,5]~. Enter its least and greatest values in order.",windowed,domain(2,8,-1,0,5),[-1,8],
  "The vertex is a maximum. Compare the two ends for the minimum.","The turning input 2 is allowed, so 8 occurs. The endpoint heights are 4 and −1.","The lower endpoint of the range comes from ~x=5~. The range is ~[-1,8]~.",order);
ask("Two endpoints, one height","For ~y=4-2x^2~ on ~[-2,2]~, the endpoint heights are equal. How wide is the range, measured as the greatest output minus the least?",windowed,domain(0,4,-2,-2,2),8,
  "Two equal endpoint heights can conceal the turning point.","The ends give ~4-2(4)=-4~. The vertex at ~x=0~ has height 4.","The width is ~4-(-4)=8~.");
ask("Move a viewing frame","For ~y=(x-1)^2~, start with ~[-1,1]~. Slide the interval centre from 0 to 2 without changing its width. By how much does the greatest output change?",windowed,domain(1,0,1,-1,1),0,
  "Compare the two intervals by reflection in ~x=1~.","The first domain gives heights from 0 to 4. The shifted domain ~[1,3]~ reaches its highest value at 3.","Both arcs attain 4 at the outer end. The change is ~4-4=0~.");
ask("A half-unit vertex","Find the range of ~y=2x^2-2x+1~ for ~0\\leq x\\leq2~. Give the lower bound first.",windowed,domain(0.5,0.5,2,0,2),["1/2",5],
  "Complete the square before substituting the endpoints.","Write ~y=2(x-1/2)^2+1/2~. The vertex at ~x=1/2~ gives the minimum ~1/2~.","The endpoints give 1 and 5. Hence ~1/2\\leq y\\leq5~.",order);

section("Which heights survive?",undefined,12,[17,18,19,21],
  "An open end excludes an input. Before excluding its height too, look for a second input that still gives that height.",
  ["Read a hollow circle","A round bracket excludes its endpoint. For ~y=x^2~ on ~(0,3]~, the height 0 would require ~x=0~, which is excluded. The height 9 is attained at 3. The range is ~(0,9]~, meaning ~0<y\\leq9~. In the lab, try including the left end."]);
ask("Close one end","For ~y=(x-2)^2+1~ on ~0\\leq x<4~, which range is correct?",windowed,domain(2,1,1,0,4,false,true),"~[1,5]~",
  "The missing right endpoint has a reflected partner.","The turning point gives 1. The right endpoint would give 5, and the left endpoint actually gives 5.","All intermediate heights occur. The range includes both 1 and 5.",
  ["~(1,5)~","~[1,5)~","~[1,5]~","~(1,5]~"]);
ask("Open both ends","For ~y=5-x^2~ on ~-2<x<2~, select its exact range.",windowed,domain(0,5,-1,-2,2,true,true),"~1<y\\leq5~",
  "Is there any permitted input at which the height is 1?","The vertex is allowed, so the maximum is 5. A height of 1 would need ~x=\\pm2~.","Both of those inputs are excluded. The output can approach 1, so the range is ~1<y\\leq5~.",
  ["~1\\leq y\\leq5~","~1<y<5~","~1<y\\leq5~","~0<y\\leq5~"]);
ask("Remove the vertex","Use ~y=3(x+1)^2-2~ with ~-1<x\\leq1~. Choose the range.",windowed,domain(-1,-2,3,-1,1,true,false),"~(-2,10]~",
  "The turning height needs the one missing input.","The input −1 is excluded, so the curve approaches −2 but never reaches it.","The right endpoint is included and gives ~3(2^2)-2=10~. The range is ~(-2,10]~.",
  ["~[-2,10]~","~(-2,10]~","~[-2,10)~","~(-2,10)~"]);
ask("An unattained upper bound","For ~y=x^2-4x+1~ on ~0<x\\leq3~, find the smallest upper bound of the range. It need not be attained.",windowed,domain(2,-3,1,0,3,true,false),1,
  "Try inputs just to the right of zero.","The curve is ~y=(x-2)^2-3~. Its minimum is −3 and its right endpoint gives −2.","Moving towards 0 from the right gives heights as close to 1 as we wish. The other input giving 1 would be 4. Thus 1 is the upper bound, and there is no maximum.");
ask("Save a missing height","For ~y=(x-1)^2+3~ on ~0<x\\leq4~, the point ~(0,4)~ is missing. Which allowed input still produces height 4?",windowed,domain(1,3,1,0,4,true,false),2,
  "Reflect the hollow point across the line of symmetry.","Solving ~(x-1)^2+3=4~ gives ~x-1=\\pm1~.","The solutions are 0 and 2. Only 2 lies in the domain, so the range still contains 4.");
ask("Test two claims","For ~y=3-2(x+1)^2~ on ~[-2,1)~, select every true statement.",windowed,domain(-1,3,-2,-2,1,false,true),
  "The maximum is 3.|There is no minimum.",
  "Compare both boundary heights with the height of the vertex.","The allowed vertex gives 3. At −2 the height is 1. As the input approaches 1 the height approaches −5.",
  "The input 1 is excluded and its partner −3 is outside. The range is ~(-5,3]~, with no minimum.",
  ["The minimum is 1.","The maximum is 3.","The minimum is −5.","There is no minimum."]);

section("Choose the right domain",undefined,9,[23,24,26],
  "Decide whether every input in an interval is possible. Use the units and the context to distinguish a continuous arc from a collection of points.",
  ["A discrete domain","If ~n~ is a whole number from 0 to 3 and ~y=(n-1)^2~, the outputs in order are 1, 0, 1, 4. The range is the set ~\\{0,1,4\\}~. The continuous curve passes through height 2, but no allowed integer gives that height."]);
ask("Fountain in a photograph","A jet has height ~h=4-(x-2)^2~ metres at horizontal position ~x~ metres. A photograph shows only ~1\\leq x\\leq4~. Enter the least and greatest visible heights, in metres.",windowed,domain(2,4,-1,1,4),[0,4],
  "Is the top of the jet still in the photograph?","At ~x=1~ the jet is 3 m high. At ~x=4~ it reaches ground level.","The peak at ~x=2~ is visible and has height 4 m. The range is 0 to 4 m inclusive.",order);
ask("A dial with five stops","A dial accepts only ~n=0,1,2,3,4~. Its output is ~(n-1)^2+2~. Enter all distinct outputs in any order.","amStops",[...curve(1,2,1),2,2,1],[2,3,6,11],
  "Ignore the sections of the curve between the five permitted inputs.","Substitution in order gives 3, 2, 3, 6 and 11.","The output 3 occurs twice. The range is ~\\{2,3,6,11\\}~.");
ask("Can the sensor read 6?","A sensor uses ~y=9-x^2~. It first accepts real inputs from −2 to 2, then only integer inputs in the same interval. When is an exact reading of 6 possible?","amStops",[...curve(0,9,-1),0,2,0],"Only with real inputs before the restriction",
  "Find the two inputs that would give 6.","The equation ~9-x^2=6~ gives ~x=\\pm\\sqrt{3}~. Both lie strictly between −2 and 2.",
  "Neither is an integer. The integer settings give only 5, 8 and 9.",
  ["With both settings","Only with real inputs before the restriction","Only after restricting to integers","With neither setting"]);
ask("Rebuild the interval","For ~y=(x+1)^2-3~ on ~[-1,b]~ with ~b>-1~, the range is ~[-3,6]~. Find ~b~. Adjust the domain in the lab to test it.",windowed,domain(-1,-3,1,-1,1),2,
  "Only the rising arm is allowed. The right end must give 6.","Solving ~(b+1)^2-3=6~ gives ~b+1=\\pm3~.","The domain requires ~b+1>0~, so ~b=2~. Then the curve rises from −3 to 6.");
ask("A domain that never ends","The lab shows ~f(x)=(x-3)^2+2~ on ~[-3,1]~. Now extend the curve indefinitely to the left. What is the range for ~x\\leq1~?",windowed,domain(3,2,1,-3,1),"~y\\geq6~",
  "Use only the part of the graph on or to the left of 1.","The allowed input closest to 3 is 1, with ~f(1)=6~.","Moving left makes the square arbitrarily large. Every height of at least 6 is attained.",
  ["~y\\geq2~","~2\\leq y\\leq6~","~y>6~","~y\\geq6~"]);

section("Exit check",undefined,8,[28,29,30],
  "Sketch independently before revealing the model. Check a limiting height by finding every input that would give it.",
  ["One final distinction","The curve ~y=1-x^2~ on ~[-1,1]~ has x-intercepts −1 and 1. Its lowest height is 0 and its highest is 1. The range records heights, even when the question also asks you to label the axes."]);
ask("Exit · A sketch from factors","Sketch ~y=(x+3)(1-x)~. Enter the x-coordinate of the vertex, its height and the y-intercept, in that order.",sketch,draw(-1,4,-1),[-1,4,3],
  "The axis lies halfway between the x-intercepts.","The two roots are −3 and 1. Their midpoint is −1. Substituting −1 gives ~2\\times2=4~.","The turning point is ~(-1,4)~. At ~x=0~, the height is ~3\\times1=3~.",order);
ask("Exit · A narrow window","Find the least and greatest outputs, in order, of ~y=2x^2+4x-3~ on ~[-3,0]~.",windowed,domain(-1,-5,2,-3,0),[-5,3],
  "Show on your sketch which part of the curve is allowed.","The completed form is ~2(x+1)^2-5~. Its vertex at −1 gives −5.","The endpoints give 3 and −3. The full range is ~[-5,3]~.",order);
ask("Exit · One end missing","For ~y=6-2(x-1)^2~ on ~-1<x\\leq2~, choose the range.",windowed,domain(1,6,-2,-1,2,true,false),"~(-2,6]~",
  "Find the other input that would give the missing boundary height.","The allowed vertex gives 6. At ~x=2~ the height is 4. The missing left endpoint would give −2.",
  "The only other input giving −2 is 3, outside the domain. Hence ~-2<y\\leq6~.",
  ["~[-2,6]~","~(-2,6]~","~[4,6]~","~(-2,6)~"]);

export const amRangeDeck=assemble(additionalLessons[1],groups,cards,{model:windowed,seed:domain(0,1,1,-2,2,true,false)},{
  hook:"If you remove one endpoint of a parabola, must its height disappear from the range?",
  objective:"Use a turning point and intercepts to sketch a quadratic, then find the range for a specified domain.",
  success:"I can label the important points and explain whether each boundary height is actually reached.",
  codes:"0606 · 2.2 · Quadratic functions",
  homework:"Draw two different domains for y = 4 − x² that both give the range [0, 4]. Exclude one endpoint in each domain. Explain why each height still occurs.",
  examples,notes:[
    ["Sketch","For ~y=a(x-h)^2+k~ with ~a\\ne0~, mark ~(h,k)~ and the axis ~x=h~. The sign of ~a~ gives the direction of the arms."],
    ["Intercepts","Put ~x=0~ for the vertical intercept. Solve ~y=0~ for the horizontal intercepts."],
    ["Range","Read the heights of the allowed points. For a continuous arc, compare the two boundary heights and any included vertex."],
    ["Inclusion","A square bracket includes an endpoint. A round bracket excludes it. Look for a second input before leaving out a height."],
    ["Discrete inputs","For a finite list of inputs, calculate each output and list each distinct height once."]
  ]
});
