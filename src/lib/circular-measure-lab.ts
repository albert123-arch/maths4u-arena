export type CircularMeasureMode = "sector" | "segment" | "compound" | "overlap" | "modelling";
type Point = [number, number];
type Edge = { id: string; label: string; path: string; exposed: boolean };
type Region = { id: string; label: string; parts: number[] };
type LabCase = {
  id: string;
  name: string;
  prompt: string;
  drawing: string;
  edges: Edge[];
  regions: Region[];
  target: number[];
  explanation: string;
};

const turn = 2 * Math.PI;
const pointOn = (centre: Point, r: number, angle: number): Point => [
  centre[0] + r * Math.cos(angle), centre[1] + r * Math.sin(angle),
];
const origin: Point = [0, 0];
const coords = (p: Point) => p.map(v => Number(v.toFixed(6))).join(" ");
const move = (p: Point) => "M" + coords(p);
const drawLine = (a: Point, b: Point) => move(a) + "L" + coords(b);
const arc = (centre: Point, r: number, start: number, sweep: number) => {
  const end = coords(pointOn(centre, r, start + sweep));
  return `A${r} ${r} 0 ${Math.abs(sweep) > Math.PI ? 1 : 0} ${sweep > 0 ? 1 : 0} ${end}`;
};
const arcPath = (centre: Point, r: number, start: number, sweep: number) => move(pointOn(centre, r, start)) +
  (Math.abs(sweep) < turn ? arc(centre, r, start, sweep) :
    arc(centre, r, start, sweep / 2) + arc(centre, r, start + sweep / 2, sweep / 2));
const disc = (centre: Point, r: number) => arcPath(centre, r, 0, turn) + "Z";
const polygon = (...points: Point[]) => move(points[0]) + points.slice(1).map(p => "L" + coords(p)).join("") + "Z";
const edge = (id: string, label: string, path: string, exposed = false): Edge => ({ id, label, path, exposed });
const region = (id: string, label: string, ...parts: number[]): Region => ({ id, label, parts });

function sector(id: string, name: string, r: number, sweep: number, prompt: string): LabCase {
  const start = -sweep / 2, full = Math.abs(sweep - turn) < 1e-6;
  const a = pointOn(origin, r, start), b = pointOn(origin, r, start + sweep);
  return { id, name, prompt, target: [], regions: [],
    drawing: full ? disc(origin, r) : drawLine(origin, a) + arc(origin, r, start, sweep) + "Z",
    edges: [
      edge("arc", full ? "Full circumference" : "Swept arc", arcPath(origin, r, start, sweep), true),
      ...(full ? [
        edge("first", "Horizontal construction radius", drawLine(origin, [r, 0])),
        edge("second", "Vertical construction radius", drawLine(origin, [0, r])),
      ] : [
        edge("first", "First radius", drawLine(origin, a), true),
        edge("second", "Second radius", drawLine(origin, b), true),
        edge("chord", "Chord between the endpoints", drawLine(a, b)),
      ]),
    ],
    explanation: full ? "A full turn gives a disk. The radii help locate points inside it, so only the circumference contributes to its perimeter." :
      "The swept arc and both radii enclose this sector. The chord passes through the region and is an auxiliary edge.",
  };
}

function segmentCase(major: boolean): LabCase {
  const start = -Math.PI / 3, sweep = 2 * Math.PI / 3;
  const a = pointOn(origin, 5, start), b = pointOn(origin, 5, start + sweep);
  return {
    id: major ? "major" : "minor",
    name: major ? "Major circular segment" : "Minor circular segment",
    prompt: `A chord separates a circle into two segments. Select the boundary and build the area of the shaded ${major ? "major" : "minor"} segment using other regions.`,
    drawing: (major ? arcPath(origin, 5, start + sweep, turn - sweep) : arcPath(origin, 5, start, sweep)) + "Z",
    edges: [
      edge("short", "Minor arc", arcPath(origin, 5, start, sweep), !major),
      edge("long", "Major arc", arcPath(origin, 5, start + sweep, turn - sweep), major),
      edge("chord", "Chord", drawLine(a, b), true),
      edge("radius", "Radius to the lower endpoint", drawLine(origin, a)),
    ],
    regions: [
      region("minorSector", "Minor sector", 1, 1, 0), region("triangle", "Central triangle", 0, 1, 0),
      region("majorSector", "Reflex sector", 0, 0, 1), region("disk", "Full disk", 1, 1, 1),
      ...(major ? [region("otherSegment", "Minor segment", 1, 0, 0)] :
        [region("otherSegment", "Major segment", 0, 1, 1)]),
    ],
    target: major ? [0, 1, 1] : [1, 0, 0],
    explanation: major ? "The major arc and chord enclose the region. Use the reflex sector plus the central triangle, or a disk minus the minor segment." :
      "The minor arc and chord enclose the region. Use the minor sector minus the central triangle, or a disk minus the major segment.",
  };
}

