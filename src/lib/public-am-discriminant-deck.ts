import {additionalLessons} from "./public-additional-lessons";
import type {AmDiscModel} from "./public-am-discriminant-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmDiscModel>();
const graph="amDiscriminant",shift="amConstant",scale="amRescale",order="ordered";

section("Cross, touch or miss?",undefined,8,[1,2,3,4],
  "Connect the real solutions of an equation to the points where its graph meets the horizontal axis. Count distinct input values.",
  ["From a square to a picture","Consider ~y=(x+1)^2+p~. For ~p=-4~ the curve crosses the x-axis twice, at −3 and 1. For ~p=0~ it touches once at −1, a repeated root. For ~p=2~ every height is positive, so there are no real roots."]);
ask("Start with two factors","A plotter traces ~y=(x-1)(x-5)~. Which two inputs place the pen on the x-axis? Enter them in either order.",graph,[1,-6,5],[1,5],
  "On the x-axis the output is zero.","A product is zero if either factor is zero. Solve ~x-1=0~ and ~x-5=0~.","The pen passes through ~(1,0)~ and ~(5,0)~. These are two distinct roots.");
ask("Count the points, not the factors","Sketch ~y=4x^2+12x+9~. How many distinct points does the curve have in common with the x-axis?",graph,[4,12,9],1,
  "Can you write the expression as one square?","Since ~4x^2+12x+9=(2x+3)^2~, both factors vanish at ~x=-3/2~.","The two equal roots give just one contact point, ~(-3/2,0)~.");
ask("A curve below the axis","The curve ~y=-2(x-1)^2-3~ has a maximum. How many real solutions does ~-2(x-1)^2-3=0~ have?",graph,[-2,4,-5],0,
  "Compare the greatest possible height with zero.","The squared term is non-negative, so ~-2(x-1)^2-3\\leq-3~.","Even the highest point lies below the axis. No real input gives zero.");
ask("Lower the curve to contact","The graph starts at ~y=x^2+4x+6~. Lower the whole curve until it just touches the x-axis. How many units down must it move?",shift,[0,4,6],2,
  "Use Lower by 1 after predicting the minimum.","The expression is ~(x+2)^2+2~. Its lowest point is ~(-2,2)~.","Lowering by 2 gives ~y=(x+2)^2~. The new minimum is zero.");
ask("Identify both missing sketches","Two upward-opening sketches each have two distinct x-intercepts. Select both possible equations. Try their coefficients in the model.",graph,[1,6,8],
  "~y=x^2+6x+8~|~y=2x^2-8~",
  "Check the direction of opening as well as the number of real zeros.","The expression ~x^2+6x+8=(x+2)(x+4)~ has two distinct zeros. So does ~2x^2-8=2(x-2)(x+2)~.",
  "Both leading coefficients are positive. The negative leading coefficient gives a downward curve and the perfect square gives only one contact point.",
  ["~y=x^2+6x+8~","~y=4-x^2~","~y=(x-3)^2~","~y=2x^2-8~"]);

section("Build the discriminant",undefined,10,[6,7,8,10],
  "Write the equation as ax² + bx + c = 0 with a non-zero leading coefficient. Keep the signs of b and c when calculating D = b² − 4ac.",
  ["Why this expression?","Multiplying ~ax^2+bx+c=0~ by ~4a~ and completing the square gives ~(2ax+b)^2=b^2-4ac~. Call the right side ~D~. For ~2x^2+3x-1=0~, ~D=3^2-4(2)(-1)=17~. Two opposite square roots of 17 give two distinct inputs."]);
ask("Two terms before subtraction","For ~3x^2-7x+2=0~, give ~b^2~, then ~4ac~, then the discriminant ~D~.",graph,[3,-7,2],[49,24,25],
  "The coefficient of x is −7. Put brackets around it before squaring.","Here ~a=3~, ~b=-7~ and ~c=2~. The two terms are ~(-7)^2=49~ and ~4(3)(2)=24~.","Subtract in order. The discriminant is ~49-24=25~.",order);
ask("Subtract a negative product","Calculate the discriminant of ~-3x^2+2x+4=0~.",graph,[-3,2,4],52,
  "Only one factor in 4ac is negative.","The product ~4ac=4(-3)(4)=-48~ and ~b^2=4~.","Therefore ~D=4-(-48)=52~. There are two real crossings.");
ask("The absent middle term","Calculate ~D~ for ~2x^2+7=0~.",graph,[2,0,7],-56,
  "Write the missing term as zero times x.","The coefficients are 2, 0 and 7, so ~D=0^2-4(2)(7)~.","The result is −56. A real square cannot equal a negative number.");
