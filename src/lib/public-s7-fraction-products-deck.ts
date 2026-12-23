import {assemble,type Model} from "./public-lesson";
import {lowerLessons} from "./public-lower-lessons";
import {lessonCards} from "./public-lesson-builder";

const {groups,cards,examples,section,ask}=lessonCards<Model>();
const reader="lower-0862-s7-calculating-fractions";

section("An overlap shows a product",reader,10,[1,2,3,5,7,9],"Partition one whole in two directions. Count the overlap before writing a rule.",
  ["Read a grid","Divide a rectangle into five columns and three rows. Shade four columns. Take two of the three rows in that shaded part. The overlap covers eight of fifteen equal cells, so ~\\frac23\\times\\frac45=\\frac8{15}~."]);
ask("Split a third","A third of a sheet is shaded. Fold the whole sheet in half across the shading. What fraction of the original sheet is half of the shaded third?","frArea",[1,2,1,1],"1/6",
  "Count all the equal pieces after the second fold.","Three columns and two rows give six equal cells.","Only one cell is in half of that third, so the share is ~1/6~.","simplest");
ask("Count both directions","Draw a grid of four columns and five rows. Mark three columns. Take two of the five rows within that strip. Enter the cells in the overlap, the total cells and the simplified fraction in order.","frArea",[3,1,2,3],[6,20,"3/10"],
  "The marked region is three cells wide and two high.","It contains ~3\\times2=6~ cells. The full grid contains ~4\\times5=20~.","The product ~\\frac34\\times\\frac25=\\frac6{20}=\\frac3{10}~.","ordered");
ask("Try an eight-by-three grid","On a grid with eight columns and three rows, take two thirds of five eighths. Enter the overlap count, the total cell count and the simplified fraction.","frArea",[5,3,2,1],[10,24,"5/12"],
  "Draw five shaded columns. Use two rows.","The overlap contains ten cells out of twenty-four.","Divide both counts by 2. The share is ~5/12~.","ordered");
ask("One shaded row","Find ~\\frac14~ of ~\\frac25~. Give the answer in lowest terms.","frArea",[2,3,1,3],"1/10",
  "One row covers part of two columns.","Two cells out of twenty are selected.","~2/20=1/10~ of the whole.","simplest");
ask("Swap the order","Work out ~\\frac35\\times\\frac47~. Then swap the two fractions. Enter the overlap count in the first grid and the count in the turned grid.","frArea",[3,2,4,3],[12,12],
  "Compare three columns by four rows with four columns by three rows.","Both grids have 35 equal cells. Each overlap contains 12.","The fraction is ~12/35~ either way. Multiplying in reverse order preserves the product.","ordered");
ask("Square of a share","A square has three quarters of its width and three quarters of its height marked. What fraction of the whole square is the smaller rectangle?","frArea",[3,1,3,1],"9/16",
  "Make a four-by-four grid.","Nine cells lie in both selections.","~\\frac34\\times\\frac34=\\frac9{16}~.","simplest");
ask("Read the missing row count","A six-column, seven-row grid has four selected columns. The overlap fills 20 cells. Enter the number of selected rows and the fraction of all cells in the overlap.","frArea",[4,2,3,4],[5,"10/21"],
  "Each selected row contributes four cells.","~20\\div4=5~ rows. Set the selected rows to five and the other rows to two.","The full grid has 42 cells. The overlap is ~20/42=10/21~.","ordered");
ask("One column of a strip","A poster has seven equal columns. In one column, colour five of its six equal panels. Give the coloured fraction of the poster in lowest terms.","frArea",[1,6,5,1],"5/42",
  "Extend the row lines through the entire poster.","The poster has ~7\\times6=42~ equal cells.","Five are coloured, so the fraction is ~5/42~.","simplest");