const low = -Math.PI / 3, bandSweep = 2 * Math.PI / 3;
const innerA = pointOn(origin, 2.5, low), innerB = pointOn(origin, 2.5, low + bandSweep);
const outerA = pointOn(origin, 6, low), outerB = pointOn(origin, 6, low + bandSweep);
const ring: LabCase = {
  id: "ring", name: "Annular sector",
  prompt: "Select every exposed boundary of the shaded annular sector. Build its area by combining simpler regions.",
  drawing: arcPath(origin, 6, low, bandSweep) + "L" + coords(innerB) + arc(origin, 2.5, low + bandSweep, -bandSweep) + "Z",
  edges: [
    edge("outer", "Outer arc", arcPath(origin, 6, low, bandSweep), true),
    edge("inner", "Inner arc", arcPath(origin, 2.5, low, bandSweep), true),
    edge("lower", "Lower straight connector", drawLine(outerA, innerA), true),
    edge("upper", "Upper straight connector", drawLine(outerB, innerB), true),
    edge("extra", "Dashed radius inside the unshaded cut-out", drawLine(origin, innerB)),
  ],
  regions: [region("outer", "Outer sector", 1, 1), region("inner", "Inner sector", 0, 1)],
  target: [1, 0],
  explanation: "Include both arcs and only the straight length between them. Subtract the inner sector from the outer sector for the area.",
};

const ll: Point = [-6, -3], lr: Point = [2, -3], ul: Point = [-6, 3], ur: Point = [2, 3];
const hole: Point[] = [[-4, -1], [-2, -1], [-2, 1], [-4, 1]];
const cutOut: LabCase = {
  id: "hole", name: "Semicircle with an attached rectangle and a hole",
  prompt: "The rectangle has an attached semicircle and a square hole. Select all edges of the shaded region, including the inside boundary. Build its area.",
  drawing: move(ll) + "L" + coords(lr) + arc([2, 0], 3, -Math.PI / 2, Math.PI) + "L" + coords(ul) + "Z" + polygon(...hole),
  edges: [
    edge("bottom", "Bottom straight edge", drawLine(ll, lr), true), edge("top", "Top straight edge", drawLine(ul, ur), true),
    edge("left", "Left straight edge", drawLine(ll, ul), true),
    edge("arc", "Semicircle arc", arcPath([2, 0], 3, -Math.PI / 2, Math.PI), true),
    edge("join", "Shared diameter", drawLine(lr, ur)),
    ...hole.map((p, i) => edge("hole" + i, `Square-hole edge ${i + 1}`, drawLine(p, hole[(i + 1) % 4]), true)),
  ],
  regions: [region("rectangle", "Whole rectangle", 1, 0, 1), region("semicircle", "Semicircle", 0, 1, 0),
    region("hole", "Square hole", 0, 0, 1)],
  target: [1, 1, 0],
  explanation: "The shared diameter is internal. Each hole edge contributes to the boundary. Add the semicircle to the whole rectangle and subtract the hole.",
};

