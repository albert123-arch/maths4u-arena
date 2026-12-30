import {advancedLessons} from "./public-advanced-lessons";
import type {FP1RationalLinearModel} from "./public-fp1-curves-linear-denominators-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1RationalLinearModel>();
const a="fp1RatTranslated",b="fp1RatTangent",c="fp1RatExtrema",d="fp1RatBound",e="fp1RatAxisCount";
const start=(...v:number[])=>[...v,0];

section("Sketch a translated reciprocal",undefined,10,[1,2,4],
  "A linear denominator has one zero. First check cancellation. For ~f(x)=b+k/(x-h)~ with ~k\\ne0~, the asymptotes are ~x=h~ and ~y=b~. The sign of the fraction places the branches. Since ~f'(x)=-k/(x-h)^2~, each branch has one direction throughout its own interval.",
  ["Build a sketch from the centre","Divide ~(2x+1)/(x-1)~ to obtain ~2+3/(x-1)~. The asymptotes meet at ~(1,2)~. The branch on the left lies below two and falls to negative infinity near one. The right branch falls from positive infinity towards two. Both decrease because ~f'(x)=-3/(x-1)^2<0~. Mark ~(-1/2,0)~ and ~(0,-1)~."]);
ask("Locate the centre","For ~f(x)=1+2/(x-1)~, find the coordinates of the intersection of the two asymptotes.",
  a,start(1,0),[1,1],"Use the excluded input and limiting height.",
  "The denominator vanishes at one. The proper fraction tends to zero at both ends.",
  "The lines ~x=1~ and ~y=1~ meet at ~(1,1)~. This point is outside the graph.","ordered");
ask("Find an intercept pair","For ~f(x)=1-2/(x+2)~, how many distinct points lie on the graph and at least one axis?",
  a,start(-2,1),1,"Check the input zero and solve for a zero separately.",
  "At zero the height is zero. Solving ~1=2/(x+2)~ also gives zero.",
  "The two intercepts coincide at the origin.");
ask("Calculate a gradient on the left","For ~f(x)=1+2/(x-2)~, find the gradient at zero.",
  a,start(2,0),"-1/2","Differentiate the reciprocal as a negative power.",
  "We get ~f'(x)=-2/(x-2)^2~.",
  "At zero the gradient is ~-2/4=-1/2~.");
ask("Determine both directions","Which statement holds for ~y=4-7/(x-3)~?",
  a,start(3,1),"Both branches increase","The domain has two intervals.",
  "The derivative is ~7/(x-3)^2~.",
  "This is positive on both intervals. The input three is excluded.",["Both branches decrease","Both branches increase","Only the left branch increases","There is a turning point at three"]);
ask("Use a point to choose a branch","A curve ~y=2+k/x~ passes through ~(-3,5)~. Find k.",
  a,start(0,0),-9,"The vertical gap at negative three is positive.",
  "Substitution gives ~5-2=k/(-3)~.",
  "Thus ~k=-9~. The left branch lies above the line ~y=2~.");

section("Solve the stationary equation in the domain",undefined,10,[6,7,9,10],
  "For ~f(x)=mx+c+k/(x-h)~, use ~f'(x)=m-k/(x-h)^2~. A stationary point requires a permitted input with derivative zero. When m and k are both non-zero, the equation becomes ~(x-h)^2=k/m~. A positive ratio gives two solutions. A negative ratio gives none.",
  ["Test each side of a pole","For ~f(x)=x+4/x~, the derivative is ~1-4/x^2~. Setting it to zero gives ~x=\\pm2~. The points are ~(-2,-4)~ and ~(2,4)~. The derivative is positive outside the two stationary inputs and negative between them, excluding zero. This gives a left local maximum and right local minimum."]);
ask("Find two stationary inputs","For ~y=x+4/x~, solve ~\\mathrm{d}y/\\mathrm{d}x=0~. Give the inputs in increasing order.",
  b,start(2,0),[-2,2],"Clear the square denominator away from zero.",
  "The equation ~1-4/x^2=0~ gives ~x^2=4~.",
  "Both roots are permitted, giving negative two and two.","ordered");
