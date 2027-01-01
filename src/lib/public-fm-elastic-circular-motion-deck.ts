import {advancedLessons} from "./public-advanced-lessons";
import type {FMElasticOrbitModel} from "./public-fm-elastic-circular-motion-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMElasticOrbitModel>();
const a="fmElasticOrbitCone",b="fmElasticOrbitInverse",c="fmElasticOrbitDisc",d="fmElasticOrbitRough",e="fmElasticOrbitRing";
const start=(...v:number[])=>[...v,0];

section("Measure the cone",undefined,10,[1,2,4],
  "Take ~g=10~ metres per second squared. A light elastic string lengthens from natural length l to actual length L. Let ~\\theta~ be the angle from the downward vertical. A mass in steady horizontal circular motion has orbit radius ~r=L\\sin\\theta~ and vertical drop ~h=L\\cos\\theta~. Vertical balance gives ~T\\cos\\theta=mg~. Use ~T=k(L-l)~ to find the length.",
  ["A tilted suspension","A 1.2 kg bead hangs from an elastic cord with natural length 2 m and stiffness 20 N/m. At cosine 0.8, ~T=12/0.8=15~ N. Extension is ~15/20=0.75~ m, so ~L=2.75~ m. The sine is 0.6. Thus ~r=1.65~ m and ~h=2.2~ m. The inward force is ~15(0.6)=9~ N."]);
ask("Choose the radius","A stretched string of length L makes angle ~\\theta~ with the downward vertical in a conical pendulum. Which length is the radius of the horizontal orbit?",
  a,start(0,0,0),"~L\\sin\\theta~","Take an axial section through the support and the mass.",
  "The string forms the hypotenuse. The side opposite the angle at the top lies in the horizontal plane.",
  "The opposite side has length ~L\\sin\\theta~.",["~L\\cos\\theta~","~L\\sin\\theta~","The extension alone"]);
ask("Vertical balance","A 1.2 kg mass describes a steady cone with angle of cosine 0.6 to the vertical. Find the tension in N.",
  a,start(4,1,0),20,"There is no vertical acceleration.",
  "The vertical component of tension balances the weight, so ~0.6T=12~.",
  "Hence ~T=20~ N.");
ask("Recover actual length","A cord of natural length 2 m and modulus 40 N sustains a tension of 20 N in a steady conical orbit. Give its extension and total length in m.",
  a,start(8,1,0),[1,3],"Find the stiffness using the natural length.",
  "The stiffness is ~40/2=20~ N/m. Extension is ~20/20=1~ m.",
  "The actual length is ~2+1=3~ m.","ordered");
ask("Resolve the geometry","A conical pendulum has stretched length 4 m and cosine 0.6 from the vertical. Give the orbit radius and vertical drop in m.",
  a,start(10,1,1),["16/5","12/5"],"The sine is 0.8.",
  "Horizontal radius is ~4(0.8)=3.2~ m.",
  "Vertical drop is ~4(0.6)=2.4~ m.","ordered");
ask("Identify the radial resultant","A 2.4 kg mass moves in a steady horizontal circle supported by a string at cosine 0.8 from the vertical. Find the magnitude in N of the inward resultant.",
  a,start(12,0,1),18,"Resolve the same tension in two directions.",
  "Balance gives ~T=24/0.8=30~ N.",
  "Its horizontal component is ~30(0.6)=18~ N. This is the required radial force.");

section("Prescribe the rotation rate",undefined,10,[6,7,9,10],
  "A nonzero orbit needs ~T\\sin\\theta=mr\\omega^2~. Substituting ~r=L\\sin\\theta~ and cancelling the nonzero sine gives ~T=mL\\omega^2~. Combining with Hooke’s law gives ~L=kl/(k-m\\omega^2)~. Check both ~k>m\\omega^2~ and ~0<h=g/\\omega^2<L~. A positive algebraic length alone does not guarantee a circle.",
  ["Test two rotation rates","Take ~m=1~, ~k=10~ and ~l=2~ in SI units. With ~\\omega^2=4~, length is ~20/6=10/3~ m and drop is 2.5 m, so a cone is possible. With ~\\omega^2=2~ the predicted length is 2.5 m and drop is 5 m. No real radius can satisfy that geometry."]);
ask("When can we cancel?","In the conical balance ~T\\sin\\theta=mL\\sin\\theta\\,\\omega^2~, why must a nonzero radius be specified before cancelling the sine?",
  b,start(0,0,0),"A vertical string has zero sine","Consider the case ~r=0~.",
  "For a vertical string the radial equation reduces to ~0=0~.",
  "Division by zero would introduce an unjustified condition for a stationary hanging mass.",["A vertical string has zero sine","Tension would otherwise always be zero","The mass depends on the angle"]);
