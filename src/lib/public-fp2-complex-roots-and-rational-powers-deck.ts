import {advancedLessons} from "./public-advanced-lessons";
import type {FP2ComplexRootsModel} from "./public-fp2-complex-roots-and-rational-powers-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FP2ComplexRootsModel>();
const a="fp2ComplexRootsCube",b="fp2ComplexRootsSpacing",c="fp2ComplexRootsFifths",d="fp2ComplexRootsInverse",e="fp2ComplexRootsPrincipal";
const start=(...v:number[])=>[...v,0];

section("Find the entire set",undefined,10,[1,2,4],
  "Write ~W=Re^{i\\alpha}~ with ~R>0~. To solve ~z^q=W~ for a positive integer q, set ~z=\\rho e^{i\\theta}~. Then ~\\rho^q=R~ and ~q\\theta=\\alpha+2k\\pi~. Therefore ~z_k=R^{1/q}e^{i(\\alpha+2k\\pi)/q}~. Take ~k=0,1,\\ldots,q-1~. Increasing k by q adds a whole turn, so the list then repeats.",
  ["Three roots of i","With ~\\alpha=\\pi/2~, divide ~\\pi/2+2k\\pi~ by 3. For ~k=0,1,2~ the angles are ~\\pi/6,5\\pi/6,3\\pi/2~. Thus the roots are ~(\\sqrt3+i)/2~, ~(-\\sqrt3+i)/2~ and ~-i~. Check the third by cubing. Move to ~k=3~ to see the first root again."]);
ask("Find the shared modulus","All solutions of ~z^3=-27i~ have the same modulus. Find it.",
  a,start(1,0),3,"Take the modulus of both sides.",
  "If ~\\rho=\\lvert z\\rvert~, then ~\\rho^3=\\lvert-27i\\rvert=27~.",
  "The positive cube root gives ~\\rho=3~.");
ask("Take the first angle","For ~z^3=-8~, use the principal argument of ~-8~ and ~k=0~. Enter the modulus and argument divided by ~\\pi~ of this root.",
  a,start(0,1),[2,"1/3"],"Use the positive endpoint of the principal interval for a negative real number.",
  "Write ~-8=8e^{i\\pi}~. Each root has radius 2.",
  "The first argument is ~\\pi/3~, so the root is ~2e^{i\\pi/3}~.","ordered");
ask("Turn past the cut","In ~z^3=i~, take ~\\alpha=\\pi/2~ and ~k=2~. Enter the principal argument of this root divided by ~\\pi~.",
  a,start(2,0),"-1/2","Reduce the angle only after division.",
  "The formula gives ~(\\pi/2+4\\pi)/3=3\\pi/2~.",
  "Remove a whole turn to obtain ~-\\pi/2~.");
ask("Detect the duplicate","For roots of ~z^3=i~, with a fixed starting argument for i, which index in ~0,1,2~ gives the same point as ~k=5~?",
  a,start(4,0),2,"Compare the arguments at indices differing by 3.",
  "Each increase of 3 adds ~2\\pi~ to the root angle.",
  "Subtract 3 from 5 to obtain index 2.");
ask("Isolate the exceptional value","How many distinct complex numbers solve ~z^7=0~?",
  a,start(5,1),1,"Consider the modulus before choosing an argument.",
  "The equation gives ~\\lvert z\\rvert^7=0~, so ~\\lvert z\\rvert=0~.",
  "Only zero satisfies this. It has multiplicity seven and has no argument.");

section("Read the polygon",undefined,10,[6,7,9,10],
  "The q roots of a nonzero number lie on a circle of radius ~R^{1/q}~. Consecutive angles in circular order differ by ~2\\pi/q~. For ~q\\ge3~ the roots are vertices of a regular polygon. The chord between neighbours is ~2R^{1/q}\\sin(\\pi/q)~ by bisecting the triangle at the centre.",
  ["A square on a circle","The roots of ~z^4=-16~ have radius 2 and angles ~\\pi/4,3\\pi/4,5\\pi/4,7\\pi/4~. Each side has length ~4\\sin(\\pi/4)=2\\sqrt2~. Raising a vertex to the fourth power gives radius 16 and an odd multiple of ~\\pi~."]);
ask("Recover the order","A complete set of roots of ~z^q=W~, with ~W\\ne0~, has angular spacing ~2\\pi/7~. Find q.",
  b,start(5,0),7,"Count how many equal steps fill one turn.",
  "Set ~q(2\\pi/7)=2\\pi~.",
  "Cancelling a full turn gives ~q=7~.");
