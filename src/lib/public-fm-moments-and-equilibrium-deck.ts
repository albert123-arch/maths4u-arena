import {advancedLessons} from "./public-advanced-lessons";
import type {FMMomentsModel} from "./public-fm-moments-and-equilibrium-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<FMMomentsModel>();
const a="fmMomentsArm",b="fmMomentsIncline",c="fmMomentsCouple",d="fmMomentsPivot",e="fmMomentsTest";
const start=(...v:number[])=>[...v,0];

section("Find the perpendicular distance",undefined,10,[1,2,4],
  "A rigid body has size and keeps its shape. A force can turn it about a point O. The magnitude of its moment is ~Fd~, where d is the shortest distance from O to the entire line of action. Use metres with newtons. We take anticlockwise moments as positive and clockwise moments as negative. Sketch the turn before calculating.",
  ["Move a load past a pivot","A horizontal bar has a pivot O at ~x=3~ m. A force of 12 N acts vertically down at ~x=7~ m. Its line of action is 4 m right of O and turns the bar clockwise, so ~M_O=-12(4)=-48~ N m. Move the same force to ~x=1~ m. It now turns anticlockwise, giving ~+12(2)=24~ N m. When the load passes through O its moment vanishes even though the force remains 12 N."]);
ask("Choose the moment arm","A force acts at P on a rigid body. Which distance from O multiplies the force magnitude to give the magnitude of its moment about O?",
  a,start(0,0,0),"The perpendicular distance to the line of action","Extend the force arrow into a straight line.",
  "Drop a perpendicular from O to that line. Its length d is the moment arm.",
  "The turn has magnitude ~Fd~. OP can be longer than d unless it is perpendicular to the force.",["Always the length OP","The perpendicular distance to the line of action","The distance measured along the line of action"]);
ask("Include the turn direction","A 14 N downward force acts 2.5 m to the right of O. With anticlockwise positive, give its signed moment in N m.",
  a,start(3,0,1),-35,"Imagine the right-hand side moving down.",
  "The turning effect is clockwise. The perpendicular distance is 2.5 m.",
  "Thus ~M_O=-14(2.5)=-35~ N m.");
ask("Convert centimetres","A downward force of 30 N acts 45 cm to the left of a pivot. Find the signed moment in N m with anticlockwise positive.",
  a,start(4,1,0),"27/2","Put the distance into metres.",
  "A downward force on the left turns anticlockwise. The distance is ~45/100=0.45~ m.",
  "The moment is ~30(0.45)=13.5=27/2~ N m.");
ask("Extend the force line","A force of 200 N acts at a point 3 m from O, directly towards O. What is its moment about O in N m?",
  a,start(6,0,0),0,"Measure the distance to the whole line of action.",
  "The force line passes through O. The perpendicular distance is zero even though the application point is 3 m away.",
  "The moment is ~200(0)=0~ N m.");
ask("Locate the force","A horizontal rod lies on the x axis with O at ~x=2~ m. An upward force of 16 N has signed moment ~+40~ N m about O. Taking anticlockwise as positive, find the x coordinate of its line of action in metres.",
  a,start(10,1,1),"9/2","An upward force must act to the right for a positive turn.",
  "The moment arm is ~40/16=5/2~ m to the right.",
  "The coordinate is ~2+5/2=9/2~ m.");

section("Resolve an oblique force",undefined,10,[6,7,9,10],
  "Measure x right and y up from O. The vertical component ~F_y~ has moment ~xF_y~ and the horizontal component ~F_x~ has moment ~-yF_x~. Add them to give ~M_O=xF_y-yF_x~. This is a signed scalar calculation for coplanar forces. Alternatively, the magnitude is ~rF\\sin\\theta~ where r is the distance to the application point and ~\\theta~ is the angle between this displacement and the force.",
  ["A bracket with a raised end","The point P is 3 m right and 2 m above O. A force ~(-6,-8)~ N acts there. The downward part gives ~3(-8)=-24~ N m. The leftward part above O turns anticlockwise, giving ~-2(-6)=12~ N m. The net moment is ~-12~ N m. Since the force magnitude is 10 N, its perpendicular arm is ~12/10=6/5~ m. Using the full length ~\\sqrt{13}~ m would overstate the moment."]);
