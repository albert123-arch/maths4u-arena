export type CircleStudio = "locus" | "reconstruction" | "circumcircle" | "intersection" | "tangent" | "relationships" | "chord";
export type Point = [number, number];
export type Tool = "point" | "line" | "circle" | "segment";
export type Shape = { type: "point"; a: Point } | { type: Exclude<Tool, "point">; a: Point; b: Point };
export type Given = Shape & { label?: string };
type Goal = Shape[][];
type Case = {
  name: string;
  prompt: string;
  given: Given[];
  goal: Goal;
  classification?: keyof typeof circleRelations;
  reasoning: string;
};

export const circleRelations = {
  apart: "Separate externally",
  external: "External tangency",
  crossed: "Two intersections",
  internal: "Internal tangency",
  nested: "One strictly inside the other",
  concentric: "Concentric with different radii",
  coincident: "Coincident",
};

const point = (a: Point, label?: string): Given => ({ type: "point", a, label });
const line = (a: Point, b: Point): Shape => ({ type: "line", a, b });
const segment = (a: Point, b: Point): Shape => ({ type: "segment", a, b });
const circle = (a: Point, b: Point): Shape => ({ type: "circle", a, b });
const origin: Point = [0, 0];
const xAxis = line([0, 0], [1, 0]);
const yAxis = line([0, 0], [0, 1]);
const radiusFive = circle(origin, [5, 0]);
const radiusFour = circle(origin, [4, 0]);

const pairCases = ([
  ["apart", 8, 2, "The distance between centres exceeds the sum of the radii.", []],
  ["external", 7, 2, "The centres are 7 units apart, equal to the sum of the radii. The contact lies between them.", [point([5, 0])]],
  ["crossed", 4, 3, "The centre distance is strictly between the difference and the sum of the radii. Subtract the two equations to get x = 4, then solve for y.", [point([4, -3]), point([4, 3])]],
  ["internal", 3, 2, "The centre distance equals the difference of the radii. The contact is beyond the smaller circle's centre.", [point([5, 0])]],
  ["nested", 2, 2, "The nonzero centre distance is less than the difference of the radii.", []],
  ["concentric", 0, 2, "The centres agree, but no point is at both distances from that centre.", []],
  ["coincident", 0, 5, "Every point on either circumference also lies on the other. There is no finite list of isolated intersection points.", []],
] satisfies [keyof typeof circleRelations, number, number, string, Shape[]][]).map(([classification, distance, radius, reasoning, shapes], index): Case => ({
  name: "Circle pair " + (index + 1),
  prompt: `The first circle is centred at (0, 0) with radius 5. The other is centred at (${distance}, 0) with radius ${radius}. Classify the pair. Mark each isolated common point, if any.`,
  given: [radiusFive, circle([distance, 0], [distance + radius, 0])],
  goal: [shapes], classification, reasoning,
}));

