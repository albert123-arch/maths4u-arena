import {additionalLessons} from "./public-additional-lessons";
import type {AmVectorNotationModel} from "./public-am-vector-notation-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmVectorNotationModel>();
const step="amSignedSteps",trip="amReverseTrip",slide="amCarryArrow",match="amMatchRoute",rule="amRouteParameter";
const start=(...v:number[])=>[...v,0];

section("What does the arrow say?",undefined,9,[1,2,5],
  "An arrow describes a change of position. Its tail is the start. In print a vector can be bold, such as ~\\mathbf a~. By hand underline the letter, ~\\underline a~. For two named points write ~\\overrightarrow{AB}~ from A to B. Read a column from top to bottom, horizontal change first.",
  ["Move left and up","A drone flies 4 units west and 3 north. Its displacement is ~\\begin{pmatrix}-4\\\\3\\end{pmatrix}~. Write ~-4\\mathbf i+3\\mathbf j~ using unit steps ~\\mathbf i~ to the right and ~\\mathbf j~ up. The minus sign reverses the first step."]);
ask("Record a move across a map","On a grid with north upwards, a boat moves 3 squares east and 2 south. Enter the two components of its displacement, horizontal first.",step,start(3,-2,0),[3,-2],
  "East increases x. South decreases y.","The horizontal change is ~+3~. The vertical change is ~-2~.",
  "Write ~\\begin{pmatrix}3\\\\-2\\end{pmatrix}=3\\mathbf i-2\\mathbf j~. The signs belong to the components.","ordered");
ask("Distinguish a vector from a length","An arrow goes from P to Q. Which notation records the displacement including its direction?",step,start(-2,3,1),"~\\overrightarrow{PQ}~",
  "Read the start point first.","The distance ~|\\overrightarrow{PQ}|~ is a number. Reversing the letters reverses the displacement.",
  "The directed journey is ~\\overrightarrow{PQ}~.",["~\\overrightarrow{QP}~","~\\overrightarrow{PQ}~","~|\\overrightarrow{PQ}|~"]);
ask("Read a printed vector","In ~\\mathbf a=-5\\mathbf i+\\mathbf j~, how many units to the left and how many units up does the arrow travel? Give the two positive distances in order.",step,start(-5,1,0),[5,1],
  "A missing coefficient on a unit vector means 1.","The coefficient of ~\\mathbf i~ is −5, so the leftward distance is 5.",
  "The positive ~\\mathbf j~ contributes 1 upwards. The distances are 5 and 1.","ordered");
ask("Spot the missing component","Write the top and bottom entries of the column for ~-4\\mathbf j~.",step,start(0,-4,1),[0,-4],
  "The horizontal component is absent.","There is no movement parallel to the x-axis.",
  "The vertical change is −4, so the column is ~\\begin{pmatrix}0\\\\-4\\end{pmatrix}~.","ordered");
ask("Recognise the same instruction","Which descriptions mean ~\\begin{pmatrix}-2\\\\4\\end{pmatrix}~ on a map with north upwards? Select all that apply.",step,start(-2,4,0),"~4\\mathbf j-2\\mathbf i~|Two west and four north",
  "Find the coefficient of each unit vector even if the terms change places.","A horizontal change of −2 is two west. A vertical change of 4 is four north.",
  "Both ~-2\\mathbf i+4\\mathbf j~ and ~4\\mathbf j-2\\mathbf i~ give these entries.",
  ["~4\\mathbf j-2\\mathbf i~","Two east and four south","Two west and four north","~4\\mathbf i-2\\mathbf j~"]);

section("Choose the direction before subtracting",undefined,11,[6,7,9,10],
  "For a journey from ~A(a,b)~ to ~B(c,d)~, subtract the start from the finish on each axis. Check by adding your changes back to A. Reverse the arrow in the model to compare both signs.",
  ["Cross both axes","Take ~A(-3,4)~ and ~B(2,-1)~. The changes are ~2-(-3)=5~ and ~-1-4=-5~. Hence ~\\overrightarrow{AB}=5\\mathbf i-5\\mathbf j~. For the return use ~\\overrightarrow{BA}=-5\\mathbf i+5\\mathbf j~."]);