ask("Use a horizontal arm","A force with components ~(9,12)~ N acts at ~(4,0)~ m relative to O, x right and y up. Give the anticlockwise-positive moment in N m.",
  b,start(0,0,0),48,"The horizontal component passes through O.",
  "Its moment is zero. The 12 N upward component acts 4 m to the right.",
  "Thus ~M_O=4(12)-0(9)=48~ N m.");
ask("Use both components","A force ~(5,-7)~ N acts at ~(3,2)~ m relative to O, x right and y up. Find its signed moment in N m, anticlockwise positive.",
  b,start(2,1,0),-31,"Both components tend to turn the body clockwise.",
  "The downward contribution is ~3(-7)=-21~ N m. The rightward force above O contributes ~-2(5)=-10~ N m.",
  "The total is ~-21-10=-31~ N m.");
ask("Resolve perpendicular to the rod","A 3 m straight rod extends right from a hinge. A 20 N pull at its free end acts at ~30^\\circ~ above the rod. Find the moment magnitude about the hinge in N m.",
  b,start(5,0,1),30,"Only the perpendicular component turns the rod.",
  "The upward component is ~20\\sin30^\\circ=10~ N. Its moment arm is 3 m.",
  "The moment magnitude is ~3(10)=30~ N m.");
ask("Determine a line distance","A force ~(6,8)~ N acts at ~(5,2)~ m from O. Find the perpendicular distance from O to its line of action in metres.",
  b,start(8,1,1),"14/5","Divide the moment magnitude by the force magnitude.",
  "The moment is ~5(8)-2(6)=28~ N m. The force magnitude is ~\\sqrt{36+64}=10~ N.",
  "Therefore ~d=28/10=14/5~ m.");
ask("Find a missing component","A force ~(k,9)~ N acts at ~(2,3)~ m from O. Its line of action passes through O. Find k.",
  b,start(12,0,1),6,"Set the signed moment to zero.",
  "We need ~2(9)-3k=0~. This gives ~3k=18~.",
  "Hence ~k=6~. The force ~(6,9)~ is a multiple of the displacement ~(2,3)~, confirming the line passes through O.");

section("Separate turning from translation",undefined,11,[11,12,14,15],
  "A resultant force of zero does not by itself imply equilibrium of a rigid body. Two equal, opposite parallel forces with distinct lines of action form a couple. Their resultant is zero, but the magnitude of their combined moment is one force magnitude times the perpendicular distance between the two lines. The moment of a couple is the same about any pivot.",
  ["Two pushes on a panel","A horizontal panel has 8 N upwards at ~x=2~ m and 8 N downwards at ~x=5~ m. The resultant is zero. About the origin the moment is ~8(2)-8(5)=-24~ N m. About ~x=7~ m it is ~8(-5)-8(-2)=-24~ N m. About a general point ~x=p~ it is ~8(2-p)-8(5-p)=-24~ N m. The clockwise turning effect persists for every pivot."]);
ask("Check a proposed equilibrium","Two equal and opposite vertical forces act on different vertical lines on a rigid plate. No other forces act. What is true?",
  c,start(0,0,0),"Zero resultant but a nonzero moment","Consider a pivot anywhere on one of the lines.",
  "The vertical components cancel. About this pivot one force has zero moment and the other has a nonzero arm.",
  "The system has zero resultant but a nonzero moment. The plate is not in equilibrium.",["Zero resultant but a nonzero moment","Zero moment and zero resultant","A nonzero resultant and zero moment"]);
ask("Calculate a signed couple","A 10 N force acts upward at ~x=1~ m and another 10 N force acts downward at ~x=4.5~ m. Give the signed total moment about the origin in N m, anticlockwise positive.",
  c,start(3,1,0),-35,"Use the separation of the force lines.",
  "The separation is ~4.5-1=3.5~ m. The right force acts down, so the turn is clockwise.",
  "The signed moment is ~-10(3.5)=-35~ N m.");
