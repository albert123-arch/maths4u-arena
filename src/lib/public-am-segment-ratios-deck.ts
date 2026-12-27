import {additionalLessons} from "./public-additional-lessons";
import type {AmSegmentRatiosModel} from "./public-am-segment-ratios-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<AmSegmentRatiosModel>();
const mid="amSegmentMid",cut="amInternalParts",find="amHiddenEndpoint",line="amExtendedRoute",join="amTriangleSection";
const start=(...v:number[])=>[...v,0];

section("Half a journey",undefined,9,[1,3,5],
  "Write ~\\mathbf a=\\overrightarrow{OA}~ and ~\\mathbf b=\\overrightarrow{OB}~. To reach the midpoint M, travel to A and add half the displacement to B. Thus ~\\mathbf m=\\mathbf a+\\frac12(\\mathbf b-\\mathbf a)=\\frac12(\\mathbf a+\\mathbf b)~.",
  ["Average the endpoints","For ~A(-3,1)~ and ~B(1,4)~, the midpoint is ~M(-1,5/2)~. Both ~\\overrightarrow{AM}~ and ~\\overrightarrow{MB}~ have components 2 and ~3/2~."]);
ask("Halfway across the grid","Find the coordinates of the midpoint of ~A(-4,2)~ and ~B(2,-4)~.",mid,start(-4,2,2,-4,0),[-1,-1],
  "Average each pair of coordinates.","The x-coordinate is ~(-4+2)/2=-1~.",
  "The y-coordinate is ~(2-4)/2=-1~, giving ~(-1,-1)~.","ordered");
ask("Keep the half units","Endpoints have position vectors ~-\\mathbf i-2\\mathbf j~ and ~4\\mathbf i+\\mathbf j~. Give the midpoint components in order.",mid,start(-1,-2,4,1,1),["3/2","-1/2"],
  "First add the position vectors.","Their sum is ~3\\mathbf i-\\mathbf j~.",
  "Halving gives ~\\frac32\\mathbf i-\\frac12\\mathbf j~.","ordered");
ask("Reflect in a midpoint","Given ~A(-3,2)~ and midpoint ~M(0,-1)~ of AB, find the coordinates of B.",mid,start(-3,2,0,-1,1),[3,-4],
  "Repeat the displacement from A to M.","The change to M is ~3\\mathbf i-3\\mathbf j~.",
  "Adding it to the midpoint gives ~B(3,-4)~.","ordered");
ask("Move just one endpoint","A stays fixed. B moves by ~-4\\mathbf i+2\\mathbf j~. Give the horizontal and vertical changes of the midpoint.",mid,start(0,2,2,0,0),[-2,1],
  "Only one term in the average changes.","The change in the sum of the endpoint vectors is ~-4\\mathbf i+2\\mathbf j~.",
  "Half this change is ~-2\\mathbf i+\\mathbf j~.","ordered");
ask("Place the midpoint at O","Which condition is necessary and sufficient for the midpoint of AB to be the origin?",mid,start(3,-2,-3,2,0),"~\\mathbf a+\\mathbf b=\\mathbf 0~",
  "Set the average position vector equal to zero.","The midpoint has position vector ~\\frac12(\\mathbf a+\\mathbf b)~.",
  "This vanishes exactly when ~\\mathbf a+\\mathbf b=\\mathbf 0~. Equal distances from O alone do not fix the direction.",
  ["~|\\mathbf a|=|\\mathbf b|~","~\\mathbf a+\\mathbf b=\\mathbf 0~","~\\mathbf a=\\mathbf b~"]);

section("Turn a ratio into a fraction",undefined,11,[6,7,9,11],
  "If P lies inside AB with ~AP:PB=m:n~, then AP covers m of the ~m+n~ equal parts. Start at A and use ~\\overrightarrow{OP}=\\mathbf a+\\frac{m}{m+n}(\\mathbf b-\\mathbf a)~. The coefficient of b is the fraction travelled from A.",
  ["Travel two fifths","From ~A(-2,3)~ to ~B(3,-2)~ the displacement is ~5\\mathbf i-5\\mathbf j~. A division in the ratio ~2:3~ gives ~\\overrightarrow{AP}=2\\mathbf i-2\\mathbf j~. Adding to A gives ~P(0,1)~."]);
