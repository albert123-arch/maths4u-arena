import {additionalLessons} from "./public-additional-lessons";
import type {AmDerivedFunctionModel} from "./public-am-derived-function-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmDerivedFunctionModel>();
const step="amChordSteps",pair="amCloseSides",trace="amSlopeMap",vary="amShiftSlope",cube="amCubicChord";
const start=(...v:number[])=>[...v,0];

section("Measure a slope between two points",undefined,10,[1,2,4,5],
  "A chord joins two points P and Q on a curve. Its gradient is the change in height divided by the change in x. Take both changes in the same direction, from P to Q. In the model, move Q towards P and keep P fixed.",
  ["A first measurement","On ~y=x^2~, start at ~P(1,1)~ and move to ~Q(2,4)~. The gradient is ~\\frac{4-1}{2-1}=3~. Move Q to ~(1.5,2.25)~. It is now ~\\frac{1.25}{0.5}=2.5~. We have measured two chords through the same point."]);
ask("Read the rise and run","On ~y=x^2~, P has input 2 and Q has input 4. Moving from P to Q, give the change in y followed by the change in x.",step,start(2,0,0),[12,2],
  "Square each input before subtracting the heights.","The points are ~(2,4)~ and ~(4,16)~.",
  "The rise is ~16-4=12~ and the run is ~4-2=2~.","ordered");
ask("Use a shorter chord","On ~y=x^2~, find the gradient of the chord from ~(2,4)~ to ~(2.5,6.25)~.",step,start(2,2,0),"9/2",
  "How many half units fit in one unit?","The height increases by ~6.25-4=2.25~ in a horizontal step of 0.5.",
  "The gradient is ~\\frac{2.25}{0.5}=4.5~.");
ask("Move to the left","P and Q have inputs 3 and 2 on ~y=x^2~. Give the signed change in height and then the gradient from P to Q.",step,start(3,1,1),[-5,5],
  "The horizontal step also has a sign.","From ~(3,9)~ to ~(2,4)~, the rise is ~4-9=-5~ and the step is ~-1~.",
  "The gradient is ~\\frac{-5}{-1}=5~.","ordered");
ask("Work below zero on the x-axis","On ~y=x^2~, take a step of ~0.25~ from ~x=-2~. What is the gradient of this chord?",step,start(-2,3,0),"-15/4",
  "Q has input −1.75. Which of the two points is higher?","P has height 4 and Q has height ~(-1.75)^2=3.0625~.",
  "The gradient is ~\\frac{3.0625-4}{0.25}=-3.75~.");
ask("A level chord","On ~y=x^2~, the endpoints of a chord have inputs ~-1~ and 1. What does its zero gradient tell you?",step,start(-1,0,0),"The endpoints are at the same height.",
  "Does a chord record the height of every point in between?","Both heights are 1. The change in height across the chord is zero.",
  "The curve falls to 0 and then rises. Only the endpoint heights are being compared.",
  ["The curve is flat throughout.","The endpoints are at the same height.","The gradient at the left endpoint must be zero."]);

section("Approach a tangent from two sides",undefined,11,[6,8,9,10],
  "A tangent gives the local direction of a curve at a point. If the gradients of chords approach the same value from both sides, that value is the tangent gradient. Use a signed step h from ~x=a~. Keep ~h\\ne0~ during division. Then consider what the result approaches as the step shrinks.",
  ["Keep the step until the last line","For ~y=x^2~ the rise is ~(a+h)^2-a^2=2ah+h^2~. The chord gradient is ~\\frac{2ah+h^2}{h}=2a+h~. Both signs of h give values approaching ~2a~. At ~a=1~ this explains why the first measurements headed towards 2."]);
ask("Compare both approaches","At ~x=2~ on ~y=x^2~, use horizontal steps of ~-0.1~ and ~0.1~. Give the two chord gradients in that order.",pair,start(2,4),["39/10","41/10"],
  "Use the signed step in ~2a+h~.","The left chord has gradient ~4-0.1=3.9~.",
  "The right chord has gradient ~4+0.1=4.1~.","ordered");
