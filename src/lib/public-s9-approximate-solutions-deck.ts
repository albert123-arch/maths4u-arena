import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s9-linear-systems";

const lens="s9LineLens",view=(m:number,c:number,n:number,d:number,z=0)=>[m,c,n,d,z,0,0,0];
const a=view(3,-2,-2,7),b=view(-3,-2,4,1),c=view(5,-6,-1,2),d=view(2,-3,-5,1),e=view(-4,3,5,8);
section("Estimate before refining",reader,21,[1,2,3,4,5],
  "Read x then y independently from the intersection. Choose a suitable scale. Keep extra figures while checking and round each coordinate just once. When the graph is ambiguous, equate the two expressions for y.",
  ["Zoom from units to tenths","For y = 4x − 1 and y = 5 − 3x, the graph suggests (0.9, 2.4). In fact 7x = 6, so x = 6/7 and y = 17/7. Substituting the rounded x into the first rule gives 2.6. Early rounding can move the other coordinate."]);
ask("Locate a third","Graph y = 2x + 1 and y = 6 − x. Read the intersection to one decimal place in x, y order.",lens,view(2,1,-1,6),["1.7","4.3"],
  "Switch from units to tenths. Trace the actual crossing in each direction.","At equality 3x = 5, giving x = 5/3. Then y = 13/3.","The coordinates round separately to (1.7, 4.3).","precision");
ask("Read an exact tenth","Estimate where y = 3x − 2 and y = 7 − 2x meet. Give both coordinates to one decimal place.",lens,a,["1.8","3.4"],
  "Use the tenths grid to refine the first square.","The two values agree when 5x = 9. Hence x = 1.8.","The outputs are both 3.4, so this reading is exact.","precision");
ask("Test a nearby mark","A marker at (1.8, 3.5) is used for y = 3x − 2 and y = 7 − 2x. How far above each line is it?",lens,[3,-2,-2,7,1,0,1,0],0.1,
  "Use the marker input in both rules.","At 1.8 the two outputs are 5.4 − 2 and 7 − 3.6.","Both equal 3.4. Subtract from 3.5 to find the error 0.1.");
ask("Two negative readings","Where do y = −3x − 2 and y = 4x + 1 meet? Give x and y to one decimal place.",lens,b,["-0.4","-0.7"],
  "Both coordinates are negative. Check the direction of each scale.","The equations give −7x = 3 and hence x = −3/7. The common output is −5/7.","Read (−0.4, −0.7) to the nearest tenth.","precision");
ask("Refine a negative point","For the same pair y = −3x − 2 and y = 4x + 1, refine both coordinates to two decimal places.",lens,view(-3,-2,4,1,1),["-0.43","-0.71"],
  "Return to the lines, not the rounded coordinates.","The hundredths grid shows x between −0.43 and −0.42, and y between −0.72 and −0.71.","The values −3/7 and −5/7 round to −0.43 and −0.71 respectively.","precision");

section("How reliable is the reading?",reader,29,[6,7,8,9,10,11],
  "Test a reading (u, v) by subtracting each predicted output from v. A negative error means the marker is below that graph. Consider which changes matter most on a steep line.",
  ["Compare two readings","For y = 2x and y = 4 − x, the point (1.3, 2.7) has errors 0.1 and 0. The point (1.4, 2.6) has errors −0.2 and 0. The first has the smaller maximum absolute error even though both lie on the second line."]);
ask("A steep rise","Estimate the crossing of y = 5x − 6 and y = 2 − x to the nearest tenth in x, y order.",lens,c,["1.3","0.7"],
  "Read the height of the intersection itself.","The equality gives 6x = 8, so x = 4/3 and y = 2/3.","The coordinates round to (1.3, 0.7).","precision");
