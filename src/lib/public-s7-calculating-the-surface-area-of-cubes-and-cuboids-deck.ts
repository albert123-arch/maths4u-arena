import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-views-surface",volume="lower-0862-s7-solids-volume",area="lower-0862-s7-area";

section("Match faces on a net",reader,14,[1,2,3,4,5,6,7],"Name the dimensions visible from each direction and explain why three face areas are enough for a closed box.",
  ["Two of each","A box is 8 cm wide, 3 cm deep and 5 cm high. On its net, front and back are each 40 cm², top and bottom each 24 cm², and the ends each 15 cm². The total is ~2(40+24+15)=158~ cm²."]);
ask("Trace the faces","A closed cuboid has three different edge lengths. Give the number of faces, the number of opposite pairs and the number of edges.","s7FacePairs",[6,4,3,0,0,330],[6,3,12],
  "Turn the cuboid and use the net to find the hidden partners.","Three opposite pairs give six rectangles.","There are four edges on top, four at the bottom and four joining them.","ordered");
ask("Recognise the net","A closed box is 7 cm wide, 4 cm deep and 3 cm high. Select all the pieces needed for its net without tabs.","s7FacePairs",[7,4,3,1,0,35],"Two 7 by 3 rectangles|Two 7 by 4 rectangles|Two 4 by 3 rectangles",
  "Match front, top and side views with their opposite faces.","The front and back measure 7 by 3. The lid and base measure 7 by 4.","The last pair measures 4 by 3. There are no square faces.",
  ["Two 7 by 3 rectangles","Two 7 by 4 rectangles","Two 4 by 4 squares","Two 4 by 3 rectangles"]);
ask("Look straight at a box","A cuboid is 9 cm wide, 5 cm deep and 4 cm high. Give the areas of its front, right and top views in cm² in order.","s7ViewStudio",[1,9,5,4,33,0],[36,20,45],
  "The front shows width and height. The right side shows depth and height.","The front covers 36 cm² and the right side covers 20 cm².","The top shows width and depth, giving 45 cm².","ordered");
ask("A cube in pieces","A closed cube has edge 4 cm. Give the area of one square in its net in cm², the number of squares and the full surface area in cm².","s7FacePairs",[4,4,4,1,0,26],[16,6,96],
  "Every face is the same size.","One square covers 16 cm². There are six.","The surface area is 96 cm². This measures covering, not filling.","ordered");
ask("Three pairs","A 10 cm by 6 cm by 3 cm box rests on its largest face. Give the combined area of top and base, front and back with width 10, and the remaining pair, all in cm².","s7FacePairs",[10,6,3,0,0,315],[120,60,36],
  "Double each different product.","The two largest faces cover 120 cm².","The next pair covers 60 cm² and the two ends cover 36 cm².","ordered");
ask("A rule for a cube","A cube has edge length ~x~. Write an expression in x for its full surface area.","s7FacePairs",[3,3,3,2,0,35],"6*x^2",
  "First write the area of a single square.","Each face covers ~x^2~ square units.","All six squares cover ~6x^2~ square units.","expression");
ask("A box with a square base","A closed box has a square base of side ~a~ and height ~h~. Write its total surface area in terms of a and h.","s7FacePairs",[5,5,8,2,0,24],"2*a^2+4*a*h",
  "Pair the two squares, then count the upright rectangles.","The two squares cover ~2a^2~.","Each wall covers ~ah~. Four walls and the squares give ~2a^2+4ah~.","expression");

section("Choose the faces that count",reader,15,[8,9,11,12,14,16,17],"Distinguish a cube from a general cuboid. Compare a complete net with the faces of an open container.",
  ["Remove a lid","A closed box of width 6 cm, depth 4 cm and height 3 cm has area ~2(24+18+12)=108~ cm². An open version uses one fewer 6 by 4 rectangle. The card area is ~108-24=84~ cm², ignoring thickness and tabs."]);
