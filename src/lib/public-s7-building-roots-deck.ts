import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-powers-order",factors="lower-0862-s7-factors-multiples";

section("Read the small raised number",reader,5,[1,3,5],"A square uses two equal factors. A cube uses three. The small raised number tells you how many copies to multiply. Apply powers before addition or subtraction.",
  ["Three copies, not three times","~4^3=4\\times4\\times4=64~. By contrast, ~4\\times3=12~. Try making a block four units wide, deep and high."]);
ask("Six by six","Calculate ~6^2~ and ~6\\times2~ in that order. Which describes the tiles in a square six tiles wide?",
  "tiles",[6],[36,12],"Count six rows of six for the square.",
  "Squaring means ~6\\times6=36~ tiles.","The second calculation makes only two rows, or 12 tiles.","ordered");
ask("Cube or triple","Give ~5^3~ and ~3\\times5~ in order.",
  "stack",[5,3,28],[125,15],"A complete cube with edge 5 needs five layers. Fill the frame.",
  "Five layers of 25 give ~5^3=125~.","Three groups of 5 give 15. The exponent counts repeated factors.","ordered");
ask("A square inside a calculation","Find ~2+3^2~ and ~(2+3)^2~ in that order.",
  "order",[2,3,1],[11,25],"In the first calculation only 3 is squared.",
  "Square 3 first. The value is ~2+9=11~.","With brackets the base becomes 5 and its square is 25.","ordered");
ask("Layers and one extra cube","Find ~2^3+1~ and ~(2+1)^3~ in that order.",
  "stack",[3,2,22],[9,27],"Compare adding one small cube with increasing every edge by one.",
  "Eight cubes and one more give 9.","A complete cube with edge 3 has ~3\\times3\\times3=27~ units of volume.","ordered");
ask("Too few square tiles","You have 43 tiles. Find the sides of the largest complete square you can fill and the next larger square, in that order.",
  "bounds",[43,2,5],[6,7],"Find two consecutive squares either side of 43.",
  "The squares are ~6^2=36~ and ~7^2=49~.","A side of 6 fits. A side of 7 needs more tiles than you have.","ordered");
ask("A nearly full crate","With 110 unit cubes, find the greatest whole edge of a complete cube you can build and the edge of the next bigger cube.",
  "bounds",[110,3,3],[4,5],"Compare 110 with the cubes of 4 and 5.",
  "The two volumes are 64 and 125.","There are enough units for an edge of 4 but not enough for an edge of 5.","ordered");

section("Undo a square",reader,5,[7,10,13],"The square root symbol gives the non-negative number that squares to the value inside it. A square with area 25 square units has side 5 units. Check by multiplying the side by itself.",
  ["Read in both directions","A square of side 8 cm has area ~8^2=64~ cm². Starting with area 64 cm² gives side ~\\sqrt{64}=8~ cm. The two operations undo each other."]);
ask("Forward and back","Find ~7^2~. Then take the square root of that answer.",
  "machine",[7,2],[49,7],"Use two equal factors, then recover one of them.",
  "Seven sevens give 49.","The square root of 49 is 7 because 7 is non-negative and its square is 49.","ordered");
ask("One and zero","Find ~\\sqrt{1}~ followed by ~\\sqrt{0}~.",
  "machine",[0,2],[1,0],"Test 0 and 1 by squaring them.",
  "One times one equals one.","Zero times zero equals zero. The roots in order are 1 and 0.","ordered");
ask("A tiled panel","A square panel contains 81 equal tiles. Give the tiles per row, then the number of tiles in its first two complete rows.",
  "tiles",[9],[9,18],"Each row has as many tiles as there are rows.",
  "The side count is ~\\sqrt{81}=9~.","Two rows hold ~2\\times9=18~ tiles.","ordered");
ask("Missing side, then boundary","A square court has area 121 m². Give its side in metres and then its perimeter in metres.",
  "tiles",[11],[11,44],"Recover one side before counting four sides.",
  "The side is ~\\sqrt{121}=11~ m.","Four sides measure ~4\\times11=44~ m.","ordered");
