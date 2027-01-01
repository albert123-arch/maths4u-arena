import {advancedLessons} from "./public-advanced-lessons";
import type {FMHorizontalModel} from "./public-fm-horizontal-circles-and-friction-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMHorizontalModel>();
const a="fmHorizontalDisc",b="fmHorizontalPair",c="fmHorizontalPull",d="fmHorizontalWeight",e="fmHorizontalDrum";
const start=(...v:number[])=>[...v,0];

section("Grip on a level disc",undefined,10,[1,2,4],
  "Take ~g=10~ metres per second squared throughout. A particle rotating with a horizontal disc at constant angular speed has no vertical or tangential acceleration. Its normal is ~N=mg~. If friction is the only horizontal force it acts inwards with magnitude ~mr\\omega^2~. Thus ~r\\omega^2\\le\\mu g~. Use ~u=\\omega^2~ in the models. Take a non-negative square root if the question asks for angular speed.",
  ["A sample on a centrifuge plate","A 0.3 kg sample at radius 0.4 m has coefficient 0.36. At 2 rad per second the required friction is ~0.3(0.4)(4)=0.48~ N. The limit is ~0.36(3)=1.08~ N, so it can rotate without slipping. The greatest angular speed is ~\\sqrt{3.6/0.4}=3~ rad per second."]);
ask("Start from rest","A 2 kg puck is stationary on a level disc before rotation starts. No horizontal pull acts. The coefficient is 0.6. Find the actual static friction in N.",
  a,start(0,0,0),0,"Ask what force is needed to maintain rest.",
  "The required radial force is zero, and no other horizontal force needs balancing.",
  "The limit is 12 N but the actual friction is zero.");
ask("Track a puck","A 2 kg puck moves with a level disc at radius 0.5 m and angular speed 3 rad per second. Friction is the only horizontal force. Find the required friction magnitude in N.",
  a,start(9,0,0),9,"Square the angular speed.",
  "~F=mr\\omega^2=2(0.5)(9)~.",
  "Friction must supply 9 N towards the axis.");
ask("Infer a coefficient","A 4 kg puck follows a level disc at radius 1 m with angular speed 3 rad per second. With no other horizontal forces and ~g=10~, find the minimum coefficient.",
  a,start(9,1,1),"9/10","Use the ratio of the required friction to the normal.",
  "The required friction is ~4(1)(9)=36~ N. The normal is 40 N.",
  "~\\mu_{\\min}=36/40=9/10~. A surface with coefficient 0.6 would fail.");
ask("Compare two masses","A 2 kg puck and a 4 kg puck sit separately at the same radius on identical level tracks. Friction alone maintains their uniform circles. What is the ratio of the heavier puck's maximum angular speed to the lighter puck's?",
  a,start(12,0,0),1,"Compare the friction requirement with the limit for each mass.",
  "The condition is ~mr\\omega^2\\le\\mu mg~.",
  "Positive mass cancels, so equal radii and coefficients give the same maximum angular speed.");
ask("Largest safe radius","A level disc rotates at 2 rad per second. A coin has coefficient 0.6. Use ~g=10~ and assume the disc is large enough. Find the largest radius in metres for co-rotation by friction alone.",
  a,start(4,0,1),"3/2","Hold angular speed fixed and solve for radius.",
  "~4r\\le0.6(10)=6~.",
  "The allowable radii extend to ~r=3/2~ m inclusive.");

section("Separate particles, separate tests",undefined,10,[6,7,9,10],
  "Two unconnected particles can have a common angular speed while requiring different friction forces. Apply the bound to each particle and intersect the resulting intervals. The one at the larger radius need not slip first. The smaller value of ~\\mu g/r~ sets the common upper bound on ~\\omega^2~.",
  ["A rough patch near the rim","A is at radius 0.5 m with coefficient 0.1. B is at radius 1.5 m with coefficient 0.6. With ~g=10~, A needs ~u\\le2~ while B needs ~u\\le4~. Thus A is at its limit first, even though B travels three times as fast. At that threshold B uses only half its friction capacity."]);
