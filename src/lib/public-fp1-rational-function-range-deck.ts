import {advancedLessons} from "./public-advanced-lessons";
import type {FP1RationalRangeModel} from "./public-fp1-rational-function-range-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1RationalRangeModel>();
const a="fp1RatGap",b="fp1RatDegenerate",c="fp1RatOmitted",d="fp1RatFalseRoot",e="fp1RatEndpoint";
const start=(...v:number[])=>[...v,0];

section("Turn a proposed height into an equation",undefined,10,[1,2,4],
  "A number k belongs to the range if at least one allowed real x satisfies ~f(x)=k~. A horizontal line through height k must meet the graph. Rearrange into an equation in x. If it is quadratic, require a non-negative discriminant and check the domain of every candidate.",
  ["A range with a gap","For ~f(x)=x+1/x~, the equation ~f(x)=k~ becomes ~x^2-kx+1=0~. The constant one rules out an invalid zero root. We need ~k^2-4\\ge0~, so ~k\\le-2~ or ~k\\ge2~. At the boundary levels the line touches the graph at ~(-1,-2)~ and ~(1,2)~. Both endpoints belong to the range."]);
ask("Identify the first contact","For ~f(x)=x+1/x~, find the positive input at which the line ~y=2~ touches the graph.",
  a,start(2,0),1,"Multiply the equation by x with zero excluded.",
  "The level equation is ~x^2-2x+1=0~.",
  "The repeated root is one. It is allowed, so the contact exists.");
ask("Count two intersections","How many distinct real inputs satisfy ~x+1/x=3~?",
  a,start(3,0),2,"Check the discriminant of the level equation.",
  "We have ~x^2-3x+1=0~ with discriminant five.",
  "It has two distinct real roots, both non-zero because their product is one.");
ask("Reject a height in a gap","Find the discriminant of the monic quadratic obtained from ~x+4/x=2~.",
  a,start(2,1),-12,"Bring all terms to one side after clearing x.",
  "The equation is ~x^2-2x+4=0~.",
  "Its discriminant is ~4-16=-12~, so two is outside the range.");
ask("Find the ends of the missing interval","For ~f(x)=x+4/x~, give the lower and upper endpoints of the open gap in the range.",
  a,start(4,1),[-4,4],"Set the discriminant equal to zero.",
  "The level equation is ~x^2-kx+4=0~. The boundary condition is ~k^2-16=0~.",
  "This gives negative four and four. Each boundary is attained, so only the open interval is missing.","ordered");
ask("Translate a gap","For ~y=x+1/x+5~, give the two boundary heights of the range in increasing order.",
  a,start(-3,0),[3,7],"Apply the range test to ~k-5~.",
  "We require ~(k-5)^2\\ge4~.",
  "Thus ~k\\le3~ or ~k\\ge7~. The boundary heights are three and seven.","ordered");

section("Isolate a linear exception",undefined,10,[6,7,9,10],
  "For ~y=(ax^2+bx+c)/(dx^2+ex+g)~, the level equation is ~(dk-a)x^2+(ek-b)x+(gk-c)=0~. When ~dk-a=0~, the equation is no longer quadratic. Solve the remaining equation separately. It can have one solution, no solutions or every allowed input as a solution.",
  ["Include the level zero","For ~f(x)=2x/(x^2+1)~, the level equation is ~kx^2-2x+k=0~. For ~k\\ne0~, require ~4-4k^2\\ge0~, giving ~-1\\le k\\le1~ subject to that restriction. At zero the equation becomes ~-2x=0~, which has the allowed solution zero. The full range is ~[-1,1]~."]);
ask("Solve the exceptional case","How many real inputs give height zero for ~f(x)=2x/(x^2+1)~?",
  b,start(0,0),1,"Do not divide by the proposed height.",
  "At zero the level equation reduces to ~-2x=0~.",
  "Only ~x=0~ qualifies, and its denominator is one.");