ask("The border comes off","A square board is 12 tiles wide. Remove a border one tile thick along every edge. Give the inner side length, then its area in tiles.",
  "tiles",[12],[10,100],"A row loses one tile at each end.",
  "The inner width is ~12-2=10~.","The remaining square contains ~10^2=100~ tiles.","ordered");
ask("Change the side","The side of a square grows from 9 units to 13 units. Give the old and new areas in square units.",
  "tiles",[13],[81,169],"Square each length separately.",
  "The original area is ~9\\times9=81~.","The new area is ~13\\times13=169~.","ordered");
ask("Side length from a drawing","A square on centimetre paper covers 144 little squares. Draw a sketch to convince a partner of the side length. Enter the side length in cm, then the number of little squares in half the rows.",
  "tiles",[12],[12,72],"Each little square has side 1 cm. Show equal rows and columns.",
  "A 12 by 12 array accounts for all 144 squares, so the side is 12 cm.","Half the rows means six rows of twelve, giving 72 little squares.","ordered");

section("Build in layers",reader,5,[14,16,20],"A cube with edge n units has n rows of n units in each layer and n layers. A square counts one face. A cube counts the entire solid. Rotate the model to check.",
  ["One layer at a time","For edge 3, a layer contains ~3^2=9~ unit cubes. Stack three layers and the cube contains ~3^3=27~ unit cubes."]);
ask("Look down on the block","A cube is 4 units along each edge. Give the number of unit cubes in one horizontal layer and the number in the complete cube.",
  "stack",[4,1,26],[16,64],"Fill one layer, then increase the layer count to 4.",
  "One layer is ~4\\times4=16~.","There are four layers, making ~4\\times16=64~.","ordered");
ask("A cube of edge six","For edge 6 cm, give the area of one square face in cm², then the volume of the cube in cm³.",
  "stack",[6,1,34],[36,216],"The face is two-dimensional. The volume counts six layers.",
  "The face area is ~6^2=36~ cm².","The volume is ~6^3=216~ cm³.","ordered");
ask("Stop halfway","Build four complete layers of a cube with edge 8 units. How many unit cubes are already in place and how many more complete the cube?",
  "stack",[8,4,48],[256,256],"Find the count in each layer. How many layers are missing?",
  "Each layer contains 64. Four layers use ~4\\times64=256~.","Four more layers remain, so another 256 unit cubes are needed.","ordered");
ask("A gap at the top","A frame for a cube with edge 5 units has three full layers. Give the number of missing layers and the number of missing unit cubes.",
  "stack",[5,3,19],[2,50],"Each missing layer is a complete square.",
  "There are ~5-3=2~ missing layers.","Two squares of 25 require 50 unit cubes.","ordered");
ask("Read the size from a layer","One horizontal layer of a solid cube contains 49 unit cubes. Give the edge length in units and the number of unit cubes in the complete solid.",
  "stack",[7,1,54],[7,343],"The top view is a square of area 49.",
  "Use ~\\sqrt{49}=7~ to find the edge.","Stack seven layers of 49 to give 343.","ordered");
ask("A small box inside a large one","Compare complete cubes of edge 2 cm and 4 cm. Enter their volumes in cm³, smaller first, then the larger volume divided by the smaller.",
  "stack",[4,4,28],[8,64,8],"Double the edge in all three directions.",
  "Cubing the two edges gives 8 and 64.","The ratio of volumes is ~64\\div8=8~. Each dimension has doubled.","ordered");
ask("Predict before you turn","A solid cube has edge 9 units. Give its layer count, its number of unit cubes per layer and its total number of unit cubes. Turn the model and explain why the total is unchanged.",
  "stack",[9,9,38],[9,81,729],"Rotation changes the view. Count layers, including the hidden ones.",
  "The cube has 9 layers with ~9^2=81~ in each.","The volume is ~9\\times81=729~. The same unit cubes remain when you turn it.","ordered");

