import {advancedLessons} from "./public-advanced-lessons";
import type {FMElasticSystemsModel} from "./public-fm-multiple-elastic-elements-and-geometry-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMElasticSystemsModel>();
const a="fmElasticSystemsPair",b="fmElasticSystemsRail",c="fmElasticSystemsTop",d="fmElasticSystemsMid",e="fmElasticSystemsOblique";
const start=(...v:number[])=>[...v,0];

section("Connect two springs",undefined,10,[1,2,4],
  "Label each light spring with its own stiffness ~k=\\lambda/l~. In series the unloaded junction has negligible mass and no other force, so the pulls match and the extensions add. In parallel between guided plates, equal free lengths give equal extensions and the pulls add. The effective stiffness K relates the external load to the overall extension.",
  ["Reconnect the same pair","Stiffnesses 20 and 30 N/m carry a 12 N pull. In series the extensions are ~12/20=0.6~ m and ~12/30=0.4~ m. Together they extend 1 m, so ~K=12~ N/m. In parallel ~K=50~ N/m and the displacement is ~12/50=0.24~ m. The pulls are 4.8 N and 7.2 N, totalling 12 N."]);
ask("The free join","Two springs are connected end to end by a light ring at rest with no other applied force. What must be equal?",
  a,start(0,0,0),"The two pull magnitudes","Isolate the ring.",
  "Exactly two forces act in opposite directions at the join.",
  "Zero resultant requires equal pulls, even when the extensions differ.",["The two extensions","The two pull magnitudes","The two stiffnesses"]);
ask("Split the extension","A 12 N pull loads springs of stiffness 20 and 40 N/m in series. Give the extensions in metres, in that order.",
  a,start(8,0,1),["3/5","3/10"],"Both springs carry the external force.",
  "For the first spring ~x_A=12/20=0.6~ m.",
  "The second extends ~x_B=12/40=0.3~ m.","ordered");
ask("Derive the series stiffness","Springs with stiffnesses 20 and 30 N/m are connected end to end. Find the equivalent stiffness in N/m.",
  a,start(10,0,0),12,"Divide the total extension by a common pull P.",
  "The extension is ~P/20+P/30=P/12~.",
  "Hence pull divided by extension gives ~K=12~ N/m.");
ask("Share a parallel load","Springs with equal free lengths and stiffnesses 20 and 40 N/m move together on a guided plate under 18 N. Give their pulls in N in that order.",
  a,start(14,1,1),[6,12],"First find the displacement common to both.",
  "Their combined stiffness is 60 N/m, so ~x=18/60=0.3~ m.",
  "The pulls are ~20x=6~ N and ~40x=12~ N.","ordered");
ask("Recover the other spring","A parallel pair with equal extensions stretches 0.2 m when pulled with 10 N. One stiffness is 20 N/m. Find the other in N/m.",
  a,start(6,1,0),30,"The stiffnesses add.",
  "The whole pair has stiffness ~10/0.2=50~ N/m.",
  "The other stiffness is ~50-20=30~ N/m.");

section("Between fixed anchors",undefined,10,[6,7,9,10],
  "A bead on a horizontal rail is joined to two anchors a distance d apart. Let u be its distance from the left anchor. The link lengths are u and ~d-u~. A string can pull only when stretched, whereas a compressed spring pushes. With tension positive in each link and right positive on the rail, the elastic resultant is ~T_B-T_A~.",
  ["Test a proposed position","Anchors are 6 m apart. The strings have natural lengths 2 m and stiffnesses 10 and 20 N/m, left then right. At ~u=1.5~ m the left string is slack and the right has extension ~4.5-2=2.5~ m. The net pull is 50 N right. Replacing the left string by a spring adds a 5 N push right, giving 55 N."]);
ask("Which link is active?","Two 2 m strings join a bead to anchors 6 m apart. The bead is 1 m from the left anchor. Which strings exert tension?",
  b,start(0,0,0),"Only the right string","Write both actual lengths.",
  "The lengths are 1 m and 5 m, compared with 2 m each when unloaded.",
  "The left string is slack and only the right is stretched.",["Only the right string","Both strings","Only the left string"]);
ask("Resultant on a rail","A bead is 2.5 m from the left of two anchors 6 m apart. Both strings have natural length 2 m and stiffness 10 N/m. Find the net elastic force in N, positive right.",
  b,start(6,0,0),10,"Use separate extensions.",
  "On the left ~T_A=10(0.5)=5~ N. On the right ~T_B=10(1.5)=15~ N.",
  "The resultant is ~15-5=10~ N right.");
