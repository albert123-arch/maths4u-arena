import {additionalLessons} from "./public-additional-lessons";
import type {AmVelocityCompositionModel} from "./public-am-velocity-composition-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmVelocityCompositionModel>();
const flow="amGroundArrow",steer="amUndoDrift",aim="amStraightAcross",bank="amRiverClock",meet="amCompareTracks";
const start=(...v:number[])=>[...v,0];

section("Add velocities in the right order",undefined,10,[1,3,4,5],
  "A boat moves relative to the water. The water moves relative to the bank. Add the two velocities to get the velocity relative to the bank. In all experiments ~\\mathbf i~ points east and ~\\mathbf j~ points north. Use kilometres and hours unless stated otherwise.",
  ["Read the dashed arrow","A boat moves at ~2\\mathbf i+5\\mathbf j~ km/h through the water and the water moves at ~-3\\mathbf i-\\mathbf j~ km/h. The bank observer sees ~-\\mathbf i+4\\mathbf j~ km/h. The speed is ~\\sqrt{17}~ km/h."]);
ask("Watch from the bank","A launch moves at ~3\\mathbf i+4\\mathbf j~ km/h through water flowing at ~-2\\mathbf i+\\mathbf j~ km/h. Give the east and north components seen from the bank.",flow,start(3,4,-2,1,0),[1,5],
  "Add matching components of the two velocities.","The horizontal component is ~3-2=1~ and the vertical component is ~4+1=5~.",
  "The ground velocity is ~\\mathbf i+5\\mathbf j~ km/h.","ordered");
ask("Oppose the current","A swimmer moves west at 2 km/h relative to the water. The current moves east at 3 km/h. What velocity does an observer on the bank see?",flow,start(-2,0,3,0,0),"1 km/h east",
  "Use positive values towards the east.","The signed sum is ~-2+3=1~.",
  "The swimmer drifts east at 1 km/h.",["5 km/h west","1 km/h east","1 km/h west"]);
ask("Find the ground speed","A boat points north at 4 km/h in still water. A current moves it east at 3 km/h. Give its speed over the ground in km/h.",flow,start(0,4,3,0,0),5,
  "The two given velocities are perpendicular.","The resultant has components 3 and 4 km/h.",
  "Its magnitude is ~\\sqrt{3^2+4^2}=5~ km/h.");
ask("Find the actual course","A boat heads due north at 3 km/h through water flowing west at 4 km/h. Give the ground bearing to the nearest degree.",flow,start(0,3,-4,0,1),"307",
  "The actual course is west of north.","The velocity is ~-4\\mathbf i+3\\mathbf j~ km/h. The angle from north is ~\\tan^{-1}(4/3)\\approx53.13^\\circ~.",
  "The clockwise bearing is ~360^\\circ-53.13^\\circ\\approx307^\\circ~.","bearing");
ask("Cancel the whole velocity","A boat maintains ~-3\\mathbf i+2\\mathbf j~ km/h through the water while the current is ~3\\mathbf i-2\\mathbf j~ km/h. Select all true statements.",flow,start(-3,2,3,-2,0),"The boat stays over the same point.|There is no ground bearing.",
  "Find the velocity in the ground frame.","Both components sum to zero. The boat continues to move relative to the water.",
  "Its position relative to the ground is fixed, so the ground velocity has no direction.",
  ["The boat stays over the same point.","The speed through the water is zero.","There is no ground bearing.","The ground bearing is north."]);

section("Recover the missing velocity",undefined,9,[6,8,10],
  "Use ~\\mathbf g=\\mathbf u+\\mathbf c~ for ground velocity g, velocity through water u and current c. If the track is given, subtract whichever contribution you know. Add the two contributions again to verify both signs.",
  ["Aim west of north","A pilot boat needs a ground velocity ~6\\mathbf j~ km/h. With current ~2\\mathbf i+\\mathbf j~ km/h, steer at ~-2\\mathbf i+5\\mathbf j~ km/h through the water. Adding back the flow gives ~6\\mathbf j~."]);
ask("Deduce the current","A boat has velocity ~\\mathbf i+2\\mathbf j~ km/h through water. The ground velocity is ~4\\mathbf i+\\mathbf j~ km/h. Enter the two current components.",steer,start(4,1,0,0,0),[3,-1],
  "Subtract the velocity through the water from the ground velocity.","The first component is ~4-1=3~.",
  "The second is ~1-2=-1~. The current is ~3\\mathbf i-\\mathbf j~ km/h.","ordered");