section("Recover an edge from a volume",reader,6,[21,24,27],"The cube root reverses cubing. Ask which three equal factors give the volume. Show the correct edge by rebuilding the cube. Give a length in linear units.",
  ["Read the small 3","~\\sqrt[3]{125}=5~ because ~5\\times5\\times5=125~. The small 3 tells us to find a cube root. It does not mean divide by three."]);
ask("An edge and its check","Give ~\\sqrt[3]{27}~, then the product of three copies of your answer.",
  "machine",[3,3],[3,27],"Try a cube three units wide.",
  "Three copies of 3 multiplied together give 27, so the root is 3.","Cubing 3 checks the answer and returns 27.","ordered");
ask("A small collection","Give the cube roots of 0, 1 and 8 in order.",
  "machine",[2,3],[0,1,2],"Cube the smallest non-negative integers.",
  "The cubes of 0 and 1 are themselves.","The cube of 2 is 8. The three roots are 0, 1 and 2.","ordered");
ask("A cube of 64 blocks","A solid cube uses exactly 64 unit blocks. Give its edge length in units and the number of blocks in its bottom layer.",
  "stack",[4,4,17],[4,16],"A complete cube has as many layers as blocks along one side.",
  "The cube root of 64 is 4.","Each layer contains ~4\\times4=16~ blocks.","ordered");
ask("Two meanings of 64","A square has area 64 cm². A cube has volume 64 cm³. Give the square's side and the cube's edge in cm, in that order. Explain the different answers.",
  "machine",[8,2],[8,4],"One measurement uses two equal dimensions and the other uses three.",
  "The square side is ~\\sqrt{64}=8~ because two factors of 8 give 64.","The cube edge is ~\\sqrt[3]{64}=4~ because three factors of 4 give 64.","ordered");
ask("One top layer removed","A complete cube uses 216 blocks. Enter its edge length in blocks, then the block count after one whole layer is removed.",
  "stack",[6,5,66],[6,180],"Recover the edge first, then square it to count one layer.",
  "The edge is 6, since ~6^3=216~.","One layer contains 36, leaving ~216-36=180~ blocks.","ordered");
ask("Recover two edges","The volumes of two cubes are 343 cm³ and 512 cm³. Give their edges in the same order, then the difference in length, all in cm.",
  "machine",[7,3],[7,8,1],"Compare the cubes of 7 and 8.",
  "Seven layers of 49 give 343. Eight layers of 64 give 512.","The edges are 7 cm and 8 cm and differ by 1 cm.","ordered");
ask("A thousand small cubes","A cube has volume 1000 cm³. Someone divided 1000 by 3 to look for the edge. Give the correct edge in cm followed by the area of one face in cm². Explain the check.",
  "stack",[10,10,38],[10,100],"The edge is a repeated factor. Three equal lengths are multiplied.",
  "The edge is 10 cm, since ~10\\times10\\times10=1000~.","One face has area ~10\\times10=100~ cm². Ten such layers confirm the volume.","ordered");

section("Make a net and convince someone",reader,5,[28,31],"A cube net has six equal square faces. Its area counts the outside paper, while the cube's volume counts the space inside. Sketch the net and label the length of one edge.",
  ["Paper and space","Six squares of side 2 cm use ~6\\times4=24~ cm² of paper, ignoring tabs. Fold the net. A solid filling the cube would occupy ~2^3=8~ cm³."]);
ask("Measure one square","A cube net has faces of area 25 cm² each. Find the length of one edge in cm, then the volume of the folded cube in cm³.",
  "stack",[5,5,25],[5,125],"Take the square root of one face area. Cube the resulting length.",
  "The edge is ~\\sqrt{25}=5~ cm.","The volume is ~5\\times5\\times5=125~ cm³.","ordered");
ask("Plan the paper","A cube of volume 27 cm³ needs a net. Excluding tabs, find the area of one face and of the whole net, both in cm².",
  "stack",[3,3,20],[9,54],"First recover the edge from the volume.",
  "The edge is ~\\sqrt[3]{27}=3~ cm, giving face area 9 cm².","Six equal faces have total area ~6\\times9=54~ cm².","ordered");