ask("Hold at the centre","Identical 2 m natural lengths span gaps of 3 m on either side of a bead. The left and right string stiffnesses are 10 and 20 N/m. Give the external force needed to hold the bead, taking right positive, in N.",
  b,start(8,0,1),-10,"Find the opposite of the elastic resultant.",
  "Each string has extension 1 m. The pulls give ~20-10=10~ N right.",
  "Balance requires an external force of ~-10~ N.");
ask("Locate equilibrium algebraically","Anchors 6 m apart carry two strings of natural length 2 m each. Left stiffness is 10 N/m and right stiffness 20 N/m. Find the equilibrium distance from the left anchor in m.",
  b,start(9,0,1),"10/3","Assume both taut, then check.",
  "Solve ~10(u-2)=20(4-u)~, giving ~30u=100~.",
  "Hence ~u=10/3~ m. Since ~2<u<4~, both strings are taut.");
ask("One spring pushes","Two springs, each of free length 2 m and stiffness 10 N/m, join a bead to anchors 6 m apart. The bead is 1.5 m from the left anchor. Find the resultant in N, positive right.",
  b,start(2,1,0),30,"Treat the compressed spring as a push.",
  "The left spring pushes right with 5 N. The right spring is 4.5 m long and pulls right with 25 N.",
  "Both act to the right, giving ~5+25=30~ N.");

section("Opposing vertical strings",undefined,11,[11,12,14,15],
  "With the bead below anchor A and above anchor B, write u for its distance below A. The upper string pulls up, the lower pulls down and weight acts down. The equilibrium equation is ~T_A=T_B+W~. Each tension uses its own extension. Test the proposed lengths before accepting the result.",
  ["A loaded connection","The gap is 6 m. Each string is naturally 2 m long. Upper and lower stiffnesses are 20 and 10 N/m. For weight 25 N and both strings taut, ~20(u-2)=10(4-u)+25~ gives ~u=3.5~ m. The lower string has length 2.5 m. The tensions are 30 and 5 N, and their difference supports the load."]);
ask("A tied point","Two taut vertical strings meet at a bead with positive weight. It is at rest between the anchors. Which statement is correct?",
  c,start(0,0,0),"The upper tension is greater","The lower string pulls towards the lower anchor.",
  "The upper string carries both the weight and the lower tension.",
  "Their balance requires ~T_A-T_B=W>0~.",["The tensions must be equal","The lower tension is greater","The upper tension is greater"]);
ask("Read the two pulls","Upper and lower strings have stiffnesses 20 and 10 N/m and natural lengths 2 m each. A bead lies 3 m from both anchors. Find both tensions in N, upper first.",
  c,start(8,0,0),[20,10],"Both extensions are the same here.",
  "Each extension is ~3-2=1~ m.",
  "The tensions are ~20(1)=20~ N above and ~10(1)=10~ N below.","ordered");
ask("Include the weight","At a proposed location the top and bottom strings pull with 20 N and 10 N respectively. The bead weighs 20 N. Give the resultant force in N, with up positive.",
  c,start(8,1,0),-10,"Two forces act downwards.",
  "The downward sum is ~10+20=30~ N.",
  "Subtract it from the upward 20 N to obtain ~-10~ N.");
ask("Equal stiffness with unequal tension","Two vertical anchors 6 m apart hold a 20 N load between strings each of natural length 2 m and stiffness 20 N/m. Find its equilibrium distance below the top in m.",
  c,start(10,1,1),"7/2","Set the upper pull equal to lower pull plus weight.",
  "In the taut interval ~20(u-2)=20(4-u)+20~ gives ~40u=140~.",
  "Thus ~u=3.5~ m and the lower length is 2.5 m. Both exceed 2 m.");
ask("A heavy bead changes the model","Anchors are 6 m apart vertically. Both strings are naturally 2 m long. Upper stiffness is 20 N/m, lower stiffness 10 N/m. A 50 N bead hangs between them. Give the distance below the top in m and lower tension in N at equilibrium.",
  c,start(14,1,0),["9/2",0],"Test whether the upper string alone could support the bead.",
  "With lower tension zero the top extension is ~50/20=2.5~ m, so ~u=4.5~ m.",
  "The lower gap is 1.5 m, less than 2 m. Slackness is consistent and ~T_B=0~.","ordered");

section("Tie a particle to the midpoint",undefined,10,[16,17,19],
  "A light uniform string has natural length ~2l~ and modulus ~\\lambda~. Tying a particle to the material midpoint gives two pieces of natural length l with the original modulus. For equal-height anchors, half-span a and central sag h, each length is ~s=\\sqrt{a^2+h^2}~. When taut, vertical balance gives ~W=2Th/s~.",
  ["A support made from one cord","A cord of natural length 8 m and modulus 40 N spans 6 m horizontally. At central sag 4 m each side has length ~\\sqrt{3^2+4^2}=5~ m and extension 1 m. Each pull is ~40(1/4)=10~ N. Horizontal components cancel. The supported weight is ~2(10)(4/5)=16~ N."]);
