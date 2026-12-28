import {advancedLessons} from "./public-advanced-lessons";
import type {P3FootModel} from "./public-p3-perpendicular-foot-tools";
import {assemble} from "./public-lesson";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<P3FootModel>();
const drop="p3DropTest",scale="p3FootScale",proof="p3MinimumSquare",segment="p3FootLimits",solid="p3FootSolid";
const start=(...v:number[])=>[...v,0];

section("Find the right angle",undefined,10,[1,3,5],
  "The foot F of the perpendicular from P to a line is the point on the line where the joining vector is perpendicular to its direction ~\\mathbf d~. Start with any point Q on the line. Test ~\\overrightarrow{QP}\\cdot\\mathbf d~. At F this product is zero. Move Q in the model and watch the right-angle marker. Turning the view changes the appearance of the angle.",
  ["Check a proposed foot","For ~P(4,1,5)~ take the line ~x=1+t~, ~y=2+t~, ~z=3~. The point ~F(2,3,3)~ is on it at ~t=1~. Since ~\\overrightarrow{FP}=2\\mathbf i-2\\mathbf j+2\\mathbf k~ and the direction is ~\\mathbf i+\\mathbf j~, the product ~2-2+0=0~ confirms F is the foot."]);
ask("Test point Q","Let ~Q(5,1,1)~ lie on a line of direction ~\\mathbf d=2\\mathbf i+\\mathbf j~. For ~P(2,2,3)~, find ~\\overrightarrow{QP}\\cdot\\mathbf d~.",
  drop,start(11,0,0),-5,"Subtract the coordinates of Q from those of P.",
  "We have ~\\overrightarrow{QP}=-3\\mathbf i+\\mathbf j+2\\mathbf k~.",
  "The product is ~(-3)2+1(1)+2(0)=-5~. Q is not the foot.");
ask("Which vector must be normal?","A line through A has direction ~\\mathbf d~. Point F on the line is the foot from an external point P. Which vector must have zero scalar product with ~\\mathbf d~?",
  drop,start(10,1,0),"From F to P","Think about where the right angle is marked.",
  "The perpendicular joins the external point P to the point F on the line.",
  "The vector from F to P is normal to the direction. Neither the vector from A to P nor the vector from A to F has to be normal.",["From A to P","From A to F","From F to P"]);
ask("Slide until the product is zero","Find the parameter at the foot from ~P(2,2,3)~ to the line ~x=1+2t~, ~y=-1+t~, ~z=1~.",
  drop,start(11,0,0),1,"The vector from a general point on the line to P has first component 1 minus twice the parameter.",
  "Use ~\\overrightarrow{QP}=(1-2t)\\mathbf i+(3-t)\\mathbf j+2\\mathbf k~ with direction ~2\\mathbf i+\\mathbf j~.",
  "Set ~2(1-2t)+(3-t)=5-5t=0~, so ~t=1~.");
ask("Lift P vertically","Find the foot from ~P(2,2,5)~ to ~x=1+2t~, ~y=-1+t~, ~z=1~. Give ~x,y,z~ in order.",
  drop,start(10,0,1),[3,0,1],"The direction has no vertical component.",
  "The perpendicularity equation is ~2(1-2t)+(3-t)+4(0)=0~, so ~t=1~.",
  "Substitute this in the line to obtain ~F(3,0,1)~. The height of P did not enter the equation.","ordered");
ask("Set the height of P","The point ~F(1,-2,3)~ lies on a line with direction ~2\\mathbf i-\\mathbf j+3\\mathbf k~. Find ~h~ so that F is the foot from ~P(4,1,h)~.",
  drop,start(0,1,1),2,"Use F as the start of the vector to P.",
  "The components of ~\\overrightarrow{FP}~ are ~3,3,h-3~.",
  "Require ~2(3)-3+3(h-3)=0~. This gives ~3h=6~, so ~h=2~.");

section("Project onto the direction",undefined,11,[6,7,8,10],
  "Write ~\\mathbf r=\\mathbf a+t\\mathbf d~ with ~\\mathbf d\\ne\\mathbf0~. Let ~\\mathbf p~ be the position vector of P. The foot satisfies ~\\left(\\mathbf p-\\mathbf a-t\\mathbf d\\right)\\cdot\\mathbf d=0~. Expanding gives ~t=\\frac{(\\mathbf p-\\mathbf a)\\cdot\\mathbf d}{\\mathbf d\\cdot\\mathbf d}~. Substitute back into the line. A different step can change the parameter while leaving the foot fixed.",
  ["A fractional parameter","On ~x=2+2t~, ~y=1-t~, ~z=t~, project ~P(4,1,0)~. The numerator is ~2(2)+0+0=4~ and the denominator is ~4+1+1=6~. Hence ~t=\\frac23~ and ~F\\left(\\frac{10}3,\\frac13,\\frac23\\right)~."]);
