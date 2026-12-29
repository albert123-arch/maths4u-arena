import {advancedLessons} from "./public-advanced-lessons";
import type {M1EquilibriumRangesModel} from "./public-m1-equilibrium-ranges-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<M1EquilibriumRangesModel>();
const least="m1LeastMu",angle="m1AngleLimit",parallel="m1Holding",across="m1Across",raised="m1Raised";
const start=(...v:number[])=>[...v,0];

section("Find the least possible coefficient",undefined,9,[1,2,5],
  "Resolve along the surface to find the signed friction f needed for equilibrium. Resolve normally for the reaction R. When ~R>0~, the condition ~|f|\\le\\mu R~ gives ~\\mu\\ge\\frac{|f|}{R}~. The minimum coefficient is this ratio. If ~R=0~, contact cannot provide any friction and division by R is invalid.",
  ["Opposing pulls","Two horizontal forces of 42 N right and 18 N left act on a 90 N load on a level floor. Equilibrium needs 24 N of friction to the left. With ~R=90\\,\\mathrm N~, the least coefficient is ~\\frac{24}{90}=\\frac4{15}~. Any larger coefficient also permits this friction."]);
ask("Find a threshold on the floor","A horizontal force of 20 N acts on a particle weighing 50 N on a level surface. Find the smallest coefficient that allows rest.",
  least,start(4,0,0),"2/5","The normal reaction balances the entire weight.",
  "The needed friction magnitude is 20 N and ~R=50\\,\\mathrm N~.",
  "Thus ~20\\le50\\mu~, giving a minimum of ~\\frac{20}{50}=\\frac25~.");
ask("Allow for an upward pull","A crate weighing 100 N is pulled with components 32 N right and 20 N up. Find the minimum coefficient of friction on a horizontal floor for the crate to remain still.",
  least,start(4,0,1),"2/5","The lift reduces the normal force.",
  "Vertical equilibrium gives ~R=100-20=80\\,\\mathrm N~. Friction must act 32 N to the left.",
  "The minimum is ~\\frac{32}{80}=\\frac25~.");
ask("Press and slide","A horizontal platform supports a weight of 64 N. A force presses down with a vertical component 16 N and a horizontal component 30 N. Find the least coefficient needed to prevent slipping.",
  least,start(3,1,0),"3/8","Add the downward component to the weight.",
  "The normal reaction is ~64+16=80\\,\\mathrm N~. The horizontal demand is 30 N.",
  "The least coefficient is ~\\frac{30}{80}=\\frac38~.");
ask("Cancel some of the load","A 96 N box is pulled by two horizontal ropes in opposite directions with tensions 63 N and 27 N. Find the least coefficient for equilibrium on the floor.",
  least,start(6,1,1),"3/8","The floor only needs to balance the difference.",
  "The friction magnitude needed is ~63-27=36\\,\\mathrm N~. The ropes do not alter the reaction of 96 N.",
  "Hence ~\\mu_{\\min}=\\frac{36}{96}=\\frac38~.");
ask("Protect the zero case","A vertical cable carries the entire weight of a box just touching a level surface. A separate force acts horizontally with 2 N. Can any finite coefficient provide the missing horizontal balance?",
  least,start(0,0,0),"No, the normal reaction is zero","Use the original inequality without dividing by R.",
  "The cable balances the weight, so ~R=0~. The available friction has magnitude at most ~\\mu R=0~.",
  "No finite coefficient can provide the required 2 N of friction.",
  ["Yes, any positive coefficient","Yes, if the coefficient is at least two","No, the normal reaction is zero"]);

section("Tilt a plane until slipping begins",undefined,10,[6,7,9,10],
  "For weight and contact alone on a slope at ~0^\\circ\\le\\alpha<90^\\circ~, equilibrium requires ~W\\sin\\alpha\\le\\mu W\\cos\\alpha~. Divide by the positive normal reaction to get ~\\tan\\alpha\\le\\mu~. The largest angle is ~\\tan^{-1}\\mu~. The weight cancels.",
  ["Use a gradient directly","A ramp rises 7 m over a horizontal run of 24 m. The ratio of the downhill weight component to the normal one is ~\\frac{7}{24}~. The minimum coefficient is therefore ~\\frac7{24}~. Doubling the weight doubles both components, leaving the ratio unchanged."]);
