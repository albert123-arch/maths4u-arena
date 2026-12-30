import {advancedLessons} from "./public-advanced-lessons";
import type {FP1PolarSectorModel} from "./public-fp1-polar-sector-area-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP1PolarSectorModel>();
const a="fp1SectorRays",b="fp1SectorSlices",c="fp1SectorCircle",d="fp1SectorPetal",e="fp1SectorHeart";
const start=(...v:number[])=>[...v,0];

section("Begin with a sector",undefined,10,[1,2,4],
  "A sector through an angle ~h~ radians covers ~h/(2\\pi)~ of a disc. Multiply by the disc area to obtain ~\\tfrac12 R^2h~.",
  ["A rotating beam","A lamp reaches 6 m. It sweeps from ~\\pi/8~ to ~5\\pi/8~ without turning back. The width is ~\\pi/2~, so it lights ~\\tfrac12(36)(\\pi/2)=9\\pi~ square metres. The width is the change in angle."]);
ask("Start the sweep away from zero","For ~r=2~ and ~\\pi/6\\le\\theta\\le2\\pi/3~, find the sector area as a multiple of π.",
  a,start(3,0),1,"Subtract angles in sixths.",
  "The width is ~4\\pi/6-\\pi/6=\\pi/2~.",
  "Hence ~A=\\tfrac12(2^2)(\\pi/2)=\\pi~.");
ask("A doubled beam","A circular beam reaches 4 m from O between directions ~\\pi/6~ and ~\\pi/2~. Find the illuminated area in square metres divided by π.",
  a,start(2,1),"8/3","The angle is a third of π.",
  "The width is ~\\pi/2-\\pi/6=\\pi/3~.",
  "The area is ~\\tfrac12(16)(\\pi/3)=8\\pi/3~.");
ask("Calibrate a turn","A sector with radius 3 cm has area ~15\\pi/4~ square centimetres. Find the angle divided by π.",
  a,start(5,0),"5/6","Rearrange for the angle.",
  "From ~2A=R^2h~, obtain ~h=2A/9~.",
  "Thus ~h=30\\pi/36=5\\pi/6~.");
ask("Choose the larger sector","On a disc of radius 2 the rays at ~\\pi/6~ and ~3\\pi/2~ enclose two regions. Give the area of the larger one divided by π.",
  a,start(8,0),"8/3","Compare the anticlockwise sweep with half a turn.",
  "Starting at ~\\pi/6~, the change is ~4\\pi/3~, which exceeds π.",
  "The larger area is ~\\tfrac12(4)(4\\pi/3)=8\\pi/3~.");
ask("A scanner in degrees","A scanner covers 30 degrees with a range of 6 m. Find the area in square metres as a multiple of π.",
  a,start(1,0),3,"Convert degrees before using the sector formula.",
  "The angle in radians is ~30\\pi/180=\\pi/6~.",
  "So ~A=18\\pi/6=3\\pi~.");

section("Let the radius vary",undefined,10,[6,7,9,10],
  "Approximate each narrow angular slice by a sector with the midpoint radius. Add the areas. In the limit ~A=\\tfrac12\\int_\\alpha^\\beta r^2\\,d\\theta~ for a single sweep with ~r\\ge0~.",
  ["A spiral strip from the pole","For ~r=3\\theta~ on ~0\\le\\theta\\le1~, a single midpoint sector estimates ~\\tfrac12(3/2)^2=9/8~. The exact area is ~\\tfrac92\\int_0^1\\theta^2\\,d\\theta=\\tfrac32~. Squaring the radius before integrating gives greater weight to the outer part of the spiral."]);
ask("Two midpoint sectors","For ~r=\\theta~ on ~[0,2]~, approximate the area using two equal angular slices with midpoint radii. Give the total.",
  b,start(2,0),"5/4","Both widths are one radian.",
  "The radii at the two midpoints are ~1/2~ and ~3/2~.",
  "The total is ~\\tfrac12(1/4+9/4)=5/4~.");
ask("Find the limiting area","Calculate the exact area swept out by ~r=\\theta~ from zero to 2 radians.",
  b,start(4,0),"4/3","Square the radius inside the integral.",
  "Use ~A=\\tfrac12\\int_0^2\\theta^2\\,d\\theta~.",
  "Evaluating ~[\\theta^3/6]_0^2~ gives ~8/6=4/3~.");