ask("Inspect the shortcut","Rin inserts x = 1.3 into y = 5x − 6 and gets 0.5. How far below the reading y = 0.7 is that?",lens,view(5,-6,-1,2,1),0.2,
  "Compare the rounded readings by subtraction.","The rounded input gives 6.5 − 6 = 0.5.","The gap is 0.7 − 0.5 = 0.2. A small error in x is multiplied by 5.");
ask("Use the finer grid","Give the intersection of y = 2x − 3 and y = 1 − 5x to two decimal places.",lens,d,["0.57","-1.86"],
  "Follow each scale carefully below zero.","Rearrange to get 7x = 4. The exact point is (4/7, −13/7).","To two places this is (0.57, −1.86).","precision");
ask("Check the signs","At (0.57, −1.86) calculate marker y minus predicted y for y = 2x − 3, then for y = 1 − 5x.",lens,view(2,-3,-5,1,2),[0,-0.01],
  "The order is marker minus line.","The predictions at 0.57 are −1.86 and −1.85.","The errors are 0 and −1.86 − (−1.85) = −0.01. The second rule is close but fails exactly.","ordered");
ask("Across zero","Estimate where y = 3 − 4x and y = 5x + 8 cross, to the nearest hundredth.",lens,e,["-0.56","5.22"],
  "The crossing is in the upper left quadrant.","Equating the outputs gives 9x = −5. Use x = −5/9 to obtain y = 47/9.","The estimates are −0.56 and 5.22.","precision");
ask("Compare estimates","Compare A (−0.6, 5.2) with B (−0.56, 5.22) for y = 3 − 4x and y = 5x + 8. Give the larger absolute vertical error for A, then for B.",lens,view(-4,3,5,8,1),[0.2,0.02],
  "For each pair take both distances from the two line heights.","For A the predictions 5.4 and 5.0 both differ from 5.2 by 0.2.","For B the predictions 5.24 and 5.20 differ by 0.02 from 5.22. B is closer by this test.","ordered");
section("Exit check",reader,10,[12,13,14],"Use appropriate accuracy, inspect an estimate and explain a limitation.");
ask("Exit · Refine","Give the crossing of y = x + 4 and y = 2 − 5x to one decimal place.",lens,view(1,4,-5,2),["-0.3","3.7"],
  "Read just left of the y-axis.","Here 6x = −2 and y = 4 − 1/3 = 11/3.","Round independently to (−0.3, 3.7).","precision");
ask("Exit · Vertical error","A marker has coordinates (0.8, 2.3). For y = 4x − 1 and y = 4 − 2x, how far below the second graph is the marker?",lens,view(4,-1,-2,4,1),0.1,
  "Find the second line height at 0.8.","It is 4 − 1.6 = 2.4.","The marker is 2.4 − 2.3 = 0.1 below that line.");
ask("Exit · Exact or near","A tiny gap remains when a rounded intersection is checked. What establishes whether the point is an exact solution?",lens,view(2,1,-1,6,2),"Check both equalities exactly",
  "A line has thickness when drawn.","Zooming gives a closer reading but has finite resolution.","Only a pair satisfying both equations exactly is an exact solution.",["Zoom once","Check both equalities exactly","Round both outputs to integers"]);

export const lens9Deck=assemble(lowerLessons[235],groups,cards,{model:lens,seed:c},{
  hook:"What happens when the nearest grid point misses both lines?",
  objective:"Estimate a common point with a suitable scale and measure how closely it satisfies both rules.",
  success:"I can compare graph readings, explain the effect of a steep gradient and avoid early rounding.",
  codes:"9Ae.06 · TWM.07",
  homework:"Draw y = 6x − 3 and y = 8 − x. Record readings to one and two decimal places. Compare both vertical errors for each. Show how an exact calculation resolves any disagreement.",
  examples,notes:[
    ["Scale","Read the labels before counting squares."],
    ["Estimate","Use a finer grid close to the crossing."],
    ["Rounding","Round each coordinate directly from its best value."],
    ["Vertical error","Subtract the predicted height from the marker height."],
    ["Exactness","An exact common point has zero error on both lines."]
  ]
});