ask("Find a stationary height","The left stationary input of ~f(x)=x+4/x~ is negative two. Find the corresponding height.",
  b,start(-2,0),-4,"Use the original function.",
  "We have ~f(-2)=-2+4/(-2)~.",
  "The height is ~-2-2=-4~.");
ask("Rule out a horizontal tangent","How many stationary points does ~y=x-4/x~ have?",
  b,start(1,1),0,"Inspect the sign after differentiating.",
  "For non-zero x, ~y'=1+4/x^2~.",
  "This is strictly positive and cannot vanish, so there are no stationary points.");
ask("Keep an exact tangent slope","Find the slope of the tangent to ~y=x+4/x~ at three.",
  b,start(3,0),"5/9","Evaluate ~1-4/x^2~.",
  "At three the square denominator is nine.",
  "The slope is ~1-4/9=5/9~.");
ask("Reject an excluded point","Why is zero not a stationary input of ~y=x-4/x~?",
  b,start(0,1),"The original function has no value there","Check the original domain before differentiating.",
  "The factor x is in the denominator of the function.",
  "A stationary point must be on the graph. There is no graph point at zero.",["The derivative is zero there","The graph crosses both axes there","The curve has a corner there","The original function has no value there"]);

section("Classify each point on its branch",undefined,11,[11,12,14,15],
  "A sign change of the derivative from positive to negative gives a local maximum. Negative to positive gives a local minimum. Test inputs on the same branch as the proposed turn. Alternatively evaluate ~f''(x)=2k/(x-h)^3~ at a stationary input. A negative value gives a maximum and a positive value a minimum.",
  ["Translate before differentiating","For ~f(x)=(x-1)+1/(x-1)~, let ~u=x-1~. Then ~f'=1-1/u^2~ because ~\\mathrm{d}u/\\mathrm{d}x=1~. The stationary inputs are zero and two. At zero, ~f''=-2~ and ~f=-2~, giving a maximum. At two, ~f''=2~ and ~f=2~, giving a minimum. Both lie on separate branches of the sketch."]);
ask("Locate the left turn","For ~f(x)=(x-1)+1/(x-1)~, give the coordinates of the local maximum.",
  c,start(1,0),[0,-2],"Try ~x-1=-1~ for the left stationary input.",
  "The input is zero and the height is ~-1-1=-2~.",
  "Here ~f''=2/(-1)^3=-2~, confirming the maximum at ~(0,-2)~.","ordered");
ask("Translate the stationary inputs","For ~f(x)=x+2+1/(x+2)~, give the two stationary inputs in increasing order.",
  c,start(-2,0),[-3,-1],"Measure one unit either side of the pole.",
  "The equation is ~1-1/(x+2)^2=0~.",
  "Hence ~x+2=\\pm1~, giving ~-3,-1~.","ordered");
ask("Reflect a minimum","The local minimum of a function is ~(2,2)~. What are the coordinates of the corresponding local maximum of its negative?",
  c,start(1,1),[2,-2],"Negate each output at fixed x.",
  "The input two remains two, but the height becomes negative two.",
  "All nearby higher outputs become lower, so this is a maximum at ~(2,-2)~.","ordered");
ask("Evaluate a second derivative","For ~f(x)=3x+12/(x-2)~, find ~f''(4)~ and use its sign to classify the stationary point. Enter the second derivative.",
  c,start(2,0),3,"Differentiate the reciprocal twice.",
  "Here ~f'=3-12/(x-2)^2~ vanishes at four. Also ~f''=24/(x-2)^3~.",
  "This is ~24/8=3~ at four, so the turn is a local minimum.");
ask("Interpret a maximum below a minimum","For ~y=x+1/x~, the maximum on the left is below the minimum on the right. What explains this?",
  c,start(0,0),"The turns belong to separate branches","Compare values within each branch.",
  "The graph is split at the excluded input zero.",
  "A local classification depends on nearby points. The two heights need no global ordering.",["The turns belong to separate branches","Both are global maxima","A maximum must have a positive height","The derivative is zero at the pole"]);