ask("Measure a neighbouring chord","Find the distance between consecutive solutions of ~z^6=64i~ in circular order.",
  b,start(6,1),2,"Use the common modulus and central angle.",
  "The radius is ~64^{1/6}=2~ and the step is ~\\pi/3~.",
  "The chord is ~4\\sin(\\pi/6)=2~.");
ask("Recover the original magnitude","A regular triangle of roots of ~z^3=W~ has each side of length ~4\\sqrt3~. Find ~\\lvert W\\rvert~.",
  b,start(3,0),64,"Determine the radius before cubing.",
  "For radius r the side is ~2r\\sin(\\pi/3)=r\\sqrt3~, giving ~r=4~.",
  "Each root cubed has modulus ~4^3=64~.");
ask("Locate a real vertex","How many roots of ~z^7=-128~ are real?",
  b,start(7,1),1,"Compare the powers of the two real points on the root circle.",
  "All roots have modulus 2. The only possible real roots are 2 and ~-2~.",
  "Only ~(-2)^7=-128~ works. There is one real root.");
ask("Count a half-plane","How many solutions of ~z^8=-1~ lie strictly above the real axis?",
  b,start(8,0),4,"Sketch the roots at odd multiples of ~\\pi/8~.",
  "The angles run from ~\\pi/8~ to ~15\\pi/8~ in steps of ~\\pi/4~.",
  "The positive imaginary parts occur at ~\\pi/8,3\\pi/8,5\\pi/8,7\\pi/8~. This gives four.");

section("Reduce a rational exponent",undefined,11,[11,12,14,15],
  "Here all values of ~W^{p/q}~ are required unless one principal value is requested. For ~W\\ne0~ reduce ~p/q~ to lowest terms with ~q>0~. Solve ~z^q=W^p~. Equivalently, raise each qth root of W to the integer power p. Coprime p and q ensure that two distinct branches cannot collapse to the same result.",
  ["Follow a star","For all values of ~i^{2/5}~, solve ~z^5=-1~. In circular order the angles are ~\\pi/5,3\\pi/5,\\pi,7\\pi/5,9\\pi/5~. Squaring the fifth roots of i instead advances by ~4\\pi/5~. It visits the same vertices in a star pattern. Try both orders in the model."]);
ask("Reduce before counting","Under the all-values convention, how many distinct values does ~7^{6/15}~ have?",
  c,start(1,0),5,"Cancel common factors in the exponent first.",
  "We have ~6/15=2/5~. Solve ~z^5=7^2~.",
  "The right side is nonzero and the reduced denominator is 5, giving five distinct values.");
ask("Determine count and scale","For all values of ~(-8)^{2/3}~, enter their number and common modulus.",
  c,start(2,1),[3,4],"Cube the unknown to get a known number.",
  "The equation is ~z^3=(-8)^2=64~, so there are three roots.",
  "Each has modulus ~64^{1/3}=4~.","ordered");
ask("Recognise a negative real value","One value of ~i^{2/5}~ is real. Find it.",
  c,start(3,1),-1,"A real candidate must have fifth power ~-1~.",
  "Since ~i^2=-1~, every value solves ~z^5=-1~.",
  "The unique real fifth root is ~-1~.");
ask("Explain the different order","The fifth roots of ~i~ are indexed in anticlockwise order. By how many adjacent vertex steps does each index increase move their squares on the new pentagon, measured anticlockwise?",
  c,start(4,0),2,"The original step is ~2\\pi/5~.",
  "Squaring doubles the change in argument to ~4\\pi/5~.",
  "This is two of the five equal steps on the new circle.");
ask("Diagnose extra answers","To find all values of ~W^{2/4}~ for ~W\\ne0~, a learner solves ~z^4=W^2~. Which pair of equations accounts for all four answers?",
  c,start(1,1),"~z^2=W~ or ~z^2=-W~","Factor a difference of squares.",
  "The equation factors as ~(z^2-W)(z^2+W)=0~.",
  "The reduced exponent is ~1/2~, so only ~z^2=W~ is wanted. The pair from ~z^2=-W~ is extra.",["~z=W~ or ~z=-W~","~z^2=W~ or ~z^2=-W~","~z^2=1~ or ~z^2=W~"]);