ask("Use a half-unit level","Find the sum and product of the two inputs satisfying ~2x/(x^2+1)=1/2~.",
  b,start(1,0),[4,1],"Clear both denominators.",
  "The equation simplifies to ~x^2-4x+1=0~.",
  "The sum of its real roots is four and their product is one.","ordered");
ask("Check a negative boundary","For ~f(x)=2x/(x^2+1)~, find the input giving height negative one.",
  b,start(-2,0),-1,"Set the numerator equal to the negative denominator.",
  "We obtain ~x^2+2x+1=0~.",
  "The repeated solution is ~-1~, a permitted input.");
ask("Reflect the range","How many real inputs give ~-2x/(x^2+1)=3/2~?",
  b,start(3,1),0,"Clear the denominators and check the discriminant.",
  "We get ~3x^2+4x+3=0~.",
  "The discriminant is ~16-36=-20~, so this level is not attained.");
ask("Recognise the necessary extra check","Why must ~k=0~ be considered separately for ~kx^2-2x+k=0~?",
  b,start(2,0),"The coefficient of the square vanishes","Inspect the degree in x.",
  "The derivation of the quadratic discriminant test requires a non-zero leading coefficient.",
  "For zero k the equation is linear. Its solution must be checked directly.",["The original domain excludes zero","The discriminant must be negative","The coefficient of the square vanishes","All the coefficients vanish"]);

section("Test a horizontal asymptote as an ordinary level",undefined,11,[11,12,14,15],
  "A limiting height can be attained at a finite input or approached without being attained. Substitute the exact height before drawing a conclusion. If a level equation reduces to a non-zero constant equal to zero, no input reaches that height.",
  ["Two curves with the same end height","For ~f(x)=1+2x/(x^2+1)~, the correction ranges from negative one to one, so ~0\\le f(x)\\le2~. At zero the function reaches its asymptote height one. For ~g(x)=1+1/(x^2+1)~, the correction is positive and at most one. It takes every value in ~(0,1]~, so the range is ~(1,2]~. The equation ~g(x)=1~ would require ~1=0~."]);
ask("Find a finite crossing","For ~y=1+2x/(x^2+1)~, find the input that gives height one.",
  c,start(2,0),0,"Set the correction equal to zero.",
  "The denominator never vanishes, so only ~2x=0~ is needed.",
  "This gives the allowed input zero.");
ask("Test a missing level","How many real solutions are there to ~1+1/(x^2+1)=1~?",
  c,start(2,1),0,"Subtract one first.",
  "The equation becomes ~1/(x^2+1)=0~.",
  "Its numerator is never zero. There is no solution.");
ask("Demonstrate an interior value","Give both inputs in increasing order for ~1+1/(x^2+1)=3/2~.",
  c,start(3,1),[-1,1],"The positive correction must equal one half.",
  "This gives ~x^2+1=2~.",
  "The equation ~x^2=1~ has the permitted inputs negative one and one.","ordered");
ask("Decide which endpoints are included","Which is the range of ~f(x)=1+2x/(x^2+1)~?",
  c,start(4,0),"~0\\le y\\le2~","Shift the range of ~2x/(x^2+1)~ by one.",
  "The discriminant gives ~-1\\le y-1\\le1~ and the middle height one occurs at zero.",
  "The endpoints occur at ~x=-1,1~. The full interval from zero to two is included.",["~0<y<2~","~0\\le y\\le2~","~1<y\\le2~","~y\\ge0~"]);
ask("Determine a strict boundary","For ~y=3-2/(x^2+1)~, give the least attained height and the upper bound that is never attained, in that order.",
  c,start(0,1),[1,3],"First bound the subtracted term.",
  "We have ~0<2/(x^2+1)\\le2~.",
  "Subtracting from three gives ~1\\le y<3~. At zero the height is one.","ordered");