ask("Choose the denominator","For ~P(4,0,1)~ and ~x=1+t~, ~y=1-2t~, ~z=-1+2t~, give the numerator ~\\overrightarrow{AP}\\cdot\\mathbf d~ and denominator ~\\mathbf d\\cdot\\mathbf d~ in order. Here A is the point at ~t=0~ and ~\\mathbf d~ is the coefficient of t.",
  scale,start(5,0,0),[9,9],"Subtract A before taking the first scalar product.",
  "The displacement from A to P has components ~3,-1,2~. The numerator is ~3+2+4=9~.",
  "The squared length of the direction is ~1+4+4=9~. Dividing gives ~t=1~.","ordered");
ask("A reversed double step","Project ~P(4,0,1)~ onto ~x=1-2t~, ~y=1+4t~, ~z=-1-4t~. Find the parameter of the foot.",
  scale,start(5,1,1),"-1/2","A reversed direction can give a negative parameter.",
  "The displacement from the start is ~3\\mathbf i-\\mathbf j+2\\mathbf k~. Its scalar product with the direction is ~-6-4-8=-18~.",
  "The denominator is ~4+16+16=36~, so ~t=-\\frac12~. This reaches ~(2,-1,1)~.");
ask("Keep the fractions","Find the foot from ~P(1,2,1)~ to the line ~x=2t~, ~y=t~, ~z=2t~. Give the three coordinates in order.",
  scale,start(4,0,1),["4/3","2/3","4/3"],"The starting point here is the origin.",
  "The numerator is ~2+2+2=6~ and the denominator is ~4+1+4=9~. Thus ~t=\\frac23~.",
  "Multiply the direction by ~\\frac23~ to obtain ~F\\left(\\frac43,\\frac23,\\frac43\\right)~.","ordered");
ask("A foot behind A","For ~P(4,-4,4)~ find the foot on ~x=3+t~, ~y=-1+t~, ~z=2-2t~. Give ~x,y,z~ in order.",
  scale,start(6,1,0),[2,-2,4],"The line extends in both directions from A.",
  "The displacement from the start has components ~1,-3,2~. The parameter is ~\\frac{1-3-4}{1+1+4}=-1~.",
  "Use ~t=-1~ to get ~F(2,-2,4)~. The check gives ~2-2+0=0~.","ordered");
ask("Move the starting point","A foot F on ~\\mathbf r=\\mathbf a+t\\mathbf d~ occurs at ~t=2~. The same line is written ~\\mathbf r=(\\mathbf a+5\\mathbf d)+u(-3\\mathbf d)~. Find ~u~ at F.",
  scale,start(5,1,0),1,"The foot is a geometric point. Match its two position vectors.",
  "The new equation gives ~\\mathbf r=\\mathbf a+(5-3u)\\mathbf d~.",
  "Set ~5-3u=2~. Hence ~u=1~ gives the same foot.");

section("Prove which distance is smallest",undefined,10,[11,12,14,15],
  "For any point Q on the line, ~PQ^2=PF^2+FQ^2~ because the two displacements from F are perpendicular. The second term is non-negative and vanishes only at Q equal to F. This proves the minimum distance is PF. If P lies on the line, then F is P and this distance is zero.",
  ["Moving away from the foot","Suppose ~PF=4~ and Q is three units along the line from F. Then ~PQ^2=16+9=25~ and ~PQ=5~. Moving three units the other way produces the same length. Only ~FQ=0~ gives a length of 4."]);
ask("Read a right triangle","For ~P(4,2,5)~, the foot on a line is ~F(2,4,4)~. Another point on the line is ~Q(1,2,2)~. Find ~PF^2~ and ~PQ^2~ in order.",
  proof,start(2,0,0),[9,18],"Square each coordinate difference before adding.",
  "The squared length ~PF^2~ is ~2^2+(-2)^2+1^2=9~.",
  "Also ~FQ^2=1+4+4=9~. Hence ~PQ^2=9+9=18~.","ordered");