section("Handle negative powers",undefined,10,[16,17,19],
  "For ~W\\ne0~ and coprime positive integers p and q, all values of ~W^{-p/q}~ solve ~z^q=1/W^p~. Taking a reciprocal inverts the radius and reverses the angle. Check the result by raising it to q and multiplying by ~W^p~.",
  ["A triangle turns inside out","The cube roots of ~-8~ have radius 2 and angles ~\\pi/3,\\pi,5\\pi/3~. Their reciprocals give all values of ~(-8)^{-1/3}~. The radius is ~1/2~ and the angles can be written ~-\\pi/3,\\pi,\\pi/3~. Each cube equals ~-1/8~. Follow one point in the model before switching the whole triangle."]);
ask("Read a reciprocal radius","Determine the common modulus of all values of ~16^{-3/4}~.",
  d,start(0,0),"1/8","Take the fourth root of the modulus before cubing.",
  "The positive fourth root of 16 is 2. Cubing gives 8.",
  "Invert the result for the negative exponent to obtain ~1/8~.");
ask("Check a real reciprocal","Give the real member of the set of all values of ~(-27)^{-1/3}~.",
  d,start(1,0),"-1/3","Cube the proposed answer.",
  "The required equation is ~z^3=1/(-27)=-1/27~.",
  "Its real solution is ~-1/3~, and the other two are non-real.");
ask("Separate count and radius","For ~W=32i~, find the number of distinct values of ~W^{-2/5}~ and their common modulus.",
  d,start(2,1),[5,"1/4"],"The reduced denominator controls the count.",
  "All five roots satisfy ~z^5=(32i)^{-2}=-1/1024~.",
  "Each has modulus ~32^{-2/5}=2^{-2}=1/4~.","ordered");
ask("Track a specified branch","A cube root w of ~8i~ has argument ~\\pi/6~. Give the modulus and principal argument divided by ~\\pi~ of ~1/w~.",
  d,start(0,1),["1/2","-1/6"],"Take the reciprocal of this root only.",
  "The modulus of w is 2, so its reciprocal has modulus ~1/2~.",
  "The angle changes from ~\\pi/6~ to ~-\\pi/6~.","ordered");
ask("Test the domain","Which expression has no complex value?",
  d,start(1,1),"~0^{-1/3}~","Identify a required division by zero.",
  "The square roots of ~-1~ exist and i is nonzero, so its square roots have reciprocals.",
  "A reciprocal cube root of zero would require division by zero. The first expression has no value.",["~0^{-1/3}~","~(-1)^{1/2}~","~i^{-1/2}~"]);

section("Select a principal value",undefined,12,[21,22,24,26],
  "A request for the principal value selects ~R^{p/q}\\exp(i(p/q)\\alpha)~ with ~-\\pi<\\alpha\\le\\pi~ the principal argument of W. Reduce the output angle afterwards if required. Taking the principal qth root of ~W^p~ instead can pick a different value because a whole turn removed before division becomes only a fraction of a turn.",
  ["Compare two routes","For ~W=-1~, the principal ~W^{3/2}~ is ~e^{3\\pi i/2}=-i~. But the principal square root of ~W^3=-1~ is i. Both solve ~z^2=-1~. In the model set ~k=4~ and switch the order of operations to see the chosen point move."]);
ask("Choose the principal square root","Give the real and imaginary components of the principal square root of ~-25~ using ~-\\pi<\\arg W\\le\\pi~.",
  e,start(2,0),[0,5],"Use the argument of the original number.",
  "The input argument is ~\\pi~ and its square root has modulus 5.",
  "Halving the argument gives ~\\pi/2~, so the principal value is ~5i~.","ordered");
ask("Take the principal power directly","Enter the real and imaginary components of the principal value of ~(-4)^{3/2}~.",
  e,start(4,0),[0,-8],"Start with modulus 4 and argument ~\\pi~.",
  "Apply the exponent to obtain ~4^{3/2}e^{3\\pi i/2}=8e^{3\\pi i/2}~.",
  "The result is ~-8i~. Both its sign and magnitude matter.","ordered");
ask("Cube first instead","Enter the real and imaginary components of the principal square root of ~(-4)^3~.",
  e,start(4,1),[0,8],"Choose the principal argument again after cubing.",
  "Cubing gives ~-64~, whose principal argument is ~\\pi~.",
  "Its principal square root is ~8e^{i\\pi/2}=8i~.","ordered");
ask("Bring the answer into range","For ~W=e^{3\\pi i/4}~, find the principal argument of the principal value of ~W^{3/2}~, divided by ~\\pi~.",
  e,start(3,0),"-7/8","Multiply the original angle by ~3/2~ before reducing.",
  "The selected value has angle ~9\\pi/8~.",
  "Subtract ~2\\pi~ to get ~-7\\pi/8~.");