ask("Find an inverse length","A 1 kg bead rotates with squared angular speed 5 in SI units. Its cord has natural length 2 m and stiffness 10 N/m. Find its length in m in a nonzero conical orbit.",
  b,start(4,1,0),4,"Solve the two expressions for tension.",
  "Set ~10(L-2)=5L~, giving ~5L=20~.",
  "Hence ~L=4~ m. The required drop ~10/5=2~ m is smaller than L.");
ask("Test the orbit shape","A conical pendulum has stretched length 3 m and squared angular speed 5 in SI units. Find the vertical drop in m and squared orbit radius in square metres.",
  b,start(8,1,1),[2,5],"Use vertical balance after eliminating tension.",
  "The drop is ~h=g/\\omega^2=10/5=2~ m.",
  "By Pythagoras ~r^2=3^2-2^2=5~.","ordered");
ask("From angular to linear speed","A 1 kg mass moves on a cone with radius ~\\sqrt5~ m and angular speed ~\\sqrt5~ rad/s. What is its linear speed in m/s?",
  b,start(10,1,1),5,"Use the orbit radius.",
  "Tangential speed is ~v=r\\omega~.",
  "Here ~v=\\sqrt5\\sqrt5=5~ m/s.");
ask("Recover the modulus","A 1 kg load revolves on a cord of unloaded length 2 m. The squared angular speed is 4 and the extended length is ~30/11~ m. Find the modulus in N.",
  b,start(16,0,1),30,"The pull is ~mL\\omega^2~.",
  "The tension is ~120/11~ N, and extension is ~30/11-2=8/11~ m.",
  "Thus ~\\lambda=Tl/x=(120/11)(2)/(8/11)=30~ N.");

section("Spin on a smooth disc",undefined,11,[11,12,14,15],
  "A particle moves in a horizontal circle, attached to a central peg on a smooth disc by a horizontal elastic string. Reaction balances weight. Tension alone supplies the inward resultant, so ~k(r-l)=mr\\omega^2=mv^2/r~. The radius here equals the full stretched length. It must exceed l for an active string.",
  ["An observed radius","A 1 kg particle orbits at radius 2.5 m. Its cord has natural length 2 m and modulus 40 N. The pull is ~20(0.5)=10~ N. Thus ~\\omega^2=10/2.5=4~ and ~v=2.5(2)=5~ m/s. The normal reaction is 10 N."]);
ask("Which forces cancel?","A particle moves steadily on a smooth horizontal disc attached to a central horizontal cord. Which pair balances vertically?",
  c,start(0,0,0),"Weight and normal reaction","The orbit stays at fixed height.",
  "A horizontal cord has no vertical component.",
  "Weight down and reaction up must therefore balance.",["Weight and tension","Normal reaction and tension","Weight and normal reaction"]);
ask("A longer orbit","A 1 kg bead on a smooth disc revolves at radius 3 m. Its central elastic cord has natural length 2 m and stiffness 20 N/m. Give the pull in N and squared speed in SI units.",
  c,start(4,1,0),[20,60],"Equate tension to ~mv^2/r~.",
  "The extension is 1 m so the pull is 20 N.",
  "Then ~v^2=Tr/m=20(3)=60~.","ordered");
ask("Find the angular rate squared","A 1 kg particle on a smooth table revolves on a radius of 3 m. Its cord has modulus 80 N and natural length 2 m. Find the squared angular speed in SI units.",
  c,start(8,1,1),"40/3","First obtain the force at the observed stretch.",
  "Stiffness is 40 N/m, so at extension 1 m the pull is 40 N.",
  "Thus ~\\omega^2=40/(1\\times3)=40/3~.");
ask("Infer the radius","A 1 kg particle revolves on a smooth disc at squared angular speed 8. The central string has stiffness 40 N/m and natural length 2 m. Find the radius in m.",
  c,start(12,0,1),"5/2","Solve ~40(r-2)=8r~.",
  "This gives ~32r=80~.",
  "Thus ~r=2.5~ m, which exceeds the natural length as required.");
ask("Check an impossible rate","A 1 kg bead is held by a horizontal cord of stiffness 20 N/m and natural length 2 m on a smooth disc. How many finite positive radii can sustain squared angular speed 20?",
  c,start(16,1,0),0,"Inspect the equation before dividing.",
  "It requires ~20(r-2)=20r~, or ~-40=0~.",
  "No finite positive radius satisfies this condition.");