ask("Count the whole segment","P lies inside AB with ~AP:PB=3:5~. What fraction of the way from A to B is P?",cut,start(-4,0,4,0,3,5,0),"3/8",
  "Include both lengths in the denominator.","The whole segment contains ~3+5=8~ equal parts.",
  "AP uses 3 parts, so the required fraction is ~3/8~.");
ask("Place a flag","A flag P divides the path from ~A(-3,-2)~ to ~B(3,1)~ with ~AP:PB=2:1~. Give the coordinates of P.",cut,start(-3,-2,3,1,2,1,0),[1,0],
  "Travel two thirds of the change.","The displacement from A to B has components 6 and 3. Two thirds of this gives 4 and 2.",
  "Add these to A to obtain ~(-3+4,-2+2)=(1,0)~.","ordered");
ask("Start at the other end","A marker P inside AB satisfies ~BP:PA=1:3~. What fraction of the way from A to B is P?",cut,start(-2,2,2,-2,3,1,1),"3/4",
  "The ratio is stated from B.","Starting at A, the first length PA is 3 parts.",
  "This makes AP three quarters of AB, so the answer is ~3/4~.");
ask("Choose the correct weights","If ~AP:PB=2:5~ internally, which expression always gives the position vector of P?",cut,start(1,-3,-4,4,2,5,1),"~(5\\mathbf a+2\\mathbf b)/7~",
  "Start from a, then collect the two coefficients.","Use ~\\mathbf a+\\frac27(\\mathbf b-\\mathbf a)~.",
  "The coefficient of a is ~1-2/7=5/7~. The coefficient of b is ~2/7~.",
  ["~(2\\mathbf a+5\\mathbf b)/7~","~(5\\mathbf a+2\\mathbf b)/7~","~(5\\mathbf a-2\\mathbf b)/7~"]);
ask("Divide a sloping cable","On a map, ~A(4,2)~ and ~B(-2,-3)~ are joined by a cable. P is one third of the way from A. Give its exact coordinates.",cut,start(4,2,-2,-3,1,2,0),[2,"1/3"],
  "Use one third of the signed differences.","From A to B the changes are −6 and −5. One third gives −2 and ~-5/3~.",
  "Adding to A gives ~(4-2,2-5/3)=(2,1/3)~.","ordered");
ask("Recover the ratio","Given ~A(-4,3)~, ~P(2,0)~ and ~B(4,-1)~, enter the two parts of ~AP:PB~ in simplest whole numbers.",cut,start(-4,3,4,-1,1,1,0),[3,1],
  "Compare the two displacement vectors.","From A to P the changes are 6 and −3. From P to B they are 2 and −1.",
  "The first arrow is three times the second, so the ratio is ~3:1~.","ordered");

section("Rebuild a missing endpoint",undefined,11,[12,14,15],
  "When A and P are known, recover one part by dividing the vector from A to P by m. Then take n more parts from P. Check the answer by forming the original ratio in both coordinates.",
  ["Build the remaining parts","Given ~A(1,-2)~, ~P(3,2)~ and internal ratio ~AP:PB=2:3~, each part has components 1 and 2. The remaining three parts add 3 and 6 to P, giving ~B(6,8)~."]);
ask("Find the far end","P divides AB internally in the ratio ~AP:PB=1:2~. If ~A(-2,1)~ and ~P(0,0)~, find B.",find,start(-2,1,0,0,1,2,1),[4,-2],
  "AP already represents one part.","The displacement per part is ~2\\mathbf i-\\mathbf j~.",
  "Add twice this to P, giving ~B(4,-2)~.","ordered");
