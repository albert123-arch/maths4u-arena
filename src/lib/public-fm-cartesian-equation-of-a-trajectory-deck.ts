import {advancedLessons} from "./public-advanced-lessons";
import type {FMTrajectoryModel} from "./public-fm-cartesian-equation-of-a-trajectory-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMTrajectoryModel>();
const a="fmTrajectoryClock",b="fmTrajectoryAngle",c="fmTrajectoryFloor",d="fmTrajectoryInverse",e="fmTrajectoryMirror";
const start=(...v:number[])=>[...v,0];

section("Remove time from the equations",undefined,10,[1,2,4],
  "Measure x horizontally from launch and y vertically upwards from the same point. Ignore air resistance and use ~g=10~ metres per second squared unless specified. With ~u_x>0~, the horizontal equation ~x=u_xt~ gives ~t=x/u_x~. Substitution into ~y=u_yt-gt^2/2~ yields ~y=(u_y/u_x)x-gx^2/(2u_x^2)~. The first term follows the initial straight line. Gravity subtracts a drop proportional to the square of the horizontal distance.",
  ["A net 12 m away","A ball leaves a bat at 20 m/s horizontally and 10 m/s upwards. Its displacement is ~y=x/2-x^2/80~. At the net the initial line predicts 6 m above release, but gravity removes ~144/80=1.8~ m. The ball passes 4.2 m above its launch level. The time check gives ~t=12/20=0.6~ s and ~10(0.6)-5(0.6)^2=4.2~."]);
ask("Which substitution removes the clock?","A forward launch satisfies ~x=10t~ and ~y=10t-5t^2~. Which expression for time should replace both occurrences of t in the vertical equation?",
  a,start(0,0,0),"~t=x/10~","Isolate t in the simpler equation.",
  "The horizontal velocity is constant, so ~10t=x~.",
  "Dividing by 10 gives ~t=x/10~. The vertical equation is quadratic in t.",["~t=10x~","~t=x/10~","~t=y/10~"]);
ask("Identify the downward coefficient","A projectile has horizontal speed 10 m/s and upward speed 10 m/s. Write its displacement as ~y=x-Cx^2~. With ~g=10~, find the positive value C.",
  a,start(4,0,0),"1/20","The time substitution must also be squared.",
  "~y=10(x/10)-5(x/10)^2=x-5x^2/100~.",
  "Thus ~C=1/20~ per metre.");
ask("Displacement at a survey pole","For a launch with components ~(20,10)~ m/s take ~g=10~. Find the vertical displacement in metres when x is 8 m.",
  a,start(6,1,0),"16/5","Use ~y=x/2-x^2/80~.",
  "At ~x=8~, the linear term is 4 and the drop is ~64/80=4/5~ m.",
  "The displacement is ~4-4/5=16/5~ m.");
ask("Compare two gravity drops","For a projectile with positive horizontal speed, compare the drops below its initial straight line at 6 m and 18 m horizontally. Both points lie in flight. Give the later drop divided by the earlier one.",
  a,start(10,0,1),9,"The constant horizontal speed cancels in the ratio.",
  "The drop is ~gx^2/(2u_x^2)~.",
  "The ratio is ~18^2/6^2=9~.");
ask("Where the method fails","A ball is thrown vertically upwards. Why does replacing time by ~x/u_x~ fail for this flight?",
  a,start(14,1,1),"The horizontal speed is zero","Consider whether a horizontal coordinate locates a unique instant.",
  "A vertical launch has ~u_x=0~ and x is constant.",
  "The division is undefined. Work with time in the vertical equation instead.",["Gravity stops acting","The vertical acceleration changes sign","The horizontal speed is zero"]);

section("Introduce speed and angle",undefined,10,[6,7,9,10],
  "Let u be the initial speed and ~\\theta~ the signed angle above the positive horizontal. Substituting ~u_x=u\\cos\\theta~ and ~u_y=u\\sin\\theta~ gives ~y=x\\tan\\theta-gx^2/(2u^2\\cos^2\\theta)~. Since ~1/\\cos^2\\theta=1+\\tan^2\\theta~, the downward coefficient is ~g(1+\\tan^2\\theta)/(2u^2)~. The coefficient depends on both speed and angle.",
  ["Use the ratio without an angle key","A projectile starts at 25 m/s with ~\\tan\\theta=3/4~. The horizontal speed is 20 m/s and the upward speed is 15 m/s. Hence ~y=3x/4-x^2/80~. At ~x=20~ m, ~y=15-5=10~ m. The time is 1 s, consistent with the two component equations."]);