ask("A descending tangent","At ~x=-3~ on ~y=x^2~, the left and right chords have gradients ~-6.01~ and ~-5.99~. What value do the gradients approach?",pair,start(-3,6),-6,
  "The limiting gradient is twice the base input.","The gradients are ~-6+h~ with steps of opposite sign.",
  "As the step shrinks, the gradient approaches ~-6~.");
ask("The forbidden shortcut","A learner puts ~h=0~ in ~\\frac{(2+h)^2-4}{h}~ before simplifying. What happens?",pair,start(2,6),"The quotient is undefined.",
  "What are the numerator and denominator separately?","They are both zero. The two points have coincided, so there is no chord.",
  "For non-zero steps the quotient simplifies to ~4+h~. Its limiting value is 4.",
  ["The gradient is zero.","The quotient is undefined.","The quotient is 4."]);
ask("Check the bottom of the curve","At the origin on ~y=x^2~, the chords to the left have negative gradients. Those to the right have positive gradients. Find the tangent gradient.",pair,start(0,3),0,
  "Write the magnitude of each gradient in terms of the gap.","At ~a=0~ the chord gradient equals h. Both signs can be arbitrarily close to zero.",
  "The limiting gradient is 0, giving a horizontal tangent.");
ask("Set an accuracy target","For ~y=x^2~ at ~x=-1~, which positive steps give a chord gradient strictly within 0.1 of the tangent gradient? Select all that work.",pair,start(-1,4),"0.05|0.01",
  "Subtract the tangent gradient from the chord gradient.","The absolute error is ~|(-2+h)-(-2)|=|h|~.",
  "Both 0.05 and 0.01 are less than 0.1. Equality at 0.1 fails the strict condition.",
  ["0.25","0.1","0.05","0.01"]);

section("Turn each gradient into a point",undefined,10,[11,13,15],
  "The derived function, also called the derivative, gives a tangent gradient for each input. To draw its graph, keep the original x-coordinate and replace the height by the gradient there. Write ~f'(x)~ for the derivative of ~f(x)~. Read it as f prime of x.",
  ["Two graphs, one input","If ~f(x)=x^2~, the calculation with chords gives ~f'(x)=2x~. At ~x=-2~, the original graph contains ~(-2,4)~. The derived graph contains ~(-2,-4)~ because the tangent slopes downwards there."]);
ask("Transfer a point","For ~f(x)=x^2~, which point on the graph of ~y=f'(x)~ corresponds to ~x=3~? Enter its coordinates in order.",trace,start(3,1),[3,6],
  "The input is unchanged.","The original point is ~(3,9)~. The gradient at this input is ~2(3)=6~.",
  "Plot ~(3,6)~ on the derived graph.","ordered");
ask("Read separate heights","If ~f(x)=x^2~, find ~f(-1)~ followed by ~f'(-1)~.",trace,start(-1,1),[1,-2],
  "The first number is a height. The second is a slope.","Squaring gives ~f(-1)=1~.",
  "The tangent gradient is ~2(-1)=-2~.","ordered");
ask("Reverse the mapping","A point on ~y=x^2~ has tangent gradient ~-4~. Give the x-coordinate and then the height of the original point.",trace,start(-2,1),[-2,4],
  "First solve the equation for the gradient.","Set ~2x=-4~, so ~x=-2~.",
  "On the original curve the height is ~(-2)^2=4~.","ordered");
ask("Make the graph of a constant slope","Every chord on ~y=3x-2~ has the same gradient. Which graph represents its derived function?",trace,start(1,3),"A horizontal line at height 3",
  "Compare the rise for any two inputs one unit apart.","For a non-zero step h, the rise is ~3h~ and the gradient is 3.",
  "Every x maps to 3, giving the graph ~y=3~.",
  ["The line through the origin of gradient 3","A horizontal line at height −2","A horizontal line at height 3"]);
ask("Use the graph below the axis","A derived graph lies strictly below the x-axis throughout an interval. Which statement about the original function must hold there?",trace,start(-2,1),"It is decreasing.",
  "A negative value on the derived graph is a negative tangent gradient.","The tangent slopes down as x increases at every point in the interval.",
  "The original function decreases. Its height could still be positive.",
  ["It is negative.","It is decreasing.","It is a straight line."]);