ask("Correct for a tail current","A boat must travel at 5 km/h due east over the ground. The water already moves east at 2 km/h. Find the required speed through the water in km/h.",steer,start(5,0,2,0,0),3,
  "The flow helps in the desired direction.","The boat supplies ~5-2~ km/h towards the east.",
  "The through-water speed is 3 km/h.");
ask("Hold a diagonal course","The required ground velocity is ~-3\\mathbf i+4\\mathbf j~ km/h. The current is ~\\mathbf i-2\\mathbf j~ km/h. Give the required through-water components in order.",steer,start(-3,4,1,-2,1),[-4,6],
  "Subtract the entire current vector.","The result is ~(-3-1)\\mathbf i+(4-(-2))\\mathbf j~.",
  "The boat must supply −4 and 6 km/h. Adding back the flow recovers the target.","ordered");
ask("Transfer the idea to air travel","A drone needs ground velocity ~3\\mathbf i+4\\mathbf j~ km/h in a wind blowing east at 3 km/h. Which way should it point?",steer,start(3,4,3,0,0),"North",
  "The motion through air is the ground motion minus the wind.","The wind supplies all 3 km/h of the east component.",
  "The drone must supply ~4\\mathbf j~ km/h, which is due north.",["East","North","North-east"]);
ask("Restore the hidden speed","A craft maintains a ground velocity ~4\\mathbf j~ km/h against a current ~-3\\mathbf i~ km/h. Find the required speed through the water in km/h.",steer,start(0,4,-3,0,0),5,
  "First find the missing vector.","The required vector is ~3\\mathbf i+4\\mathbf j~ km/h.",
  "Its length is ~\\sqrt{9+16}=5~ km/h.");

section("Land directly opposite",undefined,12,[11,12,14,16],
  "To travel due north in an eastward current, use an equal westward component. For boat speed v and current speed c, the northward speed is ~\\sqrt{v^2-c^2}~ provided ~v>c~. Equality leaves no speed for the crossing.",
  ["Choose a heading","A boat of speed 13 km/h faces an eastward current of 5 km/h. Use west component 5 and north component ~\\sqrt{169-25}=12~ km/h. Aim ~\\tan^{-1}(5/12)\\approx22.62^\\circ~ west of north for a ground bearing of ~000^\\circ~."]);
ask("Reserve speed for the crossing","A boat travels at 5 km/h through water flowing east at 3 km/h. If it lands directly north of the start, what is its northward speed in km/h?",aim,start(5,3,1),4,
  "The boat supplies a 3 km/h westward component.","With northward component y, ~3^2+y^2=5^2~.",
  "Take the positive solution ~y=4~ km/h.");
ask("Choose the steering bearing","A boat of speed 5 km/h must travel due north over the ground. The current is 4 km/h east. Give the bearing of the bow to the nearest degree.",aim,start(5,4,1),"307",
  "The bow must point into the current.","The boat components are −4 and ~\\sqrt{25-16}=3~ km/h. The angle west of north is ~\\tan^{-1}(4/3)~.",
  "Subtract from 360 to obtain ~307^\\circ~ to the nearest degree. The ground bearing is ~000^\\circ~.","bearing");
ask("When the flow reverses","A boat of speed 10 km/h crosses directly north in a westward current of 6 km/h. Enter its east and north components relative to the water.",aim,start(10,-6,1),[6,8],
  "A westward current needs an eastward correction.","The first component is 6 km/h. The second is positive and has square ~100-36=64~.",
  "The boat velocity components are 6 and 8 km/h.","ordered");
ask("Test the limiting speed","A current flows east at exactly the boat speed of 6 km/h. What happens if the boat uses its full speed to cancel the current?",aim,start(6,6,1),"It has no speed left to cross.",
  "Find the remaining component after cancellation.","The westward component uses all 6 km/h. The northward component is ~\\sqrt{36-36}=0~.",
  "The boat is stationary relative to the bank. It cannot reach the other bank in this way.",
  ["It crosses north at 6 km/h.","It has no speed left to cross.","It crosses towards the north-east."]);
ask("A stronger current","A boat can move at 7 km/h relative to water flowing at 9 km/h east. What is the smallest possible east component of the ground velocity in km/h?",aim,start(7,9,1),2,
  "Point the boat fully west to oppose as much flow as possible.","The boat can supply at most 7 km/h west.",
  "The remaining east component is ~9-7=2~ km/h. With this heading there is no crossing component.");
