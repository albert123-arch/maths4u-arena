import {advancedLessons} from "./public-advanced-lessons";
import type {M1RoughEquilibriumModel} from "./public-m1-rough-equilibrium-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<M1RoughEquilibriumModel>();
const demand="m1Demand",normal="m1ChangeNormal",grip="m1Grip",measure="m1MeasureMu",total="m1TotalContact";
const start=(...v:number[])=>[...v,0];

section("Find the friction needed for rest",undefined,10,[1,3,4,5],
  "On a rough surface the tangential contact force is friction. Let f be its signed component, R the normal reaction and ~\\mu~ the coefficient of friction. First find the value of f needed for equilibrium. Then test ~|f|\\le\\mu R~. The value ~\\mu R~ is the maximum available magnitude. Equality describes limiting friction.",
  ["Four newtons left in reserve","A 60 N box on a level floor is pulled 14 N right. Take right as positive. Vertical balance gives ~R=60\\,\\mathrm N~ and horizontal balance gives ~f=-14\\,\\mathrm N~. With ~\\mu=0.3~, the limit is ~0.3\\times60=18\\,\\mathrm N~. The required 14 N is below this by 4 N, so rest is possible."]);
ask("Distinguish actual from maximum","A 50 N box rests on a horizontal floor with ~\\mu=0.4~. A 15 N pull acts to the right. Taking right as positive, find the signed friction in newtons.",
  demand,start(3,0,0),-15,"Find what horizontal balance requires before checking the coefficient.",
  "The equation ~15+f=0~ gives ~f=-15\\,\\mathrm N~.",
  "The maximum magnitude is ~0.4\\times50=20\\,\\mathrm N~. A 15 N friction force to the left is available.");
ask("Calculate the limit","A particle weighing 70 N rests on a rough horizontal table. All applied forces apart from weight and contact are horizontal. Find the greatest possible friction magnitude in newtons if ~\\mu=0.3~.",
  demand,start(4,0,0),21,"Use the normal component of contact.",
  "Vertical equilibrium gives ~R=70\\,\\mathrm N~.",
  "The greatest friction magnitude is ~\\mu R=0.3\\times70=21\\,\\mathrm N~.");
ask("No tendency to slip","A 48 N load is at rest on a rough level surface with ~\\mu=0.7~. Only gravity and contact act. Find the friction magnitude in newtons.",
  demand,start(0,1,0),0,"Ask what would happen horizontally without friction.",
  "The weight and normal reaction have no horizontal components.",
  "Balance therefore requires ~f=0~. The surface has friction available but none is needed.");
ask("Identify impending slip","A level floor supports a box weighing 85 N. A force of 17 N acts horizontally to the left and ~\\mu=0.2~. Which statement describes equilibrium?",
  demand,start(4,0,1),"Limiting, with friction to the right","Find the required force direction and compare its size with the limit.",
  "The required friction is 17 N right. The reaction is 85 N, giving limit ~0.2\\times85=17\\,\\mathrm N~.",
  "The required magnitude reaches the limit exactly. Any increase in the leftward force would prevent rest.",
  ["Below the limit, with friction to the right","Limiting, with friction to the right","Limiting, with friction to the left","Rest is impossible"]);
ask("Find the shortfall","A 52 N crate on a rough horizontal floor is pulled horizontally with 16 N. The coefficient is 0.25. By how many newtons does the required friction exceed its limit?",
  demand,start(5,0,0),3,"Compare two non-negative magnitudes.",
  "The required friction magnitude is 16 N. The available limit is ~0.25\\times52=13\\,\\mathrm N~.",
  "The shortfall is ~16-13=3\\,\\mathrm N~. No static equilibrium is possible.");

section("Recalculate the normal reaction",undefined,10,[6,8,10],
  "A pull with an upward component reduces R. A push with a downward component increases it. With upward component ~P_y~ counted positive and no vertical acceleration, ~R=W-P_y~. Test contact first and then use this value of R in the friction limit.",
  ["Compare a pull with a push","A 90 N box is subject to a 25 N force with horizontal component 20 N and vertical component of magnitude 15 N. Pulling upwards gives ~R=75\\,\\mathrm N~. Pushing down gives ~R=105\\,\\mathrm N~. With ~\\mu=0.24~, the limits are 18 N and 25.2 N. Only the push permits a balancing friction of 20 N."]);
