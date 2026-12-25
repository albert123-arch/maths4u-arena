import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s8-rotations-enlargements";

const rays="s8RaySteps",find="s8CentreRays",ratio="s8ScaleTest";
const pt=(a:number,b:number)=>"("+a+", "+b+")";
function enlarge(title:string,x:number,y:number,h:number,k:number,n:number,u:number,v:number){
  ask(title,"Enlarge ~P"+pt(x,y)+"~ by scale factor "+n+" from centre ~"+pt(h,k)+"~. Give P′, x then y.",rays,[x,y,h,k,n,0,1],[u,v],
    "Subtract the centre first. Multiply the move, then add the centre back.",
    "The displacement from the centre to P is ~"+pt(x-h,y-k)+"~. Scale it to ~"+pt(u-h,v-k)+"~.",
    "From the same centre this reaches ~P'"+pt(u,v)+"~.","ordered");
}
section("Enlarge lengths together",reader,8,[1,3,4,5],
  "An enlargement with a positive integer scale factor multiplies each distance from the centre by that factor. Corresponding lengths change in the same ratio and corresponding angles remain equal.",
  ["Read the ray","A is 3 cm from centre O. For factor 4, measure ~4\\times3=12~ cm from O along the ray OA. The gap from A to its image is only 9 cm."]);
ask("From centre to image","A point is 5 grid units from the centre. A scale factor of 3 is used. How far is its image from the centre?",rays,[4,3,0,0,3,0,1],15,
  "Count three equal lengths from the centre.","Each interval has length five.","The final distance is ~3\\times5=15~ units.");
ask("A shorter measurement","After an enlargement of scale factor 3, a point originally 5 cm from the centre is now 15 cm from it. Find the gap between the two points in cm.",rays,[5,0,0,0,3,0,1],10,
  "The points lie on the same ray.","The original point is already five centimetres from the centre.","The remaining distance is ~15-5=10~ cm.");
ask("Similar or stretched?","A rectangle 4 by 3 is compared with one 12 by 8. Horizontal sides correspond. Can a single scale factor produce this change?",ratio,[4,3,12,8],"No, the side ratios differ",
  "Test both pairs of sides.","The width is multiplied by 3. The height would have to be 9 for the same factor.","The actual height is 8, so the ratios differ.",["Yes, both got larger","No, the side ratios differ","Yes, the factor is 3"]);
enlarge("Follow the horizontal ray",3,1,1,1,4,9,1);
enlarge("Follow an oblique ray",2,1,-1,-1,3,8,5);

section("Build the image one corner at a time",reader,12,[6,7,8,10,12,13],
  "Draw a ray from the centre through each vertex. Mark the new distance from the centre before joining the image vertices in order. A vertex at the centre has zero distance and stays fixed.",
  ["A new base","A side runs from (1, 1) to (4, 1). Enlarge it by factor 2 from (0, 0). The endpoints become (2, 2) and (8, 2), so the side grows from 3 to 6 units."]);
const abc="Triangle ABC has A(2, 1), B(6, 1), C(2, 3). ";
for(const [h,k,n] of [[0,0,2],[2,1,3]]){
  const vertices=[[2,1],[6,1],[2,3]];
  for(const [i,[x,y]] of vertices.entries()){
    const label="ABC"[i],u=h+n*(x-h),v=k+n*(y-k);
    ask("Factor "+n+" · locate "+label+"′",abc+"Enlarge by factor "+n+" from ~"+pt(h,k)+"~. Find "+label+"′, x then y.",rays,[2,1,h,k,n,1,1],[u,v],
      "Keep the centre fixed and use the ray through "+label+".",
      "The move from the centre is ~"+pt(x-h,y-k)+"~. The scaled move is ~"+pt(u-h,v-k)+"~.",
      "Adding back the centre gives ~"+label+"'"+pt(u,v)+"~.","ordered");
  }
}
ask("Which is similar?", "A design is 5 squares wide and 2 high. Which new dimensions can be obtained by a single enlargement, without turning the design?",ratio,[5,2,20,8],"20 by 8",
  "Compare width and height factors.","The width 20 needs a factor of 4, which gives height 8.","Only 20 by 8 scales both lengths equally.",["15 by 5","20 by 8","10 by 6"]);
ask("Perimeter of the image","A 3 by 2 rectangle is enlarged by factor 4. Give the perimeter of the image in grid units.",rays,[1,1,0,0,4,2,1],40,
  "Scale each side length.","The new dimensions are 12 by 8.","The perimeter is ~2(12+8)=40~.");