ask("Where is the minimum?","Let ~Q(t)~ have coordinates ~(t,2t,2t)~ and take ~P(4,2,5)~. Find the value of ~t~ that minimises ~PQ^2~ and the minimum distance, in order.",
  proof,start(2,1,0),[2,3],"Minimise the square, then take a square root.",
  "Expand ~PQ^2=(4-t)^2+(2-2t)^2+(5-2t)^2=9(t-2)^2+9~.",
  "The square term vanishes only at ~t=2~. The minimum length is ~\\sqrt9=3~.","ordered");
ask("Two equal distances","P is 5 units from a line. Points Q and R on the line each lie 13 units from P and are distinct. Find QR.",
  proof,start(1,4,0),24,"How far is each point from the foot?",
  "With F the foot, ~FQ^2=13^2-5^2=144~, so ~FQ=FR=12~.",
  "The distinct points must be on opposite sides of F. Hence ~QR=24~.");
ask("Already on the line","For ~P(2,4,4)~ find its distance from the line ~x=t~, ~y=2t~, ~z=2t~.",
  proof,start(2,2,1),0,"Check membership before calculating a length.",
  "Putting ~t=2~ gives all three coordinates of P.",
  "The foot is P itself. The smallest distance is zero.");
ask("The coefficient of the extra square","Let ~Q(t)~ move along ~\\mathbf r=\\mathbf a+t(2\\mathbf i-3\\mathbf j+\\mathbf k)~. The foot from P occurs at ~t=-1~. In ~PQ^2=PF^2+c(t+1)^2~, find ~c~.",
  proof,start(3,3,0),14,"Write the displacement from F to Q as a multiple of the direction.",
  "The parameter difference is ~t-(-1)=t+1~. Thus ~FQ^2=(t+1)^2(4+9+1)~.",
  "Since ~PQ^2=PF^2+FQ^2~, the coefficient is ~c=14~.");

section("Restrict the line to a segment",undefined,9,[16,18,20],
  "Use ~\\mathbf r=\\overrightarrow{OA}+t\\overrightarrow{AB}~. The whole line allows any real t. For the segment AB, ~0\\le t\\le1~. If the foot has ~t<0~, the nearest point of the segment is A. If ~t>1~, it is B. The endpoints follow from the same distance proof because we need the available point closest to F.",
  ["The foot lies beyond B","Let ~A(1,1,0)~, ~B(5,1,0)~ and ~P(7,4,0)~. The foot on the full line is ~(7,1,0)~ at ~t=\\frac32~. The line is 3 units from P. On AB the nearest point is B, so the distance to the segment is ~\\sqrt{2^2+3^2}=\\sqrt{13}~."]);
ask("Before the first endpoint","Let ~A(1,0,0)~, ~B(3,-2,1)~ and ~P\\left(2,2,-\\frac52\\right)~. Which point of segment AB is closest to P?",
  segment,start(6,0,0),"A","First locate the foot on the unrestricted line.",
  "Use ~\\overrightarrow{AB}=2\\mathbf i-2\\mathbf j+\\mathbf k~. The parameter is ~\\frac{2-4-\\frac52}{9}=-\\frac12~.",
  "This is negative, so A is the nearest available point.",["A","B","The midpoint of AB"]);
ask("Check the midpoint","For ~A(1,0,0)~, ~B(3,-2,1)~ and ~P\\left(4,0,-\\frac32\\right)~, find the parameter ~t~ at the foot using ~\\overrightarrow{OA}+t\\overrightarrow{AB}~.",
  segment,start(7,1,0),"1/2","Project the displacement from A onto AB.",
  "The product is ~3(2)+0(-2)-\\frac32=\\frac92~, while ~AB^2=9~.",
  "The ratio gives ~t=\\frac12~. This foot is in the segment.");
ask("Distance to a rail","A rail runs from ~A(0,0,0)~ to ~B(8,0,0)~. Find the distance from ~P(11,4,0)~ to the full line and to the rail, in that order.",
  segment,start(6,2,0),[4,5],"The rail stops at B.",
  "The foot ~F(11,0,0)~ is 4 units from P and lies beyond B.",
  "The nearest point of the rail is B. Its distance is ~\\sqrt{3^2+4^2}=5~.","ordered");
ask("Which parameter is bounded?","A segment starts at A and ends at B. Its line is given by ~\\mathbf r=\\overrightarrow{OA}+t(2\\overrightarrow{AB})~. Give the smallest and largest values of t for the segment.",
  segment,start(5,1,1),[0,"1/2"],"One full step in this parameter travels twice the length AB.",
  "At A we have ~t=0~. At B the multiplier of ~\\overrightarrow{AB}~ must be 1.",
  "Therefore ~2t=1~ at B and the parameter interval is ~0\\le t\\le\\frac12~.","ordered");