ask("Shift the reference point","On a horizontal rod, 6 N acts down at ~x=2~ m and 6 N up at ~x=7~ m. Find the anticlockwise-positive moment in N m about ~x=10~ m.",
  c,start(6,0,1),30,"Both forces act to the left of the chosen point.",
  "The downward force contributes ~(-8)(-6)=48~ N m. The upward force contributes ~(-3)6=-18~ N m.",
  "The sum is ~30~ N m, also ~6(7-2)~.");
ask("Choose a cancelling separation","A couple gives a clockwise moment of 18 N m. Two opposite forces of magnitude 12 N are to cancel it. What perpendicular separation in metres is required?",
  c,start(9,1,1),"3/2","The new pair must turn anticlockwise.",
  "For separation d the magnitude is ~12d~. Require ~12d=18~.",
  "Thus ~d=18/12=3/2~ m, with the forces arranged for the opposite turn.");
ask("Detect an unequal pair","A 9 N upward force acts at ~x=0~ and a 6 N downward force at ~x=4~ m. Give the resultant vertical force in N, upward positive, and the signed moment about ~x=0~ in N m, anticlockwise positive.",
  c,start(14,1,0),[3,-24],"Compute a force sum and a moment sum separately.",
  "The vertical resultant is ~9-6=3~ N. The upward force has zero arm about the origin.",
  "The moment is ~4(-6)=-24~ N m. This unequal pair is not a couple.","ordered");

section("Choose a useful pivot",undefined,10,[16,17,19],
  "Draw all external forces. In a uniform gravitational field replace the weight of a rigid body by one downward force through its centre of mass. For a uniform straight beam this is its midpoint. Choose a pivot on the line of an unknown force to remove that force from one moment equation. Include it again when resolving the forces.",
  ["Find a missing support force","A light 8 m horizontal bar is supported at its ends A and B. A 16 N load acts 5 m from A. Take moments about A. The reaction there has no moment, so ~8R_B-16(5)=0~ and ~R_B=10~ N. Vertical balance gives ~R_A=16-10=6~ N. About B the check is ~-8(6)+3(16)=0~. Both reactions are positive, as required for supports below the bar."]);
ask("Count the external forces","A uniform beam rests horizontally on two smooth horizontal supports and carries one separate point load. With no other contacts, how many forces belong on a free-body diagram of the beam alone?",
  d,start(0,0,0),4,"Include the beam’s own weight.",
  "Each support exerts one upward normal reaction. The beam’s weight acts downward at its centre of mass.",
  "The load supplies another downward force, making four in total.");
ask("Place the distributed weight","A uniform beam of length 6 m weighs 50 N. It extends horizontally to the right of A. Find the magnitude of its weight moment about A in N m.",
  d,start(2,1,0),150,"Replace gravity by the resultant weight through the centre.",
  "The centre is 3 m from A by symmetry. The weight line is perpendicular to the beam.",
  "The magnitude is ~50(3)=150~ N m.");
ask("Eliminate both hinge components","A planar hinge at A exerts two unknown reaction components on a rod. Which point is the most direct choice for eliminating both from one moment equation?",
  d,start(6,0,1),"The hinge A","Identify where the two reaction lines intersect.",
  "Both reaction components act through A. About A each has zero perpendicular distance.",
  "Choosing A removes both reactions from the moment equation while leaving them in the force equations.",["The midpoint of the rod","The hinge A","Any point on the rod"]);
ask("Solve for the remote support","A light 6 m horizontal beam has end supports A and B. A 24 N load acts 2 m from A. Find the reaction at B in N.",
  d,start(8,1,1),8,"Take moments about A.",
  "The load turns clockwise with moment magnitude ~24(2)=48~ N m. The reaction at B turns anticlockwise.",
  "We need ~6R_B=48~, so ~R_B=8~ N.");
