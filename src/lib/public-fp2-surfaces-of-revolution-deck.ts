import {advancedLessons} from "./public-advanced-lessons";
import type {FP2SurfacesOfRevolutionModel} from "./public-fp2-surfaces-of-revolution-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2SurfacesOfRevolutionModel>();
const a="fp2SurfacesOfRevolutionCone",b="fp2SurfacesOfRevolutionBowl",c="fp2SurfacesOfRevolutionZone",d="fp2SurfacesOfRevolutionArch",e="fp2SurfacesOfRevolutionRing";
const start=(...v:number[])=>[...v,0];

section("Unroll a narrow band",undefined,10,[1,2,4],
  "Rotate a short sloping segment on one side of an axis. It traces the side of a frustum. Its curved area equals the slant length times the mean circumference. Approximate a smooth profile with small segments. In the limit ~S=2\\pi\\int \\rho\\,ds~, where ~\\rho~ is the perpendicular distance to the axis. Check that each patch is swept once.",
  ["From a cone to a frustum","Revolve ~y=3x/4~ for ~0\\le x\\le4~ about the x-axis. The radius grows from 0 to 3 and ~ds/dx=5/4~. Thus ~S=2\\pi\\int_0^4 (3x/4)(5/4)\\,dx=15\\pi~. In the model remove the part up to ~x=2~. Its dimensions halve, so the remaining area is ~15\\pi(1-1/4)=45\\pi/4~."]);
ask("Measure perpendicular distances","A point ~(-3,4)~ rotates about the x-axis, then separately about the y-axis. Enter the two circle radii in that order.",
  a,start(0,4,0),[4,3],"Which coordinate measures distance across the axis?",
  "About the horizontal axis, use ~\\lvert y\\rvert=4~.",
  "About the vertical axis, use ~\\lvert x\\rvert=3~. A negative coordinate still gives a positive radius.","ordered");
ask("Choose a thin band","A short piece of curve has length ~\\Delta s~ and lies close to radius ~\\rho~. Which expression approximates its area after one complete revolution?",
  a,start(1,3,0),"~2\\pi\\rho\\Delta s~","Imagine opening the band at a seam.",
  "One side of the narrow strip follows the circular rim of length ~2\\pi\\rho~.",
  "Its width along the surface is ~\\Delta s~, giving ~2\\pi\\rho\\Delta s~ square units.",["~\\pi\\rho^2\\Delta s~","~2\\pi\\rho\\Delta s~","~2\\pi\\rho^2~"]);
ask("Check the slant factor","Near a point where ~dy/dx=-5/12~, find the factor multiplying a small positive ~dx~ to give ~ds~.",
  a,start(6,4,1),"13/12","Square the gradient first.",
  "The differential triangle gives ~ds/dx=\\sqrt{1+25/144}~.",
  "The positive square root of ~169/144~ is ~13/12~.");
ask("Coat a tapered sleeve","The segment ~y=1+3x/4~, ~0\\le x\\le4~, turns about the x-axis. The ends remain open. Find the curved area divided by ~\\pi~.",
  a,start(0,5,1),25,"Find the slant length and mean rim radius.",
  "The two radii are 1 and 4. The slant length is ~\\sqrt{4^2+3^2}=5~.",
  "The curved area is ~2\\pi(5/2)(5)=25\\pi~.");
ask("Close the base","A cone has height 12 and base radius 5. Enter its curved area and its total area including the base, both divided by ~\\pi~.",
  a,start(5,6,0),[65,90],"There is one circular face.",
  "The slant length is 13. The curved area is ~\\pi(5)(13)=65\\pi~.",
  "Add ~25\\pi~ from the base to obtain ~90\\pi~.","ordered");

section("Use the vertical axis",undefined,10,[6,7,9,10],
  "When ~y=f(x)~ rotates about the y-axis, a point moves on a circle of radius ~\\lvert x\\rvert~. For an increasing x interval use ~S=2\\pi\\int\\lvert x\\rvert\\sqrt{1+(dy/dx)^2}\\,dx~. A profile entirely to the left of the axis requires ~-x~ as the radius.",
  ["A bowl with a widening rim","Revolve ~y=x^2/2~ on ~0\\le x\\le\\sqrt3~ about the y-axis. The radius is x and ~dy/dx=x~. Set ~u=1+x^2~ to get ~S=\\pi\\int_1^4\\sqrt u\\,du=(2\\pi/3)(8-1)=14\\pi/3~. Widen the rim and check how both radius and slant change."]);