section("Predict fixed points",reader,11,[14,16,18,19,20],
  "For a scale factor greater than one, the only fixed point is the centre. A ray through that point keeps its direction. A corresponding side keeps its direction and changes its length.",
  ["Fixed or moved?","With centre (2, 0) and factor 2, the point (2, 0) stays fixed. The point (3, 0) moves to (4, 0). Being on a line through the centre does not make every point on that line fixed."]);
ask("A pin at A",abc+"Enlarge by factor 4 with centre A. How many vertices stay in the same position?",rays,[2,1,2,1,4,1,1],1,
  "Only a distance of zero can stay unchanged when multiplied by four.","A has distance zero from the centre.","B and C move. Exactly one vertex stays fixed.");
ask("A pin on the base",abc+"The centre (4, 1) is halfway along AB. An enlargement uses factor 2. How many vertices are fixed?",rays,[2,1,4,1,2,1,1],0,
  "A point can be fixed without being a vertex.","The midpoint stays fixed because it is the centre.","All three vertices differ from the centre, so none is fixed.");
ask("A line through the pin",abc+"Enlarge by factor 2 about (4, 1). Give the x coordinates of A′ and B′, in order.",rays,[2,1,4,1,2,1,1],[0,8],
  "Each endpoint is two units from the pin.","They become four units from the pin on opposite sides.","The x coordinates are ~4-4=0~ and ~4+4=8~.","ordered");
ask("A line away from the pin",abc+"Enlarge from (0, 0) by factor 3. What is the common y coordinate of A′ and B′?",rays,[2,1,0,0,3,1,1],3,
  "The original side is on y = 1.","Both heights above the centre are one unit.","The new height is three units.");
ask("Recover a centre from a double","A(2, 3) moves to A′(6, 5) with scale factor 2. Find the centre, x then y.",find,[2,3,6,5,2,1,0],[-2,1],
  "A is halfway from the centre to A′.","A to A′ is the move (4, 2). Subtract it from A.","The centre is ~(2-4,3-2)=(-2,1)~.","ordered");
ask("Recover a centre from a triple","A(3, 1) moves to A′(9, −3) with factor 3. Give the centre coordinates.",find,[3,1,9,-3,3,1,0],[0,3],
  "There are two original steps from A to A′.","The difference (6, −4) is twice (3, −2).","One step back from (3, 1) gives (0, 3).","ordered");
ask("Where the lines meet","A triangle is enlarged with factor 3. The extended lines AA′ and BB′ meet at (−1, 2). How should a third pair C and C′ be placed?",find,[2,3,8,5,3,1,1],"On one ray from (−1, 2)",
  "All corresponding pairs use the same centre.","The two distinct lines locate the centre at (−1, 2).","C and C′ must share a ray from this point. C′ is three times as far away.",["On parallel rays","On one ray from (−1, 2)","At equal distances from (−1, 2)"]);

section("Predict coordinates from a centre",reader,10,[21,22,24,26],
  "Multiplying the coordinates directly works when the centre is the origin. For any other centre, scale the displacement measured from that centre.",
  ["Check the centre first","To enlarge (4, 1) from (1, −2) by factor 2, use the move (3, 3). Twice this move gives (6, 6). Start at (1, −2) and arrive at (7, 4)."]);
enlarge("The origin is the pin",-3,4,0,0,2,-6,8);
enlarge("Across two axes",-1,1,2,-2,3,-7,7);
enlarge("An unchanged height",3,-2,-2,-2,2,8,-2);
enlarge("A negative centre",-1,-4,-3,-1,4,5,-13);
enlarge("A downward ray",4,-3,4,2,3,4,-13);
enlarge("A larger scale factor",-2,0,1,1,5,-14,-4);

section("Identify the enlargement",reader,13,[27,28,30,31,33,34],
  "Divide an image length by the corresponding original length to recover the factor. Check another pair of lengths and trace rays back to locate the centre. Test a proposed rule on the centre itself.",
  ["A factor and a pin","A side grows from 4 to 12, so the factor is 3. A(2, 2) moves to A′(4, 8). The difference (2, 6) is two original steps, so the centre is one step of (1, 3) back from A at (1, −1)."]);
ask("Read the ratio","An image of an 8 by 5 card has dimensions 24 by 15. Give the scale factor.",ratio,[8,5,24,15],3,
  "Divide each image length by its partner.","The two ratios are ~24/8=3~ and ~15/5=3~.","The common factor is 3.");