ask("Work back from the net","A net of six equal square faces uses 216 cm² of paper, ignoring tabs. Find the area of one face in cm², the edge in cm and the volume in cm³.",
  "stack",[6,6,27],[36,6,216],"Divide the paper area by 6 before taking a square root.",
  "Each face has area ~216\\div6=36~ cm², so the edge measures 6 cm.","The volume is ~6^3=216~ cm³. The numerical values happen to match, but the units differ.","ordered");
ask("Fold a proof","On centimetre paper draw four squares in a row, each 4 cm by 4 cm. Add one square above the second and one below it. Fold the net or use layout 1 in the model. Give the number of faces, the area of the paper in cm² and the enclosed volume in cm³, ignoring tabs.",
  "netHinge",[1,0,26,2],[6,96,64],"Move the fold from 0° to 90°. Turn the cube and explain how each of the six panels is used.",
  "The four squares wrap around and the extra two close the ends. Six faces of 16 cm² use 96 cm².","The edge stays 4 cm. Four layers of 16 unit cubes give ~4^3=64~ cm³.","ordered");

section("Between two powers",reader,5,[32,35,37],"Place a root between consecutive whole numbers by comparing their squares or cubes with the number inside the root sign. If a power matches exactly, give the exact root.",
  ["Box in a root","Since ~4^3=64~ and ~5^3=125~, the cube root of 90 is strictly between 4 and 5. You can give the interval without a calculator."]);
ask("Locate the square root of 58","Give the consecutive whole numbers on either side of ~\\sqrt{58}~, smaller first.",
  "bounds",[58,2,6],[7,8],"The squares you want straddle 58.",
  "Compare ~7^2=49~ with ~8^2=64~.","Since ~49<58<64~, the answer lies between 7 and 8.","ordered");
ask("Just over a square","Give consecutive whole numbers below and above ~\\sqrt{101}~.",
  "bounds",[101,2,9],[10,11],"Check the square of 10 first.",
  "The neighbouring squares are 100 and 121.","Since 101 is just above 100, its root is above 10 and below 11.","ordered");
ask("Just below a square","Find consecutive whole numbers below and above ~\\sqrt{195}~.",
  "bounds",[195,2,12],[13,14],"Look for the first square greater than 195.",
  "The squares ~13^2=169~ and ~14^2=196~ surround 195.","The square root is between 13 and 14.","ordered");
ask("Locate the cube root of 200","Give the consecutive integers on either side of ~\\sqrt[3]{200}~, smaller first.",
  "bounds",[200,3,4],[5,6],"Use cubes instead of squares.",
  "Compare ~5^3=125~ and ~6^3=216~ with 200.","The volume lies between them, so the edge lies between 5 and 6.","ordered");
ask("Between two cubes","Give the whole numbers immediately below and above ~\\sqrt[3]{500}~.",
  "bounds",[500,3,6],[7,8],"Try the volume for edge 8.",
  "The cubes of 7 and 8 are 343 and 512.","Since 500 is between these, the cube root lies between 7 and 8.","ordered");
ask("Same target, different roots","Give the whole number immediately below ~\\sqrt{90}~ followed by the whole number immediately below ~\\sqrt[3]{90}~.",
  "bounds",[90,2,8],[9,4],"Change the root index in the model and compare both lower guesses.",
  "The squares 81 and 100 place the first root between 9 and 10.","The cubes 64 and 125 place the second between 4 and 5. The required lower numbers are 9 and 4.","ordered");

section("Group the factors",factors,5,[38,41,45],"A number built from pairs of equal prime factors is a square. Take one copy from each pair for its square root. For a cube, group equal primes in threes. A prime is a whole number greater than 1 with exactly two positive factors.",
  ["Take one of each","The product ~2\\times2\\times5\\times5~ has two pairs. Take one 2 and one 5 for the root ~2\\times5=10~. Check by squaring 10 to get 100."]);
ask("Read two pairs","The number ~2\\times2\\times3\\times3~ is a square. Give the product and its square root.",
  "rootPacks",[36,2],[36,6],"Regroup into two equal products.",
  "Rewrite as ~(2\\times3)\\times(2\\times3)~.","This gives 36. One copy of the group is 6, the square root.","ordered");