ask("Find the required boat speed","A current is 5 km/h west. A boat must maintain 12 km/h due north over the ground. Find the required speed in still water in km/h.",aim,start(13,-5,1),13,
  "Treat the two required components as perpendicular.","The boat must provide 5 east and 12 north in km/h.",
  "Its speed is ~\\sqrt{25+144}=13~ km/h.");

section("Time across and drift along the bank",undefined,10,[17,19,21],
  "For parallel east–west banks, only the north component carries a boat across. Divide the river width by this component to get the crossing time. Multiply the east component by the same time to find the signed drift.",
  ["A sideways landing","A boat travels north at 6 km/h through water flowing 2 km/h west. A river of width 3 km takes ~3/6=1/2~ hour to cross. The boat lands 1 km west of the point directly opposite."]);
ask("Track the first arrival","A river is 4 km wide. A boat moves north at 8 km/h through a current of 3 km/h east. Enter the crossing time in minutes then the eastward drift in kilometres.",bank,start(8,3,4,1),[30,"3/2"],
  "Calculate the time in hours first.","Crossing takes ~4/8=1/2~ hour, or 30 minutes.",
  "The drift is ~3\\times1/2=1.5~ km east.","ordered");
ask("Allow a negative drift","A launch travels north at 4 km/h in a westward flow of 2 km/h. The opposite bank is 6 km north. Find the signed east displacement on arrival in kilometres.",bank,start(4,-2,6,4),-3,
  "Use a negative east component.","The crossing time is ~6/4=1.5~ hours.",
  "The east displacement is ~-2(1.5)=-3~ km, meaning 3 km west.");
ask("Measure the unknown flow","A boat moves due north at 5 km/h relative to the water. After crossing 2 km, it lands 1.2 km east of the opposite point. Find the east current speed in km/h.",bank,start(5,3,2,2),3,
  "Find the first arrival time even if it falls between clock ticks.","The crossing takes ~2/5=0.4~ hours.",
  "The current speed is ~1.2/0.4=3~ km/h.");
ask("Compare two crossings","A boat always points north and has constant speed through the water. A purely eastward current doubles. What happens on crossing the same river?",bank,start(5,2,4,3),"Time unchanged and drift doubled",
  "Separate the two components.","The north velocity and width stay fixed. Their ratio gives the same crossing time.",
  "The current acts for the same duration, so doubling its speed doubles the drift.",
  ["Time halved and drift unchanged","Time unchanged and drift doubled","Time doubled and drift doubled"]);
ask("Choose between two steering strategies","A boat of speed 5 km/h crosses a 4 km river flowing east at 3 km/h. How many minutes longer is the crossing if the boat cancels the drift instead of pointing north?",bank,start(5,3,4,3),12,
  "Compare northward speeds for the two choices.","Pointing north takes ~4/5~ hour. Cancelling the drift leaves ~\\sqrt{25-9}=4~ km/h north and takes 1 hour.",
  "The difference is ~1/5~ hour or 12 minutes.");

section("Compare two moving positions",undefined,11,[22,23,24,27],
  "For constant velocity, position equals initial position plus time multiplied by velocity. Write both positions using the same elapsed time. A meeting needs matching coordinates at one permitted time. A crossing of paths does not guarantee this.",
  ["Test a meeting","At time t hours, A is at ~(1+2t,3-t)~ km and B is at ~(7-t,1)~ km. Equating x gives ~3t=6~. At ~t=2~ both heights equal 1, so they meet at ~(5,1)~ km."]);
ask("Use one clock","At time t hours the positions are ~(-2+2t,1)~ and ~(2,-3+2t)~ km. After how many hours do they meet?",meet,start(1,0),2,
  "Equate the horizontal coordinates, then verify the heights.","Solve ~-2+2t=2~ to get ~t=2~.",
  "At two hours ~-3+2t=1~. They meet at ~(2,1)~.");
ask("Same point at different times","At time t hours, A is at ~(-2+2t,1)~ and B at ~(2,-3+t)~ km. Which statement is true?",meet,start(2,4),"Their tracks cross but they never meet.",
  "Calculate when each reaches the point (2, 1).","A reaches that point when ~t=2~. B reaches it when ~t=4~.",
  "They pass the only crossing at different times.",
  ["They meet after 2 hours.","Their tracks cross but they never meet.","They meet after 4 hours."]);
ask("Find the meeting coordinates","The positions after t hours are ~(t,2t)~ and ~(6-t,3+t)~ km. Give the coordinates in kilometres where they meet.",meet,start(3,1),[3,6],
  "Use the x-equation to fix the time.","The equation ~t=6-t~ gives ~t=3~. At this time both vertical coordinates are 6.",
  "The common position is ~(3,6)~ km.","ordered");