export const circleStudios: Record<CircleStudio, { title: string; cases: Case[] }> = {
  locus: { title: "Circle equation and locus construction", cases: [
    { name: "A circle with a fractional centre", prompt: String.raw`Plot the centre of $ (x-\tfrac32)^2+(y+2)^2=16 $ and construct the circle.`,
      given: [], goal: [[point([1.5, -2]), circle([1.5, -2], [5.5, -2])]],
      reasoning: "The centre is (1.5, −2). The squared radius is 16, so any point 4 units from the centre can serve as the second anchor." },
    { name: "A locus with squared radius zero", prompt: String.raw`Draw all real points satisfying $ (x-2)^2+(y-1)^2=0 $.`,
      given: [], goal: [[point([2, 1])]], reasoning: "Both squares must be zero. Plot the single point (2, 1)." },
    { name: "A negative squared radius", prompt: String.raw`Draw all real points satisfying $ (x+1)^2+(y-2)^2=-4 $. If no real points satisfy the equation, leave the drawing empty and check it.`,
      given: [], goal: [[]], reasoning: "Two real squares cannot add to a negative number." },
  ] },
  reconstruction: { title: "Construct circles with a prescribed radius", cases: [
    { name: "Two possible centres", prompt: "Draw every circle of radius 5 through A(−3, 0) and B(3, 0). Draw the line containing all possible centres.",
      given: [point([-3, 0], "A"), point([3, 0], "B")],
      goal: [[yAxis, circle([0, 4], [3, 0]), circle([0, -4], [3, 0])]], reasoning: "The centres lie on x = 0. The half-chord measures 3, so the two centres are 4 units above or below its midpoint." },
    { name: "Radius at the boundary", prompt: "Draw every circle of radius 3 through A(−3, 0) and B(3, 0).",
      given: [point([-3, 0], "A"), point([3, 0], "B")], goal: [[circle(origin, [3, 0])]], reasoning: "The chord and diameter both measure 6. Its midpoint is the only possible centre." },
    { name: "Radius below the boundary", prompt: "Draw every circle of radius 2 through A(−3, 0) and B(3, 0). If there is no such circle, leave the drawing empty and check it.",
      given: [point([-3, 0], "A"), point([3, 0], "B")], goal: [[]], reasoning: "No chord can be 6 units long in a circle of diameter 4." },
  ] },
  circumcircle: { title: "Construct a circumcircle from three points", cases: [
    { name: "Two bisectors and one circle", prompt: "Draw any two distinct perpendicular bisectors of the sides of triangle ABC and its circumcircle.",
      given: [point([-4, 0], "A"), point([4, 0], "B"), point([0, 4], "C")],
      goal: [[yAxis, line(origin, [1, 1]), radiusFour], [yAxis, line(origin, [-1, 1]), radiusFour],
        [line(origin, [1, 1]), line(origin, [-1, 1]), radiusFour]],
      reasoning: "All three bisectors meet at (0, 0). Its distance from any vertex is 4 units." },
    { name: "Three collinear points", prompt: "Can a circle pass through A(−4, 0), B(0, 0) and C(4, 0)? Construct the circle if possible. Otherwise leave the drawing empty and check it.",
      given: [point([-4, 0], "A"), point(origin, "B"), point([4, 0], "C")],
      goal: [[]], reasoning: "A straight line can meet a circle at most twice. The perpendicular bisectors of AB and BC are distinct parallel lines." },
  ] },
  intersection: { title: "Locate line–circle intersections", cases: [
    { name: "Oblique secant", prompt: String.raw`Mark all common points of $x^2+y^2=25$ and $x-y=1$.`,
      given: [radiusFive, line([1, 0], [2, 1])], goal: [[point([-3, -4]), point([4, 3])]],
      reasoning: "Using y = x − 1 gives two real roots, −3 and 4. Substitute each into the line to keep the coordinate pairs correct." },
    { name: "One intersection", prompt: String.raw`Mark all common points of $x^2+y^2=25$ and $x=5$.`,
      given: [radiusFive, line([5, 0], [5, 1])], goal: [[point([5, 0])]], reasoning: "With x = 5 the equation gives y² = 0, a single common point." },
    { name: "No intersection", prompt: String.raw`Mark all common points of $x^2+y^2=25$ and $y=6$. If there are none, leave the drawing empty and check it.`,
      given: [radiusFive, line([0, 6], [1, 6])], goal: [[]], reasoning: "The horizontal line is 6 units from the centre, beyond the radius 5." },
  ] },
  tangent: { title: "Construct tangents and normals", cases: [
    { name: "Tangent and radius", prompt: "Draw the tangent at T(3, 4) to the given circle of centre (0, 0). Draw the radius segment from the centre to T.",
      given: [radiusFive, point([3, 4], "T")], goal: [[line([3, 4], [-1, 7]), segment(origin, [3, 4])]],
      reasoning: "The radius has direction (3, 4). The tangent through T has perpendicular direction (−4, 3) and equation 3x + 4y = 25." },
    { name: "Two parallel tangents", prompt: "Draw both tangents to the circle of centre (0, 0) and radius 5 that are parallel to the y-axis. Mark both contact points.",
      given: [radiusFive], goal: [[line([-5, 0], [-5, 1]), line([5, 0], [5, 1]), point([-5, 0]), point([5, 0])]],
      reasoning: "The radii at contact are horizontal. The two tangent lines are x = −5 and x = 5." },
  ] },
  relationships: { title: "Classify a pair of circles", cases: pairCases },
  chord: { title: "Construct a common chord", cases: [
    { name: "Common chord with two endpoints", prompt: String.raw`Draw the shared chord as a segment for $x^2+y^2=25$ and $(x-4)^2+y^2=9$. Mark both endpoints, then draw the perpendicular bisector of the chord.`,
      given: [radiusFive, circle([4, 0], [7, 0])], goal: [[segment([4, -3], [4, 3]), point([4, -3]), point([4, 3]), xAxis]],
      reasoning: "Subtracting the equations gives x = 4. The shared points have y = −3 and y = 3. The chord is vertical and its bisector is y = 0." },
    { name: "Elimination without a real chord", prompt: String.raw`Draw the common chord of $x^2+y^2=16$ and $(x-7)^2+y^2=4$ if one exists. Otherwise leave the drawing empty and check it.`,
      given: [radiusFour, circle([7, 0], [9, 0])], goal: [[]],
      reasoning: "The circles are externally separate because 7 > 4 + 2. Subtraction gives a line, but there are no chord endpoints on it." },
  ] },
};

export const distance = (a: Point, b: Point) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const tolerance = 0.16;
const nearby = (a: Point, b: Point) => distance(a, b) <= tolerance;

function matches(actual: Shape, expected: Shape) {
  if (actual.type !== expected.type) return false;
  if (actual.type === "point" && expected.type === "point") return nearby(actual.a, expected.a);
  if (actual.type === "point" || expected.type === "point") return false;
  if (actual.type === "circle") return nearby(actual.a, expected.a) &&
    Math.abs(distance(actual.a, actual.b) - distance(expected.a, expected.b)) <= tolerance;
  if (actual.type === "segment") return (nearby(actual.a, expected.a) && nearby(actual.b, expected.b)) ||
    (nearby(actual.a, expected.b) && nearby(actual.b, expected.a));
  const dx = actual.b[0] - actual.a[0], dy = actual.b[1] - actual.a[1];
  const length = distance(actual.a, actual.b);
  if (length < 0.25) return false;
  const expectedLength = distance(expected.a, expected.b);
  const offLine = (p: Point) => Math.abs(dx * (p[1] - actual.a[1]) - dy * (p[0] - actual.a[0])) / length;
  const angleError = Math.abs(dx * (expected.b[1] - expected.a[1]) - dy * (expected.b[0] - expected.a[0])) / (length * expectedLength);
  return offLine(expected.a) <= tolerance && angleError <= 0.045;
}

function matchSet(actual: Shape[], target: Shape[]): boolean {
  if (!actual.length) return !target.length;
  const [first, ...rest] = actual;
  return target.some((shape, index) => matches(first, shape) &&
    matchSet(rest, target.filter((_, i) => i !== index)));
}

export function gradeConstruction(actual: Shape[], goal: Goal) {
  const count = goal[0].length;
  if (actual.length < count) return "Some required objects are still missing. Read the instructions and add them.";
  if (actual.length > count) return "Your construction includes extra objects. Remove them and check again.";
  if (!goal.some(target => matchSet(actual, target))) return "Check the positions, radii and directions of the objects in your drawing.";
  return undefined;
}