ask("Use a negative input angle","Give the principal argument divided by ~\\pi~ of the principal value of ~(-i)^{-2/3}~.",
  e,start(-2,1),"1/3","Start below the real axis.",
  "The principal argument of ~-i~ is ~-\\pi/2~.",
  "Multiplying by ~-2/3~ gives ~\\pi/3~, already in the required interval.");
ask("Check agreement","For ~W=e^{i\\pi/4}~, compare the principal values of ~W^{3/2}~ and ~\\sqrt{W^3}~. What is their common argument divided by ~\\pi~?",
  e,start(1,0),"3/8","The argument after cubing stays in the principal interval.",
  "The first route scales ~\\pi/4~ by ~3/2~. The second gives a cube with argument ~3\\pi/4~.",
  "Halving that angle gives ~3\\pi/8~, the same result.");
ask("Explain the sign change","Why can a change of ~2\\pi~ in a cube's argument change the selected square root?",
  e,start(-3,0),"Halving a full turn gives a half-turn","Compare the angles before and after division by 2.",
  "Two arguments differing by ~2\\pi~ represent the same cube.",
  "Halving gives a difference of ~\\pi~, which selects opposite points on the root circle.",["It changes the modulus","It doubles the number of roots","Halving a full turn gives a half-turn"]);

section("Check the answer set",undefined,7,[28,29,30],
  "Count the distinct roots, compare their moduli and spacing, then raise a representative to the defining power. If one value is requested, record the argument convention. A real root alone rarely completes a complex equation.",
  ["Rebuild the original number","For ~z^4=16i~, list ~z_k=2e^{i(\\pi/8+k\\pi/2)}~ for ~k=0,1,2,3~. Raising to the fourth power gives ~16e^{i(\\pi/2+2k\\pi)}=16i~. Adjacent points differ by a quarter turn. The four distinct roots exhaust the degree."]);
ask("Exit · Determine the polygon","For ~z^4=-81~, give the common modulus and the angular spacing divided by ~\\pi~.",
  b,start(4,0),[3,"1/2"],"Separate the fourth root of the radius from the step around the circle.",
  "The modulus is ~81^{1/4}=3~.",
  "Four equally spaced points give step ~2\\pi/4=\\pi/2~.","ordered");
ask("Exit · Reduce and invert","For nonzero ~W~ with ~\\lvert W\\rvert=64~, give the number of distinct values of ~W^{-4/6}~ and their common modulus.",
  c,start(4,1),[3,"1/16"],"Simplify the rational exponent first.",
  "Reduce to ~-2/3~ and solve ~z^3=1/W^2~. There are three distinct roots.",
  "Each has radius ~64^{-2/3}=4^{-2}=1/16~.","ordered");
ask("Exit · Select one root","For ~z^3=-8i~, use ~\\alpha=-\\pi/2~ and ~k=1~ in the root formula. Enter the real and imaginary components of the resulting solution.",
  a,start(2,0),[0,2],"Add a whole turn to the input angle before dividing it by three.",
  "The radius is 2 and the angle is ~(-\\pi/2+2\\pi)/3=\\pi/2~.",
  "The root is ~2i~. Its cube is ~-8i~, as required.","ordered");

export const fp2ComplexRootsDeck=assemble(advancedLessons.find(l=>l.id==="fp2ComplexRoots")!,groups,cards,{model:a,seed:start(1,0)},{
  hook:"Why can two correct calculations pick opposite square roots of the same complex number?",
  objective:"Find every root of a nonzero complex number, interpret rational powers and distinguish a principal value from the full set.",
  success:"I can justify the count, radius and spacing of the roots and verify a chosen branch by substitution.",
  codes:"9231 Further Pure Mathematics 2 · Complex numbers · 2.5",
  homework:"List all solutions of ~z^3=8~ in rectangular form. Find all values of ~16^{-1/4}~. Compare the principal values of ~i^{3/2}~ and ~\\sqrt{i^3}~.",
  examples,notes:[
    ["Root angles","Add ~2k\\pi~ before dividing the argument by q."],
    ["Count","For nonzero input use ~k=0,\\ldots,q-1~."],
    ["Spacing","Consecutive positions on the circle differ by ~2\\pi/q~."],
    ["Rational powers","Reduce ~p/q~ before solving ~z^q=W^p~."],
    ["Principal value","Choose the principal input argument before applying the exponent."]
  ]
});