ask("Predict a general rule","Each fraction selects part of one grid direction. In ~\\frac58\\times\\frac37~, enter the numerator and denominator before any simplification. State a rule that will work for other proper fractions.","frArea",[5,3,3,4],[15,56],
  "Which two numbers count selected parts? Which two count all parts?","Multiply selected counts ~5\\times3=15~ and total counts ~8\\times7=56~.","Multiply the numerators together and the denominators together. The overlap represents the product.","ordered");

section("Cancel factors carefully",reader,10,[10,11,12,14,15],"Use a common factor in the top and bottom of a product. Explain why a cancellation works.",
  ["A factor of one","In ~\\frac38\\times\\frac49~, both the top and the bottom contain a factor of 4 and a factor of 3. Dividing by both leaves ~\\frac12\\times\\frac13=\\frac16~."]);
ask("Simplify before multiplying","Calculate ~\\frac59\\times\\frac3{10}~ in lowest terms. Which two factors can you remove?","frProduct",[5,9,3,10],"1/6",
  "Look for factors 5 and 3 across the dividing line.","Divide 5 and 10 by 5, then 3 and 9 by 3.","The product becomes ~1/(3\\times2)=1/6~.","simplest");
ask("A factor of seven","Work out ~\\frac7{12}\\times\\frac67~. Give the answer in lowest terms.","frProduct",[7,12,6,7],"1/2",
  "One factor appears unchanged above and below.","The two 7s give a factor of one.","The remaining ~6/12~ simplifies to ~1/2~.","simplest");
ask("Cancel twice","Calculate ~\\frac8{15}\\times\\frac9{14}~. Enter the simplified numerator and denominator in order.","frProduct",[8,15,9,14],[12,35],
  "Reduce 8 with 14 and 9 with 15.","The remaining factors are 4 and 3 on top, 5 and 7 below.","The product is ~12/35~. Check by reducing ~72/210~.","ordered");
ask("Choose the easy factors","Calculate ~\\frac{11}{18}\\times\\frac6{11}~ in lowest terms.","frProduct",[11,18,6,11],"1/3",
  "A matching pair of elevens makes one.","Cancel the elevens to leave ~6/18~.","Divide by 6 to get ~1/3~.","simplest");
ask("Repair a cancellation","A pupil crosses out 3 and 6 in the two numerators of ~\\frac34\\times\\frac67~. Explain the mistake and enter the correct product in lowest terms.","frProduct",[3,4,6,7],"9/14",
  "A cancellation must divide both the top and bottom by the same factor.","Dividing both numerators would change only the top of the product. Instead reduce 6 and 4 by 2.","~\\frac32\\times\\frac37=\\frac9{14}~. The value is smaller than either original fraction.","simplest");
ask("Compare methods","For ~\\frac{12}{25}\\times\\frac{15}{16}~, enter the numerator before cancellation, then the simplified product as a fraction. Which method uses smaller numbers?","frProduct",[12,25,15,16],[180,"9/20"],
  "Multiply the numerators directly, then compare with cancelling first.","Direct multiplication gives ~180/400~. Simplify it by 20.","Cancelling 12 with 16 and 15 with 25 first gives ~3/5\\times3/4=9/20~ with smaller factors.","ordered");

section("Scale servings and areas",reader,8,[16,17,19,20],"Link a fraction of a quantity to the area of a rectangle. Distinguish length from area units.",
  ["Scale a recipe","A full bowl uses 80 g of oats. A smaller bowl uses three quarters of this. Half a small bowl needs ~\\frac12\\times\\frac34\\times80=30~ g."]);
ask("Change the serving","A full batch makes 60 small biscuits. A baker prepares two thirds of a batch and packs three fifths of those biscuits. Enter the number baked, the number packed and the packed fraction of a full batch.","s7Portions",[2,1,3,2,4,0],[40,24,"2/5"],
  "The second fraction acts on the biscuits already baked.","Two thirds of 60 gives 40. Three fifths of 40 gives 24.","The share of a full batch is ~24/60=2/5~.","ordered");