ask("Three pairs of twos","Six copies of 2 are multiplied. Give the number of equal pairs of twos, then the square root of the product.",
  "rootPacks",[64,2],[3,8],"One 2 comes from each pair.",
  "There are three pairs.","Multiply the three selected twos to get ~2\\times2\\times2=8~. Its square is 64.","ordered");
ask("A pair of sevens","The factors are 2, 7, 2 and 7. Find their product, then its square root.",
  "rootPacks",[196,2],[196,14],"Bring one 2 and one 7 together twice.",
  "The product is ~14\\times14=196~.","Taking one 2 and one 7 gives the square root 14.","ordered");
ask("Switch to triples","A product uses three copies of 2 and three copies of 3. Give its cube root, then the original product.",
  "rootPacks",[216,3],[6,216],"Make three equal groups, each containing 2 and 3.",
  "One copy from each triple gives ~2\\times3=6~.","Cubing 6 gives ~6\\times6\\times6=216~.","ordered");
ask("The same factors regrouped","A product uses six copies of 2. Give the number of complete triples and the cube root of the product.",
  "rootPacks",[64,3],[2,4],"This time select one copy from every three.",
  "Six twos make two triples. Select one 2 from each triple.","The cube root is ~2\\times2=4~. Check that ~4^3=64~.","ordered");
ask("A factor left alone","Find the smallest positive integer to multiply 18 by to make a square. Then give the square root of the new number.",
  "rootPacks",[18,2],[2,6],"Write 18 as 2 times 3 times 3.",
  "The two threes form a pair. The lone 2 needs another 2.","Multiplying by 2 gives 36, with square root 6. The only smaller positive multiplier, 1, leaves 18 unchanged.","ordered");
ask("Complete a pair","Find the least positive multiplier that makes 75 a square. Give that multiplier and the resulting square root.",
  "rootPacks",[75,2],[3,15],"The factorisation is ~3\\times5\\times5~.",
  "Only 3 lacks a partner, so every successful multiplier must contain 3.","The least is 3. The new square is 225, with root 15.","ordered");
ask("Complete the triples","Find the least positive multiplier to turn 54 into a cube and then give the cube root of the result.",
  "rootPacks",[54,3],[4,6],"Write 54 as one 2 and three threes.",
  "The threes have a complete triple. Two more twos are needed, so the least multiplier is ~2\\times2=4~.","The result is ~54\\times4=216~, with cube root 6.","ordered");
ask("Two unfinished groups","Find the least positive multiplier that turns 12 into a cube. Give the multiplier and the cube you obtain.",
  "rootPacks",[12,3],[18,216],"Complete the triple of twos and the triple of threes.",
  "Since ~12=2\\times2\\times3~, one 2 and two threes are missing.","The multiplier must contain ~2\\times3\\times3=18~. Multiplying gives 216, or ~6^3~.","ordered");
ask("A complete group already","Find the least positive multiplier that makes 125 a cube, then give the cube root of that cube.",
  "rootPacks",[125,3],[1,5],"Is anything missing from ~5\\times5\\times5~?",
  "125 is already a cube, so multiplying by 1 is enough.","The cube root is 5. The multiplier and the root are different numbers.","ordered");

section("Use a factor list as evidence",factors,5,[48,51,55],"A square has an equal pair in its list of factor pairs. Count the middle factor only once. Use this evidence to explain why the number of different factors of a square is odd.",
  ["A pair that meets itself","The pairs of 16 are 1 and 16, 2 and 8, 4 and 4. There are two unequal pairs and one repeated middle factor. That gives five distinct positive factors."]);
ask("Square factors of 36","Give every positive factor of 36 that is itself a square. Include 1.",
  "s7Pairs",[36,36,2],[1,4,9,36],"Test square numbers up to and including 36.",
  "The possible squares are 1, 4, 9, 16, 25 and 36.","16 and 25 do not divide 36. The other four do.");