ask("Identify a segment","A uniform string of natural length 8 m and modulus 40 N is tied to a bead at its material midpoint. Give the natural length in m and modulus in N to use for either half.",
  d,start(0,0,0),[4,40],"Separate a geometric length from a material property.",
  "Half the original length is ~8/2=4~ m.",
  "The same uniform material and cross-section give modulus 40 N on each side.","ordered");
ask("Use a right triangle","The horizontal distance between anchors is 8 m. A tied midpoint hangs centrally 3 m below them. Find the actual length of one straight side in m.",
  d,start(6,1,0),5,"Use half the span.",
  "The two perpendicular distances are 4 m and 3 m.",
  "The side length is ~\\sqrt{4^2+3^2}=5~ m.");
ask("Check whether a load is possible","A string of natural length 10 m spans 8 m horizontally and is tied at its midpoint to a bead 3 m below the centre. Find the greatest weight in N that can be balanced at this exact position by the string alone.",
  d,start(6,1,1),0,"Compare each side with half the unloaded length.",
  "Each side has length ~\\sqrt{4^2+3^2}=5~ m, its natural length.",
  "With zero extension the tension vanishes, so no positive weight can be supported.");
ask("Resolve the two tensions","A uniform cord of modulus 40 N and natural length 8 m has ends 8 m apart at the same height. Its tied midpoint is 3 m below the centre. Find the weight it supports in N.",
  d,start(6,1,0),12,"The vertical fraction is sag divided by side length.",
  "Each length is 5 m. Thus each tension is ~40(5-4)/4=10~ N.",
  "The supported weight is ~2(10)(3/5)=12~ N.");
ask("Infer the modulus from the sag","A uniform cord of natural length 8 m supports 24 N at its material midpoint. The anchors are level, 6 m apart. The centre sags 4 m. Find the modulus in N.",
  d,start(8,0,0),60,"Find the pull in each 5 m side.",
  "From ~2T(4/5)=24~, each pull is 15 N.",
  "Each half extends from 4 to 5 m, so ~15=\\lambda/4~ and ~\\lambda=60~ N.");

section("Resolve unequal supports",undefined,12,[21,22,24,26],
  "Use horizontal right and vertical up as positive. For a taut string whose anchor is at displacement ~(p,q)~ from the knot, its force on the knot is ~T(p,q)/\\sqrt{p^2+q^2}~. Check horizontal balance separately from the vertical component. A fixed knot can divide a cord unequally and the tensions need not match.",
  ["Different slopes","Anchors are at displacements ~(-4,3)~ and ~(3,4)~ m from a knot. Each string is naturally 4 m long. Moduli are 60 and 80 N. Both lengths are 5 m, so pulls are 15 and 20 N. The force vectors are ~(-12,9)~ and ~(12,16)~ N. Their sum is ~(0,25)~ N, enough to balance 25 N vertically."]);
ask("Which way is positive?","An anchor lies 4 m left and 3 m above a knot. Its taut string pulls with 15 N. Give the rightward and upward components in N, with signs.",
  e,start(0,0,0),[-12,9],"Use the unit vector towards the anchor.",
  "The direction vector is ~(-4,3)~ with magnitude 5.",
  "Thus the force is ~15(-4,3)/5=(-12,9)~ N.","ordered");
ask("Match the horizontal pull","One support pulls a knot left with horizontal component 12 N. A second string runs to an anchor 3 m right and 4 m higher. Find its tension in N for horizontal balance.",
  e,start(8,0,0),20,"Its horizontal direction cosine is ~3/5~.",
  "The rightward component must be 12 N.",
  "Thus ~3T/5=12~ gives ~T=20~ N.");
ask("Recover the right-hand material","A string reaches from a knot to an anchor 3 m right and 4 m higher. Its natural length is 4 m and its tension is 20 N. Find its modulus in N.",
  e,start(8,0,0),80,"Use the inclined length.",
  "Actual length is 5 m, giving extension 1 m.",
  "From ~20=\\lambda(1/4)~ the modulus is 80 N.");
ask("Replace the right cord","Two anchors have displacements ~(-4,3)~ and ~(3,4)~ m from a knot. Strings of natural length 4 m have moduli 60 and 40 N respectively. Give the resultant elastic components in N, right then up.",
  e,start(8,1,0),[-6,17],"Recalculate both pulls before resolving.",
  "The tensions are 15 and 10 N, giving forces ~(-12,9)~ and ~(6,8)~ N.",
  "Adding gives ~(-6,17)~ N.","ordered");