ask("Use the limiting angle","A block rests on a plane under gravity and contact alone. If ~\\mu=1~, find the greatest angle of inclination in degrees for rest.",
  angle,start(9,1,0),45,"At the limiting angle the downhill demand equals the available friction.",
  "The equation is ~\\tan\\alpha=1~.",
  "The acute solution is ~45^\\circ~. At any larger angle the demand exceeds the limit.");
ask("Work in degrees","For a block on a slope with no applied force and ~\\mu=0.5~, find the greatest permitted inclination in degrees to two decimal places.",
  angle,start(5,0,0),"26.57","Use the inverse tangent with the calculator in degree mode.",
  "Since ~\\tan\\alpha\\le0.5~, the limiting angle is ~\\tan^{-1}(0.5)~.",
  "This is ~26.56505\\ldots^\\circ~, giving ~26.57^\\circ~ to two decimal places. Use the unrounded value when testing nearby angles.","precision");
ask("Reject a rounded boundary","A surface has coefficient 0.5. A block on it is acted on only by gravity and contact. Which of the following slopes allow rest? Select all that apply.",
  angle,start(6,0,0),"~26^\\circ~|~26.56^\\circ~","Compare each angle with the unrounded limiting angle.",
  "The greatest possible angle is ~\\tan^{-1}(0.5)=26.56505\\ldots^\\circ~.",
  "Both 26 and 26.56 degrees lie below it. Both 26.57 and 27 degrees exceed it.",
  ["~26^\\circ~","~26.56^\\circ~","~26.57^\\circ~","~27^\\circ~"]);
ask("Calculate a safe rise","A straight rough ramp has horizontal run 16 m. The coefficient is ~\\frac38~. Find the largest rise in metres that allows a particle to rest without an applied force.",
  angle,start(4,0,1),6,"Use rise divided by horizontal run for the tangent.",
  "If the rise is h, equilibrium requires ~\\frac{h}{16}\\le\\frac38~.",
  "Thus ~h\\le16\\times\\frac38=6~. The largest rise is 6 m.");
ask("Scale the mass","A block weighing 30 N is about to slip down a slope at ~24^\\circ~. On the same surface, with the same coefficient, what is the limiting angle in degrees for a block weighing 90 N under gravity and contact alone?",
  angle,start(5,0,1),24,"Compare the effect of the new weight on demand and capacity.",
  "The first observation gives ~\\mu=\\tan24^\\circ~.",
  "The new limiting condition is ~90\\sin\\alpha=90\\mu\\cos\\alpha~. Cancelling the weight gives the same limiting angle of ~24^\\circ~.");

section("Keep both ends of the force interval",undefined,11,[11,12,14,15],
  "An uphill force P parallel to a plane leaves the reaction unchanged. Let ~G=W\\sin\\alpha~ and ~N=W\\cos\\alpha~. The signed friction requirement is ~G-P~. Solve ~-\\mu N\\le G-P\\le\\mu N~ to get ~G-\\mu N\\le P\\le G+\\mu N~. For a pull magnitude also require ~P\\ge0~. A zero pull is allowed unless the context says otherwise.",
  ["Two limiting tendencies","With ~G=24\\,\\mathrm N~, ~N=32\\,\\mathrm N~ and ~\\mu=0.5~, solve ~|24-P|\\le16~. This gives ~8\\le P\\le40~ in newtons. At 8 N friction acts uphill at its limit. At 40 N it acts downhill at its limit. At 24 N friction is zero."]);
ask("Write a complete range","The weight components are 30 N downhill and 40 N into a plane. A parallel uphill force P acts and ~\\mu=0.5~. Give the smallest and largest P in newtons permitting equilibrium.",
  parallel,start(1,0,0),[10,50],"Allow either sign of friction.",
  "The reaction is 40 N and the maximum friction is 20 N. Hence ~|30-P|\\le20~.",
  "The two ends are ~30-20=10~ and ~30+20=50~. Equality is allowed at both.","ordered");
ask("Reject a negative tension","A weight has components 18 N downhill and 60 N into a rough plane. The coefficient is 0.4. A rope can pull uphill parallel to the slope or be slack. Give the least and greatest possible tensions in newtons at equilibrium.",
  parallel,start(0,1,0),[0,42],"Intersect the algebraic interval with the possible rope tensions.",
  "The limit is 24 N. Solving ~|18-T|\\le24~ gives ~-6\\le T\\le42~.",
  "A rope cannot push. At zero tension only 18 N of friction is needed, so ~0\\le T\\le42~.","ordered");