ask("Cross the vertical axis","A cable runs from ~A(-4,1)~ to ~B(2,3)~. Enter the components of ~\\overrightarrow{AB}~ in order.",trip,start(-4,1,2,3,0,0),[6,2],
  "Subtract the negative starting x-value.","The horizontal change is ~2-(-4)=6~.",
  "The vertical change is ~3-1=2~. The displacement is ~6\\mathbf i+2\\mathbf j~.","ordered");
ask("Return to the starting gate","Given ~A(4,-3)~ and ~B(1,2)~, enter the coefficients of ~\\mathbf i~ and ~\\mathbf j~ in ~\\overrightarrow{BA}~.",trip,start(4,-3,1,2,1,1),[3,-5],
  "BThe start A is B.","Along x, the change is ~4-1=3~. Along y, it is ~-3-2=-5~.",
  "This gives ~3\\mathbf i-5\\mathbf j~. Adding it at B returns the arrow to A.","ordered");
ask("Read a level journey","A lift platform slides from ~(-1,-2)~ to ~(-5,-2)~. Which vector represents this change?",trip,start(-1,-2,-5,-2,0,0),"~-4\\mathbf i~",
  "Compare the two heights.","Both heights are −2. Their difference is zero.",
  "The horizontal change is ~-5-(-1)=-4~, so the vector is ~-4\\mathbf i~.",["~-4\\mathbf i-2\\mathbf j~","~4\\mathbf i~","~-4\\mathbf i~"]);
ask("Separate position and displacement","A robot leaves ~S(3,-2)~ and returns to S after moving 12 metres. Give the two entries of its final displacement column.",trip,start(3,-2,3,-2,0,0),[0,0],
  "Compare the final and initial positions.","The changes are ~3-3=0~ and ~-2-(-2)=0~.",
  "The total distance is 12 metres, but the displacement is the zero vector ~\\begin{pmatrix}0\\\\0\\end{pmatrix}~.","ordered");
ask("Locate a sign error","Mia writes ~\\overrightarrow{PQ}=\\begin{pmatrix}-6\\\\-3\\end{pmatrix}~ for ~P(2,-4)~ and ~Q(-4,-1)~. Which part needs correcting?",trip,start(2,-4,-4,-1,0,1),"Only the bottom entry",
  "Calculate the change in height on a number line.","The top entry is ~-4-2=-6~. The bottom one should be ~-1-(-4)=3~.",
  "Only the vertical entry is wrong. The journey ends above its start.",
  ["Both entries","Only the bottom entry","Only the top entry"]);

section("Recover a missing point",undefined,10,[11,13,15],
  "Given the tail and the vector, add the components to locate the head. Given the head, take the reverse journey to find the tail. Slide an arrow to test whether moving both points changes the vector.",
  ["Find the launch point","A probe lands at ~(3,-2)~ after ~5\\mathbf i-4\\mathbf j~. Its launch point is ~(3-5,-2-(-4))=(-2,2)~. Adding the original vector gives the landing point again."]);
ask("Place the head","The tail is at ~(-2,2)~. Draw ~3\\mathbf i-\\mathbf j~ from it. Give the head coordinates in order.",slide,start(-2,2,3,-1,0),[1,1],
  "Add the components to the start.","The new x-coordinate is ~-2+3=1~.",
  "The new y-coordinate is ~2-1=1~, so the head is at ~(1,1)~.","ordered");
ask("Reconstruct the tail","An arrow ~\\begin{pmatrix}-2\\\\3\\end{pmatrix}~ ends at ~(-1,1)~. What are the coordinates of its tail?",slide,start(1,-2,-2,3,1),[1,-2],
  "Subtract the displacement from the finish.","Undo the horizontal change first. This gives ~-1-(-2)=1~.",
  "Undo the rise of 3 to obtain ~1-3=-2~. The tail is ~(1,-2)~.","ordered");