ask("Compare equal velocities","A starts at ~(0,0)~ km and B at ~(3,0)~ km. Both velocities are ~\\mathbf i~ km/h. How far apart are they after 7 hours, in kilometres?",meet,start(4,6),3,
  "Subtract their positions at the same time.","The two positions are ~(t,0)~ and ~(3+t,0)~.",
  "The difference remains ~3\\mathbf i~ km. Their separation is always 3 km.");
ask("Discard an earlier meeting","For ~t\\geq0~ one marker follows ~(1+2t,1-t)~ and another stays at ~(-1,2)~. Do they meet during observation?",meet,start(5,0),"No, the common time is negative.",
  "Find the algebraic time and check its sign.","Equating the x-coordinates gives ~t=-1~. The y-coordinate would then equal 2.",
  "The crossing is before observation begins. It is outside the allowed interval.",
  ["Yes, at the start.","Yes, at ~t=1~.","No, the common time is negative."]);
ask("Check a half-hour meeting","The positions after t hours are ~(-1+2t,3-t)~ and ~(2,t)~ km. Find the time in hours then the common north coordinate in kilometres.",meet,start(6,1),["3/2","3/2"],
  "Both coordinate equations must give the same time.","The first gives ~-1+2t=2~, so ~t=3/2~. The second gives ~3-t=t~, confirming it.",
  "The common north coordinate is ~3/2~ km.","ordered");

section("Exit check",undefined,8,[28,29,30],
  "Identify the reference frame, combine the velocities and use the component that controls arrival. For two travellers check the same time on both paths.",
  ["Check the flow by substitution","A ground velocity ~2\\mathbf i+3\\mathbf j~ km/h and a through-water velocity ~-\\mathbf i+4\\mathbf j~ km/h imply current ~3\\mathbf i-\\mathbf j~ km/h. Adding back gives the stated ground velocity."]);
ask("Exit · choose the engine setting","A boat needs ground velocity ~5\\mathbf i-2\\mathbf j~ km/h in current ~2\\mathbf i+\\mathbf j~ km/h. Enter the two through-water components in km/h.",steer,start(5,-2,2,1,0),[3,-3],
  "Subtract the current from the target.","The changes required are ~5-2=3~ and ~-2-1=-3~.",
  "The through-water velocity is ~3\\mathbf i-3\\mathbf j~ km/h.","ordered");
ask("Exit · remove sideways motion","A boat of speed 10 km/h steers to land directly north in a current of 8 km/h east. The width is 3 km. Give the crossing time in minutes.",aim,start(10,8,1),30,
  "Calculate the remaining northward component.","After cancelling drift the northward speed is ~\\sqrt{100-64}=6~ km/h.",
  "The crossing takes ~3/6=1/2~ hour, or 30 minutes.");
ask("Exit · check the start time","Two markers start at the origin and move at ~2\\mathbf i~ and ~2\\mathbf j~ km/h. For ~t\\geq0~, when do they occupy the same position?",meet,start(7,2),"Only at the start",
  "Test the boundary value as well as later times.","The positions are ~(2t,0)~ and ~(0,2t)~. Both coordinates can agree only if ~2t=0~.",
  "They coincide at ~t=0~ and separate immediately.",
  ["Never","Only at the start","At every whole hour"]);

export const amVelocityCompositionDeck=assemble(additionalLessons[87],groups,cards,{model:aim,seed:start(5,3,0)},{
  hook:"Pointing straight across a river and arriving directly opposite sound similar. Which journey takes less time when the water flows sideways?",
  objective:"Compose velocities, correct for drift, calculate crossing times and distinguish a crossing of tracks from a meeting.",
  success:"I can justify my choice of velocity components, check whether a crossing is possible and test two positions at a common time.",
  codes:"0606 · 13.4 · Composing velocities",
  homework:"A boat of speed 13 km/h crosses a 6 km river flowing east at 5 km/h. Find its drift if it points north. Find the time to land directly opposite with corrected steering. Test whether ~(2+t,4-t)~ and ~(8-2t,2)~ ever coincide for ~t\\geq0~.",
  examples,notes:[
    ["Frames","Ground velocity is the sum of velocity through the medium and velocity of the medium."],
    ["Steering","Subtract the flow to recover the velocity relative to the water."],
    ["Crossing","Use the perpendicular component in the time calculation."],
    ["Drift","Multiply the sideways component by the same crossing time."],
    ["Meeting","Both coordinates must agree at one permitted time."]
  ]
});