section("Find the no-slip interval",undefined,10,[16,17,19],
  "A bead rotates with a rough horizontal disc at prescribed radius r. Let f be signed static friction, positive inward. The actual requirement is ~f=mr\\omega^2-T~. Non-slip motion requires ~-\\mu mg\\le f\\le\\mu mg~. At low rates tension may be excessive, so friction points outwards. Use zero as the lower bound for squared angular speed if the calculation gives a negative value.",
  ["Both limiting directions","Take ~m=1.5~ kg, radius 3 m, pull 12 N and coefficient 0.2. The friction limit is 3 N. Thus ~9\\le4.5\\omega^2\\le15~ and ~2\\le\\omega^2\\le10/3~. At the lower limit friction points outwards and at the upper it points inwards."]);
ask("Static limit","A bead of mass 1.5 kg is on a rough horizontal disc. The cord is horizontal and the coefficient is 0.2. Find the limiting friction magnitude in N.",
  d,start(0,0,0),3,"Find the normal reaction first.",
  "The reaction is the weight, 15 N.",
  "The limit is ~0.2(15)=3~ N.");
ask("Lower limiting speed","A 1.5 kg bead rotates at radius 3 m with inward tension 12 N. Friction can supply up to 3 N in either radial direction. Find the least squared angular speed in SI units for no slip.",
  d,start(4,0,0),2,"At the lower end friction reduces the inward force.",
  "The least available inward force is ~12-3=9~ N.",
  "Hence ~\\omega^2=9/(1.5\\times3)=2~.");
ask("Upper limiting speed","A 1.5 kg bead turns at radius 3 m on a disc with tension 12 N and friction limit 3 N. Give the greatest squared angular speed in SI units.",
  d,start(8,1,0),"10/3","At the upper limit friction assists tension.",
  "The greatest possible inward resultant is 15 N.",
  "Thus ~\\omega^2=15/4.5=10/3~.");
ask("Recover the direction","A 1.5 kg particle at radius 3 m rotates with squared angular speed 2 on a horizontal disc. String tension is 12 N and coefficient is 0.4. Find the required signed friction in N, inward positive.",
  d,start(10,0,1),-3,"Required friction need not be limiting.",
  "The required inward force is ~1.5(3)(2)=9~ N.",
  "Thus ~f=9-12=-3~ N. Its magnitude is within the 6 N limit.");
ask("Tighten the condition","A 1.5 kg particle at radius 3 m turns with angular speed 2 rad/s. Tension is 12 N. Find the least coefficient preventing slip.",
  d,start(16,1,1),"2/5","Divide the missing radial force by the reaction.",
  "The required force is ~1.5(3)(4)=18~ N, so friction must supply 6 N.",
  "Since the reaction is 15 N, ~\\mu_{\\min}=6/15=0.4~.");

section("Thread a smooth hole",undefined,12,[21,22,24,26],
  "One uniform elastic string passes through a small smooth hole in a horizontal table. A mass M hangs still below. A particle of mass m circles on the smooth top. Tension ~T=Mg~ is common to both parts. Use the full natural length for the whole string. The horizontal radius and the vertical hanging part add to the actual length.",
  ["A hidden hanging length","The hanging mass is 2 kg, the moving mass 1 kg and the radius 2 m. Natural length 4 m and modulus 80 N give stiffness 20 N/m. With ~T=20~ N, total length is ~4+20/20=5~ m. The hanging length is 3 m. The orbital equation gives ~\\omega^2=20/(1\\times2)=10~."]);
ask("A stationary hanger","A smooth hole connects a hanging mass of 2 kg at rest to a rotating particle by one light elastic string. Find the tension acting on the rotating particle in N.",
  e,start(0,0,0),20,"Balance the hanger first.",
  "The stationary mass requires an upward 20 N pull.",
  "A smooth hole transmits this same tension to the orbiting end.");
ask("Assess the full extension","A uniform string of modulus 80 N and natural length 4 m passes through a smooth hole. The hanging end supports 3 kg at rest. Find the extension and total length in m.",
  e,start(4,1,0),["3/2","11/2"],"Use the whole string under a common pull.",
  "Tension is 30 N, so extension is ~30(4)/80=1.5~ m.",
  "Total length is ~4+1.5=5.5~ m.","ordered");
ask("Infer the length below the table","A string of total stretched length 5.5 m passes through the central hole. The moving end circles horizontally at radius 3 m. How many metres hang below the table?",
  e,start(8,1,1),"5/2","Subtract the length on top.",
  "The horizontal segment occupies 3 m.",
  "The remaining vertical length is ~5.5-3=2.5~ m.");
ask("A heavier hanging mass","A 1 kg bead circles at radius 3 m on a smooth table. A common cord through a smooth hole holds a stationary 3 kg mass. Calculate the squared speed of the bead in SI units.",
  e,start(10,1,1),90,"Use ~mv^2/r=T~.",
  "The stationary mass gives tension 30 N.",
  "The bead has ~v^2=30(3)/1=90~.");