ask("What if the order reverses?","The perpendicular foot from P is at parameter ~\\frac54~ on ~\\overrightarrow{OA}+t\\overrightarrow{AB}~. Find its parameter on ~\\overrightarrow{OB}+u\\overrightarrow{BA}~.",
  segment,start(6,2,1),"-1/4","The reversed parameter starts at B and increases towards A.",
  "The second expression is ~\\overrightarrow{OA}+(1-u)\\overrightarrow{AB}~.",
  "Thus ~1-u=\\frac54~ gives ~u=-\\frac14~. B is still the closest point of the segment.");

section("Use the full spatial diagonal",undefined,13,[21,22,24,26],
  "Choose an origin and three perpendicular axes along the edges of a cuboid. To project a vertex onto a body diagonal, include the height in the direction and its squared length. Changing the surrounding solid while keeping the same point and line does not alter the foot. In the model, AB is the diagonal of a cuboid or an edge of a tetrahedron.",
  ["A cube of side three","In a cube take ~A(0,0,0)~, ~B(3,3,3)~ and ~P(3,0,0)~. For the diagonal AB, ~t=\\frac9{27}=\\frac13~. Hence ~F(1,1,1)~ and ~PF=\\sqrt{2^2+1^2+1^2}=\\sqrt6~. The parameter confirms F is on the diagonal segment."]);
ask("Body diagonal of a cuboid","A cuboid has opposite vertices ~A(0,0,0)~ and ~B(4,3,3)~. For the vertex ~P(4,0,0)~, find the foot parameter on ~\\overrightarrow{OA}+t\\overrightarrow{AB}~.",
  solid,start(11,0,0),"8/17","The denominator must include all three components.",
  "We have ~\\overrightarrow{AP}\\cdot\\overrightarrow{AB}=16~ and ~AB^2=16+9+9=34~.",
  "Thus ~t=\\frac{16}{34}=\\frac8{17}~. The foot lies inside AB.");
ask("Find the exact squared distance","In a cuboid let ~A(0,0,0)~, ~B(4,3,3)~ and ~P(4,0,0)~. Find the squared distance from P to diagonal AB.",
  solid,start(0,0,0),"144/17","Use the right triangle AFP with AP as the hypotenuse.",
  "The parameter is ~\\frac{16}{34}~. Thus ~AF^2=\\left(\\frac{16}{34}\\right)^2(34)=\\frac{128}{17}~.",
  "Hence ~PF^2=16-\\frac{128}{17}=\\frac{144}{17}~. No square root is needed.");
ask("Remove part of the solid","A cuboid is cut down to a tetrahedron while the two endpoints of a body diagonal and the vertex P remain fixed. The diagonal becomes an edge of the tetrahedron. What happens to the perpendicular distance from P to the line?",
  solid,start(1,1,0),"It stays the same","Identify the data used in the scalar product.",
  "The endpoints still determine the same line, and the vector from its start to P is unchanged.",
  "The same parameter gives the same foot. Removing the other vertices leaves the distance unchanged.",["It increases","It decreases","It stays the same"]);
ask("Raise the opposite vertex","In a tetrahedron, ~A(0,0,0)~, ~B(4,3,6)~, ~C(0,3,0)~ and ~P(4,0,0)~. Find the z coordinate of the foot from P to edge AB.",
  solid,start(1,1,1),"96/61","Find the parameter before taking the vertical component.",
  "The scalar product is 16 and ~AB^2=16+9+36=61~, so the parameter is ~\\frac{16}{61}~.",
  "The height is ~6\\left(\\frac{16}{61}\\right)=\\frac{96}{61}~. The parameter is between 0 and 1.");
ask("A translated box","A box has opposite vertices ~A(2,-1,4)~ and ~B(5,3,9)~. Vertex P is at ~(2,-1,9)~. Give the coordinates of the foot from P to diagonal AB in order.",
  solid,start(0,0,1),["7/2",1,"13/2"],"Remove the translation by taking differences from A.",
  "The vectors from A to B and P have components ~3,4,5~ and ~0,0,5~. Thus ~t=\\frac{25}{50}=\\frac12~.",
  "The midpoint of AB is ~F\\left(\\frac72,1,\\frac{13}2\\right)~.","ordered");