ask("The origin is a clue","For ~4x^2-9x=0~, enter the discriminant followed by the number of distinct real roots.",graph,[4,-9,0],[81,2],
  "The constant term is zero. Does the curve only touch the origin?","We have ~D=(-9)^2-4(4)(0)=81~. A positive value means two distinct roots.","Factoring as ~x(4x-9)=0~ confirms the inputs 0 and ~9/4~.",order);
ask("Collect on the left","Rewrite ~2x(x+3)=5x+4~ with zero on the right, keeping the leading coefficient 2. Find the discriminant.",graph,[2,1,-4],33,
  "Expand first, then subtract the entire right side.","We obtain ~2x^2+6x-5x-4=0~, so ~a=2~, ~b=1~ and ~c=-4~.","The discriminant is ~1^2-4(2)(-4)=33~.");

section("Interpret the sign",undefined,11,[11,12,14],
  "A positive discriminant gives two distinct real roots. Zero gives two equal real roots. A negative discriminant gives no real roots.",
  ["A double root without guessing","For ~9x^2-12x+4=0~, ~D=144-144=0~. Thus ~(18x-12)^2=0~ and the repeated root is ~x=2/3~. The graph touches the axis there."]);
ask("Too close to judge by eye","Decide how many distinct real roots ~2x^2-5x+3=0~ has. Use Zoom at the x-axis to check.",graph,[2,-5,3],2,
  "A curve can dip just below the axis. Use exact coefficients.","We find ~D=25-24=1>0~. There are two distinct roots.","Indeed ~(2x-3)(x-1)=0~ gives 1 and ~3/2~. The dip between them is small.");
ask("Three frames in order","In ~y=x^2+8x+c~, use ~c=15,16,17~ in turn. Enter the three numbers of distinct real roots in that order.",shift,[0,8,15],[2,1,0],
  "Raise by 1 twice. Record whether the graph crosses, touches or misses.","Here ~D=64-4c~, so the three discriminants are 4, 0 and −4.","The corresponding counts are 2, 1 and 0. The two crossings merge before disappearing.",order);
ask("What follows from a negative D?","For a real quadratic with ~D<0~, which statements must be true? Reverse the signs of all coefficients to test your claims.",scale,[1,2,4,1],
  "The curve misses the x-axis.|The graph stays on one side of the x-axis.",
  "A smooth parabola cannot change sign without reaching zero.","If ~D<0~, there are no real zeros. The graph is continuous, so it stays on one side of the axis.",
  "Both ~x^2+2x+4~ and its negative have ~D=-12~. One stays above the axis and the other below.",
  ["The curve misses the x-axis.","Every output is positive.","The graph stays on one side of the x-axis.","The leading coefficient is negative."]);
ask("A square root that does not simplify to an integer","For ~3x^2-8x+1=0~, choose the best description of its solutions.",graph,[3,-8,1],"Two distinct irrational real roots",
  "Check the sign of D separately from whether D is a perfect square.","The discriminant is ~64-12=52>0~, which gives two distinct real roots.",
  "Since ~\\sqrt{52}=2\\sqrt{13}~, the roots ~x=(8\\pm2\\sqrt{13})/6~ are both irrational.",
  ["No real roots","One repeated real root","Two distinct rational roots","Two distinct irrational real roots"]);
ask("How far apart?","The roots of ~2x^2-3x-2=0~ are marked on the x-axis. Find the exact distance between them.",graph,[2,-3,-2],"5/2",
  "Subtract the smaller solution from the larger one.","Here ~D=9+16=25~. The equation gives ~(4x-3)^2=25~, so ~4x-3=\\pm5~.","The roots are 2 and ~-1/2~. Their separation is ~2-(-1/2)=5/2~.");

section("Find a boundary",undefined,13,[16,17,19,21],
  "Use D = 0 to locate a change in root count. Test each side of the boundary, and check that the leading coefficient does not vanish.",
  ["One threshold, three cases","For ~x^2-2x+k=0~, ~D=4-4k~. The graph touches when ~k=1~. If ~k<1~, the discriminant is positive and the curve crosses twice. If ~k>1~, every height is positive. Notice which side includes the boundary when a question asks for at least one root."]);
ask("Choose the constant","Find ~k~ so that ~x^2-4x+k=0~ has two equal real roots. Predict the value before using Move to contact.",shift,[0,-4,1],4,
  "Two equal roots require a zero discriminant.","Here ~D=16-4k~. Setting it to zero gives ~4k=16~.","Hence ~k=4~. The expression becomes ~(x-2)^2~.");