ask("Cube factors of 64","List the positive factors of 64 that are also cube numbers.",
  "s7Pairs",[64,64,2],[1,8,64],"Test the cubes of 1, 2, 3 and 4.",
  "The possible cubes are 1, 8, 27 and 64.","Only 27 fails. Both 1 and the whole number 64 count.");
ask("Square factors in common","Give all square numbers that divide both 72 and 48 exactly.",
  "s7Pairs",[72,48,2],[1,4],"List the common factors, then remove all non-squares.",
  "The HCF is 24. Its factors are 1, 2, 3, 4, 6, 8, 12 and 24.","Only 1 and 4 are squares.");
ask("Odd factor counts","Which numbers in 25, 28, 36, 48, 49 have an odd number of different positive factors? List every such number.",
  "s7Pairs",[25,28,1],[25,36,49],"Look for an equal pair. Change the two numbers in the model to test every candidate.",
  "Only 25, 36 and 49 have pairs of equal factors, namely 5, 6 and 7 paired with themselves.","Each unequal pair contributes two factors and the equal pair contributes just one. That makes the total odd.");
ask("Explain the extra factor","Why does 81 have an odd number of different positive factors?",
  "s7Pairs",[81,81,3],"The pair 9 and 9 contributes one distinct factor","Compare the contributions of equal and unequal pairs.",
  "The pairs are 1 with 81, 3 with 27 and 9 with 9.","The last pair contributes just one different factor. There are five in total.",["All odd numbers do","It ends in 1","The pair 9 and 9 contributes one distinct factor"]);
ask("A hidden square","A square number between 40 and 60 has just three positive factors. What is it?",
  "s7Pairs",[49,49,2],49,"Look between the squares of 6 and 8.",
  "Only ~7^2=49~ lies in that interval.","The factor pairs 1 with 49 and 7 with 7 give exactly three factors, 1, 7 and 49.");
ask("Always or sometimes?","Which claim about a positive square number is always true?",
  "s7Pairs",[16,25,2],"It has an equal factor pair","Test an even square and an odd square before deciding.",
  "The squares 16 and 25 show that neither even nor odd is compulsory.","A square has the form ~n\\times n~, so an equal pair is guaranteed.",["It is even","It is odd","It has an equal factor pair"]);
ask("Challenge a cube claim","A pupil thinks every cube has an odd number of positive factors. Which cube is a counterexample?",
  "s7Pairs",[8,64,1],"8","An odd factor count requires a square as well.",
  "The cube 8 has factors 1, 2, 4, 8. Its count is even.","The other choices 1 and 64 are squares and cubes. They have odd factor counts.",["1","8","64"]);
ask("Two tests at once","Find the only integer greater than 1 and below 100 that is both a square and a cube.",
  "s7Pairs",[64,64,3],64,"List the cubes first. There are fewer of them.",
  "The cubes to check are 8, 27 and 64.","Only 64 has an equal pair. It equals ~8^2~ and ~4^3~.");

section("Compare the gaps",reader,5,[57,59],"When a side increases by one, the power changes by more than one. Compare consecutive squares and consecutive cubes. State exactly which two numbers you have subtracted.",
  ["Consecutive cubes","The increase from ~2^3~ to ~3^3~ is ~27-8=19~. Raising a number to a power and then subtracting is different from raising the difference to that power."]);
ask("From four to five","Give the increase from ~4^2~ to ~5^2~, then the increase from ~4^3~ to ~5^3~.",
  "s7PowerGap",[4,2],[9,61],"Evaluate each power first. Use the two buttons to compare.",
  "The squares differ by ~25-16=9~.","The cubes differ by ~125-64=61~.","ordered");
ask("Find a jump of thirteen","Which change gives a square-number gap of 13?",
  "s7PowerGap",[5,2],"6² to 7²","Compare the next square with the previous square.",
  "The three differences are ~36-25=11~, ~49-36=13~ and ~64-49=15~.","The middle change, from the square of 6 to the square of 7, gives 13.",["5² to 6²","6² to 7²","7² to 8²"]);