ask("Recover A instead","Given ~B(4,-2)~, ~P(1,0)~ and internal ratio ~AP:PB=2:1~, find A.",find,start(4,-2,1,0,1,2,0),[-5,4],
  "Relabel the model so that the journey starts at B.","From B to P the change is ~-3\\mathbf i+2\\mathbf j~ for one part.",
  "Take two further parts from P to get ~A(1-6,0+4)=(-5,4)~.","ordered");
ask("One part is fractional","For ~A(-1,1)~, ~P(2,-1)~ and internal ratio ~AP:PB=2:3~, find B exactly.",find,start(-1,1,2,-1,2,3,0),["13/2",-4],
  "Divide both components of AP by 2.","One part is ~\\frac32\\mathbf i-\\mathbf j~.",
  "Three more parts from P give ~B(2+9/2,-1-3)=(13/2,-4)~.","ordered");
ask("Use one known coordinate","From ~A(-3,2)~ to ~B(5,k)~, a marker ~P(-1,1)~ lies on the segment. Find k.",find,start(-3,2,-1,1,1,1,1),-2,
  "Compare the horizontal changes to find the fraction travelled.","The fraction is ~(-1+3)/(5+3)=1/4~. The vertical change from A to P is −1.",
  "The full change is −4, so the endpoint has height ~k=2-4=-2~.");
ask("Check consistency","A survey lists ~A(0,1)~, ~B(4,3)~ and ~P(2,3)~. Can P be the midpoint?",find,start(0,1,2,3,1,1,1),"No, only its horizontal coordinate agrees.",
  "Check both averages.","The true midpoint is ~(2,2)~.",
  "The proposed point has the correct horizontal coordinate but is one unit too high.",
  ["Yes, the horizontal distances agree.","No, only its horizontal coordinate agrees.","No, both coordinates disagree."]);

section("Continue the directed journey",undefined,10,[17,18,20,21],
  "Write ~\\overrightarrow{AP}=t\\overrightarrow{AB}~. The values 0 and 1 give A and B. A value between them puts P inside the segment. Beyond 1 the journey passes B. A negative value sends P backwards from A.",
  ["Go beyond B","Take ~A(-2,0)~ and ~B(2,2)~. For ~t=3/2~, the change from A is ~6\\mathbf i+3\\mathbf j~. The point ~P(4,3)~ is half a segment beyond B."]);
ask("Locate a negative step","For distinct A and B, ~\\overrightarrow{AP}=-\\frac14\\overrightarrow{AB}~. Where is P?",line,start(0,1,4,3,-1),"Beyond A on the side away from B",
  "A negative multiplier reverses the arrow.","Starting at A, travel opposite to the direction of B.",
  "P is one quarter of the segment length beyond A.",
  ["Inside AB","Beyond B on the side away from A","Beyond A on the side away from B"]);
ask("Pass the end of the bridge","Given ~A(-1,2)~ and ~B(3,-2)~, find P if ~\\overrightarrow{AP}=\\frac54\\overrightarrow{AB}~.",line,start(-1,2,3,-2,5),[4,-3],
  "Take five quarter steps from A.","The components of AB are 4 and −4, giving 5 and −5 for AP.",
  "Add to A to get ~P(4,-3)~.","ordered");
ask("Measure a backwards move","Let ~A(2,1)~, ~B(-2,3)~ and ~P(4,0)~. Find t if ~\\overrightarrow{AP}=t\\overrightarrow{AB}~.",line,start(2,1,-2,3,0),"-1/2",
  "Compare one pair of non-zero entries and verify the other.","The changes to B are −4 and 2. The changes to P are 2 and −1.",
  "The factor is ~2/(-4)=-1/2~. It also sends 2 to −1.");