ask("Which side gives two roots?","For which values of ~k~ does ~-x^2+6x+k=0~ have two distinct real roots?",shift,[1,6,-9],"~k>-9~",
  "The negative leading coefficient changes the sign of the term involving k.","We need ~D=36+4k>0~. This gives ~4k>-36~.",
  "Divide by 4 to get ~k>-9~. At −9 the curve only touches. Raising the curve creates two crossings.",
  ["~k<-9~","~k\\geq-9~","~k>-9~","~k<9~"]);
ask("The first integer that misses","Find the smallest integer ~t~ for which ~2x^2-8x+t=0~ has no real root.",graph,[2,-8,8],9,
  "For no real roots the discriminant must be strictly negative.","The inequality is ~64-8t<0~, so ~8t>64~ and ~t>8~.","At 8 the graph touches the axis. The first integer beyond this boundary is 9.");
ask("Two possible middle terms","Find both possible values of ~p~ if ~x^2+px+9=0~ has equal roots. Enter them in either order.",graph,[1,6,9],[-6,6],
  "The middle coefficient is squared. Reflect in the y-axis to test the second possibility.","We need ~p^2-36=0~, which gives ~p^2=36~.","Both signs work. For ~p=-6~ the square is ~(x-3)^2~ and for ~p=6~ it is ~(x+3)^2~.");
ask("A fractional boundary","The curve ~y=x^2+5x+m~ touches the x-axis. Give the exact value of ~m~ followed by the x-coordinate of contact.",shift,[0,5,6],["25/4","-5/2"],
  "First make D zero. Then make the bracket in the completed square vanish.","The condition ~25-4m=0~ gives ~m=25/4~.","The curve is ~y=(x+5/2)^2~, so contact occurs at ~x=-5/2~.",order);
ask("When is it still quadratic?","Choose all real ~t~ for which ~tx^2-6x+3=0~ has two distinct real solutions. Try setting the leading coefficient to zero.",graph,[1,-6,3],"~t<3,\\ t\\ne0~",
  "Check the degree before interpreting the sign.","For ~t\\ne0~, we need ~36-12t>0~, which gives ~t<3~.",
  "At ~t=0~ the equation is linear with just one solution, ~x=1/2~. Exclude 0 and also the boundary 3.",
  ["~t<3~","~0<t<3~","~t<3,\\ t\\ne0~","~t\\leq3,\\ t\\ne0~"]);
ask("Two moving coefficients","For which values of ~k~ does ~x^2+2kx+4k-3=0~ have no real roots? The model starts at ~k=2~.",graph,[1,4,5],"~1<k<3~",
  "Factor the discriminant as a quadratic in k.","The discriminant is ~4k^2-4(4k-3)=4(k-1)(k-3)~.",
  "For a negative product the two factors must have opposite signs. This occurs exactly when ~1<k<3~. Both endpoints give equal roots.",
  ["~k<1~ or ~k>3~","~1\\leq k\\leq3~","~1<k<3~","~k>3~"]);

section("Change the scale",undefined,10,[23,24,26],
  "Investigate equivalent equations. Separate the numerical value of the discriminant from its sign and the positions of the roots.",
  ["Track every coefficient","If ~a,b,c~ become ~ma,mb,mc~, the new discriminant is ~(mb)^2-4(ma)(mc)=m^2D~. For example, multiplying ~x^2-3x+2=0~ by −3 changes D from 1 to 9. In both equations the roots are 1 and 2."]);
ask("Triple every term","For ~x^2+2x-2=0~, calculate the discriminant after multiplying the whole equation by 3.",scale,[1,2,-2,3],108,
  "Work with the new coefficients or multiply the first discriminant by the square of 3.","The original discriminant is ~4+8=12~. Multiplying all three coefficients by 3 multiplies D by 9.","The new value is ~9(12)=108~. Directly, ~6^2-4(3)(-6)=108~.");
ask("A negative multiplier","Multiply ~2x^2-3x-5=0~ by −2. Select every true statement about the new graph and equation.",scale,[2,-3,-5,-2],
  "The parabola opens downwards.|The real roots stay fixed.|The new discriminant is 196.",
  "Track the leading coefficient, the zero heights and the square of the multiplier.","The new leading coefficient is −4. Zero outputs stay zero, and we can divide back by −2.",
  "Originally ~D=9+40=49~. The new discriminant is ~(-2)^2(49)=196~, so both curves have the same two real roots.",
  ["The parabola opens downwards.","The real roots stay fixed.","The new discriminant is 196.","The new discriminant is −98."]);