ask("Check a missing side","A rectangle 6 wide and 4 high is enlarged to a width of 30. What must its new height be?",ratio,[6,4,30,20],20,
  "Find the width factor.","The factor is ~30/6=5~.","The new height is ~4\\times5=20~.");
ask("Reject a near match","A 7 by 4 rectangle is claimed to be an enlargement of a 2 by 1 rectangle, with corresponding widths. Which test rejects the claim?",ratio,[2,1,7,4],"The ratios are 3.5 and 4",
  "Compare both image-to-object ratios.","Width scales by ~7/2=3.5~ and height by ~4/1=4~.","These cannot be the same scale factor.",["The perimeter increased","The ratios are 3.5 and 4","The rectangle has right angles"]);
ask("A right angle remains","A right triangle is enlarged by a factor of 3. What is the size of the image of its right angle in degrees?",rays,[0,1,-1,0,3,1,1],90,
  "Decide whether the quantity is an angle or a length.","Enlargement preserves corresponding angles.","The original 90° angle remains 90°.");
ask("Find the pin from a corner","P(1, 2) maps to P′(7, 8) under enlargement by factor 4. Find the centre, x then y.",find,[1,2,7,8,4,2,0],[-1,0],
  "From P to P′ there are three equal original steps.","Divide the change (6, 6) by 3 to get (2, 2).","Step back once from P to get (−1, 0).","ordered");
ask("Check a second corner","The centre is (−1, 0) and the factor is 4. A vertex Q is at (4, 2). Find Q′, x then y.",rays,[1,2,-1,0,4,2,1],[19,8],
  "Use the vector from the centre to Q.","From (−1, 0) to (4, 2) the move is (5, 2). Multiply it by 4.","Adding (20, 8) to the centre yields (19, 8).","ordered");
ask("An invisible centre","A rule sends each point ~(x,y)~ to ~(2x-3,2y+1)~. Which point stays fixed? Give x then y.",find,[4,1,5,3,2,1,1],[3,-1],
  "Set the new coordinates equal to the original ones.","Solve ~x=2x-3~ and ~y=2y+1~.","The fixed point is (3, −1), the centre of this enlargement.","ordered");
ask("Choose a coordinate rule","An enlargement has factor 3 and centre (2, 0). Which rule gives the new x coordinate?",rays,[4,2,2,0,3,1,1],"3x − 4",
  "Measure x from the centre before multiplying.","The horizontal displacement is ~x-2~. Triple it and add the centre coordinate 2.","The result is ~2+3(x-2)=3x-4~.",["3x","3x − 4","3x + 2","3x − 6"]);

section("Exit · justify the scale",reader,6,[35,36,37],"Check corresponding side ratios, a ray and a fixed centre.");
enlarge("Exit · locate a point",3,-1,1,2,3,7,-7);
ask("Exit · find the factor","The distances from a centre to A and A′ are 6 and 24 units. Find the scale factor.",rays,[6,0,0,0,4,0,1],4,
  "Use distances from the centre.","Divide the image distance by the original distance.","The scale factor is ~24/6=4~.");
ask("Exit · recover the centre","P(−1, 2) enlarges to P′(−7, 5) by factor 4. Give the centre coordinates, x then y.",find,[-1,2,-7,5,4,1,0],[1,1],
  "There are three repeated steps from P to P′.","Divide (−6, 3) by 3 to get (−2, 1).","Subtract this from P to obtain (1, 1).","ordered");

export const enlargeShapes8Deck=assemble(lowerLessons[156],groups,cards,{model:rays,seed:[2,1,0,0,2,1,1]},{
  hook:"A point is enlarged by factor 3. Why might multiplying both coordinates by 3 put the point in the wrong place?",
  objective:"Enlarge a shape from a centre using a positive whole-number factor, identify the factor and recover the centre.",
  success:"I can draw a ray for each corner, locate fixed points and distinguish an enlargement from a stretch.",
  codes:"8Gp.06 · TWM.05",
  homework:"Draw a triangle. Enlarge it by 2 from a vertex and by 3 from a point outside the triangle. Label two pairs of corresponding sides in each drawing. Give a partner the images and ask them to recover both centres.",
  examples,notes:[
    ["Ray","The original vertex and its image lie on a ray from the centre unless both are at the centre."],
    ["Factor","Image length divided by corresponding original length."],
    ["Angles","Corresponding angles do not change."],
    ["Fixed point","For a factor greater than one, only the centre stays fixed."],
    ["Recover","With factor k, the gap from A to A′ contains ~k-1~ copies of the original step."]
  ]
});