ask("Watch the gaps grow","Give the gaps from ~5^2~ to ~6^2~ and from ~6^2~ to ~7^2~, then the increase in the gap itself.",
  "s7PowerGap",[5,2],[11,13,2],"Compute two differences and compare them.",
  "The gaps are ~36-25=11~ and ~49-36=13~.","The second exceeds the first by ~13-11=2~.","ordered");

section("Fit cubes into a square pattern",reader,5,[60,63,65],"Investigation. In the model, each coloured band has as many unit squares as a cube number. Add bands and compare their total area with the square of the sum of the first few counting numbers.",
  ["The first two bands","The side grows from 1 to ~1+2=3~. The new band covers ~3^2-1^2=8~ squares, exactly ~2^3~. The total is ~1^3+2^3=9~."]);
ask("Add the third band","Find ~1^3+2^3+3^3~ and then the square root of the sum.",
  "s7CubeSum",[3,1],[36,6],"Evaluate the cubes before adding. Count the side of the completed square.",
  "The sum is ~1+8+27=36~.","The square has side ~\\sqrt{36}=6~, the same as ~1+2+3~.","ordered");
ask("Predict the fourth band","A square of side 6 is extended to side 10. Give the area added and the total area, in that order.",
  "s7CubeSum",[4,1],[64,100],"Subtract the two square areas for the new band.",
  "The new band adds ~10^2-6^2=64~ squares, equal to ~4^3~.","The whole square has area 100 square units.","ordered");
ask("Fifth stage","Use the pattern to predict ~1^3+2^3+3^3+4^3+5^3~. Give the total, then its square root.",
  "s7CubeSum",[5,0],[225,15],"Add 5 to the previous side, 10. Check by adding the new cube.",
  "The previous total is 100. Adding ~5^3=125~ gives 225.","The root is 15, which is the side ~1+2+3+4+5~.","ordered");
ask("Two rectangles, one band","At stage 5 the old square has side 10 and the enlarged square side 15. Which expression counts just the new band without counting the corner twice?",
  "s7CubeSum",[5,1],"5 × 15 + 5 × 10","Take the entire bottom strip first. What length remains at the right?",
  "A bottom strip of width 5 across all 15 units accounts for 75. Above that strip on the right there are 5 columns of height 10, adding 50.","The band has area ~75+50=125~. Two full strips would count the corner twice.",["5 × 15 + 5 × 15","5 × 15 + 5 × 10","5 × 10 + 5 × 10"]);
ask("A sixth band","The first five cube numbers add to 225. What is the sum of the first six cube numbers?",
  "s7CubeSum",[6,0],441,"Add the next cube, not the next square.",
  "The sixth cube is ~6^3=216~.","The total is ~225+216=441~. The completed side is 21 and ~21^2=441~.");
ask("What does the picture justify?","For stage 4, which statement explains why the new band has the same area as the value of ~4^3~?",
  "s7CubeSum",[4,1],"4 × (10 + 6) = 4 × 16","The two strips have a common width. Compare their combined lengths with the square of 4.",
  "A strip 4 by 10 and a strip 4 by 6 form the band. Their total is ~4\\times(10+6)~.","The length sum 16 equals ~4^2~, so the area is ~4\\times4^2=4^3~.",["4 × (10 − 6) = 16","4 × (10 + 6) = 4 × 16","10 + 6 = 16"]);

section("Count odd borders",reader,4,[66,69],"Growing a square by one unit adds a row and a column that meet at a corner. Count that corner once. The border totals follow the odd numbers.",
  ["From three to four","A new row of four and three more tiles at the side give seven new tiles. This agrees with ~4^2-3^2=16-9=7~."]);
ask("Expand a square","Extend a square of side 8 to one of side 9. Give the number of new tiles and the new total.",
  "tiles",[9],[17,81],"Count a row of 9 and the remaining part of the column.",
  "A complete row adds 9 and the uncounted part of the column adds 8. That makes 17 new tiles.","The new square contains ~64+17=81~ tiles.","ordered");