ask("Read the lower limit","A 100 N particle rests on a plane with sine ~\\frac35~ and coefficient 0.5. The parallel uphill pull is reduced to its smallest permitted value. Give the signed friction then in newtons, uphill positive.",
  parallel,start(1,0,1),40,"The particle would tend to move downhill if the pull fell further.",
  "The downhill weight component is 60 N and the reaction is 80 N. The smallest pull is ~60-0.5\\times80=20\\,\\mathrm N~.",
  "The required friction is ~60-20=40\\,\\mathrm N~ uphill, the positive limit.");
ask("Read the upper limit","A 50 N particle has downhill weight component 30 N and normal reaction 40 N. A parallel uphill pull is increased to its maximum for equilibrium. With ~\\mu=0.5~, give the signed friction in newtons, uphill positive.",
  parallel,start(5,0,0),-20,"The impending motion is now uphill.",
  "The largest pull is ~30+0.5\\times40=50\\,\\mathrm N~.",
  "Friction must act downhill. Its signed value is ~30-50=-20\\,\\mathrm N~.");
ask("Recover a coefficient from an interval","All and only the parallel uphill pulls between 28 N and 52 N inclusive allow equilibrium. The normal reaction is 60 N. Find the coefficient.",
  parallel,start(3,0,0),"1/5","The positive lower end shows that the interval has not been cut off at zero.",
  "The interval width is twice the friction limit. Thus ~2\\mu R=52-28=24~.",
  "Using ~R=60~ gives ~\\mu=\\frac{24}{120}=\\frac15~.");

section("Account for a horizontal push",undefined,10,[16,17,18],
  "On a slope rising to the right, a horizontal force P to the right presses into the plane. The required uphill friction is ~f=W\\sin\\alpha-P\\cos\\alpha~ and the reaction is ~R=W\\cos\\alpha+P\\sin\\alpha~. Solve ~f\\le\\mu R~ and ~-f\\le\\mu R~ separately. A zero coefficient of P may leave an inequality which holds for every non-negative P.",
  ["A force-dependent limit","On a ramp of gradient ~\\frac34~, take ~W=100\\,\\mathrm N~ and ~\\mu=0.5~. Then ~|60-0.8P|\\le40+0.3P~. One side gives ~20\\le1.1P~. The other gives ~0.5P\\le100~. The full interval is ~\\frac{200}{11}\\le P\\le200~ in newtons."]);
ask("Calculate the lower bound","A horizontal force P pushes a 50 N load towards the higher end of a slope of gradient ~\\frac34~. With ~\\mu=0.5~, find the smallest P in newtons for equilibrium. Give an exact answer.",
  across,start(1,0,0),"100/11","For a small push the tendency is downhill, so friction acts uphill.",
  "The condition is ~|30-0.8P|\\le20+0.3P~. The uphill friction constraint gives ~10\\le1.1P~.",
  "Thus ~P\\ge\\frac{100}{11}~. The other constraint gives ~P\\le100~, so the lower bound is attainable.");
ask("Calculate the upper bound","For a horizontal push P towards the top of a rough ramp, the friction needed uphill is ~30-0.8P~ and the reaction is ~40+0.6P~, both in newtons. If ~\\mu=0.5~, find the greatest P in newtons for rest.",
  across,start(10,0,0),100,"At the upper limit friction acts downhill.",
  "The downhill friction constraint is ~0.8P-30\\le20+0.3P~.",
  "Hence ~0.5P\\le50~ or ~P\\le100~. At 100 N, the requirement is ~-50\\,\\mathrm N~ and the limit is 50 N.");
ask("Avoid dividing by zero","Suppose ~P\\ge0~, ~f=30-0.8P~ and ~R=40+0.6P~ in newtons. For ~\\mu=\\frac43~, which non-negative horizontal pushes allow rest?",
  across,start(8,1,0),"Every non-negative push","Compare the coefficients of P in the two sides of the downhill friction constraint.",
  "The limit is ~\\frac{160}{3}+0.8P~. The condition ~0.8P-30\\le\\frac{160}{3}+0.8P~ reduces to a true constant inequality.",
  "The other condition is ~30-0.8P\\le\\frac{160}{3}+0.8P~, true for every ~P\\ge0~. The reaction stays positive, so there is no upper bound.",
  ["Only zero","Every non-negative push","Only pushes up to 50 N","No push is possible"]);