ask("Recover two missing labels","Points ~A(-1,k)~ and ~B(h,2)~ satisfy ~\\overrightarrow{AB}=2\\mathbf i+3\\mathbf j~. Find h and k in order.",slide,start(-1,-1,2,3,0),[1,-1],
  "Match equal components.","From ~h-(-1)=2~ we get ~h=1~.",
  "From ~2-k=3~ we get ~k=-1~. Check the arrow from ~(-1,-1)~ to ~(1,2)~.","ordered");
ask("Slide a window","An arrow goes from ~(0,-1)~ to ~(-3,1)~. Both points move 2 right and 1 up. Give the new displacement components in order.",slide,start(2,0,-3,2,1),[-3,2],
  "Use both translated coordinates.","The new tail is ~(2,0)~ and the new head is ~(-1,2)~.",
  "The changes are ~-1-2=-3~ and ~2-0=2~. Translation preserves the displacement.","ordered");
ask("Identify the original point","An arrow from A to B has vector ~\\mathbf i-3\\mathbf j~. Its midpoint is ~(3/2,-1/2)~. Give the coordinates of A.",slide,start(1,1,1,-3,0),[1,1],
  "Travel backwards by half the displacement from the midpoint.","Half the displacement is ~\\begin{pmatrix}1/2\\\\-3/2\\end{pmatrix}~.",
  "Subtracting gives ~(3/2-1/2,-1/2+3/2)=(1,1)~. The other endpoint is ~(2,-2)~.","ordered");

section("Equal arrows in different places",undefined,10,[16,18,19,20],
  "Two displacements are equal precisely when their horizontal changes agree and their vertical changes agree. Equal lengths alone are insufficient. Use the dashed arrow to match the solid one without moving its tail.",
  ["Same size, different directions","From ~(-1,1)~ to ~(2,3)~ the displacement is ~3\\mathbf i+2\\mathbf j~. From the origin to ~(2,3)~ it is ~2\\mathbf i+3\\mathbf j~. Both have length ~\\sqrt{13}~, yet their first components differ."]);
ask("Copy a journey","A solid arrow runs from ~(-1,1)~ to ~(3,-2)~. A dashed arrow starts at the origin. Where must it end to have the same vector?",match,start(4,-3,4,3,1),[4,-3],
  "The two arrows need the same changes.","The solid arrow moves ~3-(-1)=4~ across and ~-2-1=-3~ vertically.",
  "From the origin those changes end at ~(4,-3)~.","ordered");
ask("Choose a shifted copy","Which journey has the same displacement as moving 2 left and 4 up?",match,start(-2,4,2,4,0),"~(5,-3)~ to ~(3,1)~",
  "A matching journey must have components −2 and 4.","From ~(5,-3)~ to ~(3,1)~ the changes are ~3-5=-2~ and ~1-(-3)=4~.",
  "The reverse trip changes both signs. The journey ending at ~(3,-1)~ from ~(5,3)~ goes down.",
  ["~(5,-3)~ to ~(3,1)~","~(3,1)~ to ~(5,-3)~","~(5,3)~ to ~(3,-1)~"]);
ask("Match two symbolic columns","The vectors ~u\\mathbf i+(v+1)\\mathbf j~ and ~3\\mathbf j-4\\mathbf i~ are equal. Find u and v in order.",match,start(-4,3,-4,2,1),[-4,2],
  "Read the letters attached to each coefficient.","Matching ~\\mathbf i~ gives ~u=-4~.",
  "Matching ~\\mathbf j~ gives ~v+1=3~, so ~v=2~.","ordered");
