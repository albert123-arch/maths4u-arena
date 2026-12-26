import {assemble,type Model} from "./public-lesson";
import {additionalLessons} from "./public-additional-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const pair="amPair",match="csMatch",tiles="csTiles",bounds="amBounds";
const coordinate="ordered";
const v=(h:number,k:number,a:number,d=1)=>[h,k,Math.abs(a),Number(a<0),d];
const interval=(h:number,k:number,a:number,centre:number,radius=2)=>[...v(h,k,a,centre),radius];

section("Make a square",undefined,9,[1,2,3,4],
  "Split the linear term into two equal strips. Predict the area of the missing corner before restoring it.",
  ["Keep the area unchanged","The two strips in ~x^2+8x~ each have width 4. Adding 16 makes a square, so ~x^2+8x+1=(x+4)^2-15~. Expand to check the constant."]);
ask("Split the border","A square tile has side ~x~ cm. Two rectangular strips, each of length ~x~ cm, are fitted along adjacent edges. Their total area is ~6x~ cm². Find the width in cm of each strip if they have equal widths.",tiles,[3,10,0],3,
  "Write the combined area as twice the area of one strip.","With width ~w~, the two areas add to ~2wx=6x~.","The length is positive, so dividing by ~2x~ gives ~w=3~ cm.");
ask("Fill the corner","In the model, add strips of width 3 cm along two edges of a square. The outer square has side ~x+3~ cm. How many square centimetres are missing before you fill the corner?",tiles,[3,10,0],9,
  "The gap has two sides of length 3 cm.","The two strips leave a corner measuring 3 cm by 3 cm.","Its area is ~3^2=9~ cm². Hence ~x^2+6x+9=(x+3)^2~.");
ask("Balance the constant","Find ~k~ so that ~x^2+6x+4=(x+3)^2+k~ for every real ~x~.",tiles,[3,10,1],-5,
  "Expand the square and compare the constants.","The square contains a constant 9, but the expression needs 4.","We need ~9+k=4~, so ~k=-5~. The identity works for negative inputs too.");
ask("A negative middle term","Write ~x^2-10x+7~ as ~(x-h)^2+k~. Enter ~h~ and then ~k~.",match,[1,-10,7,1],[5,-18],
  "Match the middle term with ~-2hx~.","Half of −10 is −5, so the square is ~(x-5)^2~.","Subtract the extra 25. The result is ~(x-5)^2-18~, giving ~h=5~ and ~k=-18~.",coordinate);
ask("Spot the missing adjustment","Which expression equals ~x^2+12x-2~ for every real input?",match,[1,12,-2,0],"~(x+6)^2-38~",
  "What constant does the bracket create when you square it?","The coefficient of ~x~ gives a shift of 6. Expanding introduces 36.","We need ~36-38=-2~, so the expression is ~(x+6)^2-38~.",
  ["~(x+6)^2-2~","~(x+6)^2-38~","~(x-6)^2+34~","~(x+12)^2-146~"]);

section("Locate the turn",undefined,10,[6,7,8,9],
  "Decide which way the curve opens. Separate the x-coordinate of the turning point from the extreme value.",
  ["When is equality possible?","For real ~x~, ~(x+1)^2\\geq 0~. So ~4(x+1)^2-6\\geq-6~, with equality at ~x=-1~. The vertex is ~(-1,-6)~. The minimum value is just ~-6~."]);
ask("Name the vertex","For ~f(x)=3(x+2)^2-5~, give the coordinates of the turning point. Enter ~x~ first, then ~f(x)~.",pair,v(-2,-5,3),[-2,-5],
  "Which input makes the bracket zero?","At ~x=-2~ the squared term vanishes, leaving ~f(-2)=-5~.","Every other input gives a positive contribution. The vertex is ~(-2,-5)~.",coordinate);
ask("Which number is the maximum?","For real ~x~, find the maximum value of ~g(x)=11-2(x-3)^2~.",pair,v(3,11,-2),11,
  "Think about the sign of the quantity subtracted from 11.","The expression ~2(x-3)^2~ is non-negative. Thus ~g(x)\\leq 11~.","At ~x=3~ the subtracted term is zero. The maximum value is 11.");