ask("When do the readings match?","For ~f(x)=x^2~, find both inputs at which ~f(x)=f'(x)~.",trace,start(2,1),[0,2],
  "Factorise the equation. Dividing by x can lose a solution.","The two heights agree when ~x^2=2x~, so ~x(x-2)=0~.",
  "The inputs are 0 and 2.");

section("Predict what changes the slope",undefined,11,[17,18,20,22],
  "For ~f(x)=Ax^2+Bx+C~, the constant cancels in every rise. The square term contributes ~A(2x+h)~ to the chord gradient and the linear term contributes B. As h shrinks, this gives ~f'(x)=2Ax+B~. Test the coefficients one at a time.",
  ["Shift or tilt?","Start with ~y=x^2~. Moving it up by 3 adds 3 to both endpoint heights and leaves every gradient unchanged. Adding ~-2x~ instead subtracts 2 from every gradient. The new gradient function is ~2x-2~."]);
ask("Slide the whole curve","For ~y=x^2+4~, find the tangent gradient at ~x=-2~.",vary,start(-2,1,0,4),-4,
  "Try changing only the constant in the model.","The extra 4 cancels from the change in height, so the gradient function is ~2x~.",
  "At ~x=-2~ the gradient is ~-4~.");
ask("Include a linear term","For ~y=x^2-3x+1~, find the tangent gradient at ~x=1~.",vary,start(1,1,-3,1),-1,
  "The linear term adds its own slope to ~2x~.","The gradient function is ~2x-3~.",
  "Substitution gives ~2(1)-3=-1~.");
ask("Reflect the curve","For ~y=4-x^2~, give the tangent gradients at ~x=-2~ and ~x=2~, in that order.",vary,start(-2,-1,0,4),[4,-4],
  "Changing the sign of the square reverses every slope.","The derived function is ~-2x~.",
  "It gives ~-2(-2)=4~ and then ~-2(2)=-4~.","ordered");
ask("Locate a horizontal tangent","For ~y=2x^2-4x-3~, find the input where the tangent is horizontal.",vary,start(1,2,-4,-3),1,
  "Set the gradient equal to zero.","The gradient function is ~4x-4~.",
  "Solving ~4x-4=0~ gives ~x=1~. The height need not be zero.");
ask("Recover a missing coefficient","For ~y=-2x^2+Bx+3~, the tangent at ~x=-1~ has gradient 6. Find B.",vary,start(-1,-2,0,3),2,
  "Substitute the specified input into ~-4x+B~.","At ~x=-1~ the gradient is ~4+B~.",
  "Equating ~4+B~ to 6 gives ~B=2~.");
ask("Expand before measuring","Find the tangent gradient of ~y=(2x-1)^2~ at ~x=2~. Expand the square first.",trace,start(2,5),12,
  "The coefficient of the square term is 4.","Expanding gives ~4x^2-4x+1~. The derived function is ~8x-4~.",
  "At 2 the gradient is ~16-4=12~.");

section("Test the pattern on a cubic",undefined,12,[23,25,27],
  "Try ~y=x^3~. Expanding ~(a+h)^3-a^3~ gives ~3a^2h+3ah^2+h^3~. Divide by the non-zero step. The chord gradient is ~3a^2+3ah+h^2~. As h shrinks, both terms containing h tend to zero. The derived function is ~3x^2~.",
  ["A surprising average","At ~a=1~ on ~y=x^3~, steps of ~-0.5~ and ~0.5~ give chord gradients 1.75 and 4.75. Their mean is 3.25. The tangent gradient is 3. The extra ~h^2~ remains in the mean until the step shrinks towards zero."]);
ask("Measure a cubic chord","For ~y=x^3~, take a step of ~0.5~ from ~x=2~. Find the gradient of the chord.",cube,start(2,2,0,0),"61/4",
  "Use the actual heights at 2 and 2.5.","They are ~2^3=8~ and ~2.5^3=15.625~.",
  "The chord gradient is ~\\frac{15.625-8}{0.5}=15.25~.");
ask("Compare opposite inputs","For ~y=x^3~, which statement describes the tangents at ~x=-2~ and ~x=2~?",trace,start(-2,6),"Both gradients are 12.",
  "Square the input when calculating the gradient.","The derived function is ~3x^2~. The square of each input is 4.",
  "Both gradients are 12, even though the two heights have opposite signs.",
  ["The gradients are −12 and 12.","Both gradients are 12.","Both gradients are 6."]);