ask("Compare two flags","One flag moves by ~3\\mathbf i+4\\mathbf j~ and another by ~3\\mathbf i-4\\mathbf j~. Select all correct comparisons.",match,start(3,4,3,-4,1),"Equal lengths|Equal horizontal changes",
  "Compare the components, then compare the squares of the lengths.","The horizontal changes both equal 3. The vertical changes are 4 and −4.",
  "Both lengths are ~\\sqrt{9+16}=5~. The vectors differ and are not opposites because the horizontal changes agree.",
  ["Equal lengths","Opposite displacements","Equal horizontal changes","Equal vectors"]);
ask("Carry the route across a map","Given ~A(-1,1)~, ~B(2,-3)~ and ~C(6,-2)~, find D so that ~\\overrightarrow{DC}=\\overrightarrow{AB}~. Enter its coordinates.",match,start(3,-4,-3,4,0),[3,2],
  "D is the tail of the second arrow.","The change from A to B is ~3\\mathbf i-4\\mathbf j~.",
  "Subtract that change from C. This gives ~D(6-3,-2+4)=(3,2)~.","ordered");

section("One parameter, two conditions",undefined,12,[21,22,24,27],
  "For a moving point, form both component expressions in the same parameter. A match in one coordinate gives a candidate. Substitute into the other component to verify or reject it.",
  ["A target beyond the path","A starts at ~(-2,1)~ and B is ~(t,2-t)~. The vector ~\\overrightarrow{AB}~ has entries ~t+2~ and ~1-t~. A target with entries 4 and 0 needs ~t=2~ from the first entry, but the second is then −1. The target is impossible."]);
ask("Read the moving arrow","The start is ~A(-2,1)~ and the finish is ~B(t,2-t)~. Give the components of ~\\overrightarrow{AB}~ when ~t=3~.",rule,start(3,5,-2),[5,-2],
  "Locate the finish first.","Substitution gives ~B(3,-1)~.",
  "The changes are ~3-(-2)=5~ and ~-1-1=-2~.","ordered");
ask("Lock both components","With ~A(-2,1)~ and ~B(t,2-t)~, find t for ~\\overrightarrow{AB}=-\\mathbf i+4\\mathbf j~.",rule,start(0,-1,4),-3,
  "Solve the horizontal equation and test the vertical one.","The horizontal change is ~t+2=-1~, giving ~t=-3~.",
  "The vertical change is ~1-(-3)=4~. The same value works twice.");
ask("Reject a false match","For ~A(-2,1)~ and ~B(t,2-t)~, can ~\\overrightarrow{AB}=\\mathbf i+\\mathbf j~?",rule,start(-1,1,1),"No real t works.",
  "The two equations must agree.","The horizontal equation ~t+2=1~ needs ~t=-1~.",
  "The vertical equation ~1-t=1~ needs ~t=0~. These cannot hold together.",
  ["Yes, at ~t=-1~.","Yes, at ~t=0~.","No real t works."]);
ask("Find the invariant","For ~A(-2,1)~ and ~B(t,2-t)~, what is the sum of the components of ~\\overrightarrow{AB}~ for every real t?",rule,start(2,4,-1),3,
  "Add the expressions before assigning any value to t.","The two changes are ~t+2~ and ~1-t~.",
  "Their sum is ~t+2+1-t=3~. The parameter cancels.");
ask("Find every reachable target","The arrow from ~(-2,1)~ to ~(t,2-t)~ has real t. Select all possible displacements.",rule,start(1,3,0),"~3\\mathbf i~|~4\\mathbf j-\\mathbf i~|~\\mathbf i+2\\mathbf j~",
  "A target must have component sum 3. Confirm that you can choose t for each pair.","The components are ~t+2~ and ~1-t~. The first entry fixes t.",
  "The values ~t=1,-3,-1~ give the three valid choices. The vector ~3\\mathbf i-\\mathbf j~ has sum 2.",
  ["~3\\mathbf i~","~4\\mathbf j-\\mathbf i~","~3\\mathbf i-\\mathbf j~","~\\mathbf i+2\\mathbf j~"]);