ask("A small window","A rectangular pane is ~\\frac56~ m wide and ~\\frac34~ m high. Find its area in square metres as a fraction in lowest terms.","frArea",[5,1,3,1],"5/8",
  "Imagine a square metre cut into six columns and four rows.","The pane covers fifteen of twenty-four cells.","The area is ~15/24=5/8~ square metres.","simplest");
ask("A label in centimetres","A rectangular label measures ~\\frac7{10}~ cm by ~\\frac45~ cm. Give the area in square centimetres as a fraction in simplest form.","frArea",[7,3,4,1],"14/25",
  "Multiply the lengths, keeping track of the units.","The overlap is 28 of 50 equal cells.","~28/50=14/25~ square centimetres.","simplest");
ask("Smaller in both directions","A rectangular mat is made using ~\\frac23~ of the width and ~\\frac35~ of the length of a larger mat. Find the fraction of the original area used, then the fraction left unused.","frArea",[2,1,3,2],["2/5","3/5"],
  "Compare areas by counting the small cells in both directions.","The new mat covers ~6/15=2/5~ of the original area.","The remaining share is ~1-2/5=3/5~.","ordered");
ask("Compare two grids","Two panels have equal area. The first has ~\\frac23~ of ~\\frac34~ shaded and the second has ~\\frac35~ of ~\\frac56~ shaded. Enter both shaded fractions. What do the different cell counts tell you?","frArea",[2,1,3,1],["1/2","1/2"],
  "Use the first grid, then change it to five columns and six rows.","The first region has ~6/12~ of its panel. The second has ~15/30~.","Both equal one half. The second grid uses more cells of smaller area.","ordered");

section("Which group is the whole?",reader,10,[21,22,24,25,26],"Decide whether the next share applies to the original group, a selected part or what remains.",
  ["Draw the smaller group first","Of 48 plants, three quarters flower. Half of those flowering plants are yellow. The second fraction uses 36 as its whole, so 18 plants are yellow. That is ~3/8~ of all the plants."]);
ask("Two selections","Of 90 badges, four fifths are metal. Two thirds of the metal badges are round. Enter the metal count, the round metal count and the fraction of all badges that are both.","s7Portions",[4,1,2,1,6,0],[72,48,"8/15"],
  "Take the second fraction of the first selection.","Four fifths of 90 gives 72. Two thirds of 72 gives 48.","~48/90=8/15~ of the full set are round metal badges.","ordered");
ask("Use what remains","A garden uses one quarter of its area for paths. Vegetables cover two thirds of the remaining ground. Enter the fraction of the entire garden for vegetables and the fraction still unused.","frStages",[1,3,2,1],["1/2","1/4"],
  "Cross out the path before measuring the vegetable area.","Three quarters remain. Two thirds of three quarters is ~6/12=1/2~.","Paths and vegetables use ~1/4+1/2=3/4~, leaving ~1/4~.","ordered");
ask("A second choice","A club has 84 books. Five sevenths are fiction and three quarters of the fiction books are mysteries. Enter the fiction count and the mystery count.","s7Portions",[5,2,3,1,3,0],[60,45],
  "Split 84 into seven equal groups.","Each group has 12 books. Five groups have 60.","Three quarters of 60 gives 45 mystery books.","ordered");
ask("Return to the original whole","A tank is three fifths full. A gardener uses one quarter of the water in it. Enter the fraction of the tank's capacity used and the fraction of capacity still filled.","frArea",[3,2,1,3],["3/20","9/20"],
  "Take a quarter of the water, not a quarter of the tank.","One quarter of three fifths equals three twentieths of capacity.","Initially twelve twentieths were filled. Removing three twentieths leaves nine twentieths.","ordered");
ask("Two stages of painting","A team paints ~2/5~ of a wall on Monday and ~3/4~ of what remains on Tuesday. Enter the fraction painted on Tuesday, then the total fraction painted.","frStages",[2,3,3,1],["9/20","17/20"],
  "Which fraction was unpainted at the start of Tuesday?","Three fifths remained, so ~3/4\\times3/5=9/20~ of the whole wall was painted on Tuesday.","Add Monday's ~8/20~ to get ~17/20~ painted.","ordered");