ask("Linear term from the initial direction","A ball leaves at speed 25 m/s with horizontal component 20 m/s and upward component 15 m/s. In ~y=Ax-Cx^2~, what is A?",
  b,start(0,0,0),"3/4","A is the initial slope.",
  "~A=u_y/u_x=15/20~.",
  "Hence ~A=3/4~.");
ask("Swap the two components","A launch at 25 m/s has tangent of elevation ~4/3~. Write its equation as ~y=4x/3-Cx^2~. With ~g=10~, find C.",
  b,start(5,1,0),"1/45","Recover the adjacent side of the direction triangle.",
  "~\\cos\\theta=3/5~ gives ~u_x=15~ m/s.",
  "~C=10/(2\\times15^2)=1/45~.");
ask("How speed changes the quadratic","With a fixed launch angle the initial speed is doubled. Give the new coefficient C divided by its old value, where ~y=Ax-Cx^2~.",
  b,start(7,0,1),"1/4","Keep angle and gravity constant.",
  "The coefficient varies inversely with the square of the speed.",
  "Doubling the speed divides C by ~2^2=4~, so the ratio is ~1/4~.");
ask("A gate on the steeper path","A launch at 50 m/s has ~\\tan\\theta=4/3~. Use ~g=10~. Find the displacement above the launch level in metres when x is 30 m.",
  b,start(10,1,1),35,"Use a direction triangle to recover ~u_x~.",
  "~u_x=50(3/5)=30~ m/s, giving ~y=4x/3-x^2/180~.",
  "At 30 m, ~y=40-5=35~ m.");
ask("Use a different gravitational field","On a small test range take ~g=8~ metres per second squared. A projectile starts at 20 m/s and ~45^\\circ~ above horizontal. Find C in ~y=x-Cx^2~.",
  b,start(14,0,0),"1/50","Use ~\\cos^2 45^\\circ=1/2~.",
  "The squared horizontal speed is ~400/2=200~.",
  "~C=8/(2\\times200)=1/50~.");

section("Choose the origin before finding roots",undefined,11,[11,12,14,15],
  "If y is measured from a floor h metres below release, use ~y=h+Ax-Cx^2~. The intercept h is the initial height. Solving ~y=0~ locates the ground, whereas solving ~y=h~ locates launch height. Keep only the physical part of the parabola between release and first contact. A negative value of A indicates a downward launch.",
  ["Two different zeros","A shot from a 10 m balcony follows ~y=10+x/2-x^2/20~ above ground. For ~y=10~, the solutions are ~x=0~ and ~x=10~ m. For the ground, ~200+10x-x^2=0~ gives ~x=-10~ or ~x=20~ m. Thus the ball reaches launch height again at 10 m but lands at 20 m."]);
ask("Read the intercept","A tracking system reports ~y=10+x/2-x^2/20~ in metres above a floor. What height above that floor did the ball start from, in metres?",
  c,start(0,0,0),10,"At release x is zero.",
  "Substitute ~x=0~. Both terms containing x vanish.",
  "The remaining value ~y=10~ m is the release height.");
ask("Distinguish height from displacement","The path of a ball in metres is ~y=15+x/2-x^2/20~ above ground. At ~x=5~, give its height and its vertical displacement from release in metres.",
  c,start(3,1,0),["65/4","5/4"],"The displacement excludes the constant term.",
  "The change is ~5/2-25/20=5/4~ m.",
  "The height is ~15+5/4=65/4~ m. Report height first.","ordered");
ask("A ramp pointing down","A projectile starts 10 m high with components ~(10,-5)~ m/s. Use ~g=10~. Give the coefficients of x and ~x^2~ with their signs in its height equation.",
  c,start(6,0,1),["-1/2","-1/20"],"Replace time by ~x/10~.",
  "~y=10-5(x/10)-5(x/10)^2~.",
  "This is ~10-x/2-x^2/20~, so both coefficients are negative.","ordered");
ask("Height under a descending path","The height above ground is ~y=15-x/2-x^2/20~. Find the height in metres at ~x=10~ m.",
  c,start(10,1,1),5,"Subtract both variable terms.",
  "At 10 m the two deductions are ~10/2=5~ and ~100/20=5~.",
  "The remaining height is ~15-5-5=5~ m.");
ask("End of the model","A ball follows ~y=10-x/2-x^2/20~ until it strikes the floor ~y=0~. At what positive x coordinate in metres does the free flight end?",
  c,start(16,0,1),10,"Clear the denominator before factoring.",
  "~x^2+10x-200=0~ gives ~(x+20)(x-10)=0~.",
  "Discard ~x=-20~. The physical flight ends at ~x=10~ m.");