ask("Always or sometimes?","Select all the statements true for every closed cuboid, including a cube.","s7FacePairs",[5,3,3,2,0,330],"Opposite faces have equal area.|Three edges meet at a vertex.|All faces are rectangles.",
  "Test a box with three unequal dimensions as well as a cube.","At each corner three edges meet. Opposite rectangles match.","Squares are rectangles too, but all six faces need not be squares.",
  ["Opposite faces have equal area.","All six faces must be squares.","Three edges meet at a vertex.","All faces are rectangles."]);
ask("Front and lid","A box has a front 9 cm wide by 5 cm high. Its top is 9 cm by 3 cm. Give the missing side face area and the full surface area in cm².","s7FacePairs",[9,3,5,2,0,32],[15,174],
  "The side uses depth and height.","Its area is 3 times 5, giving 15 cm².","The three areas are 45, 27 and 15 cm². Double their sum to get 174 cm².","ordered");
ask("One square view","A box has a square front of side 6 cm. It extends 9 cm back. Give the front area, one top area and total surface area in cm².","s7FacePairs",[6,9,6,1,0,40],[36,54,288],
  "Only the front and back have to be square.","The front covers 36 cm². The top covers 54 cm².","Two squares and four longer rectangles cover ~72+216=288~ cm².","ordered");
ask("Three labelled views","From above, a box is 7 units wide and 5 deep. From the right it is 5 deep and 2 high. Give its front width, front height and full surface area in square units.","s7ViewStudio",[1,7,5,2,318,0],[7,2,118],
  "Transfer the width from the top and the height from the right.","The front measures 7 by 2.","Double ~35+10+14~ to get 118 square units.","ordered");
ask("Open tray","A tray has inside base 12 cm by 8 cm and vertical sides 3 cm high. Ignore thickness. Give the base area, total wall area and card area without a lid in cm².","s7FacePairs",[12,8,3,0,1,320],[96,120,216],
  "The top is missing, but the base is present.","The base is 96 cm². The four walls cover ~2(36+24)=120~ cm².","This needs 216 cm² of card before tabs.","ordered");
ask("Matching lids","A box is 15 cm wide, 4 cm deep and 6 cm high. Give the card area for its lid alone and for its entire closed net, in cm².","s7FacePairs",[15,4,6,0,0,27],[60,348],
  "The lid matches the base.","The lid covers 60 cm².","Double the sum of 60, 90 and 24 for 348 cm².","ordered");
ask("Paper sleeve","A sleeve covers just the four vertical sides of a box 9 cm wide, 6 cm deep and 8 cm high. Give the distance round the base in cm and the sleeve area in cm² without overlap.","s7FacePairs",[9,6,8,1,0,335],[30,240],
  "Open out the four side faces into one strip.","The strip length is ~2(9+6)=30~ cm.","Its height is 8 cm, so the sleeve covers 240 cm².","ordered");
ask("Check the missing face","A closed cuboid has surface area 144 cm². The net loses one face measuring 7 cm by 4 cm. What area of card remains in cm²?","s7FacePairs",[7,4,4,0,1,32],116,
  "Only one rectangle has gone.","The lost rectangle covers 28 cm².","Subtract from the given total to leave 116 cm².");
ask("Can it be a cube?","A closed cuboid has three perpendicular views with dimensions 4 by 4, 4 by 7 and 4 by 7. Which statement must be true?","s7FacePairs",[4,4,7,0,0,330],"It has exactly two square faces.",
  "Each view has an opposite partner.","One pair is 4 by 4. The other four faces are 4 by 7.","Two square faces do not make a cube.",
  ["It must be a cube.","It has exactly two square faces.","It has three square faces."]);
ask("A cube from its view","A solid is known to be a cube. Its front view covers 49 cm². Give the edge length in cm and total surface area in cm².","s7ViewStudio",[1,7,7,7,325,0],[7,294],
  "Use the square area to find its edge.","Seven times seven gives 49, so the edge is 7 cm.","Six matching faces cover 294 cm².","ordered");