ask("Test a proposed rule","On ~y=x^3~ at ~x=0~, average the gradients for steps of ~-0.25~ and ~0.25~. By how much does this average exceed the tangent gradient?",cube,start(0,3,1,0),"1/16",
  "At the origin the chord gradient reduces to ~h^2~.","Both chords have gradient ~0.25^2=\\frac{1}{16}~. The tangent gradient is zero.",
  "The excess is ~\\frac{1}{16}~. Averaging opposite steps is not always exact.");
ask("Compare two curves","For ~y=x^3-3x~, find the two inputs where the tangent is horizontal.",trace,start(1,7),[-1,1],
  "The linear term contributes −3 to the gradient.","The gradient function is ~3x^2-3~. Equate it to zero and divide by 3.",
  "Both inputs ~x=-1~ and ~x=1~ satisfy ~x^2=1~.");
ask("Spot a flat crossing","At the origin on ~y=x^3~, select every true statement.",cube,start(0,4,0,0),"The tangent is horizontal.|The curve rises through the origin.",
  "Check the gradient at zero and the signs of nearby heights.","The gradient is ~3(0)^2=0~. The heights pass from negative to positive as x passes through zero.",
  "The curve has a horizontal tangent and keeps rising.",
  ["The tangent is horizontal.","The origin is a minimum.","The curve rises through the origin.","The tangent is vertical."]);

section("Exit check",undefined,6,[28,29,30],
  "Distinguish the height at a point, the average gradient across an interval and the local gradient at one input. State clearly which two quantities your calculation compares.",
  ["One input, three numbers","For ~y=x^2+1~ at ~x=2~, the height is 5. A step of 1 gives chord gradient ~10-5=5~. The tangent gradient is ~2(2)=4~. The height and the chord gradient happen to agree in this case."]);
ask("Exit · separate two slopes","On ~y=x^2~, use a step of ~-0.5~ at ~x=1~. Give the chord gradient and then the tangent gradient.",step,start(1,2,1),["3/2",2],
  "Compare ~2a+h~ and ~2a~.","The chord gradient is ~2(1)-0.5=1.5~.",
  "The tangent gradient is ~2(1)=2~.","ordered");
ask("Exit · read the lower dot","At ~x=-1~ on ~y=3x^2+2x-4~, what is the height of the corresponding point on the derived graph?",vary,start(-1,3,2,-4),-4,
  "Find the gradient of the original curve at that input.","Its derived function is ~6x+2~.",
  "The lower graph has height ~6(-1)+2=-4~.");
ask("Exit · challenge a conclusion","For ~y=x^3+2x~ at ~x=0~, the chord to ~x=1~ has gradient 3. Find the actual tangent gradient at zero.",cube,start(0,1,0,2),2,
  "Consider a step h that can shrink.","The rise from zero is ~h^3+2h~, so the chord gradient is ~h^2+2~ for ~h\\ne0~.",
  "This approaches 2 as h tends to zero.");

export const amDerivedFunctionDeck=assemble(additionalLessons[88],groups,cards,{model:step,seed:start(1,1,0)},{
  hook:"A point on a curve has no width. How can you measure its slope using two points without making them coincide?",
  objective:"Estimate a tangent gradient with chords, explain why the step stays non-zero and build a derived graph from local gradients.",
  success:"I can use both sides of a point, distinguish height from slope and test a gradient rule on a new curve.",
  codes:"0606 · 14.1 · Understanding a derived function",
  homework:"On ~y=x^2~, compare gradients from 3 to 3.1 and from 3 to 2.9 with the tangent gradient at 3. Plot the derived graph of ~y=-x^2+2x+3~ for integer inputs from −2 to 2. At the origin on ~y=x^3~, halve a step of 1 twice and explain the change in error.",
  examples,notes:[
    ["Chord","Divide the signed rise by the signed horizontal step."],
    ["Tangent","Compare both sides as the non-zero step shrinks."],
    ["Derived graph","Keep x and plot the gradient instead of the original height."],
    ["Vertical shift","Adding a constant to every height leaves every gradient unchanged."],
    ["Check","A horizontal tangent need not mark a maximum or minimum."]
  ]
});