ask("Change the size, keep the share","In a batch of 72 cards, three quarters are blue and two thirds of the blue cards have a star. Repeat with 144 cards using the same fractions. Enter both counts of blue stars, then their common fraction of the batch.","s7Portions",[3,1,2,1,6,0],[36,72,"1/2"],
  "Double the number of cards per cell without changing either fraction.","The combined share is ~3/4\\times2/3=1/2~.","Half of 72 is 36 and half of 144 is 72. The count doubles and the share stays fixed.","ordered");

section("Estimate before calculating",reader,10,[27,28,29,31,32],"Place a product on a scale and compare it with both factors and a benchmark.",
  ["Use a nearby half","For ~\\frac49\\times\\frac34~, the first factor is just below a half. Half of three quarters is three eighths, so expect a product a little below three eighths. The exact product is a third."]);
ask("Half of an overlap","A grid has ten columns and eight rows. Five columns and six rows are selected. Enter the overlapping cell count, then the fraction of the whole in lowest terms.","frArea",[5,5,6,2],[30,"3/8"],
  "Half the columns are selected. Expect half of six eighths.","The overlap has 30 cells out of 80.","The fraction is ~30/80=3/8~.","ordered");
ask("Can the product grow?","Let A and B be positive fractions strictly below 1. Which statement must hold for their product?","s7ProductMark",[7,8,5,6,0],"It is smaller than both A and B",
  "Imagine taking only part of a positive amount.","Taking B of A gives less than A. Taking A of B gives less than B.","Both descriptions give the same product, so it lies below both factors.",["It is always below one half","It is smaller than both A and B","It exceeds one of the factors"]);
ask("Use an upper estimate","For ~\\frac5{11}\\times\\frac45~, replace ~5/11~ by the larger value ~1/2~. Enter the resulting upper estimate and then the exact product as fractions.","s7ProductMark",[5,11,4,5,0],["2/5","4/11"],
  "Multiplying the larger value by the same positive factor keeps it larger.","Half of four fifths is two fifths.","The exact product is ~4/11~ after cancelling 5. It lies below ~2/5~.","ordered");
ask("Use a lower estimate","Replace ~\\frac8{15}~ with ~\\frac12~ to estimate ~\\frac8{15}\\times\\frac34~. Give the lower estimate and the exact value as fractions.","s7ProductMark",[8,15,3,4,0],["3/8","2/5"],
  "Eight fifteenths exceeds a half because 16 exceeds 15.","Half of three quarters is three eighths.","~24/60=2/5~ is just above three eighths.","ordered");
ask("Trap a product","Use ~1/2<7/12<2/3~ to bound ~7/12\\times3/5~. Enter the lower bound, exact product and upper bound as fractions in increasing order.","s7ProductMark",[7,12,3,5,0],["3/10","7/20","2/5"],
  "Multiply each term by the same positive three fifths.","The lower and upper results are ~3/10~ and ~2/5~. The middle product is ~21/60=7/20~.","In twentieths the order is 6, 7, 8. The exact value lies strictly between the bounds.","ordered");
ask("Just above a half","For ~\\frac78\\times\\frac35~, give the exact product and its distance above one half as fractions.","s7ProductMark",[7,8,3,5,0],["21/40","1/40"],
  "Use fortieths so that a half is easy to see.","The product is ~21/40~. One half is ~20/40~.","The difference is ~1/40~.","ordered");

section("Combine the regions",reader,6,[33,34,35],"Recover a missing factor and decide when two shaded shares can be added.",
  ["Side by side","A left block is one third of the width and shaded to half height. A right block is the remaining two thirds and shaded to quarter height. Each contributes one sixth, making one third in total."]);
ask("Decode the missing number","In ~\\frac{n}{7}\\times\\frac35=\\frac{12}{35}~, what positive whole number is n? Explain using a grid.","frArea",[2,5,3,2],4,
  "Three rows cover n selected columns.","The overlap has 12 cells, so ~3n=12~ and n is 4.","Set four selected and three other columns. The grid gives twelve cells out of 35.");