ask("Supply a missing force","Two strings exert a combined force ~(-6,17)~ N on a ring which also carries a weight of 25 N. Find the extra force components in N needed for equilibrium, right then up.",
  e,start(8,1,0),[6,8],"Include the weight before taking the opposite.",
  "The known resultant is ~(-6,17)+(0,-25)=(-6,-8)~ N.",
  "An additional ~(6,8)~ N balances it.","ordered");
ask("Change one natural length","A 5 m gap is bridged by a taut string with natural length 4.5 m and modulus 80 N. Its direction from the knot is proportional to ~(3,4)~. Find the upward component of tension in N.",
  e,start(8,0,1),"64/9","Use the new natural length in both parts of Hooke’s law.",
  "The pull is ~80(0.5/4.5)=80/9~ N.",
  "Its upward component is ~(80/9)(4/5)=64/9~ N.");
ask("Solve both balances together","A weight of 50 N is suspended by strings directed along ~(-4,3)~ and ~(3,4)~. Find the two tensions in N, left first.",
  e,start(8,0,0),[30,40],"Each direction vector has length 5.",
  "Equilibrium gives ~4T_A=3T_B~ and ~3T_A+4T_B=250~.",
  "Substituting ~T_A=3T_B/4~ yields ~25T_B/4=250~, so ~T_B=40~ N and ~T_A=30~ N.","ordered");

section("Exit check",undefined,7,[28,29,30],
  "Count the active links and write the force from each one before combining. Check whether a junction has its own load. The two sides of a frictionless guide with one continuous light string carry equal tension. A particle tied at a specified point is a different constraint.",
  ["Check a proposed force split","A 12 N load hangs between vertical strings. The upper one is 2.8 m long with free length 2 m and stiffness 25 N/m. Its pull is 20 N. Hence the lower pull must be 8 N. With lower stiffness 16 N/m and free length 1 m its length is 1.5 m. The required anchor gap is ~2.8+1.5=4.3~ m."]);
ask("Exit · a series pair","A pair of springs with stiffnesses 20 and 40 N/m carries a common pull of 12 N. Give the total series extension in m and the equivalent stiffness in N/m.",
  a,start(8,0,1),["9/10","40/3"],"Add the extensions before dividing.",
  "The total is ~12/20+12/40=0.9~ m.",
  "The stiffness is ~12/0.9=40/3~ N/m.","ordered");
ask("Exit · a tied load","A bead rests between two vertical strings. The upper one pulls with 30 N and the lower with 10 N. Take ~g=10~. Find the bead’s mass in kg.",
  c,start(10,1,1),2,"Subtract the downward tension.",
  "The available upward force is ~30-10=20~ N.",
  "Therefore ~10m=20~ gives ~m=2~ kg.");
ask("Exit · inverse geometry","A string has modulus 40 N and natural length 8 m. Its midpoint supports 16 N at the centre of a 6 m horizontal span. Given that each tension is 10 N, find the sag in m.",
  d,start(8,0,0),4,"Recover the side length using Hooke’s law.",
  "Each unloaded half is 4 m and its extension is ~10(4)/40=1~ m.",
  "Side length 5 m gives sag ~\\sqrt{25-9}=4~ m. This supports ~2(10)(4/5)=16~ N.");

export const fmElasticSystemsDeck=assemble(advancedLessons.find(l=>l.id==="fmElasticSystems")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Why do two strings meeting at the same point sometimes carry different tensions?",
  objective:"Choose the length and direction of each elastic link before resolving its force at a junction.",
  success:"I can check the active links, handle a material midpoint and distinguish equal-force from equal-displacement connections.",
  codes:"9231 Further Mechanics · Hooke’s law · 3.4",
  homework:"A ring has two anchors at displacements (−3, 4) and (4, 3) m. Both cords have natural length 4 m. The left modulus is 80 N. Find the right modulus needed for horizontal balance. Find the supported weight and check both force components. Replace the right cord with a cord of natural length 5.2 m at the same position and find the force needed to hold the loaded ring.",
  examples,notes:[
    ["Series","A free light join transmits the same pull."],
    ["Parallel","Confirm equal displacement before adding stiffnesses."],
    ["Vertical","A lower string adds to the downward force on the load."],
    ["Midpoint","Halve natural length and retain the full modulus."],
    ["Geometry","Multiply tension by the unit vector pointing towards its anchor."]
  ]
});