ask("Measure the shortfall","For ~r=2\\theta~ over ~[0,2]~, subtract the two-slice midpoint estimate from the true area.",
  b,start(2,1),"1/3","Use radii one and three for the estimate.",
  "The true area is ~2[\\theta^3/3]_0^2=16/3~.",
  "The estimate is ~\\tfrac12(1^2+3^2)=5~. The difference is ~1/3~.");
ask("Move the first ray","A region is swept by ~r=2\\theta~ between 1 and 2 radians. Calculate its area.",
  b,start(6,1),"14/3","Use two non-zero limits.",
  "The integrand is ~\\tfrac12(2\\theta)^2=2\\theta^2~.",
  "The area is ~\\tfrac23(2^3-1^3)=14/3~.");
ask("An increasing radius with a head start","Find the area swept out by ~r=1+2\\theta~ from zero to 1 radian.",
  b,start(8,0),"13/6","Retain the middle term when expanding.",
  "The area is ~\\tfrac12\\int_0^1(1+4\\theta+4\\theta^2)\\,d\\theta~.",
  "This gives ~\\tfrac12(1+2+4/3)=13/6~.");

section("A circle through the pole",undefined,11,[11,12,14,15],
  "Use ~2\\cos^2\\theta=1+\\cos2\\theta~ or ~2\\sin^2\\theta=1-\\cos2\\theta~. Identify the interval on which the radius stays non-negative.",
  ["An independent disc check","For ~r=6\\cos\\theta~, the interval ~[-\\pi/2,\\pi/2]~ traces a full circle. Its area is ~9[\\theta+\\tfrac12\\sin2\\theta]_{-\\pi/2}^{\\pi/2}=9\\pi~. Converting to ~(x-3)^2+y^2=9~ confirms the result."]);
ask("A quarter turn at O","For ~r=4\\cos\\theta~ from zero to ~\\pi/2~, give the swept area as a multiple of π.",
  c,start(6,0),2,"This is the upper half of a circle through O.",
  "Integrate ~8\\cos^2\\theta=4(1+\\cos2\\theta)~.",
  "At the limits, ~[4\\theta+2\\sin2\\theta]_0^{\\pi/2}=2\\pi~.");
ask("Cut the upper arc in two","For ~r=4\\cos\\theta~ from zero to ~\\pi/4~, the area is ~a\\pi+b~ for integers a and b. Give ~a,b~.",
  c,start(3,0),[1,2],"Integrate the double angle with care.",
  "An antiderivative of ~8\\cos^2\\theta~ is ~4\\theta+2\\sin2\\theta~.",
  "The limits give ~\\pi+2~, so the ordered pair is ~(1,2)~.","ordered");
ask("Compare two growing regions","Find the difference in swept areas for ~r=4\\cos\\theta~ and ~r=4\\sin\\theta~, each from zero to ~\\pi/4~. Subtract the second area from the first.",
  c,start(3,1),4,"Subtract the integrands before integrating.",
  "Their difference is ~8(\\cos^2\\theta-\\sin^2\\theta)=8\\cos2\\theta~.",
  "This integrates to ~[4\\sin2\\theta]_0^{\\pi/4}=4~.");
ask("Follow one full circumference","Which interval traces the entire circle ~r=4\\sin\\theta~ once with ~r\\ge0~?",
  c,start(6,1),"~[0,\\pi]~","Look for two consecutive zeros with a positive sine between them.",
  "Sine is positive between zero and π and vanishes at both ends.",
  "This goes from O through the top of the circle and back to O.",["~[0,\\pi/2]~","~[-\\pi/2,\\pi/2]~","~[0,\\pi]~","~[\\pi,2\\pi]~"]);
ask("A short arc near the pole","For ~r=4\\sin\\theta~ on ~[0,\\pi/6]~, the area is ~2\\pi/3-b\\sqrt3~. Find the rational number b.",
  c,start(2,1),1,"Check the sign of the sine-squared identity.",
  "The area is ~[4\\theta-2\\sin2\\theta]_0^{\\pi/6}~.",
  "This gives ~2\\pi/3-2(\\sqrt3/2)=2\\pi/3-\\sqrt3~.");

section("Count complete petals",undefined,10,[16,17,19],
  "Start and end at consecutive zeros. Check the sign of the radius between them. Multiply by symmetry only for other valid intervals covering distinct regions.",
  ["A three-petal curve","For ~r=6\\sin3\\theta~, one petal lies on ~[0,\\pi/3]~. Its area is ~9[\\theta-\\sin(6\\theta)/6]_0^{\\pi/3}=3\\pi~. Increasing the angles by ~2\\pi/3~ and ~4\\pi/3~ yields two more petals. Their combined area including the first is ~9\\pi~."]);