ask("Identify the radius factor","A profile ~y=2+x^2~, ~1\\le x\\le2~, spins about the y-axis. Which expression gives ~dS/dx~?",
  b,start(0,4,0),"~2\\pi x\\sqrt{1+4x^2}~","A vertical translation should leave the area unchanged.",
  "Rotation about the y-axis uses the horizontal distance x. The gradient is ~2x~.",
  "Multiply ~2\\pi x~ by the slant factor ~\\sqrt{1+4x^2}~.",["~2\\pi(2+x^2)\\sqrt{1+4x^2}~","~\\pi x^2~","~2\\pi x\\sqrt{1+4x^2}~"]);
ask("Change the curvature","Spin ~y=3x^2/8~ for ~0\\le x\\le1~ about the y-axis. Find ~S/\\pi~.",
  b,start(2,3,1),"61/54","Set ~u=1+9x^2/16~.",
  "Here ~S/\\pi=2\\int_0^1x\\sqrt{1+9x^2/16}\\,dx=(16/9)\\int_1^{25/16}\\sqrt u\\,du~.",
  "Evaluate ~\\frac{32}{27}((5/4)^3-1)=61/54~.");
ask("Work from the left","Revolve the branch ~y=x^2/2~, ~-\\sqrt3\\le x\\le0~, about the y-axis. Give ~S/\\pi~.",
  b,start(6,6,0),"14/3","Use the distance to the axis at a negative x.",
  "Set ~u=1+x^2~. The radius is ~-x~, so ~S/\\pi=-\\int_4^1\\sqrt u\\,du~.",
  "Reversing the limits gives ~2(8-1)/3=14/3~, as for the reflected branch.");
ask("Coat only the upper band","On ~y=x^2/2~, rotate just the part between heights ~3/2~ and ~4~ on the positive branch about the y-axis. Find ~S/\\pi~.",
  b,start(1,5,1),"38/3","Convert heights to horizontal limits.",
  "The bounds in x are ~\\sqrt3~ and ~\\sqrt8~. Thus ~1+x^2~ runs from 4 to 9.",
  "The area divided by ~\\pi~ is ~\\int_4^9\\sqrt u\\,du=2(27-8)/3=38/3~.");
ask("Choose a convenient variable","A bowl has ~x=2\\sqrt y~, ~0\\le y\\le3~. Rotate the positive branch about the y-axis and find ~S/\\pi~.",
  b,start(2,2,1),"56/3","Either solve for y or simplify the product with the radius before taking the limit at zero.",
  "For ~y>0~, ~x\\sqrt{1+(dx/dy)^2}=2\\sqrt y\\sqrt{1+1/y}=2\\sqrt{y+1}~. This extends continuously to zero.",
  "Hence ~S/\\pi=4\\int_0^3\\sqrt{y+1}\\,dy=(8/3)(8-1)=56/3~.");

section("Explain a spherical zone",undefined,11,[11,12,14,15],
  "The arc ~y=\\sqrt{R^2-x^2}~ generates a sphere of radius ~R>0~ about the x-axis. Away from the tips, ~dy/dx=-x/y~, so ~ds/dx=R/y~. In the product ~y\\,ds~ the y factors cancel. The strip has area ~2\\pi R\\,dx~, which is constant per unit axial width. Use a limit at a tip.",
  ["A belt across the equator","For ~R=4~ from ~x=-2~ to ~x=2~, the axial width is 4. The curved area is ~2\\pi(4)(4)=32\\pi~. Each half has area ~16\\pi~. Move the marked circle towards a rim. The circumference decreases while the slant factor increases."]);
ask("Check cancellation","At ~x=3~ on ~y=\\sqrt{25-x^2}~, find y and ~ds/dx~, in that order.",
  c,start(1,4,0),[4,"5/4"],"Find the gradient from ~x^2+y^2=25~.",
  "The positive height is ~\\sqrt{25-9}=4~, so ~dy/dx=-3/4~.",
  "The slant factor is ~\\sqrt{1+9/16}=5/4~. Its product with the radius is 5.","ordered");
ask("Span unequal sides","On the sphere generated by ~y=\\sqrt{49-x^2}~ about the x-axis, take the zone between ~x=-2~ and ~x=3~. Find ~S/\\pi~.",
  c,start(7,3,1),70,"Use the axial separation of the cuts.",
  "The surface area per unit axial width is ~14\\pi~.",
  "The width is ~3-(-2)=5~, giving ~S=70\\pi~.");