ask("Include two weights","A uniform 8 m horizontal beam weighs 40 N and carries a 24 N load 6 m from the left end. It rests on supports at its ends. Give the left and right reactions in N, in that order.",
  d,start(13,1,0),[26,38],"Take moments about the left end using both weights.",
  "The right reaction satisfies ~8R_B=40(4)+24(6)=304~, so ~R_B=38~ N.",
  "Vertical balance gives ~R_A=40+24-38=26~ N. Both reactions act upwards.","ordered");

section("Test both conditions",undefined,12,[21,22,24,26],
  "For a single rigid body acted on by coplanar forces, equilibrium requires zero horizontal and vertical resultant and zero total moment about one point. Together these are sufficient. If the resultant is zero, moving the pivot cannot alter the total moment. Check proposed reactions against the actual supports. A simple resting contact cannot supply a pull.",
  ["A pivot can conceal an error","Consider a light horizontal bar with forces 8 N upwards at ~x=0~, 16 N downwards at ~x=5~ and 10 N upwards at ~x=8~ m. About the origin the moment is ~-80+80=0~. But the vertical resultant is ~8-16+10=2~ N upwards. About ~x=8~ m the moment is ~-64+48=-16~ N m. Lowering the force at the origin to 6 N preserves the original moment and also makes the resultant zero."]);
ask("Specify a complete test","Which check is sufficient for equilibrium of a rigid body acted on by coplanar forces?",
  e,start(0,0,0),"Zero resultant force and zero moment about one point","Remember the two distinct ways balance can fail.",
  "A couple can have zero resultant yet turn a body. A single force can have zero moment about one chosen point.",
  "Requiring both a zero resultant and a zero moment about one point rules out both failures.",["Only a zero resultant force","Only zero moment about one point","Zero resultant force and zero moment about one point"]);
ask("Check a claimed pair of reactions","A light bar carries 12 N downward at ~x=3~ m and upward forces 7 N at ~x=0~ and 5 N at ~x=6~ m. Find the upward resultant in N and anticlockwise-positive moment about the origin in N m.",
  e,start(2,1,0),[0,-6],"Test both sums even if the forces appear balanced.",
  "The upward resultant is ~7+5-12=0~. The moment is ~5(6)-12(3)~.",
  "Thus the moment is ~-6~ N m. The bar has a clockwise turning effect.","ordered");
ask("Restore balance by moving the load","On a light 6 m horizontal bar upward end forces are 7 N at A and 5 N at B. At what distance in metres from A must a 12 N downward load be placed for equilibrium?",
  e,start(4,0,1),"5/2","The vertical forces already balance.",
  "Taking moments about A gives ~5(6)=12x~.",
  "Hence ~x=30/12=5/2~ m, which lies on the bar.");
ask("Supply the missing resultant","The known forces on a rigid body have total components ~(5,-12)~ N. Give the two components of the additional force required for force balance in the same axes.",
  e,start(7,1,1),[-5,12],"Negate the total vector.",
  "Horizontal balance needs another ~-5~ N and vertical balance another 12 N.",
  "The required force is ~(-5,12)~ N. Its line of action must also satisfy the moment condition.","ordered");
ask("Move the pivot with a nonzero force","A system of vertical forces has an upward resultant 4 N and an anticlockwise-positive moment of 15 N m about ~x=0~. Find its signed moment about ~x=3~ m in N m.",
  e,start(9,0,0),3,"Each signed horizontal arm decreases by 3 m.",
  "The new moment is ~\\sum(x_i-3)F_i=\\sum x_iF_i-3\\sum F_i~.",
  "Hence it is ~15-3(4)=3~ N m. The moment changes because the resultant is nonzero.");
ask("Diagnose a negative reaction","A beam rests on two supports below it without clamps. Equilibrium equations assuming both contacts give a reaction of ~-4~ N at one support, with upward positive. What follows?",
  e,start(12,1,0),"The assumed two-contact equilibrium is impossible","A support below can only push.",
  "The negative answer would require that support to pull downwards. No clamp supplies such a force.",
  "The assumed equilibrium is impossible. Reconsider contact before using a new model.",["The assumed two-contact equilibrium is impossible","The support pulls down by 4 N","Use the magnitude and keep both contacts"]);