ask("Keep the vertex fixed","Turn ~y=2(x-1)^2+3~ over by changing only the coefficient 2 to −2. Select every true statement about the new graph.",pair,v(1,3,2),"The vertex stays at (1, 3).|The maximum is 3.",
  "Test the centre and a point one unit away.","The zero of the bracket is still 1 and the constant outside is still 3.","Away from the centre a positive amount is subtracted. The vertex stays at (1, 3) and is now a maximum.",
  ["The minimum is 3.","The vertex stays at (1, 3).","The vertex moves to (−1, 3).","The maximum is 3."]);
ask("Two equal readings","The model shows ~y=2(x-1)^2+3~. One input is −1. Give the other input with the same height, then the common height.",pair,v(1,3,2,2),[3,11],
  "Reflect the input in the vertical line ~x=1~.","The input −1 lies two units to the left of 1. The matching input is ~1+2=3~.","Both squared distances are 4. Both heights are ~2(4)+3=11~.",coordinate);
ask("Double the distance","On ~y=a(x-h)^2+k~, with ~a\\ne0~, the horizontal distance from the vertex changes from 1 to 2. By what factor does the vertical distance from the vertex change?",pair,v(-1,2,-3),4,
  "Look at the distance from the turning height, not the height above zero.","At distance ~d~ from the axis the vertical distance is ~|a|d^2~.","Doubling ~d~ multiplies this distance by ~2^2=4~.");

section("Scale the correction",undefined,13,[11,12,14,16],
  "Factor the leading coefficient out of both variable terms. The same coefficient multiplies the correction.",
  ["Keep the multiplier","For ~3x^2-12x+1~, write ~3(x^2-4x)+1~. This is ~3((x-2)^2-4)+1~. Hence ~3(x-2)^2-11~ has minimum −11 at ~x=2~."]);
ask("Before you halve","Write ~4x^2+16x+1~ as ~4(x^2+px)+1~. Give ~p~, then the number added to ~x~ inside the completed square.",match,[4,16,1,0],[4,2],
  "Divide the two variable terms by 4 first.","The linear coefficient inside the bracket is ~16/4=4~.","Half of 4 is 2, so ~x^2+4x=(x+2)^2-4~.",coordinate);
ask("Why is the correction doubled?","A student writes ~2x^2+12x+7=2(x+3)^2-2~. Replace −2 with the correct constant.",match,[2,12,7,0],-11,
  "Evaluate both sides at zero. Does the proposed constant work?","The square introduces ~2(3^2)=18~ as the constant term.","The original constant is 7. We need ~7-18=-11~, so the expression is ~2(x+3)^2-11~.");
ask("An extreme below zero","Find the minimum value of ~3x^2+12x+5~ over all real inputs.",match,[3,12,5,1],-7,
  "First factor 3 out of both variable terms.","Write ~3(x^2+4x)+5=3(x+2)^2-12+5~.","The square vanishes at ~x=-2~, so the minimum is ~-12+5=-7~.");
ask("A negative multiplier","Find the maximum of ~p(x)=-2x^2+16x-27~. Enter the input first, then the maximum value.",pair,v(4,5,-2),[4,5],
  "Factor out −2. Pay particular attention to the sign of the correction.","We get ~-2(x^2-8x)-27=-2(x-4)^2+32-27~.","So ~p(x)=5-2(x-4)^2\\leq5~. Equality occurs at ~x=4~.",coordinate);
ask("A negative maximum","For real ~x~, find the greatest value of ~-3x^2-6x-8~.",pair,v(-1,-5,-3),-5,
  "A maximum can be negative. Find the largest value the negative square can contribute.","Write ~-3(x^2+2x)-8=-3(x+1)^2-5~.","The largest contribution from the negative square is zero at ~x=-1~. The maximum is −5.");