ask("Approach the tip","A spherical cap on a sphere of radius 6 extends from ~x=4~ to the tip at ~x=6~. Give its curved area divided by ~\\pi~.",
  c,start(1,5,0),24,"Simplify the integrand before going to the tip.",
  "Integrating to ~b<6~ gives ~12\\pi(b-4)~.",
  "Let ~b\\to6~ from below to obtain ~24\\pi~.");
ask("Infer a sphere radius","Two parallel cuts 3 units apart enclose a spherical zone of curved area ~54\\pi~. Find the sphere radius.",
  c,start(5,4,1),9,"The location of the cuts does not affect the result.",
  "Write ~2\\pi R(3)=54\\pi~.",
  "Cancelling gives ~6R=54~, so ~R=9~.");
ask("Avoid counting twice","A full circle ~x^2+y^2=16~ is rotated around its horizontal diameter. What happens if the areas generated by both semicircles are added?",
  c,start(0,2,1),"The sum counts each patch twice","Compare the distances to the axis at each x.",
  "At a given x the points above and below the axis produce the same ring.",
  "Each semicircle generates the entire sphere. Adding the areas counts the same surface twice.",["The sum is the required area","The sum counts each patch twice","The two areas cancel"]);

section("Multiply radius by parametric speed",undefined,10,[16,17,19],
  "When ~x=x(t)~ and ~y=y(t)~, first find ~v=\\sqrt{(dx/dt)^2+(dy/dt)^2}~. Use ~ds=v\\,dt~ with increasing t. For rotation about the x-axis multiply by ~2\\pi\\lvert y\\rvert~. Use ~2\\pi\\lvert x\\rvert~ for the y-axis. Mark the limits on the profile before integrating.",
  ["A cycloid forms a shell","For ~x=t-\\sin t,\\ y=1-\\cos t~, the first half-arch has ~0\\le t\\le\\pi~. Here ~y=2\\sin^2(t/2)~ and ~v=2\\sin(t/2)~. About the x-axis ~S=8\\pi\\int_0^\\pi\\sin^3(t/2)\\,dt~. With ~u=\\cos(t/2)~ this is ~16\\pi\\int_0^1(1-u^2)\\,du=32\\pi/3~."]);
ask("Separate speed from height","For ~x=t-\\sin t,\\ y=1-\\cos t~, find the speed and the distance to the x-axis when ~t=\\pi/3~. Enter speed first.",
  d,start(0,3,0),[1,"1/2"],"The velocity uses the derivative of each coordinate.",
  "The squared speed is ~(1-\\cos t)^2+\\sin^2t=2-2\\cos t=1~ at this angle.",
  "The speed is 1. The radius is ~1-\\cos(\\pi/3)=1/2~.","ordered");
ask("Compute a full shell","Rotate one arch ~x=t-\\sin t,\\ y=1-\\cos t~, ~0\\le t\\le2\\pi~, about the x-axis. Find ~S/\\pi~.",
  d,start(6,5,1),"64/3","Check which half gives new surface.",
  "On the second half x increases from ~\\pi~ to ~2\\pi~. Its surface is the reflection of the first half in ~x=\\pi~.",
  "Each half contributes ~32\\pi/3~, giving ~S=64\\pi/3~.");
ask("Stop early on the arch","For the same equations ~x=t-\\sin t,\\ y=1-\\cos t~, rotate ~0\\le t\\le2\\pi/3~ about the x-axis. Find ~S/\\pi~.",
  d,start(1,3,0),"10/3","The final value of ~\\cos(t/2)~ is ~1/2~.",
  "Put ~u=\\cos(t/2)~ in ~8\\int_0^{2\\pi/3}\\sin^3(t/2)\\,dt~ to get ~16\\int_{1/2}^1(1-u^2)\\,du~.",
  "Hence ~S/\\pi=16(2/3-1/2+1/24)=10/3~.");
ask("Rescale a profile","The profile ~x=3(t-\\sin t),\\ y=3(1-\\cos t)~ turns about the x-axis for ~0\\le t\\le\\pi~. Give ~S/\\pi~.",
  d,start(5,4,0),96,"How do radius and speed change under enlargement?",
  "Each is multiplied by 3. Their product is multiplied by 9, with unchanged t limits.",
  "The new curved area is ~9(32\\pi/3)=96\\pi~.");