ask("Join two coloured parts","A rectangle is split into a left block of width ~2/5~ and a right block of width ~3/5~ of the whole. Shade ~3/4~ of the height on the left and ~1/2~ on the right. Enter the two shaded areas as fractions of the whole, then the combined fraction.","s7JoinAreas",[2,3,4,3,2,0],["3/10","3/10","3/5"],
  "Use five columns and four rows. The blocks share only a boundary.","The left block contributes ~2/5\\times3/4=6/20~. The right contributes ~3/5\\times2/4=6/20~.","Each contributes ~3/10~. Together they give ~12/20=3/5~.","ordered");
ask("What does half mean here?","Three fifths of the seats are occupied. Half of the occupied seats are by a window. Which statement follows?","s7Portions",[3,2,1,1,6,1],"Three tenths of all seats are occupied window seats",
  "The phrase ‘half of the occupied seats’ gives the reference group.","The window group in question is half of three fifths of all seats.","This is three tenths of all seats. The number of empty window seats is unknown.",["Half of all seats are by a window","Three tenths of all seats are occupied window seats","Three fifths of the window seats are occupied"]);

section("Exit check",reader,6,[36,37,38],"Check a product, a reference group and an area.");
ask("Exit · simplify first","Calculate ~\\frac{10}{21}\\times\\frac7{15}~ and give the result in lowest terms.","frProduct",[10,21,7,15],"2/9",
  "Simplify 10 against 15 and 7 against 21.","The product reduces to ~2/3\\times1/3~.","The result is ~2/9~, smaller than either factor.","simplest");
ask("Exit · two groups","Of 120 cards, two thirds have pictures. Three eighths of the picture cards show animals. Enter the number of picture cards and the number of animal picture cards.","s7Portions",[2,1,3,5,5,0],[80,30],
  "The second selection uses only picture cards.","Two thirds of 120 gives 80.","Three eighths of 80 gives 30. This is a quarter of the original batch.","ordered");
ask("Exit · shaded area","The left half of a rectangular page is shaded to one third of its height. The right half is shaded to five sixths of its height. Give the combined fraction of the page shaded, in lowest terms.","s7JoinAreas",[1,1,6,2,5,0],"7/12",
  "Use two columns of six equal cells.","The left column has two shaded cells and the right has five.","Seven of the twelve equal cells are shaded, so the share is ~7/12~.","simplest");

export const fractionProductsDeck=assemble(lowerLessons[34],groups,cards,{model:"frArea",seed:[3,1,2,3]},{
  hook:"Shade part of a sheet, then take only part of the shading. How can you find the fraction of the whole sheet marked twice?",
  objective:"Estimate and multiply proper fractions using an area model, simplify by cancelling common factors and interpret a fraction of a selected group.",
  success:"I can explain the product rule from an overlap, check whether an answer fits a bound and identify the whole at each step.",
  codes:"7Nf.03 · 7Nf.04 · TWM.07",
  homework:"Draw a grid to show three fifths of seven eighths. Turn the grid through a right angle and explain what stays the same. Create a two-stage story using the fractions, choose an estimate and compare cancellation before and after multiplying.",
  examples,notes:[
    ["Overlap","Count selected rows times selected columns. Divide by all rows times all columns."],
    ["Product","~\\frac ab\\times\\frac cd=\\frac{ac}{bd}~ for positive denominators. Reduce the final fraction."],
    ["Cancel","Divide a top factor and a bottom factor by a common factor. This divides numerator and denominator by the same amount."],
    ["Reference group","The word of tells you what the next share acts on. If it acts on the remainder, find that remainder first."],
    ["Estimate","The product of two positive proper fractions lies below each factor. Compare with a simple nearby value such as one half."],
    ["Areas","Use the whole rectangle as one unit. Add disjoint shaded regions. Use square units when the side lengths have units."]
  ]
});