ask("Compare local limits","Two particles rest on a level rotating surface. At radius 1 m the coefficient is 0.3 and at 2 m it is 0.4. With ~g=10~, which reaches limiting friction first as the common rate is raised through steady values?",
  b,start(0,0,0),"The outer particle","Compare the bounds on squared angular speed.",
  "The inner bound is ~u\\le3~ and the outer bound is ~u\\le2~.",
  "The smaller bound belongs to the outer particle.",["The inner particle","The outer particle","Both together"]);
ask("Evaluate both demands","A 1 kg particle at radius 1 m and a 2 kg particle at radius 2 m rotate steadily with ~\\omega^2=2~. Find their required friction magnitudes in N, inner first.",
  b,start(2,0,0),[2,8],"Use each mass and radius in turn.",
  "The inner particle needs ~1(1)(2)=2~ N.",
  "The outer needs ~2(2)(2)=8~ N. Both forces are inward.","ordered");
ask("Roughen the outside","Two marks rotate at radii 1 m and 2 m. Their coefficients are 0.3 and 0.9 respectively. Use ~g=10~. Find the greatest common value of ~\\omega^2~ for co-rotation.",
  b,start(3,1,0),3,"The friction of each mark must be sufficient independently.",
  "The bounds are ~u\\le3~ and ~u\\le9/2~.",
  "Their intersection has largest value 3.");
ask("Move the inside mark","A particle at radius 0.5 m has coefficient 0.3. Another at 2 m has coefficient 0.9. Use ~g=10~. Find the greatest common squared angular speed.",
  b,start(4,1,1),"9/2","Moving inwards relaxes the first bound.",
  "The first permits ~u\\le6~, the second ~u\\le9/2~.",
  "The second particle now controls the common bound, giving ~u_{\\max}=9/2~.");
ask("Match both limits","A particle at 0.5 m has coefficient 0.3. Another is at 1.25 m. Find the coefficient required for the second to reach its limit at exactly the same angular speed.",
  b,start(6,1,1),"3/4","Equate the two ratios of coefficient to radius.",
  "~0.3/0.5=\\mu/1.25~.",
  "Hence ~\\mu=0.75~. Both would require the same limiting value of ~\\omega^2~.");

section("Friction can point outwards",undefined,11,[11,12,14,15],
  "An inward radial pull T changes the balance. Write signed friction F as positive inwards. Then ~T+F=mr\\omega^2~. At low speed the pull alone may exceed the required resultant. Friction then acts outwards. Apply ~-\\mu mg\\le mr\\omega^2-T\\le\\mu mg~ and intersect with ~\\omega^2\\ge0~. The outward friction is a real contact force.",
  ["A tether on a turntable","A 1 kg slider at radius 2 m is pulled inwards by 10 N. With ~\\mu=0.2~ and ~g=10~, ~-2\\le2u-10\\le2~ gives ~4\\le u\\le6~. At ~u=4~ the friction is 2 N outwards, at ~u=5~ it vanishes and at ~u=6~ it is 2 N inwards."]);
ask("Name the direction","An inward string pull of 8 N acts on a slider that needs a 5 N inward resultant. What must friction supply?",
  c,start(0,0,0),"3 N outwards","Subtract the string force from the required resultant.",
  "With inward positive, ~8+F=5~ gives ~F=-3~ N.",
  "The negative sign means 3 N outwards.",["3 N outwards","3 N inwards","13 N inwards"]);
ask("Sign the friction","A 2 kg slider at radius 1 m rotates with ~\\omega^2=3~. A string pulls 16 N towards the centre. Taking inward positive, find the signed friction in N required for this motion.",
  c,start(3,1,0),-10,"Place the signed force beside the tension.",
  "~16+F=2(1)(3)=6~.",
  "Thus ~F=-10~ N. Whether the surface can provide it is a separate test.");