ask("Reduce the support load","A 20 N force pulls a 60 N parcel up and right on a horizontal floor. Its horizontal and vertical components are 16 N and 12 N. With ~\\mu=0.5~, give the normal reaction and then the friction limit in newtons.",
  normal,start(4,0,0),[48,24],"Do the vertical balance first.",
  "The upward component gives ~R+12=60~, so ~R=48\\,\\mathrm N~.",
  "The friction limit is ~0.5\\times48=24\\,\\mathrm N~. The required 16 N is available.","ordered");
ask("Reverse the vertical component","A 60 N parcel on a level floor is pushed by a force with components 16 N right and 12 N down. Find the greatest available friction magnitude in newtons for ~\\mu=0.5~.",
  normal,start(4,0,1),36,"The reaction must now balance two downward contributions.",
  "The normal reaction is ~60+12=72\\,\\mathrm N~.",
  "The limit is ~0.5\\times72=36\\,\\mathrm N~. Only 16 N is needed to balance the horizontal push.");
ask("Use mass and an angle","An 11 kg box on a horizontal floor is pulled by 50 N at ~30^\\circ~ above the horizontal. Use ~g=10\\,\\mathrm{m\\,s^{-2}}~ and ~\\mu=0.35~. Calculate the friction limit in newtons.",
  normal,start(6,1,0),"119/4","Use the vertical projection of the pull to find R.",
  "The weight is 110 N and the upward component is ~50\\sin30^\\circ=25\\,\\mathrm N~. Hence ~R=85\\,\\mathrm N~.",
  "The limit is ~0.35\\times85=29.75\\,\\mathrm N~. The horizontal pull ~25\\sqrt3\\,\\mathrm N~ exceeds it, so rest cannot hold.");
ask("Measure the spare friction","A force of 40 N pushes a 50 N box down and right on a level floor. The direction triangle has horizontal, vertical and sloping sides in the ratio ~4:3:5~. With ~\\mu=0.5~, find the difference in newtons between the limit and the friction required for rest.",
  normal,start(8,0,1),5,"Resolve the push along and into the surface.",
  "The push acts 32 N right and 24 N down. Thus ~R=74\\,\\mathrm N~ and the limit is 37 N.",
  "The friction required has magnitude 32 N. The spare margin is ~37-32=5\\,\\mathrm N~.");
ask("Allow for a separate lift","A 65 N crate is pulled horizontally with 20 N while a helper lifts vertically with 15 N. A level floor has ~\\mu=0.4~. Find the signed friction in newtons for equilibrium if the horizontal pull is to the left. Take right as positive.",
  normal,start(5,0,0),20,"The vertical lift affects the limit, while the horizontal pull fixes the required friction.",
  "Horizontal balance needs 20 N right. The reaction is ~65-15=50\\,\\mathrm N~.",
  "The limit is ~0.4\\times50=20\\,\\mathrm N~, so the required signed force ~+20\\,\\mathrm N~ gives limiting equilibrium.");

section("Test both directions on a slope",undefined,11,[11,12,13,15],
  "Let P act uphill parallel to a rough plane at angle ~\\alpha~. Take uphill as positive. The normal reaction is ~R=W\\cos\\alpha~. Along the plane, ~P+f-W\\sin\\alpha=0~, so ~f=W\\sin\\alpha-P~. A negative answer means downhill friction. Its absolute value must still be at most ~\\mu R~.",
  ["The direction can reverse","For ~W=100\\,\\mathrm N~, ~\\sin\\alpha=\\frac35~ and ~\\cos\\alpha=\\frac45~, the downhill part is 60 N and ~R=80\\,\\mathrm N~. A 45 N uphill pull requires 15 N uphill friction. A 75 N pull requires 15 N downhill friction. At ~\\mu=0.25~ both magnitudes lie below the 20 N limit."]);