ask("An exact fractional turn","Find the turning point of ~2x^2-6x+1~. Give the two coordinates in order as exact values.",match,[2,-6,1,1],["3/2","-7/2"],
  "Halve −3 after taking out the factor 2.","Complete the square to obtain ~2(x-3/2)^2-2(9/4)+1~.","The result is ~2(x-3/2)^2-7/2~. The minimum occurs at ~(3/2,-7/2)~.",coordinate);

section("Work backwards",undefined,10,[17,19,20],
  "Reconstruct a curve from its turning point. Test whether one piece of information really fixes the sign.",
  ["Use a second point","A parabola has vertex ~(1,-3)~. Write ~y=a(x-1)^2-3~. If it goes through ~(3,9)~, then ~9=4a-3~, so ~a=3~. A positive coefficient confirms a minimum."]);
ask("Lift the curve","The minimum of ~x^2-8x+c~ is 6. Find ~c~. Raise the model vertex to check your answer.",pair,v(4,2,1),22,
  "Write the minimum in terms of ~c~ before using the 6.","We have ~(x-4)^2+c-16~. The minimum is ~c-16~.","Solving ~c-16=6~ gives ~c=22~.");
ask("Choose a ceiling","The greatest value of ~-2x^2+12x+c~ is 7. Find ~c~. Adjust the height in the model to test it.",pair,v(3,3,-2),-11,
  "Substitute the turning input into the original expression.","The expression equals ~-2(x-3)^2+18+c~, with a maximum at 3.","Hence ~18+c=7~, giving ~c=-11~.");
ask("A bridge designer’s curve","The top of an arch is at ~(2,6)~. Its height follows ~y=a(x-2)^2+6~ and it passes through ~(0,2)~. Find ~a~. Try different stretches in the model.",pair,v(2,6,-2,2),-1,
  "The second point fixes the amount of stretch.","Substituting the point gives ~2=4a+6~.","Then ~4a=-4~, so ~a=-1~. The curve does open downwards.");
ask("Two possible coefficients","For real ~x~, the minimum of ~x^2+bx+10~ is 1. Find the two possible values of ~b~ in either order. Try both in the model.",match,[1,4,10,-2],[-6,6],
  "Complete the square using half of ~b~. Squaring loses the sign.","The form is ~(x+b/2)^2+10-b^2/4~, so ~10-b^2/4=1~.","It follows that ~b^2=36~. Both ~b=-6~ and ~b=6~ work, with different turning inputs.");
ask("The least possible sum","Two real numbers add to 4. Find the least possible sum of their squares.",pair,v(2,8,2),8,
  "Call one number ~x~ and write the other as ~4-x~.","The sum is ~x^2+(4-x)^2=2(x-2)^2+8~.","At ~x=2~ the two numbers are equal. Every departure adds a positive amount to 8.");

section("When the input is restricted",undefined,10,[22,23,26],
  "Check the vertex only if its input is allowed. On a closed interval compare the values at both endpoints as well.",
  ["Test the allowed inputs","For ~y=(x-5)^2+1~ with ~1\\leq x\\leq3~, the vertex is outside. The nearest allowed input to 5 is 3, giving 5. The furthest is 1, giving 17. Both endpoints are included."]);
ask("Exclude the turning point","Use the solid curve in the model. For ~f(x)=(x-4)^2+1~ on ~-2\\leq x\\leq 2~, enter the minimum and then the maximum value.",bounds,interval(4,1,1,0),[5,37],
  "The value ~x=4~ is outside the interval. Compare the distances to each endpoint.","The nearest allowed input is 2 and the furthest is −2.","The minimum is ~2^2+1=5~. The maximum is ~6^2+1=37~.",coordinate);
ask("Include the turning point","For ~g(x)=5-(x-1)^2~ with ~-2\\leq x\\leq2~, find the minimum value followed by the maximum value.",bounds,interval(1,5,-1,0),[-4,5],
  "Consider three inputs, −2, 1 and 2.","The endpoint heights are ~5-9=-4~ and ~5-1=4~. The vertex at 1 is allowed.","The maximum is 5. In the requested order the values are −4 and 5.",coordinate);