ask("A wide interval","For ~P\\ge0~, a horizontal push gives ~f=30-0.8P~ and ~R=40+0.6P~ in newtons. For ~\\mu=1~, give the smallest and largest P in newtons for equilibrium.",
  across,start(2,1,1),[0,350],"Do both inequalities even when the load holds at zero.",
  "The inequality ~30-0.8P\\le40+0.6P~ holds for all ~P\\ge0~.",
  "The other is ~0.8P-30\\le40+0.6P~, so ~0.2P\\le70~. Hence ~0\\le P\\le350~.","ordered");
ask("Locate the sign change","A 50 N load is held on an incline of gradient ~\\frac34~ by a horizontal push towards the higher end. Find the push in newtons that makes friction zero.",
  across,start(4,0,0),"75/2","The uphill component of the push must exactly balance the downhill weight component.",
  "For the 3–4–5 slope, ~0.8P=0.6\\times50=30~.",
  "Thus ~P=\\frac{30}{0.8}=37.5\\,\\mathrm N~. The positive reaction is ~40+0.6(37.5)=62.5\\,\\mathrm N~.");

section("Combine pull, friction and contact limits",undefined,13,[21,22,25,27],
  "A pull away from the plane reduces the normal reaction. If its uphill and outward components are ~hP~ and ~vP~, use ~R=N-vP~ and ~f=G-hP~. Intersect ~P\\ge0~, ~R\\ge0~, ~f\\le\\mu R~ and ~-f\\le\\mu R~. A non-negative reaction is necessary but may not be sufficient.",
  ["A lifting component","Suppose ~G=24~, ~N=32~, ~h=0.8~, ~v=0.6~ and ~\\mu=0.5~. The inequalities give ~24-0.8P\\le16-0.3P~ and ~0.8P-24\\le16-0.3P~. Thus ~16\\le P\\le\\frac{400}{11}~. The contact condition ~P\\le\\frac{160}{3}~ is weaker. All force values are in newtons."]);
ask("Retain contact while pulling","An oblique pull gives ~R=40-0.6P~ and ~f=30-0.8P~ in newtons. For ~\\mu=0.5~, find the minimum P in newtons for equilibrium.",
  raised,start(2,0,0),20,"At the lower end the required uphill friction is positive.",
  "The condition ~30-0.8P\\le20-0.3P~ gives ~P\\ge20~.",
  "At 20 N the reaction is 28 N and the required friction is 14 N, exactly the limit. This verifies the other conditions.");
ask("Find the upper end exactly","An outward pull P gives ~R=40-0.6P~ and ~f=30-0.8P~ in newtons. With ~\\mu=0.5~, find the largest P in newtons for equilibrium as an exact value.",
  raised,start(5,0,0),"500/11","At the upper end, compare the required downhill friction with half the reaction.",
  "The condition ~0.8P-30\\le20-0.3P~ gives ~1.1P\\le50~.",
  "The upper bound ~\\frac{500}{11}~ is above the minimum 20 and below the contact limit ~\\frac{200}{3}~. It is included.");
ask("Separate the contact constraint","The reaction required under an oblique pull P is ~40-0.6P~ in newtons. Ignoring friction temporarily, find the greatest P in newtons consistent with a non-negative reaction.",
  raised,start(7,0,0),"200/3","This is a contact test only.",
  "The requirement ~40-0.6P\\ge0~ becomes ~0.6P\\le40~.",
  "Thus ~P\\le\\frac{200}{3}~. If equality holds, no friction is available.");
ask("Test a proposed force","An outward pull of 50 N gives ~f=30-0.8P~ and ~R=40-0.6P~ in newtons, with ~P=50~. For ~\\mu=0.5~, why is equilibrium impossible?",
  raised,start(5,0,0),"Friction demand exceeds the limit","Check contact and friction separately.",
  "The reaction is ~40-30=10\\,\\mathrm N~, so a positive normal force is possible.",
  "Friction would have to be ~30-40=-10\\,\\mathrm N~. Its magnitude is 10 N while the limit is only 5 N.",
  ["The reaction would be negative","Friction demand exceeds the limit","Friction is never allowed downhill"]);
ask("Apply all four inequalities","For a non-negative oblique pull, ~R=40-0.6P~ and ~f=30-0.8P~ in newtons. If ~\\mu=1~, find both endpoints of the equilibrium interval in newtons, smaller first.",
  raised,start(5,1,0),[0,50],"First decide whether zero is allowed.",
  "The condition ~30-0.8P\\le40-0.6P~ holds for all ~P\\ge0~. The reverse sign gives ~1.4P\\le70~.",
  "Thus ~P\\le50~, which also ensures ~R\\ge10~. The endpoints are 0 and 50.","ordered");