section("Card and paint",area,12,[18,19,20,21,22],"Convert areas and decide how many supplies to buy. Include only the faces and coats described.",
  ["Whole tins","A hut needs two coats over 35 m² of panels. The paint must cover 70 m² in all. If each tin covers 16 m², four tins cover only 64 m². Buy five tins."]);
ask("Four gift boxes","Four closed cube boxes each have edge 8 cm. Give the card area for one box and for all four in cm², ignoring tabs.","s7FacePairs",[8,8,8,0,0,34],[384,1536],
  "Use six squares per box.","One box needs ~6\\times64=384~ cm².","Four need ~4\\times384=1536~ cm².","ordered");
ask("A sheet of metal","A closed metal box measures 20 cm by 15 cm by 10 cm. Give the total area of metal in cm² and m², ignoring joins.","s7FacePairs",[20,15,10,1,0,335],[1300,0.13],
  "Convert after adding the six areas.","Double the sum of 300, 200 and 150 for 1300 cm².","Divide by 10 000 for 0.13 m².","ordered");
ask("Paint the kiosk","A kiosk is 4 m wide, 3 m deep and 2 m high. Paint four sides and the flat top once. A tin covers 12 m². Give the area in m² to paint, the number of whole tins needed and the unused coverage in m².","s7PaintTins",[4,3,2,1,12,0,320],[40,4,8],
  "Leave out the base. Check whether three tins will do.","The walls cover 28 m² and the roof covers 12 m². Three tins only cover 36 m².","Buy four tins. Their 48 m² of coverage leaves 8 m² spare.","ordered");
ask("Two coats on a container","Every face of a 5 m by 3 m by 2 m cuboid needs two coats. One tin covers 20 m² once. Give the surface area in m², total coverage required in m² and number of whole tins needed.","s7PaintTins",[5,3,2,2,20,1,35],[62,124,7],
  "Include the bottom. Double the area for two coats.","Each coat covers ~2(15+10+6)=62~ m². Two coats need 124 m².","Six tins cover only 120 m², so a seventh tin is necessary.","ordered");
ask("Only the sides","A display plinth is 6 m wide, 2 m deep and 3 m high. Give the area of the four vertical faces and the extra area needed for both horizontal faces, in m².","s7FacePairs",[6,2,3,0,0,25],[48,24],
  "Match vertical faces by their common height.","The four walls cover ~2(6+2)\\times3=48~ m².","The top and bottom together cover ~2\\times6\\times2=24~ m².","ordered");

section("Work backwards and compare",volume,13,[23,24,25,26,27,28],"Find missing lengths using equal faces. Contrast the surface of a solid with the space inside it.",
  ["Restore a cube","A cube has surface area 150 cm². One face has area 25 cm². A square of area 25 cm² has side 5 cm. The cube's volume is ~5^3=125~ cm³."]);
ask("From the net to the edge","The net of a closed cube uses 486 mm² of paper without tabs. What is the cube edge in mm?","s7FacePairs",[6,6,6,0,0,35],9,
  "Divide by six, then find a square root.","One square covers 81 mm².","Nine times nine makes 81. The edge length is 9 mm.");
ask("Reverse an open box","A box without a lid has a square base with side 5 cm. The base and four vertical faces use 105 cm² of card. Give the base area, area of one wall in cm² and wall height in cm.","s7FacePairs",[5,5,3,1,1,325],[25,20,4],
  "Take out just one base and share the rest equally.","The base covers 25 cm². The four walls cover 80 cm², or 20 cm² each.","Each wall is 5 cm wide, so its height is 4 cm.","ordered");
ask("Missing height","A closed box has a base 8 cm by 3 cm and surface area 158 cm². Give the area of the four walls in cm², distance round the base in cm and height in cm.","s7FacePairs",[8,3,4,0,0,31],[110,22,5],
  "Remove two horizontal faces. The walls form a strip.","Subtract 48 from 158 to get 110 cm². The strip is ~2(8+3)=22~ cm long.","Divide 110 by 22. The height is 5 cm.","ordered");