section("Prove a gradient bound",undefined,10,[16,17,19],
  "For ~y=mx+c-k/(x-h)~ with ~k>0~, differentiation gives ~y'=m+k/(x-h)^2~. The fraction is strictly positive on the domain. The slope therefore exceeds m everywhere, and approaches m for large positive or negative inputs. A table can suggest this bound. The squared denominator proves it.",
  ["A line that no tangent can match","Consider ~y=(2x^2-3x-2)/x~. Division gives ~2x-3-2/x~. Its derivative ~2+2/x^2~ is greater than two for every non-zero x. Thus no tangent is parallel to ~y=2x-3~. The graph increases on each side of the pole, with zeros at ~-1/2~ and two."]);
ask("Measure the gradient excess","For ~f(x)=2x-1/x~, by how much does the gradient at two exceed the gradient of the oblique asymptote?",
  d,start(2,0),"1/4","Subtract the asymptote slope.",
  "The derivative is ~2+1/x^2~.",
  "At two the excess is ~1/4~.");
ask("Choose the greatest lower bound","For ~y=3x-4/x~, what is the greatest number m such that every tangent has slope strictly greater than m?",
  d,start(3,1),3,"The positive correction can be arbitrarily small.",
  "The gradient is ~3+4/x^2>3~.",
  "As the magnitude of x grows, ~4/x^2~ approaches zero, so no larger bound works.");
ask("Use a specified slope","Find the positive input where the tangent to ~y=x-4/x~ has slope two.",
  d,start(1,1),2,"Set the derivative equal to two.",
  "The equation ~1+4/x^2=2~ gives ~x^2=4~.",
  "Only the positive input two is requested.");
ask("Compare two branches","For ~f(x)=4x-1/x~, calculate ~f'(-2)-f'(2)~.",
  d,start(4,0),0,"The derivative depends only on the square of x.",
  "Both derivatives are ~4+1/4~.",
  "The two slopes are equal, giving a difference of zero.");
ask("Reject a parallel tangent","How many tangents to ~y=2x-4/(x+3)~ are parallel to ~y=2x+9~?",
  d,start(2,1),0,"Compare the derivative with two.",
  "The gradient is ~2+4/(x+3)^2~ for ~x\\ne-3~.",
  "It is strictly greater than two, so a parallel tangent is impossible.");

section("Count contacts with the horizontal axis",undefined,12,[21,22,24,26],
  "For ~f(x)=x+c+k/x~ with ~k>0~, the stationary levels are ~c-2\\sqrt{k}~ on the left and ~c+2\\sqrt{k}~ on the right. The intercept equation is ~x^2+cx+k=0~. Its discriminant ~c^2-4k~ distinguishes no intercept, tangency and two crossings. A zero input cannot solve it.",
  ["Move a minimum onto the axis","For ~f(x)=x-2+1/x~, the equation for an intercept is ~(x-1)^2=0~. The minimum is at ~(1,0)~, so the right branch touches the axis. Decreasing the constant by one moves the minimum below the axis. The new intercepts are ~x=(3\\pm\\sqrt5)/2~, both positive."]);
ask("Locate a point of tangency","For ~y=x-2+1/x~, give the coordinates of the only x-intercept.",
  e,start(-2,0),[1,0],"Clear x only for a non-zero input.",
  "The equation becomes ~x^2-2x+1=0~, so the repeated input is one.",
  "The graph touches the axis at ~(1,0)~.","ordered");
ask("Count real crossings","How many real x-intercepts are there on ~y=x+1+1/x~?",
  e,start(1,0),0,"Check the discriminant of the intercept equation.",
  "The equation is ~x^2+x+1=0~.",
  "Its discriminant is ~1-4=-3~, giving no real intercepts.");
ask("Use the turning heights","For ~f(x)=x+3+1/x~, give the height of the left maximum and the height of the right minimum in order.",
  e,start(3,0),[1,5],"The stationary inputs are negative one and one.",
  "On the left ~f(-1)=-1+3-1=1~.",
  "On the right ~f(1)=1+3+1=5~.","ordered");
ask("Choose a shift to create tangency","For ~y=x+c+4/x~, which positive value of c makes the left maximum touch the horizontal axis?",
  e,start(4,1),4,"The maximum lies at negative two.",
  "Its height is ~-2+c-2=c-4~.",
  "Set this equal to zero to get ~c=4~.");