section("Reconstruct the launch",undefined,10,[16,17,19],
  "In an observed path ~y=h+Ax-Cx^2~, with ~C>0~, the horizontal component is ~u_x=\\sqrt{g/(2C)}~ for forward motion. The other component is ~u_y=Au_x~ and ~u^2=g(1+A^2)/(2C)~. When h is known, two points with distinct non-zero x coordinates give two linear equations in A and C. Divide by x after subtracting h.",
  ["Two camera readings","A ground launch passes through ~(4,3.2)~ and ~(12,4.8)~ in metres. Divide by x to get ~A-4C=0.8~ and ~A-12C=0.4~. Subtraction gives ~C=0.05~ and then ~A=1~. Thus ~u_x=\\sqrt{5/0.05}=10~ and ~u_y=10~ m/s. The range is ~A/C=20~ m, so both readings lie in flight."]);
ask("Infer the two components","A ball follows ~y=x/2-x^2/20~ from the origin. With ~g=10~, give the horizontal and vertical components of its launch velocity in m/s.",
  d,start(0,0,0),[10,5],"Start with the magnitude of the quadratic coefficient.",
  "~u_x^2=5/(1/20)=100~ and the motion is forwards.",
  "~u_x=10~ and ~u_y=u_x/2=5~ m/s.","ordered");
ask("Recover a squared speed","A launch has trajectory ~y=3x/2-x^2/20~ measured from release. Use ~g=10~. Find the square of its initial speed.",
  d,start(4,1,0),325,"Add the squares of the components.",
  "The components are ~\\sqrt{5(20)}=10~ and ~3(10)/2=15~ m/s.",
  "~u^2=100+225=325~.");
ask("Two readings from a raised camera","A ball starts at height 2 m and passes through ~(8,5.2)~ and ~(24,6.8)~ above ground. Write ~y=2+Ax-Cx^2~. Give A and C in that order.",
  d,start(7,0,1),["1/2","1/80"],"Subtract 2 from each height before dividing by x.",
  "The equations are ~A-8C=0.4~ and ~A-24C=0.2~. Subtraction gives ~16C=0.2~.",
  "Thus ~C=1/80~ and ~A=0.4+8/80=1/2~.","ordered");
ask("When was the image taken?","A forward launch has path ~y=3x/2-x^2/80~. Take ~g=10~. How many seconds after release does it reach ~x=45~ m?",
  d,start(12,1,1),"9/4","Infer the horizontal component from the quadratic term.",
  "~u_x=\\sqrt{5(80)}=20~ m/s.",
  "Then ~t=45/20=9/4~ s. The horizontal coordinate is below the 120 m range.");
ask("Reject an impossible reconstruction","With gravity downwards, y upwards and no air resistance, a forward flight is fitted by ~y=3+x/2+x^2/25~. Which observation rules out the fit?",
  d,start(16,0,0),"The quadratic coefficient is positive","Check the sign imposed by a downward acceleration.",
  "The quadratic coefficient must be ~-g/(2u_x^2)<0~.",
  "A positive coefficient bends the path upwards. A raised launch and a positive initial slope are both possible.",["The quadratic coefficient is positive","The intercept is positive","The linear coefficient is positive"]);

section("Prove a useful identity",undefined,12,[21,22,24,26],
  "For a ground launch with ~A,C>0~, the non-zero root of ~y=Ax-Cx^2~ is ~R=A/C~. Hence ~y=Cx(R-x)~. The factors swap when x is replaced by ~R-x~, so positions equally spaced from the midpoint have equal heights. Completing the square gives ~y=CR^2/4-C(x-R/2)^2~. Thus ~H=CR^2/4~ and ~y/H=4(x/R)(1-x/R)~.",
  ["A checkpoint at one third of the range","For ~R=30~ m and ~H=9~ m, ~C=4H/R^2=1/25~. At ~x=10~ m the height is ~10(20)/25=8~ m. The same height occurs at 20 m. The ratio ~8/9=4(1/3)(2/3)~ is independent of the particular speed."]);
ask("Factor out the launch point","The displacement is ~y=x-x^2/20~ for a level-ground flight. Find its horizontal range in metres.",
  e,start(0,0,0),20,"Set y equal to zero and remove the release root.",
  "~y=x(1-x/20)~.",
  "The later zero occurs at ~x=20~ m.");
ask("Reflect a checkpoint","A ground launch follows ~y=x/2-x^2/80~. A sensor is triggered at ~x=9~ m. Find the other x coordinate in metres at that same height.",
  e,start(4,1,0),31,"The two coordinates sum to the range.",
  "The range is ~(1/2)/(1/80)=40~ m.",
  "The reflected coordinate is ~40-9=31~ m.");