ask("Help a small pull","A 50 N box is on a slope rising 3 m for every 4 m horizontally. A 20 N string pulls it parallel to the slope uphill. With ~\\mu=0.5~, find the signed friction in newtons for rest, uphill positive.",
  grip,start(4,0,0),10,"Subtract the pull from the downhill part of the weight.",
  "The downhill component is ~50\\times\\frac35=30\\,\\mathrm N~, so ~f=30-20=10\\,\\mathrm N~.",
  "The limit is ~0.5\\times40=20\\,\\mathrm N~. The required 10 N acts uphill.");
ask("Resist an excessive pull","A 50 N particle lies on a rough incline with sine ~\\frac35~. A 45 N parallel pull acts uphill. Given ~\\mu=0.5~, find the signed friction in newtons for rest, uphill positive.",
  grip,start(9,0,0),-15,"Predict the tendency if friction disappeared.",
  "The downhill component is 30 N. The pull exceeds it by 15 N, so ~f=30-45=-15\\,\\mathrm N~.",
  "The reaction is 40 N and the limit 20 N. A downhill friction force of 15 N is possible.");
ask("Remove the need for friction","A 96 N load is held on a rough ~30^\\circ~ plane by a force parallel to the plane. What uphill force in newtons allows equilibrium with zero friction?",
  grip,start(6,0,1),48,"Set f to zero in the along-plane equation.",
  "The only downhill force component is ~96\\sin30^\\circ~.",
  "The uphill force must equal it, giving ~P=48\\,\\mathrm N~.");
ask("Check rest without a string","A 75 N block lies on a plane with ~\\sin\\alpha=\\frac35~ and ~\\cos\\alpha=\\frac45~. There is no applied pull. If ~\\mu=0.6~, by how many newtons does the downhill demand exceed the friction limit?",
  grip,start(0,0,0),9,"Find the downhill component and normal reaction separately.",
  "The required magnitude is ~75\\times\\frac35=45\\,\\mathrm N~. The normal reaction is 60 N.",
  "The maximum friction is ~0.6\\times60=36\\,\\mathrm N~. There is a 9 N shortfall.");
ask("Read the impending motion","A block has weight component 30 N downhill, normal reaction 40 N and coefficient 0.25. A string pulls it uphill parallel to the slope with 40 N. Which motion is impending?",
  grip,start(8,1,0),"Up the slope","Compare the pull with the downhill weight component.",
  "Without friction the tendency would be 10 N uphill. The required friction acts downhill.",
  "Its magnitude equals ~0.25\\times40=10\\,\\mathrm N~, so the block is just about to move uphill.",
  ["Up the slope","Down the slope","Neither direction, since the friction is below the limit"]);

section("Interpret a measured friction force",undefined,10,[16,17,20],
  "If a particle rests with measured friction magnitude F and positive reaction R, then ~\\mu\\ge\\frac FR~. The measurement fixes ~\\mu~ exactly only when the friction is limiting. The coefficient has no units because both forces are measured in newtons.",
  ["Read two experimental notes","A normal force is 64 N. The note ‘held still by 16 N of friction’ implies ~\\mu\\ge\\frac{16}{64}=\\frac14~. If another note confirms that slipping is imminent under this loading, the stronger conclusion is ~\\mu=\\frac14~."]);
ask("Use a limiting reading","A contact has normal reaction 50 N and the measured friction is 20 N just as sliding is about to begin. Find the coefficient of friction.",
  measure,start(3,0,1),"2/5","Impending motion allows equality.",
  "The limiting relation gives ~20=50\\mu~.",
  "Dividing by 50 gives ~\\mu=\\frac25=0.4~.");
ask("Avoid claiming equality","An object rests with friction magnitude 15 N and normal reaction 80 N. No information about impending motion is available. Which is the strongest conclusion justified?",
  measure,start(2,1,0),"~\\mu\\ge\\frac3{16}~","The actual friction can be less than its maximum.",
  "The limiting magnitude must be at least 15 N. Hence ~15\\le80\\mu~.",
  "Division gives ~\\mu\\ge\\frac3{16}~. Equality is possible, but greater values also permit rest.",
  ["~\\mu=\\frac3{16}~","~\\mu<\\frac3{16}~","~\\mu\\ge\\frac3{16}~","~\\mu>\\frac3{16}~"]);