const left: Point = [-3, 0], right: Point = [1, 0];
const alpha = Math.acos(4 / 5), beta = Math.PI / 2;
const commonBottom = pointOn(left, 5, -alpha), commonTop = pointOn(left, 5, alpha);
const sharedArc1 = arcPath(left, 5, -alpha, 2 * alpha);
const sharedArc2 = arcPath(right, 3, Math.PI - beta, 2 * beta);
const outside1 = arcPath(left, 5, alpha, turn - 2 * alpha);
const outside2 = arcPath(right, 3, Math.PI + beta, turn - 2 * beta);
const common = [
  region("first", "First disk", 1, 0, 1), region("second", "Second disk", 0, 1, 1),
  region("overlap", "Overlap", 0, 0, 1), region("outside1", "First disk outside the overlap", 1, 0, 0),
  region("outside2", "Second disk outside the overlap", 0, 1, 0),
];
function overlapCase(union: boolean): LabCase {
  return {
    id: union ? "union" : "lens", name: union ? "Union of unequal disks" : "Overlap of unequal disks",
    prompt: `These two disks have different radii. Select the boundary of the shaded ${union ? "union" : "overlap"} and build its area.`,
    drawing: union ? outside1 + arc(right, 3, Math.PI + beta, turn - 2 * beta) + "Z" :
      sharedArc1 + arc(right, 3, Math.PI - beta, 2 * beta) + "Z",
    edges: [
      edge("i1", "First circle arc inside the second disk", sharedArc1, !union),
      edge("i2", "Second circle arc inside the first disk", sharedArc2, !union),
      edge("o1", "First circle arc outside the second disk", outside1, union),
      edge("o2", "Second circle arc outside the first disk", outside2, union),
      edge("chord", "Common chord", drawLine(commonBottom, commonTop)),
    ],
    regions: union ? common : [
      ...common.filter(r => r.id !== "overlap").map(r => ({ ...r, parts: [...r.parts, r.parts[2]] })),
      region("leftSegment", "Segment of first disk bounded by the common chord", 0, 0, 1, 0),
      region("rightSegment", "Segment of second disk bounded by the common chord", 0, 0, 0, 1),
    ],
    target: union ? [1, 1, 1] : [0, 0, 1, 1],
    explanation: union ? "Use the two exposed outer arcs. Adding both disk areas counts the overlap twice, so subtract it once." :
      "The overlap is bounded by the two arcs inside the other disk. Its area can be found by adding the two segments from the common chord.",
  };
}

const tangency: LabCase = {
  id: "contained", name: "Internal tangency",
  prompt: "The smaller disk lies inside the larger one and touches it at one point. Trace the boundary of their shaded union and identify a decomposition for its area.",
  drawing: disc(origin, 5),
  edges: [edge("large", "Larger circumference", disc(origin, 5), true),
    edge("small", "Smaller circumference", disc([3, 0], 2))],
  regions: [region("large", "Larger disk", 1, 1), region("small", "Smaller disk", 0, 1),
    region("gap", "Area inside large disk and outside small disk", 1, 0)],
  target: [1, 1],
  explanation: "The smaller disk adds neither surface area nor an exposed edge. The union is the entire larger disk.",
};

const externalContact: LabCase = {
  id: "external", name: "External tangency",
  prompt: "The disks touch at one point without overlapping in area. Trace the shaded union and build its area.",
  drawing: disc([-3, 0], 4) + disc([3.5, 0], 2.5),
  edges: [
    edge("first", "First circumference", disc([-3, 0], 4), true),
    edge("second", "Second circumference", disc([3.5, 0], 2.5), true),
    edge("line", "Line segment between the centres", drawLine([-3, 0], [3.5, 0])),
  ],
  regions: [region("first", "First disk", 1, 0), region("second", "Second disk", 0, 1)],
  target: [1, 1],
  explanation: "Both circumferences remain exposed. The contact point has zero area, so add both disk areas in full.",
};

const coincident: LabCase = {
  id: "coincident", name: "Coincident disks",
  prompt: "The disks share their centre and radius. Trace the boundary of their union and choose the number of times to count their disk area.",
  drawing: disc(origin, 5),
  edges: [
    edge("arc", "The coincident circumference", disc(origin, 5), true),
    edge("diameter", "Diameter drawn for reference", drawLine([-5, 0], [5, 0])),
  ],
  regions: [region("first", "First disk", 1), region("second", "Second disk", 1)],
  target: [1],
  explanation: "Both disks cover the same area and share the same boundary. Count the area and the circumference once each.",
};