ask("Distinguish internal and external points","P lies on the line AB beyond B. If ~AP:PB=3:1~, find t for ~\\overrightarrow{AP}=t\\overrightarrow{AB}~.",line,start(-3,-2,1,0,4),"3/2",
  "B lies between A and P.","The length AB is AP minus PB, so AB covers 2 of the parts.",
  "AP covers 3 parts in the positive direction. Thus ~t=3/2~.");
ask("Recognise an interior position","For distinct endpoints, which expressions always represent a point strictly between A and B? Select all that apply.",line,start(-2,1,2,3,1),"~(3\\mathbf a+\\mathbf b)/4~|~(\\mathbf a+\\mathbf b)/2~",
  "Look for positive coefficients summing to 1.","The fractions travelled from A are ~1/4~ and ~1/2~ for the two internal points.",
  "The expression ~2\\mathbf b-\\mathbf a~ goes beyond B. The vector a gives an endpoint.",
  ["~(3\\mathbf a+\\mathbf b)/4~","~2\\mathbf b-\\mathbf a~","~\\mathbf a~","~(\\mathbf a+\\mathbf b)/2~"]);

section("Join two sides of a triangle",undefined,11,[22,24,25,27],
  "Take a non-degenerate triangle OAB. Put S and T the same fraction t along OA and OB from O. Subtract their position vectors to obtain ~\\overrightarrow{ST}=t(\\mathbf b-\\mathbf a)~. A positive fraction preserves the direction of AB.",
  ["Explain the midpoint theorem","For the two midpoints, ~\\overrightarrow{ST}=\\frac12\\mathbf b-\\frac12\\mathbf a=\\frac12\\overrightarrow{AB}~. This proves ST is parallel to AB and half its length. The argument works for any triangle."]);
ask("Join two midpoints","For ~A(4,2)~ and ~B(-2,4)~, S and T are the midpoints of OA and OB. Enter the components of ~\\overrightarrow{ST}~.",join,start(4,2,-2,4,2,2,0),[-3,1],
  "Subtract the midpoint positions in the right order.","We have ~S(2,1)~ and ~T(-1,2)~.",
  "The change from S to T is ~-3\\mathbf i+\\mathbf j~.","ordered");
ask("Use a three-quarter section","In triangle OAB, points S and T are three quarters of the way along OA and OB from O. If AB has length 12 cm, find ST in centimetres.",join,start(4,1,-1,3,3,3,1),9,
  "The joining vector scales by the same positive fraction.","Subtract the position vectors to get ~\\overrightarrow{ST}=\\frac34\\overrightarrow{AB}~.",
  "Its length is ~\\frac34\\times12=9~ cm.");
ask("Choose the second fraction","In triangle OAB, S is inside OA with ~OS:SA=1:3~. T lies inside OB and ST is parallel to AB. Find ~OT/OB~.",join,start(-4,3,4,2,1,3,1),"1/4",
  "Compare the two similar triangles with vertex O.","The fraction along OA is ~1/(1+3)=1/4~.",
  "Parallel sides give ~OT/OB=OS/OA=1/4~.");
ask("Different fractions on the sides","In triangle OAB, ~\\overrightarrow{OS}=\\frac12\\mathbf a~ and ~\\overrightarrow{OT}=\\frac34\\mathbf b~. Which is ~\\overrightarrow{ST}~?",join,start(2,-2,4,4,2,3,0),"~(3\\mathbf b-2\\mathbf a)/4~",
  "Subtract the start position from the finish.","We obtain ~\\frac34\\mathbf b-\\frac12\\mathbf a~.",
  "Use denominator 4. The coefficients differ in absolute value, so this is not a multiple of ~\\mathbf b-\\mathbf a~.",
  ["~(2\\mathbf a-3\\mathbf b)/4~","~(3\\mathbf b-2\\mathbf a)/4~","~(\\mathbf b-\\mathbf a)/4~"]);