section("Remove forbidden candidates",undefined,10,[16,17,19],
  "Multiplying by a denominator can introduce a forbidden solution at an excluded input. Write the original domain before clearing it. Even when the discriminant is zero, a double algebraic candidate can be inadmissible. If a level has another permitted input, it remains in the range.",
  ["A whole line except for one height","For ~f(x)=(x^2-4)/(x-2)~, the original domain excludes two. The reduced rule is ~x+2~, so the missing point is ~(2,4)~. The level equation factors as ~(x-2)(x+2-k)=0~. Its first root is always invalid. The second is ~k-2~, valid exactly when ~k\\ne4~. Thus every real height except four is attained."]);
ask("Test the repeated candidate","For ~f(x)=(x^2-4)/(x-2)~, how many allowed inputs give height four?",
  d,start(4,0),0,"The only candidate from the reduced rule is two.",
  "Clearing gives ~(x-2)^2=0~.",
  "Both occurrences refer to the same excluded input, so no point is allowed.");
ask("Move the hole","For ~g(x)=(x^2-4)/(x+2)~, which height is missing from the range?",
  d,start(-4,1),-4,"Use the original exclusion ~x\\ne-2~.",
  "The reduced rule is ~x-2~.",
  "The excluded input would give ~-2-2=-4~. No other input can give that height.");
ask("Find a permitted candidate","For ~f(x)=(x^2-4)/(x-2)~, which allowed input gives height one?",
  d,start(1,0),-1,"Ignore the forbidden factor after recording it.",
  "Solving ~x+2=1~ gives negative one.",
  "This differs from two, so the original quotient accepts it.");
ask("Count lost solutions","For ~f(x)=(x^2-4)/(x-2)~, how many distinct candidates for ~f(x)=3~ are produced by clearing the denominator, and how many survive? Give both counts.",
  d,start(3,0),[2,1],"Factor the cleared equation.",
  "We get ~(x-2)(x-1)=0~, giving candidates two and one.",
  "Two is forbidden and one is allowed, so the counts are two and one.","ordered");
ask("Transfer the restriction","For ~y=(2x^2-5x-3)/(x-3)~, give the excluded input and then the missing height.",
  d,start(0,1),[3,7],"Factor the numerator carefully.",
  "The numerator is ~(2x+1)(x-3)~. The line ~y=2x+1~ applies for ~x\\ne3~.",
  "At the missing input three, the line would have height seven.","ordered");

section("Combine turns with limits",undefined,12,[21,22,24,26],
  "For a continuous curve, use stationary points and the behaviour at the ends of each domain interval. Check that every intermediate height is attained, and test each proposed endpoint separately. A strict inequality may result from a level approached only at infinity.",
  ["A maximum with no minimum","Take ~f(x)=4/(x^2+1)~. Its derivative ~-8x/(x^2+1)^2~ changes from positive to negative at zero, where the maximum is four. At both ends the function approaches zero from above. Since it is continuous and positive, every height in ~(0,4]~ occurs. There is no minimum value."]);
ask("Find an attained upper bound","What is the greatest value of ~4/(x^2+1)~?",
  e,start(4,0),4,"Minimise the denominator.",
  "Its minimum is one at zero.",
  "Therefore the greatest value is four, attained at zero.");
ask("Distinguish a bound from a minimum","Which describes the lower end of the range of ~4/(x^2+1)~?",
  e,start(0,0),"Zero is approached but never attained","Test both the sign and the limit.",
  "The fraction is positive for every real x.",
  "The limit at either end is zero. This is a lower bound and is not a minimum.",["Zero is approached but never attained","Zero is attained at the origin","The minimum is negative four","There is no lower bound"]);
ask("Reflect and translate a bound","Find the minimum of ~1-4/(x^2+1)~.",
  e,start(-3,1),-3,"Subtract the largest possible fraction.",
  "The fraction has maximum four at zero.",
  "The least result is ~1-4=-3~.");
ask("Check an open endpoint","For ~g(x)=1-4/(x^2+1)~, how many real inputs attain height one?",
  e,start(1,1),0,"Subtract one from the level equation.",
  "The equation would require ~-4/(x^2+1)=0~.",
  "The numerator is non-zero, so no input attains one.");