ask("Zero friction rate","A 2 kg slider is held at radius 1 m by a 16 N radial inward pull and possible friction. At what value of ~\\omega^2~ does friction vanish?",
  c,start(8,1,1),8,"Equate the pull alone to the inward resultant.",
  "For zero friction, ~16=2u~.",
  "Hence ~u=8~. Above this value additional inward force is needed.");
ask("Feasible squared speeds","A 2 kg particle at radius 1 m has coefficient 0.2 on a level disc. An inward radial force of 16 N acts. With ~g=10~, give the least and greatest values of ~\\omega^2~ for co-rotation.",
  c,start(7,1,1),[6,10],"Use both signs of limiting friction.",
  "The friction capacity is 4 N. Hence ~-4\\le2u-16\\le4~.",
  "Adding 16 and dividing by 2 gives ~6\\le u\\le10~.","ordered");
ask("Do not take a negative square root","A 2 kg slider at radius 1 m is pulled inwards with 6 N. The friction capacity is 8 N. Find the least and greatest values of ~\\omega^2~ for rest relative to the disc, allowing the stationary case.",
  c,start(2,0,0),[0,7],"The squared speed cannot be negative.",
  "~-8\\le2u-6\\le8~ gives ~-1\\le u\\le7~.",
  "Intersect with ~u\\ge0~ to obtain ~0\\le u\\le7~. At rest friction balances the 6 N pull.","ordered");

section("A mass below the disc",undefined,10,[16,17,19],
  "A light string runs from a rotating particle through a smooth central hole to a freely hanging mass M. When the hanging mass is stationary, ~T=Mg~. This force acts horizontally on the particle on the disc. Its vertical reaction therefore remains ~mg~. Write a separate equation for each particle, then eliminate T.",
  ["A speed interval in angular units","A 2 kg particle has radius 0.5 m on a disc with coefficient 0.3. A hanging mass of 1.5 kg is stationary. With ~g=10~, tension is 15 N, friction capacity is 6 N and ~mr=1~. Thus ~-6\\le u-15\\le6~. The squared speeds lie from 9 to 21. The angular speed range is ~3\\le\\omega\\le\\sqrt{21}~ rad per second."]);
ask("Identify the tension","A light string runs from a rotating puck through a smooth central hole to a stationary hanging mass of 1 kg. With ~g=10~, find the string tension in N.",
  d,start(0,0,0),10,"Isolate the hanging mass.",
  "There is no vertical acceleration. The only forces on the mass are its weight and upward tension.",
  "~T=1(10)=10~ N throughout the ideal string.");
ask("Reach the lower boundary","A 2 kg puck at radius 1 m has angular speed squared 2. A stationary 1 kg mass hangs from the light string through the central hole. With ~g=10~ and inward positive, find the required signed friction in N.",
  d,start(2,0,0),-6,"The hanging mass sets the inward tension.",
  "The tension is 10 N and the required resultant is ~2(1)(2)=4~ N.",
  "~F=4-10=-6~ N, acting outwards.");
ask("Return angular speed","A 2 kg puck rotates at radius 1 m with coefficient 0.3 and a stationary hanging mass of 1 kg. Take ~g=10~. If the greatest angular speed is ~k\\sqrt2~ rad per second, find k.",
  d,start(8,0,0),2,"Use inward limiting friction at the upper boundary.",
  "~2\\omega^2=10+0.3(20)=16~ gives ~\\omega^2=8~.",
  "~\\omega=\\sqrt8=2\\sqrt2~, so ~k=2~.");
ask("Infer the counterweight","A 2 kg puck at radius 1 m needs no friction at ~\\omega^2=10~. Its only horizontal force comes from a string through a smooth central hole. Find the stationary hanging mass in kg, using ~g=10~.",
  d,start(10,1,1),2,"Tension must supply all the radial force.",
  "~T=2(1)(10)=20~ N.",
  "Since ~T=Mg~, the hanging mass is ~20/10=2~ kg.");