ask("A tie at the ends","The graph ~y=2(x+1)^2-3~ is restricted to ~-3\\leq x\\leq1~. Give all inputs where the maximum occurs, in either order.",bounds,interval(-1,-3,2,-1),[-3,1],
  "Which points are furthest from the axis ~x=-1~?","Both ends are two units from the axis. Every interior point is closer.","The maximum is ~2(2^2)-3=5~, attained at both −3 and 1.");
ask("Whole numbers only","For integers ~n~ from 0 to 4 inclusive, find the minimum of ~2n^2-6n+9~.",bounds,interval(1.5,4.5,2,2),5,
  "The model is continuous. Which integer inputs are closest to its turning point?","Completing the square gives ~2(n-1.5)^2+4.5~. The vertex input is not an integer.","The nearest integers 1 and 2 both give ~2(0.5)^2+4.5=5~.");
ask("Fold a display frame","A rectangular sign has perimeter 16 cm. One side is ~x~ cm, so the area is ~x(8-x)~ cm². The frame permits only ~1\\leq x\\leq3~. Give the best value of ~x~ and then the greatest possible area in cm².",bounds,interval(4,16,-1,2,1),[3,15],
  "The unrestricted best choice need not fit. Check the permitted side lengths.","Write ~8x-x^2=16-(x-4)^2~. The permitted length closest to 4 is 3.","At ~x=3~ the other side measures 5 cm. The largest permitted area is ~3\\times5=15~ cm².",coordinate);

section("Exit check",undefined,8,[27,28,29],
  "Give each result independently. Justify the value by showing why the bound holds and when equality is possible.",
  ["Check a claim","A proposed minimum of 2 for ~y=2(x+3)^2+2~ needs two facts. The squared term cannot lower 2, and the allowed input ~x=-3~ attains it."]);
ask("Exit · Where and how high?","For real ~x~, find the input giving the maximum of ~-3x^2+12x-8~, then the maximum value.",match,[-3,12,-8,1],[2,4],
  "Take out −3 from the variable terms before completing the square.","We obtain ~-3(x^2-4x)-8=-3(x-2)^2+4~.","The largest possible value is 4, reached only at ~x=2~.",coordinate);
ask("Exit · A half-unit shift","Find the exact minimum value of ~4x^2+4x+9~ on the real line.",match,[4,4,9,0],8,
  "The constant introduced by a square must include its multiplier.","The expression equals ~4(x+1/2)^2-1+9~.","The square is zero at ~x=-1/2~, so the minimum is 8.");
ask("Exit · A limit on the input","A device has output ~p(t)=12-(t-4)^2~ and runs only for ~0\\leq t\\leq3~. Find the greatest output during the run.",bounds,interval(4,12,-1,1.5,1.5),11,
  "Is the unrestricted turning input available?","The input 4 is unavailable. The nearest allowed value is 3.","At ~t=3~, the output is ~12-1=11~. Every earlier time gives a smaller output.");

export const amTurningDeck=assemble(additionalLessons[0],groups,cards,{model:pair,seed:v(1,2,1,2)},{
  hook:"Two points have equal height on opposite sides of a curve. Can you find its lowest point without drawing the whole graph?",
  objective:"Complete the square, locate a turning point and justify a maximum or minimum.",
  success:"I can give both the extreme value and the input that produces it, and check whether that input is allowed.",
  codes:"0606 · 2.1 · Link to 2.2",
  homework:"Design two different quadratics with a maximum of 9 at x = −2. Expand both, then restrict x to the interval from 0 to 3. Explain why their new maxima differ.",
  examples,notes:[
    ["Turning point","For ~a(x-h)^2+k~, the vertex is ~(h,k)~. A positive multiplier gives a minimum and a negative multiplier gives a maximum."],
    ["Symmetry","Inputs equally far from ~h~ give the same output. The axis of symmetry is ~x=h~."],
    ["Common mistake","If a multiplier sits outside the bracket, it multiplies the correction too."],
    ["Exam tip","Show why the bound holds and state an allowed input giving equality."],
    ["Restricted inputs","Test included endpoints and any allowed vertex. With integer inputs, check the nearest permitted integers."]
  ]
});