ask("Find the first return to O","For ~r=4\\sin2\\theta~, starting at zero, at what first positive angle ~k\\pi~ does the curve return to O? Give k.",
  d,start(6,0),"1/2","The argument of the sine is twice the direction.",
  "The first positive zero occurs at ~2\\theta=\\pi~.",
  "So ~\\theta=\\pi/2~. The radius is positive inside the interval.");
ask("Stop at the tip","Find the area swept from zero to the tip of the first petal of ~r=4\\sin2\\theta~, divided by π.",
  d,start(3,0),1,"At the tip the sine is one.",
  "The tip is at ~\\pi/4~. The area integrand is ~4(1-\\cos4\\theta)~.",
  "The area is ~[4\\theta-\\sin4\\theta]_0^{\\pi/4}=\\pi~.");
ask("A wider petal","For ~r=5\\sin2\\theta~, calculate the area of the first complete petal as a multiple of π.",
  d,start(6,0),"25/8","Use the interval from zero to ~\\pi/2~.",
  "Write the area as ~\\tfrac{25}{4}\\int_0^{\\pi/2}(1-\\cos4\\theta)\\,d\\theta~.",
  "The cosine integrates to zero over these limits, giving ~25\\pi/8~.");
ask("Keep only admissible petals","For ~0\\le\\theta<2\\pi~ and ~r\\ge0~, find the total area enclosed by all petals of ~r=4\\sin2\\theta~ divided by π.",
  d,start(6,1),4,"List the positive intervals before counting petals.",
  "The intervals start at zero and π and each has width ~\\pi/2~.",
  "Each contributes ~[4\\theta-\\sin4\\theta]_0^{\\pi/2}=2\\pi~. Together they give ~4\\pi~.");
ask("Rotate the petal","A petal of ~r=8\\cos2\\theta~ straddles the positive axis. Find its area as a multiple of π.",
  d,start(4,0),8,"The closest zeros lie on opposite sides of the axis.",
  "The correct limits are ~-\\pi/4~ and ~\\pi/4~.",
  "The area is ~16[\\theta+\\tfrac14\\sin4\\theta]_{-\\pi/4}^{\\pi/4}=8\\pi~.");

section("Use symmetry with a cardioid",undefined,12,[21,22,24,26],
  "Expand the squared bracket. Keep the single-angle term until its integral is known. Identify a reflection that preserves the curve before doubling a partial area.",
  ["Use the upper half","For ~r=4(1+\\cos\\theta)~, the upper area is ~8\\int_0^\\pi(1+2\\cos\\theta+\\cos^2\\theta)\\,d\\theta~. The three integrals inside contribute ~\\pi,0,\\pi/2~ respectively. The upper area is ~12\\pi~. Reflection in the x-axis gives ~24\\pi~ in total."]);
ask("Keep the constant term","For ~r=2(1+\\cos\\theta)~, write ~\\tfrac12r^2=a+4\\cos\\theta+\\cos2\\theta~. Find a.",
  e,start(3,0),3,"Replace the squared cosine after expansion.",
  "Use ~2(1+\\cos\\theta)^2=2+4\\cos\\theta+2\\cos^2\\theta~.",
  "The final term contributes ~1+\\cos2\\theta~, so the constant is 3.");
ask("A whole upper half","For ~r=2(1+\\cos\\theta)~, find the area above the x-axis as a multiple of π.",
  e,start(6,0),3,"Use the upper rays from zero to π.",
  "Integrate ~3+4\\cos\\theta+\\cos2\\theta~ over the given interval.",
  "Both cosine terms integrate to zero and the constant contributes ~3\\pi~.");
ask("Check the reflected total","For ~r=2(1-\\cos\\theta)~, find the full area divided by π.",
  e,start(12,1),6,"Reflection changes position but preserves area.",
  "Integrate ~3-4\\cos\\theta+\\cos2\\theta~ over ~[0,2\\pi]~.",
  "Only the constant contributes, giving ~6\\pi~.");
ask("An asymmetric quadrant","For ~r=2(1+\\cos\\theta)~, the first-quadrant area is ~a\\pi+b~ with rational a and b. Give ~a,b~.",
  e,start(3,0),["3/2",4],"Evaluate the single-angle sine at the upper limit.",
  "An antiderivative is ~3\\theta+4\\sin\\theta+\\tfrac12\\sin2\\theta~.",
  "At ~\\pi/2~ this is ~3\\pi/2+4~ and the lower limit contributes zero.","ordered");