ask("Rotate a different profile","For ~x=2\\cos^3t,\\ y=2\\sin^3t~, ~0\\le t\\le\\pi/2~, rotate about the x-axis. Find ~S/\\pi~.",
  d,start(0,6,1),"24/5","Use the common factor in the two derivatives.",
  "The speed is ~6\\sin t\\cos t~ in this quadrant. Multiplying by twice the radius gives ~24\\sin^4t\\cos t~.",
  "With ~u=\\sin t~, integrate ~24u^4~ from 0 to 1 to get ~24/5~.");

section("Check the whole sweep",undefined,12,[21,22,24,26],
  "A circle whose centre lies away from the axis can generate a ring surface called a torus. The radius in the surface formula changes as you follow the circle. A full sweep can have an inner and an outer wall. Decide which parts the stated limits include.",
  ["A ring with a hole","Rotate ~x=3+\\cos t,\\ y=\\sin t~ about the y-axis. Speed is one and the radius is x. From ~-\\pi/2~ to ~\\pi/2~ the outer wall gives ~2\\pi[3t+\\sin t]_{-\\pi/2}^{\\pi/2}=2\\pi(3\\pi+2)~. For a full circuit the sine terms cancel, giving ~12\\pi^2~. The outer wall has more than half the area."]);
ask("Locate the widest and narrowest circles","The profile ~x=6+2\\cos t,\\ y=2\\sin t~ rotates about the y-axis for a full circuit. Enter the greatest and least radii of its bands.",
  e,start(0,4,0),[8,4],"Find the range of x.",
  "The curve stays to the right of the axis and ~-1\\le\\cos t\\le1~.",
  "Thus ~4\\le x\\le8~. The widest band has radius 8 and the narrowest has radius 4.","ordered");
ask("Integrate one complete circuit","Find the area divided by ~\\pi^2~ for a torus generated from ~x=5+2\\cos t,\\ y=2\\sin t~ by rotation about the y-axis, ~0\\le t\\le2\\pi~.",
  e,start(2,3,1),40,"The generating circle has speed two.",
  "The area is ~4\\pi\\int_0^{2\\pi}(5+2\\cos t)\\,dt~.",
  "The cosine integrates to zero. The constant contributes ~4\\pi(10\\pi)=40\\pi^2~.");
ask("Measure the inner wall","Rotate ~x=3+\\cos t,\\ y=\\sin t~ about the y-axis for ~\\pi/2\\le t\\le3\\pi/2~. Express the curved area as ~A\\pi^2+B\\pi~ and enter A and B.",
  e,start(5,6,1),[6,-4],"The cosine is negative inside this interval.",
  "Integrate ~2\\pi(3+\\cos t)~ to get ~2\\pi(3\\pi-2)~.",
  "Expand to obtain ~6\\pi^2-4\\pi~, so the second coefficient is negative.","ordered");
ask("Compare the two walls","For a full turn of ~x=4+\\cos t,\\ y=\\sin t~ around the y-axis, how much greater is the outer wall area than the inner wall area? Divide the difference by ~\\pi~.",
  e,start(2,4,0),8,"The constant parts of the integrals cancel.",
  "The outer and inner halves have cosine integrals 2 and ~-2~. Their areas are ~2\\pi(4\\pi+2)~ and ~2\\pi(4\\pi-2)~.",
  "The difference is ~8\\pi~, so the required coefficient is 8.");
ask("Recover the centre distance","A circle of radius 3 has centre ~(a,0)~, where ~a>3~. Its rotation about the y-axis gives total surface area ~108\\pi^2~. Find a.",
  e,start(1,5,1),9,"Parametrise the circle with speed 3.",
  "Use ~x=a+3\\cos t~ and ~y=3\\sin t~. Over one circuit ~S=6\\pi\\int_0^{2\\pi}(a+3\\cos t)\\,dt=12a\\pi^2~.",
  "Solving ~12a=108~ gives ~a=9~, consistent with a hole.");
ask("Distinguish a disc from a band","For a positive graph ~y=f(x)~ on ~a\\le x\\le b~, what does ~\\pi\\int_a^b y^2\\,dx~ measure when the region between the graph and x-axis rotates about that axis?",
  e,start(0,2,0),"Volume of the solid","Follow the units after multiplying by ~dx~.",
  "Each circular slice has area ~\\pi y^2~. Multiplying by thickness gives cubic units.",
  "The integral adds volumes. A surface calculation uses circumference times slant length.",["Volume of the solid","Area of the curved wall","Perimeter of a cross-section"]);