ask("Determine the repeated input","For ~y=x-4+4/x~, find the repeated solution of ~y=0~.",
  e,start(-4,1),2,"Multiply by x on the domain.",
  "The intercept equation is ~x^2-4x+4=0~.",
  "It factors as ~(x-2)^2=0~, giving two as a repeated input.");
ask("Find the branch with two zeros","For ~f(x)=x-3+1/x~, how many x-intercepts lie on the positive branch?",
  e,start(-3,0),2,"Check both the discriminant and signs of the roots.",
  "The discriminant of ~x^2-3x+1=0~ is five, so there are two real roots.",
  "Their product is one and their sum is three. Both are positive.");
ask("Deduce a missing parameter","A curve ~y=x+k/x~ with positive k has its right minimum at height six. Find k.",
  e,start(0,1),9,"The minimum occurs at ~x=\\sqrt{k}~.",
  "The minimum height is ~2\\sqrt{k}=6~.",
  "Thus ~\\sqrt{k}=3~, so ~k=9~.");

section("Check a complete sketch",undefined,7,[28,29,30],
  "Begin with the domain, draw the asymptotes, mark allowed intercepts, then classify the turns. Check one-sided behaviour near the pole and the sign of each correction at the far ends. A vertical asymptote is never part of the curve.",
  ["Bring the features together","For ~f(x)=(x^2-2x+5)/(x-1)~, write ~u=x-1~ and ~f=u+4/u~. The asymptotes are ~x=1~ and ~y=x-1~. The graph has no real zeros and passes through ~(0,-5)~. The derivative vanishes at ~u=\\pm2~, giving a maximum at ~(-1,-4)~ and a minimum at ~(3,4)~. The left branch lies below the sloping line and falls towards negative infinity near one. The right lies above it and rises without bound as x approaches one from above."]);
ask("Exit · recover the line","For ~f(x)=(x^2-2x+5)/(x-1)~, give the slope and intercept of its sloping asymptote.",
  b,start(-2,0),[1,-1],"Complete a square in the numerator.",
  "We have ~f(x)=x-1+4/(x-1)~.",
  "The final term tends to zero at both ends, leaving slope one and intercept negative one.","ordered");
ask("Exit · identify the minimum","For ~f(x)=(x-1)+4/(x-1)~, give the coordinates of the local minimum.",
  c,start(1,0),[3,4],"Use the stationary input to the right of one.",
  "Solving ~1-4/(x-1)^2=0~ gives ~x=3~ on the right. The derivative changes from negative to positive.",
  "The height is ~2+4/2=4~, giving ~(3,4)~.","ordered");
ask("Exit · verify the intercept","Find the y-intercept height of ~f(x)=(x^2-2x+5)/(x-1)~.",
  e,start(0,1),-5,"Check whether zero is in the domain.",
  "At zero the denominator is negative one, so the input is allowed.",
  "The numerator is five. The resulting height is negative five.");

export const fp1RationalLinearDeck=assemble(advancedLessons.find(l=>l.id==="fp1RationalLinear")!,groups,cards,{model:a,seed:start(1,0)},{
  hook:"How can the height at a local maximum be smaller than the height at a local minimum?",
  objective:"Sketch curves with one pole, classify stationary points and prove a bound on the gradient using an exact derivative.",
  success:"I can explain the direction of each branch, identify real intercepts and classify the turns on a complete sketch.",
  codes:"9231 Further Pure Mathematics 1 · 1.2 Rational functions and graphs · Linear denominators",
  homework:"For ~f(x)=(x^2+4x+8)/(x+2)~, establish the domain and both asymptotes. Find and classify the stationary points. Sketch both branches with the intercepts and use your sketch to count the intersections with ~y=5~.",
  examples,notes:[
    ["Domain","Never classify a pole as a stationary point."],
    ["Direction","Test the derivative separately on each interval."],
    ["Turn","A change from positive to negative gradient gives a local maximum."],
    ["Bound","Prove the sign of the correction for every allowed input."],
    ["Tangency","A repeated intercept can be checked against the stationary equation."]
  ]
});