ask("Locate the vertex","A flight from the origin follows ~y=3x/2-x^2/20~. Give the horizontal coordinate and height of the vertex in metres.",
  e,start(7,0,1),[15,"45/4"],"The vertex is halfway between the two roots.",
  "The roots are 0 and 30, so the vertex has ~x=15~.",
  "~y=45/2-225/20=45/4~ m.","ordered");
ask("Predict a height ratio","For a launch and landing at the same level, find the height above that level at one quarter of the range divided by the greatest rise.",
  e,start(9,1,1),"3/4","Set ~x/R=1/4~ in the normalised expression.",
  "The ratio is ~4(1/4)(1-1/4)~.",
  "Simplifying gives ~3/4~.");
ask("Recover C from a range and height","A ground launch reaches a peak 8 m high and a range of 40 m. In ~y=Cx(R-x)~, find C.",
  e,start(11,0,0),"1/50","Use the vertex to get one equation for C.",
  "At ~x=20~, ~8=C(20)(20)~.",
  "Therefore ~C=8/400=1/50~.");
ask("Infer the slope from the vertex","A ground launch reaches its peak at ~(18,9)~ m. Find the coefficient A in ~y=Ax-Cx^2~.",
  e,start(14,0,1),1,"First infer the range from symmetry.",
  "~R=36~ and ~C=4(9)/36^2=1/36~.",
  "Since ~R=A/C~, it follows that ~A=36/36=1~.");
ask("Find the interval between markers","A shot follows ~y=x-x^2/40~ on level ground. Two markers are placed where the height is 7.5 m. What is their horizontal separation in metres?",
  e,start(16,1,0),20,"Multiply the crossing equation by 40.",
  "~x^2-40x+300=0~ gives ~(x-10)(x-30)=0~.",
  "The horizontal separation is ~30-10=20~ m.");

section("Exit · connect equation and motion",undefined,7,[28,29,30],
  "Read the reference height from the constant term and the initial direction from the linear coefficient. The negative quadratic term fixes horizontal speed when g is known. Check a reconstruction against the observations and state the interval of the physical trajectory.",
  ["Check a recovered launch","A flight has ~y=5+3x/4-x^2/80~. With ~g=10~, ~u_x=20~ and ~u_y=15~ m/s. At ~x=20~ m the time is 1 s and the height is ~5+15-5=15~ m by either description. The initial speed is 25 m/s."]);
ask("Exit · signed coefficients","A ground launch has velocity components ~(20,15)~ m/s and ~g=10~. In ~y=Ax+Bx^2~, give A and B in that order.",
  a,start(6,1,1),["3/4","-1/80"],"The coefficient of the squared term includes its sign.",
  "~A=15/20=3/4~.",
  "~B=-10/(2\\times20^2)=-1/80~.","ordered");
ask("Exit · reconstruct a descending launch","A forward shot follows ~y=12-3x/2-x^2/20~ above the floor. Use ~g=10~. Give its horizontal and vertical launch components in m/s.",
  d,start(9,1,0),[10,-15],"Use the linear coefficient to determine the vertical sign.",
  "The quadratic term gives ~u_x=\\sqrt{5(20)}=10~ m/s.",
  "Then ~u_y=(-3/2)(10)=-15~ m/s.","ordered");
ask("Exit · an exact symmetry check","A ground launch has horizontal range 60 m and maximum height 11.25 m. Find its height in metres at ~x=20~ m.",
  e,start(12,1,1),10,"The horizontal fraction is one third.",
  "~y/H=4(1/3)(2/3)=8/9~.",
  "~y=(45/4)(8/9)=10~ m. The same height occurs at 40 m.");

export const fmTrajectoryDeck=assemble(advancedLessons.find(l=>l.id==="fmTrajectory")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"A camera records positions but loses its timestamps. Can you recover the launch velocity from the shape of the path?",
  objective:"Eliminate time, derive a Cartesian trajectory, recover launch data and prove a height identity.",
  success:"I can identify the correct reference level and explain what each coefficient reveals about the motion.",
  codes:"9231 Further Mechanics · Motion of a projectile · 3.1",
  homework:"A ball starts at height 4 m and passes through the points (8, 9.2) and (24, 14.8) in metres above the floor. Assume g = 10 metres per second squared and no drag. Determine its quadratic path. Recover the two launch components and the initial speed. Calculate the exact horizontal distance to the first ground contact and check that both observations are in flight.",
  examples,notes:[
    ["Time","For a forward launch substitute horizontal distance divided by horizontal velocity."],
    ["Slope","The linear coefficient is the tangent of the signed launch angle."],
    ["Gravity","The downward term varies with the square of the horizontal distance."],
    ["Height","The intercept records the release height in the chosen coordinates."],
    ["Symmetry","On level ground the distances of two equal-height points from launch sum to the range."]
  ]
});