ask("Find a missing reaction","Limiting friction is 27 N and ~\\mu=0.45~. Find the normal reaction in newtons.",
  measure,start(5,0,1),60,"Solve the limiting equation for R.",
  "At the limit, ~27=0.45R~.",
  "Dividing gives ~R=\\frac{27}{0.45}=60\\,\\mathrm N~.");
ask("Compare two observations","On one surface a block rests while friction is 12 N. With the same reaction of 48 N it is later about to slip when friction is 18 N. Find the coefficient.",
  measure,start(1,0,0),"3/8","Identify which reading is known to be limiting.",
  "The first reading gives the bound ~\\mu\\ge\\frac{12}{48}=\\frac14~.",
  "The second gives equality ~\\mu=\\frac{18}{48}=\\frac38~, consistent with the first bound.");
ask("Account for the lifting force","A box of weight 84 N on a rough table is about to slide. The applied pull has components 24 N right and 20 N up. Find the coefficient of friction.",
  normal,start(5,0,0),"3/8","Use the actual normal reaction at the moment of impending motion.",
  "The horizontal requirement is 24 N and ~R=84-20=64\\,\\mathrm N~.",
  "Since friction is limiting, ~\\mu=\\frac{24}{64}=\\frac38~.");

section("Construct the total contact force",undefined,12,[21,22,25,27],
  "The total contact force C combines the perpendicular normal reaction and friction. Its magnitude is ~C=\\sqrt{R^2+f^2}~. Let ~\\phi~ be its angle from the outward normal. Then ~\\tan\\phi=\\frac{|f|}{R}~ for ~R>0~. The sign of friction tells you which way the contact tilts.",
  ["A tilted contact","For a normal reaction of 32 N and friction of 24 N to the left, ~C=\\sqrt{32^2+24^2}=40\\,\\mathrm N~. The angle is ~\\tan^{-1}\\left(\\frac{24}{32}\\right)\\approx36.87^\\circ~ to the left of the normal. If friction is limiting, ~\\mu=\\frac34~."]);
ask("Use perpendicular components","A contact consists of a normal force of 40 N and friction of 30 N. Find the magnitude of the total contact force in newtons.",
  total,start(10,0,0),50,"The two components act at a right angle.",
  "The squared magnitude is ~40^2+30^2=2500~.",
  "The magnitude is ~\\sqrt{2500}=50\\,\\mathrm N~.");
ask("Measure from the normal","A level floor supplies a 40 N upward reaction and 21 N friction to the left. Calculate the angle between the contact force and the upward vertical in degrees to one decimal place.",
  total,start(7,0,1),"27.7","The side opposite the angle is the friction magnitude.",
  "The tangent of the angle is ~\\frac{21}{40}~.",
  "The angle is ~\\tan^{-1}\\left(\\frac{21}{40}\\right)=27.699\\ldots^\\circ~, giving ~27.7^\\circ~ to the left of the vertical.","precision");
ask("Recover the missing part","The magnitude of the contact force is 65 N and its normal component is 56 N. Find the friction magnitude in newtons.",
  total,start(9,1,0),33,"The contact magnitude is the hypotenuse.",
  "The squared friction magnitude is ~65^2-56^2=1089~.",
  "The non-negative square root gives ~|f|=33\\,\\mathrm N~.");
ask("Reverse only the friction","A horizontal table supplies a 60 N normal reaction. The friction changes from 18 N right to 18 N left. Which property of the contact force stays the same?",
  total,start(6,1,1),"Its magnitude","Compare the squared magnitudes.",
  "Before and after reversal the squared magnitude is ~60^2+18^2~.",
  "The contact direction reflects across the vertical. The magnitude is unchanged.",
  ["Its tilt direction","Its signed horizontal component","Its magnitude"]);
ask("Relate friction to the contact angle","At impending slip, ~\\tan\\phi=\\frac7{24}~, where ~\\phi~ is measured from the normal. Find the coefficient of friction.",
  total,start(6,1,0),"7/24","Identify the sides adjacent and opposite to the angle.",
  "The contact triangle gives ~\\tan\\phi=\\frac{|f|}{R}~.",
  "At impending slip ~|f|=\\mu R~, so ~\\mu=\\tan\\phi=\\frac7{24}~.");