ask("Reflect across the y-axis","For ~r=2(1-\\cos\\theta)~, calculate the first-quadrant area to three decimal places.",
  e,start(3,1),"0.712","The cosine term now has a negative coefficient.",
  "The area is ~[3\\theta-4\\sin\\theta+\\tfrac12\\sin2\\theta]_0^{\\pi/2}=3\\pi/2-4~.",
  "This is ~0.712388\\ldots~, giving 0.712.","precision");
ask("Compare the two halves","For ~r=2(1+\\cos\\theta)~, how much greater is the area right of the y-axis than the area left of it?",
  e,start(9,0),16,"Compare quadrants above the axis, then reflect.",
  "The first and second quadrants have areas ~3\\pi/2+4~ and ~3\\pi/2-4~.",
  "Their difference is 8. Reflection doubles it to 16.");
ask("Recover a scale","A cardioid ~r=a(1+\\cos\\theta)~ with ~a>0~ has total area ~75\\pi/2~. Find a.",
  e,start(12,0),5,"Area scales as the square of a.",
  "The area is ~\\tfrac{a^2}{2}(2\\pi+\\pi)=3\\pi a^2/2~.",
  "It follows that ~a^2=25~. The positive value is 5.");

section("Exit check",undefined,7,[28,29,30],
  "State the limits, explain why the traced region is counted once and evaluate the integral.",
  ["A shifted angular interval","For ~r=2+\\theta~ on ~[1,3]~, the area is ~[(2+\\theta)^3/6]_1^3=(125-27)/6=49/3~. The radius stays positive and the interval is shorter than a full turn."]);
ask("Exit · a spiral","A vane follows ~r=3\\theta~ for ~0\\le\\theta\\le2~. Find the swept area.",
  b,start(3,1),12,"The scale factor is squared.",
  "The integral is ~\\tfrac92\\int_0^2\\theta^2\\,d\\theta~.",
  "This gives ~\\tfrac32(2^3)=12~.");
ask("Exit · a narrower petal","Find the area of one petal of ~r=4\\sin4\\theta~ as a multiple of π.",
  d,start(6,0),1,"Stop at the first positive zero.",
  "Use ~[0,\\pi/4]~ and integrate ~4(1-\\cos8\\theta)~.",
  "The area is ~[4\\theta-\\tfrac12\\sin8\\theta]_0^{\\pi/4}=\\pi~.");
ask("Exit · choose a reflection","To find the full area of ~r=3(1+\\sin\\theta)~ by doubling the right half, which interval should be used?",
  e,start(6,1),"~[-\\pi/2,\\pi/2]~","Check the sign of the horizontal projection.",
  "On ~[-\\pi/2,\\pi/2]~, the cosine is non-negative. These rays cover the right half.",
  "Replacing ~\\theta~ by ~\\pi-\\theta~ preserves the sine, giving the reflected left half.",["~[0,\\pi]~","~[-\\pi/2,\\pi/2]~","~[\\pi/2,3\\pi/2]~","~[0,\\pi/2]~"]);

export const fp1PolarSectorDeck=assemble(advancedLessons.find(l=>l.id==="fp1PolarSector")!,groups,cards,{model:a,seed:start(3,0)},{
  hook:"A beam turns at a constant rate while its reach doubles. By what factor does the area covered each second change?",
  objective:"Select a single sweep and use the polar area integral for a region bounded by rays and a curve.",
  success:"I can justify a pair of limits, integrate the squared radius and check how many distinct copies symmetry produces.",
  codes:"9231 Further Pure Mathematics 1 · 1.5 Polar coordinates · Area of a polar sector",
  homework:"Find the area swept by ~r=2+\\theta~ over ~[0,2]~. Calculate the area of one petal of ~r=6\\cos3\\theta~. For ~r=2(1+\\sin\\theta)~, compare the areas above and below the x-axis and verify their sum.",
  examples,notes:[
    ["Sector","For radius R and angle h in radians the area is ~\\tfrac12R^2h~."],
    ["Variable radius","Use ~A=\\tfrac12\\int_\\alpha^\\beta r^2\\,d\\theta~ with increasing angles."],
    ["One sweep","Check that ~r\\ge0~ and that each interior point is counted once."],
    ["Double angles","Replace ~2\\sin^2 u~ by ~1-\\cos2u~ and ~2\\cos^2 u~ by ~1+\\cos2u~."],
    ["Symmetry","Reflect or rotate a measured region only if the copies fit without overlap."]
  ]
});