ask("Altitude to a sloping edge","A tetrahedron has vertices ~P(0,0,4)~, ~A(6,0,0)~, ~B(0,8,0)~ and ~O(0,0,0)~. Find the squared distance from P to edge AB.",
  solid,start(2,1,0),"976/25","Use A as the start of the edge. Check whether the foot belongs to AB.",
  "The direction is ~-6\\mathbf i+8\\mathbf j~. Its product with ~\\overrightarrow{AP}~ is 36. Thus ~t=\\frac{36}{100}~ is inside the segment.",
  "Since ~AP^2=52~ and ~AF^2=\\frac{36^2}{100}~, we get ~PF^2=52-\\frac{324}{25}=\\frac{976}{25}~.");
ask("A design condition","A cuboid has ~A(0,0,0)~, ~B(4,3,h)~ and ~P(4,0,0)~, with ~h>0~. The foot from P to diagonal AB occurs at parameter ~\\frac{16}{50}~ from A to B. Find ~h~.",
  solid,start(11,0,1),5,"Only the squared length of the diagonal depends on h in the parameter formula.",
  "The scalar product is 16. Set ~\\frac{16}{25+h^2}=\\frac{16}{50}~.",
  "It follows that ~h^2=25~. The positive height is 5.");

section("Exit check",undefined,7,[28,29,30],
  "Give exactly what is requested. A parameter locates the foot. Substitution gives its coordinates. The length of the residual vector gives the distance. Check the parameter range separately for a segment.",
  ["A final check by substitution","For ~P(1,5,3)~ and the line ~x=1~, ~y=2+t~, ~z=t~, the point ~F(1,5,3)~ occurs at ~t=3~. This is P, so the distance is zero. The parameter need not be zero when the distance is zero."]);
ask("Exit · locate the foot","Find the foot from ~P(5,1,2)~ to ~x=1+t~, ~y=1+t~, ~z=2~. Give ~x,y,z~.",
  drop,start(10,1,0),[3,3,2],"The direction has components 1, 1 and 0.",
  "The displacement from the start is ~4\\mathbf i~, so ~t=\\frac42=2~.",
  "The foot is ~F(3,3,2)~. The residual has components ~2,-2,0~, perpendicular to the line.","ordered");
ask("Exit · minimum length","Find the shortest distance from ~P(5,4,6)~ to ~x=t~, ~y=4~, ~z=2~.",
  proof,start(2,0,1),4,"Only the x coordinate varies.",
  "For a general point Q, ~PQ^2=(5-t)^2+16~.",
  "This is at least 16, with equality when ~t=5~. The minimum length is 4.");
ask("Exit · respect the endpoints","A cable runs straight from ~A(0,0,0)~ to ~B(2,4,4)~. The point ~P(4,6,5)~ is beyond B in each coordinate. Find its shortest distance to the cable.",
  segment,start(7,2,0),3,"Compare the foot parameter with 1 before using the line distance.",
  "The parameter is ~\\frac{8+24+20}{4+16+16}=\\frac{13}9~. The closest point on the cable is B.",
  "Thus the required distance is ~PB=\\sqrt{2^2+2^2+1^2}=3~.");

export const p3FootDeck=assemble(advancedLessons.find(l=>l.id==="p3Foot")!,groups,cards,{model:proof,seed:start(2,0,0)},{
  hook:"Slide Q along a line and watch the distance from P. How can you prove which position gives the minimum without relying on the viewing angle?",
  objective:"Find the foot of a perpendicular, justify the minimum point-to-line distance and use it in three dimensions.",
  success:"I can construct a foot, check the scalar product, prove a minimum and decide whether the foot lies on a finite edge.",
  codes:"9709 P3 · 3.7 Vectors · Point-to-line distance",
  homework:"Find the foot from ~(5,2,4)~ to ~x=1+t~, ~y=t~, ~z=4~. Find the squared distance from ~(3,0,0)~ to the body diagonal joining ~(0,0,0)~ to ~(3,4,5)~. Find the distance from ~(6,3,0)~ to the segment joining ~(0,0,0)~ to ~(2,0,0)~.",
  examples,notes:[
    ["Perpendicular foot","Check membership of F and zero scalar product."],
    ["Parameter","Divide the scalar product by the squared direction length."],
    ["Minimum","The extra squared distance along the line cannot be negative."],
    ["Segment","Check both parameter bounds before choosing the nearest point."],
    ["Solids","Use the full direction in three dimensions."]
  ]
});