ask("Extract both components","A contact force of magnitude 85 N makes an acute angle ~\\phi~ with the normal, with ~\\cos\\phi=\\frac{15}{17}~. Give R and then the friction magnitude in newtons.",
  total,start(10,1,1),[75,40],"Use the 8–15–17 triangle.",
  "The adjacent component is ~R=85\\times\\frac{15}{17}=75\\,\\mathrm N~.",
  "The perpendicular component is ~|f|=85\\times\\frac8{17}=40\\,\\mathrm N~.","ordered");
ask("Choose the correct denominator","At the limit the normal reaction is 24 N and the total contact magnitude is 25 N. Find the coefficient of friction.",
  total,start(4,0,1),"7/24","Recover the friction magnitude before dividing.",
  "Pythagoras gives ~|f|=\\sqrt{25^2-24^2}=7\\,\\mathrm N~.",
  "The limiting relation uses the normal component, giving ~\\mu=\\frac7{24}~. Dividing by 25 would give the sine of the tilt angle.");

section("Check demand, limit and direction",undefined,7,[28,29,30],
  "Report signed friction with a declared positive direction. Compare the magnitude with the limit. Give a reason before using equality and distinguish the normal reaction from the full contact force.",
  ["Reject an impossible balance","A particle needs 28 N of friction downhill. For ~R=60\\,\\mathrm N~ and ~\\mu=0.4~, only 24 N is available. A negative signed requirement of ~-28\\,\\mathrm N~ with uphill positive fails the magnitude test because ~28>24~."]);
ask("Exit · direction first","A block on a slope has downhill weight component 42 N. A parallel force of 55 N acts uphill. The reaction is 70 N and ~\\mu=0.3~. Find the signed friction in newtons at rest, uphill positive.",
  grip,start(9,0,1),-13,"Friction must cancel the excess uphill force.",
  "Along the plane ~55+f-42=0~, so ~f=-13\\,\\mathrm N~.",
  "The limit is 21 N, so 13 N downhill is possible.");
ask("Exit · choose the reaction","A block weighing 72 N is pressed down by an extra vertical 8 N force. A separate horizontal pull of 28 N brings it to impending slip on a level floor. Find the coefficient.",
  measure,start(4,1,1),"7/20","Include both downward forces in vertical equilibrium.",
  "The reaction is ~72+8=80\\,\\mathrm N~ and limiting friction is 28 N.",
  "It follows that ~\\mu=\\frac{28}{80}=\\frac7{20}~.");
ask("Exit · rebuild contact","The normal and frictional parts of a contact force have magnitudes 45 N and 28 N respectively. Find the total magnitude in newtons.",
  total,start(9,0,0),53,"The force components are perpendicular.",
  "The squared magnitude is ~45^2+28^2=2809~.",
  "Hence ~C=\\sqrt{2809}=53\\,\\mathrm N~.");

export const m1RoughEquilibriumDeck=assemble(advancedLessons.find(l=>l.id==="m1RoughEquilibrium")!,groups,cards,{model:demand,seed:start(3,0,0)},{
  hook:"A surface could supply 20 N of friction, but a box is held at rest by a 5 N horizontal pull. How much friction acts?",
  objective:"Find the signed friction needed for equilibrium, test the friction limit and calculate the total contact force.",
  success:"I can decide which way friction acts, justify any equality and distinguish the normal reaction from total contact.",
  codes:"9709 Mechanics · 4.1 Forces and equilibrium · Rough surfaces",
  homework:"A 64 N box on a level floor has coefficient 0.25. Test a 14 N horizontal push. On a slope, compare a 32 N uphill pull with a 24 N downhill weight component when the friction limit is 8 N. For normal reaction 48 N and friction magnitude 14 N find the total contact magnitude and the smallest possible coefficient.",
  examples,notes:[
    ["Demand","Use equilibrium to find signed friction."],
    ["Capacity","Recalculate the normal reaction when the loading changes."],
    ["Direction","Oppose the tendency to slip."],
    ["Limit","Use equality only with a reason."],
    ["Contact","Combine perpendicular components using Pythagoras."]
  ]
});