ask("Cube or cuboid?","A closed box has two 5 cm by 5 cm faces and four 5 cm by 9 cm faces. Give the number of distinct edge lengths, number of square faces and surface area in cm².","s7FacePairs",[5,5,9,0,0,322],[2,2,230],
  "Different edge lengths mean the box is not a cube.","The lengths are 5 and 9 cm. There are two squares.","The surface area is ~2\\times25+4\\times45=230~ cm².","ordered");
ask("Wrapping and filling","A closed cuboid measures 9 cm by 4 cm by 2 cm. Give the wrapping area in cm² and volume in cm³. Ignore overlap and thickness.","s7FacePairs",[9,4,2,2,0,28],[124,72],
  "Covering asks for six areas. Filling asks for three lengths multiplied.","Double ~36+18+8~ to obtain 124 cm².","The volume is ~9\\times4\\times2=72~ cm³.","ordered");
ask("A new pair of faces","Two cubes of edge 3 cm are joined along a complete face. What is the outside area in cm² of the new cuboid?","s7FacePairs",[6,3,3,2,0,318],90,
  "Which squares stop being outside faces?","Before joining, the cubes have twelve square faces of area 9 cm² each.","Two faces are hidden at the join. Ten squares remain outside, giving 90 cm².");

section("Exit · choose the measure",reader,6,[29,30,31],"Work without the net first. Check the face count in the model afterwards.");
ask("Exit · six squares","A cube has edge 11 mm. Find its surface area in mm².","s7FacePairs",[11,11,11,0,0,35],726,
  "Square the edge, then multiply by six.","Each face covers 121 mm².","Six faces give 726 mm².");
ask("Exit · labels on the box","A closed box is 8 cm wide, 7 cm deep and 2 cm high. Give the area of one top face and total surface area in cm².","s7FacePairs",[8,7,2,0,0,320],[56,172],
  "Start with the width and depth.","The top covers 56 cm².","Double the sum of 56, 16 and 14 to obtain 172 cm².","ordered");
ask("Exit · one more tin?","Paint four walls and the top of a block 3 m wide, 2 m deep and 2 m high. Give the area to paint in m² and the number of tins for one coat if each covers 8 m².","s7PaintTins",[3,2,2,1,8,0,30],[26,4],
  "The bottom is unpainted.","The walls cover 20 m². The top adds 6 m².","Three tins cover only 24 m². Four tins are needed.","ordered");

export const netFacesDeck=assemble(lowerLessons[78],groups,cards,{model:"s7FacePairs",seed:[7,4,3,1,0,330]},{
  hook:"A box is cut open and laid flat. Does it now take more paper? Match each face of the box to a rectangle on the net.",
  objective:"Use properties, views and nets of cubes and cuboids to find surface area and solve covering problems.",
  success:"I can match opposite faces, count just the surfaces required and explain the difference between surface area and volume.",
  codes:"7Gg.09 · 7Gg.06 · 7Gg.08 · 7Gg.04 · 7Gg.07",
  homework:"Measure a small box, draw a labelled net and calculate the area of card without tabs. Remove the lid. Check that subtracting its area gives the same answer as adding the five remaining faces.",
  examples,notes:[
    ["Net","A net lays the faces flat. A closed cuboid has three pairs of matching opposite faces."],
    ["Views","The front shows width and height, the top width and depth, the side depth and height."],
    ["Closed box","With width ~w~, depth ~d~ and height ~h~, use ~2(wd+wh+dh)~."],
    ["Cube","An edge of length ~s~ gives six square faces and total area ~6s^2~."],
    ["Covering","Leave out any unpainted faces. Multiply by the number of coats and buy enough whole tins."],
    ["Units","Area uses square units. Volume uses cubic units."]
  ]
});