ask("Allow a range of masses","A 2 kg puck rotates at radius 1 m with ~\\omega^2=6~ on a level disc. The coefficient is 0.5. The string supports a stationary hanging mass M through a smooth central hole. With ~g=10~, give the least and greatest possible M in kg.",
  d,start(6,1,1),["1/5","11/5"],"Bound the difference between 12 N and the tension.",
  "~-10\\le12-10M\\le10~, so ~2\\le10M\\le22~.",
  "Thus ~1/5\\le M\\le11/5~ kg. Both masses are positive.","ordered");

section("Inside a vertical rotating cylinder",undefined,12,[21,22,24,26],
  "A particle is carried around at constant height against the inside of a vertical cylindrical wall. It has no support from below. Here the normal points horizontally inwards and satisfies ~N=mr\\omega^2~. Static friction acts upwards and must equal mg. Thus ~mg\\le\\mu mr\\omega^2~. The wall needs a minimum rotation rate.",
  ["A vertical wall provides grip","A 3 kg particle travels inside a cylinder of radius 2.5 m. With ~g=10~ and coefficient 0.4 the least squared angular speed is ~10/(0.4\\times2.5)=10~. At ~\\omega=4~ rad per second the normal is ~3(2.5)(16)=120~ N. Friction can reach 48 N, but only 30 N is needed."]);
ask("Select the radial force","A particle remains at a constant height on the inside of a vertical rotating cylinder with no floor contact. Which force supplies its inward acceleration?",
  e,start(0,0,0),"The wall normal","Identify the force perpendicular to the vertical wall.",
  "Weight and friction act vertically and cancel.",
  "The wall normal points horizontally towards the axis and supplies the entire radial force.",["Its weight","Vertical friction","The wall normal"]);
ask("Find the normal","A 2 kg particle moves in a horizontal circle on the inside wall of a cylinder of radius 2 m. At ~\\omega^2=10~, find the normal force in N.",
  e,start(10,0,0),40,"Use the horizontal equation.",
  "~N=mr\\omega^2=2(2)(10)~.",
  "The normal is 40 N, directed towards the axis.");
ask("Actual upward friction","A 2 kg particle turns at 4 rad per second on the inside wall of a cylinder of radius 3 m. The coefficient is 0.8. With ~g=10~, find the actual friction in N at constant height.",
  e,start(16,1,1),20,"Check the capacity, then use vertical equilibrium.",
  "The normal is ~2(3)(16)=96~ N. The capacity is 76.8 N, exceeding the weight.",
  "The only upward force must balance 20 N of weight, so the actual friction is 20 N.");
ask("Minimum rotation","A cylindrical wall has radius 3 m and coefficient 0.8. Use ~g=10~. Find the least value of ~\\omega^2~ allowing a particle to rotate with the wall at constant height without floor contact.",
  e,start(8,1,1),"25/6","Use upward limiting friction at the minimum speed.",
  "~10m\\le0.8(3)m\\omega^2~.",
  "Cancel m and divide by 2.4 to obtain ~\\omega^2\\ge25/6~.");
ask("Recover a minimum coefficient","A particle on the inside of a vertical cylinder at radius 2 m is turning with ~\\omega^2=5~. With ~g=10~, find the minimum coefficient for steady motion without sliding down.",
  e,start(5,0,0),1,"Divide the weight by the wall normal.",
  "~N=m(2)(5)=10m~ and the weight is ~10m~.",
  "The least coefficient is ~10m/(10m)=1~.");
ask("A prescribed angular speed","A rotating vertical cylinder is driven at 2 rad per second. Its inner wall has coefficient 0.8. With ~g=10~, find the least radius in metres for a particle to stay at a fixed height without other support.",
  e,start(4,0,1),"25/8","Rearrange the grip condition for radius.",
  "~10\\le0.8r(4)~ gives ~r\\ge10/3.2~.",
  "The smallest possible radius is ~25/8~ m.");