ask("A constant constraint","For a pull ~P\\ge0~, suppose ~R=40-0.8P~ and ~f=18-0.6P~ in newtons. With ~\\mu=0.75~, find the greatest P in newtons compatible with equilibrium.",
  raised,start(4,1,0),40,"The uphill demand and available friction decrease at the same rate.",
  "The condition ~18-0.6P\\le30-0.6P~ always holds. The other gives ~0.6P-18\\le30-0.6P~.",
  "So ~1.2P\\le48~, giving ~P\\le40~. Contact permits up to 50 N, so 40 N is the stricter bound.");
ask("Detect an empty interval","Let ~P\\ge0~, ~R=30-0.8P~ and ~f=40-0.6P~ in newtons. If ~\\mu=0.75~, which possible values of P allow equilibrium?",
  raised,start(6,0,0),"There are no possible values","Compare the uphill requirement with the available limit first.",
  "The inequality ~40-0.6P\\le0.75(30-0.8P)~ reduces to ~40\\le22.5~.",
  "This is false for every P. No further constraint can restore a solution.",
  ["Only zero","All pulls up to 37.5 N","There are no possible values"]);

section("Verify the endpoints",undefined,7,[28,29,30],
  "Test each endpoint in the original equations. Decide whether a boundary comes from impending motion, loss of contact or the restriction to a non-negative force. A zero pull need not be a limiting friction case.",
  ["A lower end set by the model","For ~G=10\\,\\mathrm N~ and friction limit 18 N, a parallel pull satisfies ~|10-P|\\le18~. Intersecting with ~P\\ge0~ gives ~0\\le P\\le28~. At zero, 10 N of uphill friction is below the limit. At 28 N, the full 18 N acts downhill."]);
ask("Exit · minimum grip","A rough ramp rises 8 m over a 15 m horizontal run. Find the least coefficient allowing a load to rest under weight and contact alone.",
  angle,start(6,0,0),"8/15","Use the ratio of downhill to normal weight components.",
  "At the least coefficient ~\\mu=\\tan\\alpha~.",
  "The tangent is rise divided by horizontal run, giving ~\\mu=\\frac8{15}~.");
ask("Exit · name both endpoints","For a parallel uphill pull, the downhill weight component is 35 N, the normal reaction is 80 N and ~\\mu=0.25~. Give the smallest and largest pull in newtons for rest.",
  parallel,start(3,0,1),[15,55],"Allow friction of either sign.",
  "The limit is ~0.25\\times80=20\\,\\mathrm N~, so ~|35-P|\\le20~.",
  "The endpoints are ~35-20=15~ and ~35+20=55~. Both are non-negative and included.","ordered");
ask("Exit · decide the active constraint","A pull ~P\\ge0~ gives ~R=60-0.6P~ and ~f=18-0.8P~ in newtons. For ~\\mu=0.5~, find the maximum P in newtons that permits equilibrium. Give an exact value.",
  raised,start(4,0,1),"480/11","Compare the upper friction bound with the limit from contact.",
  "The uphill condition ~18-0.8P\\le30-0.3P~ is automatic. The downhill condition gives ~1.1P\\le48~.",
  "Contact allows ~P\\le100~. The smaller bound is ~P\\le\\frac{480}{11}~, attained with limiting downhill friction.");

export const m1EquilibriumRangesDeck=assemble(advancedLessons.find(l=>l.id==="m1EquilibriumRanges")!,groups,cards,{model:parallel,seed:start(4,0,0)},{
  hook:"Can pulling harder first prevent a block from slipping and later make it slip the other way?",
  objective:"Find a minimum coefficient, a maximum slope angle and the full interval of forces that allow equilibrium.",
  success:"I can solve both signed friction constraints, check contact and explain which physical condition sets each endpoint.",
  codes:"9709 Mechanics · 4.1 Forces and equilibrium · Limiting cases and ranges",
  homework:"Find the limiting slope angle when the coefficient is 0.7. For a parallel pull, take a downhill component of 26 N and friction limit 30 N and find the permitted interval. Find all non-negative P in newtons for which ~f=24-0.8P~, ~R=48-0.6P~ and ~\\mu=0.5~ allow equilibrium.",
  examples,notes:[
    ["Minimum","Divide the required friction magnitude by a positive reaction."],
    ["Angle","Compare the gradient with the coefficient."],
    ["Interval","Allow friction in both directions."],
    ["Contact","Check the sign of the required reaction."],
    ["Bounds","Test the endpoints in the original equations."]
  ]
});