ask("Reach a diagonal","The arrow from ~(-2,1)~ to ~(t,2-t)~ has equal horizontal and vertical changes. Find t.",rule,start(0,1,2),"-1/2",
  "Equal changes do not require equal endpoint coordinates.","Set ~t+2=1-t~. Then ~2t=-1~.",
  "Hence ~t=-1/2~ and both changes are ~3/2~. The scale uses integer trials, so this setting lies between ticks.");
ask("Reverse the moving route","A moving point ~B(t,2-t)~ sends an arrow to ~A(-2,1)~. Given ~\\overrightarrow{BA}=-5\\mathbf i+k\\mathbf j~, find t and k in order.",rule,start(1,5,-2),[3,2],
  "The solid arrow in the model shows AB. Reverse it to obtain BA.","The horizontal equation is ~-2-t=-5~, so ~t=3~.",
  "The vertical change is ~1-(2-t)=t-1=2~. Thus ~k=2~.","ordered");

section("Exit check",undefined,8,[28,29,30],
  "Read the direction, write the horizontal change first and test both components. Use the model after you have made a prediction.",
  ["Check the reverse","If ~\\overrightarrow{RS}=2\\mathbf j-3\\mathbf i~, reversing the journey gives ~\\overrightarrow{SR}=3\\mathbf i-2\\mathbf j~. The two changes cancel on a return trip."]);
ask("Exit · return vector","A route starts at ~U(-2,-3)~ and ends at ~V(3,-5)~. Give the components of ~\\overrightarrow{VU}~.",trip,start(-2,-3,3,-5,1,0),[-5,2],
  "VU starts at V.","Compute ~-2-3=-5~ and ~-3-(-5)=2~.",
  "The return is ~-5\\mathbf i+2\\mathbf j~.","ordered");
ask("Exit · find the start","The endpoint of a translation by ~-3\\mathbf i-2\\mathbf j~ is ~(-1,-3)~. Give the starting coordinates.",slide,start(2,-1,-3,-2,0),[2,-1],
  "Use the opposite displacement.","Undo the changes to get ~-1+3=2~ and ~-3+2=-1~.",
  "The point ~(2,-1)~ moves to the required endpoint.","ordered");
ask("Exit · test a claim","For ~A(-2,1)~ and ~B(t,2-t)~, a pupil claims that ~\\overrightarrow{AB}=4\\mathbf i-2\\mathbf j~ at ~t=2~. Which conclusion is correct?",rule,start(2,4,-2),"No value of t reaches the target.",
  "Test t = 2 and check if any alternative is possible.","The first equation ~t+2=4~ forces ~t=2~. At this value the second change is ~1-2=-1~.",
  "The target needs −2. Since the horizontal component already fixes t, there is no solution.",
  ["The claim is correct.","Only ~t=3~ works.","No value of t reaches the target."]);

export const amVectorNotationDeck=assemble(additionalLessons[81],groups,cards,{model:step,seed:start(-4,3,0)},{
  hook:"Two arrows end at the same point. Can they have different displacements? Move a tail and decide what each symbol must describe.",
  objective:"Connect directed line segments, columns and Cartesian components. Recover missing positions and test a moving arrow against a target.",
  success:"I can read the order of the letters, translate a vector and justify equality using both signed components.",
  codes:"0606 · 13.1 · Vector notation",
  homework:"A route goes from ~P(-3,2)~ to ~Q(4,1)~. Write both directed vectors as columns and in unit vectors. Copy the outward route from ~(1,-6)~ and give its endpoint. For ~R(t,2-t)~ decide whether ~\\overrightarrow{PR}~ can equal ~5\\mathbf i-2\\mathbf j~.",
  examples,notes:[
    ["Notation","Use bold or underlined letters for vectors. The arrow in ~\\overrightarrow{AB}~ specifies the order."],
    ["Components","Place the coefficient of ~\\mathbf i~ above the coefficient of ~\\mathbf j~."],
    ["Displacement","Subtract the start coordinates from the finish coordinates."],
    ["Equal vectors","A translation changes positions but preserves both components."],
    ["Check","Use one parameter value for both equations."]
  ]
});