ask("Work backwards with odd numbers","Starting from 49, subtract 1, then 3, then 5 and so on until you reach zero. Give the number of subtractions and the last number subtracted.",
  "odds",[49,1],[7,13],"Each odd number accounts for a square border.",
  "The first seven odd numbers ~1+3+5+7+9+11+13~ total 49.","It takes seven subtractions. The last is 13.","ordered");
ask("Remove a border","A square mosaic contains 100 tiles. Remove the final row and the final column, counting their shared tile once. How many tiles are removed?",
  "tiles",[10],19,"The side is the square root of 100.",
  "There are 10 tiles in the row and 9 more in the column.","The border contains 19. Check that ~100-19=81~ is the next smaller square.");
ask("Make a convincing argument","Why is the increase from any whole square side length to the next always an odd number of tiles?",
  "tiles",[7],"The two parts of the new border have consecutive lengths","Take the whole new row, then the uncounted part of the new column.",
  "If the old side is n, add a row of ~n+1~ and a further n tiles along the side.","The total is ~2n+1~, one more than an even number. This works for any positive whole side length.",["All square numbers are odd","The two parts of the new border have consecutive lengths","The two parts have equal lengths"]);

section("Exit check",reader,5,[70,71,72],"Recover an edge, bracket a root and use a drawing to justify a pattern.");
ask("Exit · side and edge","Give the side of a square of area 225 cm², then the edge of a cube of volume 125 cm³, both in cm.",
  "tiles",[15],[15,5],"Choose a square root for area and a cube root for volume.",
  "The square side is 15 because ~15\\times15=225~.","The cube edge is 5 because ~5\\times5\\times5=125~.","ordered");
ask("Exit · two bounds","Find the consecutive integers immediately below and above ~\\sqrt[3]{300}~.",
  "bounds",[300,3,5],[6,7],"Compare the target with cubes on each side.",
  "The cubes of 6 and 7 are 216 and 343.","Since ~216<300<343~, the cube root is between 6 and 7.","ordered");
ask("Exit · a border of 23","A square grows by one tile along each dimension. Its new row and column together add 23 tiles. How many tiles long is the new side?",
  "tiles",[10],12,"Split 23 into two consecutive numbers.",
  "The two parts of the border have lengths 12 and 11. The full new row is the longer part.","So the new side is 12. Check that ~144-121=23~.");

export const buildingRootsDeck=assemble(lowerLessons[5],groups,cards,{model:"stack",seed:[4,1,30]},{
  hook:"You have 64 identical blocks. Can you arrange them in one square layer? Can you also make a solid cube? Why do these two arrangements have different edge lengths?",
  objective:"Relate squares and cubes to their inverse roots. Recover lengths, bound roots and use a model or a calculation to convince someone.",
  success:"I can choose the right root, check it with a power, and explain my reasoning using layers, a net or a border.",
  codes:"7Ni.06 · TWM.04 · Revisit 7Ni.02 and 7Ni.04",
  homework:"Draw a net for a cube with volume 125 cm³. Label an edge and the area of a face. Explain to a partner how the net sets the edge length and why five layers fill the cube. Compare with a square of area 125 cm² by bounding its side.",
  examples,notes:[
    ["Square","Multiply two equal factors. A square of side 7 cm has area ~7^2=49~ cm². The side is ~\\sqrt{49}=7~ cm."],
    ["Cube","Multiply three equal factors. A cube of edge 3 cm has volume ~3^3=27~ cm³. The edge is ~\\sqrt[3]{27}=3~ cm."],
    ["Inverse","On non-negative inputs, a root reverses the matching power. Check the length by squaring or cubing it. A square root sign gives the non-negative root."],
    ["Bounds","Try neighbouring powers. Since ~8^2<70<9^2~, the square root of 70 lies between 8 and 9."],
    ["Factor pairs","A positive square has an equal factor pair and an odd number of distinct positive factors. To recognise a cube in a prime factor list, group identical factors in threes."],
    ["Evidence","Draw rows and columns for area, or stack square layers for volume. A net counts the outside surface. Each new square border adds two consecutive counts of tiles."]
  ]
});