ask("Balance around an interior pivot","A light horizontal bar is supported at O. A 15 N downward load acts 2 m to the left and another load acts 3 m to the right. Find the right load and the upward reaction at O in N, in that order, for equilibrium.",
  e,start(16,0,1),[10,25],"First balance turns and then forces.",
  "The left load gives 30 N m anticlockwise. Thus ~3W=30~ and ~W=10~ N.",
  "The support must carry ~15+10=25~ N. Its line passes through O, contributing no moment there.","ordered");

section("Check with a second reference point",undefined,7,[28,29,30],
  "Choose axes, signs and a pivot explicitly. Use the perpendicular arm for every force. After solving, check the resultant and take moments about another convenient point. A negative signed component may denote a real opposite direction, but a support with only one permitted direction needs a separate physical check.",
  ["Resolve a pull and verify a hinge","A light horizontal rod is hinged at A and extends 4 m to the right. A 20 N load acts 3 m from A. At the free end a cable pulls upwards and left with direction ratios 3 horizontal to 4 vertical. Moments about A give ~4(4T/5)=20(3)~, so ~T=75/4~ N. The cable components are ~(-45/4,15)~ N. The hinge supplies ~(45/4,5)~ N, giving a zero resultant. About the free end the moment check is ~-4(5)+1(20)=0~ N m."]);
ask("Exit · Give the signed turn","A downward force of 18 N acts 0.75 m right of a pivot. Taking anticlockwise as positive, find the moment in N m.",
  a,start(4,0,0),"-27/2","Establish the turn before multiplying.",
  "This force turns the body clockwise. The magnitude is ~18(3/4)=27/2~ N m.",
  "The signed moment is ~-27/2~ N m.");
ask("Exit · Resolve at an offset","A force ~(-4,6)~ N acts at ~(2,1)~ m from O. Find the signed moment in N m with x right, y up and anticlockwise positive.",
  b,start(8,1,1),16,"Count the turn of each component.",
  "The upward component gives ~2(6)=12~ N m and the leftward component above O gives ~-1(-4)=4~ N m.",
  "Together they give ~+16~ N m.");
ask("Exit · Test an entire bar","On a light 5 m horizontal bar, upward forces of 9 and 6 N act at the left and right ends. A 15 N load acts 2 m from the left. Give the upward resultant in N and the signed moment about the left end in N m.",
  e,start(13,0,0),[0,0],"Calculate the two sums independently.",
  "The upward resultant is ~9+6-15=0~ N. The total moment is ~5(6)-2(15)=0~ N m.",
  "Both conditions hold, so the bar is in equilibrium.","ordered");

export const fmMomentsDeck=assemble(advancedLessons.find(l=>l.id==="fmMoments")!,groups,cards,{model:a,seed:start(0,0,0)},{
  hook:"Can a pair of forces have zero resultant yet turn a rigid body about every possible pivot?",
  objective:"Choose a useful pivot, calculate signed moments and test both conditions for coplanar equilibrium.",
  success:"I can draw the external forces, distinguish an arm from a length and check my result about a second point.",
  codes:"9231 Further Mechanics · Equilibrium of a rigid body · 3.2",
  homework:"A uniform 6 m beam weighing 30 N rests horizontally on supports at its ends A and B. An extra 18 N load is placed 5 m from A. Draw all external forces and mark their lines of action. Find both reactions. Move the extra load 2 m towards A, find the new reactions and verify them by taking moments about B.",
  examples,notes:[
    ["Moment","Multiply the force by the perpendicular distance to its line."],
    ["Sign","Anticlockwise is positive throughout this lesson."],
    ["Couple","Equal opposite forces on distinct parallel lines have a net turning effect."],
    ["Pivot","A force through the pivot has no moment about it."],
    ["Equilibrium","Check both resultant force and total moment."]
  ]
});