ask("Check a second parametrisation","A ring is generated by rotating ~x=5+\\cos(2t),\\ y=\\sin(2t)~ about the y-axis. Starting at zero, what is the first positive upper limit that covers the complete surface once?",
  e,start(4,4,1),"~\\pi~","Track the angle on the small circle.",
  "Its angle increases from zero to ~2t~. The circle stays on one side of the axis.",
  "One circuit requires ~2t=2\\pi~, so stop at ~t=\\pi~.",["~\\pi/2~","~\\pi~","~2\\pi~"]);

section("Verify the area",undefined,7,[28,29,30],
  "Identify the axis and the profile. Multiply the distance to the axis by the slant element and by ~2\\pi~. Check the endpoints, repetitions and units. Add flat faces only if the question asks for them. Under a scale factor k, area scales by ~k^2~.",
  ["Two different measurements","Rotate ~y=3~ for ~1\\le x\\le6~ about the x-axis. The cylindrical wall has area ~2\\pi(3)(5)=30\\pi~. Closing both ends adds ~2\\pi(3^2)=18\\pi~. The resulting capacity is ~\\pi(3^2)(5)=45\\pi~ cubic units."]);
ask("Exit · A profile below the axis","Rotate ~y=-2-3x/4~, ~0\\le x\\le4~, about the x-axis. Give the curved area and the area with both ends closed, each divided by ~\\pi~.",
  a,start(0,5,1),[35,64],"Use a positive distance at both ends.",
  "The end radii are 2 and 5 and the slant length is 5. The curved area is ~\\pi(2+5)5=35\\pi~.",
  "Add the discs ~4\\pi+25\\pi~ to get ~64\\pi~.","ordered");
ask("Exit · A steep bowl","Revolve ~y=x^2~ from ~x=0~ to ~x=\\sqrt2~ about the y-axis. Find the curved area divided by ~\\pi~.",
  b,start(2,4,1),"13/3","Use ~u=1+4x^2~.",
  "The area divided by ~\\pi~ is ~2\\int_0^{\\sqrt2}x\\sqrt{1+4x^2}\\,dx=\\frac14\\int_1^9\\sqrt u\\,du~.",
  "This evaluates to ~(27-1)/6=13/3~.");
ask("Exit · A shifted ring","A full circuit of ~x=2\\cos t,\\ y=7+2\\sin t~ rotates about the x-axis. Find the area divided by ~\\pi^2~.",
  e,start(1,5,1),56,"Which coordinate stays positive and gives the radius?",
  "The speed is 2 and the distance to the x-axis is ~7+2\\sin t~.",
  "The area is ~4\\pi\\int_0^{2\\pi}(7+2\\sin t)\\,dt=56\\pi^2~.");

export const fp2SurfacesOfRevolutionDeck=assemble(advancedLessons.find(l=>l.id==="fp2SurfacesOfRevolution")!,groups,cards,{model:a,seed:start(0,4,0)},{
  hook:"How much material covers a curved shell when the distance to its axis keeps changing?",
  objective:"Build the curved area from narrow bands and use Cartesian and parametric profiles about either coordinate axis.",
  success:"I can identify the radius and slant element and check the surface is counted once.",
  codes:"9231 Further Pure Mathematics 2 · Integration · 2.4",
  homework:"Find the curved area when ~y=4x/3~ on ~0\\le x\\le6~ rotates about the x-axis. Rotate ~y=x^2/2~ on ~0\\le x\\le\\sqrt{15}~ about the y-axis and find its area. For ~x=6+2\\cos t, y=2\\sin t~, find the area swept by the outer half ~-\\pi/2\\le t\\le\\pi/2~ about the y-axis.",
  examples,notes:[
    ["Radius","Use the absolute distance from the axis of rotation."],
    ["Length","For a parameter, ~ds=\\sqrt{(x')^2+(y')^2}\\,dt~ with increasing t."],
    ["Area","~S=2\\pi\\int\\rho\\,ds~ in square units."],
    ["Limits","Follow the generating arc and check for repeated surface patches."],
    ["Faces","Include closing discs separately when required."]
  ]
});