ask("Change the rotation rate","A particle is held against a rotating cylindrical wall at the minimum steady angular speed. The angular speed doubles. What fraction of the new friction capacity is needed to keep the particle at constant height?",
  e,start(15,0,0),"1/4","Ask which force changes with the square of angular speed.",
  "The normal quadruples, so the capacity also quadruples. Initially the capacity equalled the weight.",
  "The weight is unchanged. Only one quarter of the new capacity is needed.");

section("Exit · choose the correct normal",undefined,7,[28,29,30],
  "Sketch a vertical section before resolving. Decide which force is radial and which balances weight. Use signed friction before applying its bound. If multiple particles share one rate, test that rate against each independent condition.",
  ["One motor drives two surfaces","A disc carries a mark at radius 0.5 m with coefficient 0.4. A vertical drum on the same shaft carries a second particle at radius 2 m with coefficient 0.8. Use ~g=10~. The disc requires ~u\\le8~ while the drum requires ~u\\ge25/4~. Together they permit ~5/2\\le\\omega\\le2\\sqrt2~ rad per second."]);
ask("Exit · a safe rate","A particle at radius 0.5 m rotates with a level disc. The coefficient is 0.45 and ~g=10~. Find the greatest angular speed in rad per second when friction alone provides the radial force.",
  a,start(8,0,0),3,"Take a square root after applying the bound.",
  "~0.5\\omega^2\\le4.5~ gives ~\\omega^2\\le9~.",
  "The greatest angular speed is 3 rad per second.");
ask("Exit · both friction directions","A radial string pulls a 1 kg puck inwards with 14 N on a level disc. The radius is 2 m and the coefficient is 0.4. With ~g=10~, give the two endpoints of the possible range of ~\\omega^2~, lower first.",
  c,start(5,1,1),[5,9],"Allow outward and inward friction.",
  "~-4\\le2\\omega^2-14\\le4~.",
  "Dividing the shifted bounds gives ~5\\le\\omega^2\\le9~.","ordered");
ask("Exit · combine the limits","A horizontal disc requires ~\\omega^2\\le12~. A drum on the same shaft has radius 2 m and inner coefficient 0.5. With ~g=10~, give the least and greatest common values of ~\\omega^2~ so a particle can stay at a fixed height against the drum.",
  e,start(12,0,0),[10,12],"Find the drum's lower bound before intersecting.",
  "The drum needs ~\\omega^2\\ge10/(0.5\\times2)=10~.",
  "Intersecting gives ~10\\le\\omega^2\\le12~.","ordered");

export const fmHorizontalDeck=assemble(advancedLessons.find(l=>l.id==="fmHorizontal")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Why can turning faster make a coin slip on a flat disc yet help a particle stay up against the wall of a rotating drum?",
  objective:"Resolve the real forces in a horizontal circle and determine when static friction can maintain the proposed motion.",
  success:"I can choose the correct normal, explain a reversal in friction and intersect lower and upper speed limits.",
  codes:"9231 Further Mechanics · Circular motion · 3.3",
  homework:"A 1.5 kg puck at radius 0.8 m rests on a rotating disc with coefficient 0.4. A light string passes through a smooth central hole to a stationary 1.2 kg mass. Take g = 10 metres per second squared. Find the signed inward friction when angular speed is 3 rad per second. Find the two limiting squared angular speeds. Explain the direction of impending relative slip at each end.",
  examples,notes:[
    ["Disc","The normal balances weight when all extra forces are horizontal."],
    ["Wall","The normal provides the inward force and grip supports the weight."],
    ["Sign","With an inward pull, static friction may point outwards."],
    ["Bounds","Test both signs and keep squared angular speed non-negative."],
    ["Common rate","Each particle must satisfy its own friction bound."]
  ]
});