ask("Find the hidden mass","A 1 kg bead rotates at radius 3 m with squared angular speed ~20/3~ on a smooth table. Its string passes through a smooth hole to a stationary mass. Find that mass in kg.",
  e,start(12,0,1),2,"Infer the tension from the orbit.",
  "Required inward tension is ~1(3)(20/3)=20~ N.",
  "The hanging mass is ~20/10=2~ kg.");
ask("Recover a whole-string modulus","A uniform string has natural length 4 m. Its stretched horizontal and vertical parts are 2 m and 3.5 m. A hanging 3 kg mass stays still. Determine the modulus in N.",
  e,start(14,1,0),80,"Calculate total extension before using tension.",
  "The extension is ~2+3.5-4=1.5~ m. The tension is 30 N.",
  "Thus ~\\lambda=30(4)/1.5=80~ N.");
ask("A clearance constraint","A string’s total stretched length is 5 m. Its hanging part must be at least 1.5 m long. A 1 kg particle on the table is pulled with 20 N. Find the least squared angular speed in SI units allowed by this clearance.",
  e,start(16,0,0),"40/7","Fixed tension gives the lowest rate at the largest radius.",
  "Maximum radius is ~5-1.5=3.5~ m.",
  "Thus ~\\omega^2_{\\min}=20/3.5=40/7~.");

section("Exit check",undefined,7,[28,29,30],
  "Decide which length enters Hooke’s law and which length is the radius. Resolve forces along the vertical and towards the axis. Finally check the geometric restrictions and friction limits. A radial resultant is the sum of real force components, so adding a separate inward force would double count it.",
  ["A feasible angle?","A 1 kg conical pendulum has a 2 m natural length and stiffness 15 N/m. A proposed angular speed has square 3. The equations predict ~L=30/(15-3)=2.5~ m and ~h=10/3~ m. A vertical drop longer than the cord is impossible, so the proposal fails even though the tension is positive."]);
ask("Exit · geometry and rate","A 1.2 kg mass on a cord with actual length 3 m traces a cone at cosine 0.6 to the vertical. Give the orbit radius in m and squared angular speed in SI units.",
  a,start(8,1,0),["12/5","50/9"],"Use the sine for radius and cosine for drop.",
  "The radius is ~3(0.8)=2.4~ m and the drop is 1.8 m.",
  "Hence ~\\omega^2=10/1.8=50/9~.","ordered");
ask("Exit · both limits","A 1.5 kg load rotates on a rough disc at radius 3 m with tension 12 N. Coefficient is 0.4. Give the least and greatest squared angular speeds in SI units.",
  d,start(4,0,1),["4/3",4],"Bound the signed friction.",
  "The inward resultant ranges from ~12-6=6~ N to ~12+6=18~ N.",
  "Divide both by 4.5 to get ~4/3~ and 4.","ordered");
ask("Exit · split the string","A 4 m natural-length cord of modulus 80 N runs through a smooth hole. With 3 kg stationary below, a 1 kg particle revolves at radius 2 m above. Give the hanging length in m and squared angular speed in SI units.",
  e,start(8,1,0),["7/2",15],"Use the hanging weight to find both lengths and the rate.",
  "Tension 30 N gives total extension 1.5 m. The vertical length is ~5.5-2=3.5~ m.",
  "The squared angular speed is ~30/(1\\times2)=15~.","ordered");

export const fmElasticOrbitDeck=assemble(advancedLessons.find(l=>l.id==="fmElasticOrbit")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Why can the radius, extension and length of an elastic conical pendulum all be different?",
  objective:"Combine Hooke’s law with vertical balance and the inward resultant for a steady horizontal orbit.",
  success:"I can reject impossible cone geometry and check both directions of friction on a disc.",
  codes:"9231 Further Mechanics · Hooke’s law · 3.4",
  homework:"A 1 kg bead moves at radius 2 m on a smooth table. One cord passes through a smooth central hole to a 2 kg stationary load. Its natural length is 3 m and modulus 60 N. Use g = 10 metres per second squared. Find the whole stretched length and hanging part. Determine the bead’s speed squared. On a rough rotating disc of coefficient 0.3 with the same radius and tension, find both limiting values of squared angular speed.",
  examples,notes:[
    ["Cone","The orbit radius is the horizontal component of the stretched length."],
    ["Angle","Vertical drop must be less than actual length for a nonzero circle."],
    ["Disc","The inward resultant supplies the required radial acceleration."],
    ["Friction","Test both inward and outward limits."],
    ["Smooth hole","Tension is common and the segment lengths add."]
  ]
});