const apex: Point = [-4, -2.5], endA: Point = [3, -2.5], endB: Point = [0, 4.43];
const cutRadius = 2.5, cutAngle = Math.atan2(endB[1] - apex[1], endB[0] - apex[0]);
const cutA = pointOn(apex, cutRadius, 0), cutB = pointOn(apex, cutRadius, cutAngle);
const triangle: LabCase = {
  id: "triangular-cut", name: "Sector cut from a triangle",
  prompt: "A sector has been removed from one corner of the triangle. Select the remaining boundary and build the shaded area.",
  drawing: move(cutA) + "L" + coords(endA) + "L" + coords(endB) + "L" + coords(cutB) + arc(apex, cutRadius, cutAngle, -cutAngle) + "Z",
  edges: [
    edge("end1", "First shortened side", drawLine(cutA, endA), true), edge("end2", "Second shortened side", drawLine(cutB, endB), true),
    edge("opposite", "Opposite side", drawLine(endA, endB), true),
    edge("arc", "Cut arc", arcPath(apex, cutRadius, 0, cutAngle), true),
    edge("old1", "Removed part of the lower side", drawLine(apex, cutA)),
    edge("old2", "Removed part of the upper side", drawLine(apex, cutB)),
  ],
  regions: [region("whole", "Original triangle", 1, 1), region("removed", "Removed sector", 0, 1)], target: [1, 0],
  explanation: "Each adjacent straight edge loses one radius of length. The new boundary includes the cut arc. The sector is subtracted from the original triangle area.",
};

const tAngle = Math.PI / 4, contact = pointOn(origin, 4, tAngle);
const tangentEnd: Point = [4 / Math.cos(tAngle), 0], arcStart: Point = [4, 0];
const tangentGap: LabCase = {
  id: "tangent-gap", name: "Gap beside a tangent",
  prompt: "The short curved gap lies outside the disk. Identify its boundary and construct its area by combining the right triangle and a sector.",
  drawing: move(arcStart) + arc(origin, 4, 0, tAngle) + "L" + coords(tangentEnd) + "Z",
  edges: [
    edge("arc", "Minor arc", arcPath(origin, 4, 0, tAngle), true),
    edge("tan", "Tangent segment", drawLine(contact, tangentEnd), true),
    edge("out", "Part of the horizontal side outside the disk", drawLine(arcStart, tangentEnd), true),
    edge("in", "Horizontal radius", drawLine(origin, arcStart)),
    edge("oa", "Radius to the tangent point", drawLine(origin, contact)),
  ],
  regions: [region("triangle", "Enclosing right triangle", 1, 1), region("sector", "Minor sector", 0, 1)], target: [1, 0],
  explanation: "Only the outside part of the horizontal side belongs to the gap. The right triangle contains both the gap and the minor sector.",
};

export const circularMeasureCases: Record<CircularMeasureMode, { title: string; cases: LabCase[] }> = {
  sector: { title: "Trace the sector boundary", cases: [
    sector("reflex", "Reflex sector", 5, 5 * Math.PI / 3, "Select every edge around the shaded reflex sector."),
    sector("full", "One full turn", 5, turn, "The sweep is one full turn. Select every boundary edge of the shaded disk."),
  ] },
  segment: { title: "Build a circular segment from regions", cases: [segmentCase(false), segmentCase(true)] },
  compound: { title: "Trace a composite boundary and build its area", cases: [ring, cutOut] },
  overlap: { title: "Choose arcs and regions for two disks", cases: [overlapCase(false), overlapCase(true), tangency, externalContact, coincident] },
  modelling: { title: "Construct a boundary for a curved gap or cutout", cases: [tangentGap, triangle] },
};

export function circularSectorDrawing(radius: number, sweep: number) {
  return sector("measured", "", radius, sweep, "").drawing;
}

export function gradeCircularMeasure(model: LabCase, selected: string[], terms: Record<string, number>) {
  const expectedEdges = model.edges.filter(e => e.exposed);
  if (selected.length !== expectedEdges.length || expectedEdges.some(e => !selected.includes(e.id))) {
    return "Trace the complete shaded boundary. Include a hole boundary when present and exclude internal joins and construction lines.";
  }
  const matchesArea = model.target.every((part, i) => model.regions.reduce(
    (total, r) => total + r.parts[i] * (terms[r.id] ?? 0), 0,
  ) === part);
  return matchesArea ? undefined : "Check which parts of the shaded area your terms cover. Add each required part once and remove any area outside it.";
}