ask("Verify an internal height directly","Find the two inputs in increasing order for ~4/(x^2+1)=2~.",
  e,start(2,0),[-1,1],"The denominator must equal two.",
  "Hence ~x^2=1~.",
  "Both negative one and one work.","ordered");
ask("Use the derivative and the limit together","For ~f(x)=(3x^2+1)/(x^2+1)~, give the minimum and the limiting height at positive infinity, in order.",
  e,start(3,0),[1,3],"Rewrite as ~3-2/(x^2+1)~.",
  "The derivative ~4x/(x^2+1)^2~ changes from negative to positive at zero, where the value is one.",
  "The fraction subtracted from three tends to zero, so the limiting height is three.","ordered");
ask("Check a separated range","For ~f(x)=1/(x^2-1)~, what is the largest negative value in the range?",
  e,start(-1,1),-1,"On the middle interval the denominator runs from negative one up to but excluding zero.",
  "Taking reciprocals gives all heights at or below negative one.",
  "The value ~-1~ occurs at zero. On the outer intervals all heights are positive.");

section("State a range with evidence",undefined,7,[28,29,30],
  "Use a horizontal level, solve for admissible inputs, and state exactly which bounds are included. If the quadratic term disappears, check the residual equation. Verify the result on the graph using turning heights, poles and limits.",
  ["Test a shifted bounded curve","For ~f(x)=(x^2+4x+1)/(x^2+1)~, subtract one to obtain ~4x/(x^2+1)~. The level equation is ~(k-1)x^2-4x+(k-1)=0~. For ~k\\ne1~, require ~16-4(k-1)^2\\ge0~. At one the input zero works. The range is ~[-1,3]~, with both endpoints attained at ~x=-1,1~ respectively."]);
ask("Exit · check the exceptional height","For ~f(x)=(x^2+4x+1)/(x^2+1)~, which input gives height one?",
  b,start(1,0),0,"Equate the numerator and denominator.",
  "Their difference is ~4x~.",
  "Setting it to zero gives the allowed input zero.");
ask("Exit · state the bounds","For ~y=1+4x/(x^2+1)~, give the minimum and maximum heights in order.",
  c,start(4,0),[-1,3],"The boundary equation is ~16-4(y-1)^2=0~.",
  "Solving gives ~y-1=\\pm2~.",
  "Thus the endpoints are ~-1,3~. They occur at negative one and one.","ordered");
ask("Exit · find an excluded interval","For ~y=x+9/x~, give the lower and upper endpoints of the gap between the two branches in the range.",
  a,start(3,1),[-6,6],"Use the discriminant of ~x^2-yx+9=0~.",
  "Real inputs require ~y^2-36\\ge0~.",
  "The boundaries are negative six and six. They are attained, while levels strictly between them are absent.","ordered");

export const fp1RationalRangeDeck=assemble(advancedLessons.find(l=>l.id==="fp1RationalRange")!,groups,cards,{model:a,seed:start(2,0)},{
  hook:"If a horizontal line touches the simplified curve at a missing point, has it reached the original graph?",
  objective:"Determine exact ranges with discriminants, turning points and limits, including exceptional levels and domain restrictions.",
  success:"I can verify each endpoint with an allowed input or give a reason that the endpoint must be excluded.",
  codes:"9231 Further Pure Mathematics 1 · 1.2 Rational functions and graphs · Range",
  homework:"For ~f(x)=(2x^2+6x+2)/(x^2+1)~, use a discriminant to find its range. Check the exceptional level and find inputs for both endpoints. Verify the range independently by differentiation and limits.",
  examples,notes:[
    ["Level","A height needs at least one permitted input."],
    ["Degree","Check whether the quadratic term survives."],
    ["Discriminant","A repeated root counts once if it is allowed."],
    ["Domain","Reject candidates excluded by the original denominator."],
    ["Endpoints","State which limiting or turning heights are attained."]
  ]
});