ask("Reason back from a joining vector","In triangle OAB, S and T are the same positive fraction along OA and OB. If ~\\overrightarrow{AB}=8\\mathbf i-4\\mathbf j~ and ~\\overrightarrow{ST}=6\\mathbf i-3\\mathbf j~, find ~OS/OA~.",join,start(-4,3,4,-1,2,2,1),"3/4",
  "The fraction equals the common component multiplier.","The horizontal ratio is ~6/8=3/4~.",
  "The vertical ratio is ~(-3)/(-4)=3/4~ as well. The fraction is ~3/4~.");
ask("Reverse the short arrow","In a triangle OAB, ~OS/OA=OT/OB=1/4~ with S and T on those sides. If ~\\overrightarrow{AB}=-4\\mathbf i+8\\mathbf j~, give the components of ~\\overrightarrow{TS}~.",join,start(3,-4,-1,4,1,1,0),[1,-2],
  "The order TS reverses the usual joining vector.","The quarter vector from S to T has components −1 and 2.",
  "The reverse has components 1 and −2.","ordered");

section("Exit check",undefined,8,[28,29,30],
  "Identify the starting point, the part of the whole and the direction of the arrow. Check that an internal point lies between the endpoints.",
  ["Check the ratio","For ~A(0,2)~, ~P(2,3)~ and ~B(8,6)~, the two consecutive displacement vectors are ~2\\mathbf i+\\mathbf j~ and ~6\\mathbf i+3\\mathbf j~. The ratio is ~1:3~."]);
ask("Exit · a fifth of the way","P lies inside AB with ~AP:PB=1:4~. From ~A(-3,4)~ to ~B(2,-1)~, find P.",cut,start(-3,4,2,-1,1,4,0),[-2,3],
  "Divide the total displacement by 5.","The whole change is ~5\\mathbf i-5\\mathbf j~, so the first part is ~\\mathbf i-\\mathbf j~.",
  "Add this to A for ~P(-2,3)~.","ordered");
ask("Exit · reconstruct a route","P is inside AB. Given ~A(1,-2)~, ~P(3,1)~ and ~AP:PB=1:2~, find B.",find,start(1,-2,3,1,1,2,0),[7,7],
  "The step from A to P is one part.","The step is ~2\\mathbf i+3\\mathbf j~. Add two of these to P.",
  "The endpoint is ~B(3+4,1+6)=(7,7)~.","ordered");
ask("Exit · which factor?","S and T divide OA and OB internally in the ratios ~OS:SA=OT:TB=3:1~ in triangle OAB. Find k in ~\\overrightarrow{TS}=k\\overrightarrow{AB}~.",join,start(4,2,-2,3,3,3,0),"-3/4",
  "Read the order of the two short endpoints.","S and T are at fraction ~3/4~ from O, so ~\\overrightarrow{ST}=\\frac34\\overrightarrow{AB}~.",
  "Reversing ST gives ~k=-3/4~.");

export const amSegmentRatiosDeck=assemble(additionalLessons[84],groups,cards,{model:cut,seed:start(-2,3,3,-2,2,3,0)},{
  hook:"A marker splits a route in the ratio 2 to 3. Is it nearer the start or the finish? Drag the two counts separately and test your prediction.",
  objective:"Use vector addition and scalar multiples to divide a segment, recover endpoints and prove a relationship between two sides of a triangle.",
  success:"I can choose the correct fraction and explain the order of the weights in a position vector.",
  codes:"0606 · 13.3 · Geometric applications",
  homework:"For ~A(-5,1)~ and ~B(7,10)~, find the point dividing AB internally in the ratio ~2:1~ from A. Find a point one third of a segment beyond B. Prove that the two midpoints of OA and OB are separated by half the length of AB.",
  examples,notes:[
    ["Position","Start at one endpoint and add a multiple of the full displacement."],
    ["Ratio","For internal division use the number of parts from the starting end divided by the total."],
    ["Reverse","Recover a whole displacement by dividing a known part by its fraction."],
    ["Extension","Keep the sign of the parameter outside a segment."],
    ["Triangle","Subtract the two position vectors to find the joining vector."]
  ]
});