ask("Recover the multiplier","The equation ~x^2+x-1=0~ is multiplied throughout by a real number ~m~. The new discriminant is 80. Find both possible values of ~m~ in either order.",scale,[1,1,-1,1],[-4,4],
  "The value of D changes by a square factor.","The original discriminant is ~1+4=5~, so ~5m^2=80~.","Then ~m^2=16~. Both −4 and 4 give 80.");
ask("The zero trap","In the model, multiply ~x^2+4x+7=0~ by zero. Which statement describes the resulting equation?",scale,[1,4,7,1],"Every real input satisfies it.",
  "Write down what remains of each term.","Multiplying by zero gives ~0=0~ for every value of x. There is no quadratic term.",
  "Every real input is now a solution. The new equation is not equivalent to the original, which had no real roots.",
  ["The equation has no solution.","It has a repeated root at zero.","Every real input satisfies it.","Only the original roots satisfy it."]);
ask("A universal claim","A quadratic has negative discriminant and a negative leading coefficient. Which inequality must hold for every real ~x~?",graph,[-2,4,-6],"~f(x)<0~",
  "Think about the far ends of the curve. Could the middle reach zero?","The arms of a downward-opening parabola extend below the axis. A negative discriminant excludes all contacts.",
  "The continuous graph must stay below the axis, even at its maximum. Therefore ~f(x)<0~ everywhere.",
  ["~f(x)>0~","~f(x)<0~","~f(x)=0~","~f(x)\\geq0~"]);

section("Exit check",undefined,8,[28,29,30],
  "Work from the equation first. Use the sketch to check that the sign, the number of roots and any boundary conditions agree.",
  ["Watch the wording","An equation ~x^2+2x+c=0~ has at least one real root when ~4-4c\\geq0~, giving ~c\\leq1~. Asking for two distinct real roots would change this to ~c<1~."]);
ask("Exit · Move the terms","For ~3x(x-2)=2x-7~, keep the leading coefficient 3. Enter the discriminant followed by the number of distinct real solutions.",graph,[3,-8,7],[-20,0],
  "Remember to move −7 to the left as a positive term.","Collect to obtain ~3x^2-8x+7=0~. Then ~D=64-84=-20~.","The discriminant is negative, so the number of real solutions is zero.",order);
ask("Exit · The last contact","The curve ~y=-x^2+4x+c~ touches the x-axis. Give ~c~ and then the repeated root.",shift,[1,4,-3],[-4,2],
  "The coefficient of the squared term is negative.","We need ~D=16+4c=0~, so ~c=-4~.","The expression is ~-(x-2)^2~, which vanishes only at 2.",order);
ask("Exit · Count the settings","The input ~n~ is an integer from 0 to 8 inclusive. How many of these settings make ~x^2-4x+n=0~ have at least one real solution?",shift,[0,-4,3],5,
  "Include the setting that gives equal roots.","At least one real solution requires ~16-4n\\geq0~, so ~n\\leq4~.","The permitted integers are 0, 1, 2, 3 and 4. That makes five settings.");

export const amDiscriminantDeck=assemble(additionalLessons[2],groups,cards,{model:shift,seed:[0,-6,8]},{
  hook:"Two crossings can merge and then disappear. Which calculation predicts the exact moment of contact?",
  objective:"Use the sign of the discriminant to classify real roots and find the parameter values at which their number changes.",
  success:"I can distinguish equal roots from distinct roots, justify a strict or inclusive inequality and check when an equation stops being quadratic.",
  codes:"0606 · 2.3 · Real roots",
  homework:"Create three quadratics with the same non-zero coefficients of x² and x. Change only the constant to give each possible root count. Explain why scaling by −3 preserves the three counts.",
  examples,notes:[
    ["Standard form","Collect terms to give ~ax^2+bx+c=0~. Check ~a\\ne0~ and record signs before squaring."],
    ["Why the test works","For a root, ~(2ax+b)^2=D~ where ~D=b^2-4ac~. A positive D gives two distinct real roots. Zero gives a repeated root. Negative D gives no real roots."],
    ["Counting","Two equal roots give one distinct x-intercept. At least one real solution means ~D\\geq0~."],
    ["Boundary","Find where ~D=0~. Check which side of each boundary satisfies the condition. Test values making the leading coefficient zero separately."],
    ["Equivalent equations","Multiplying by a non-zero number m gives a discriminant of ~m^2D~. The roots stay in the same places."]
  ]
});
