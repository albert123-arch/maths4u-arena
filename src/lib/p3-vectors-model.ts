import type { FunctionModel } from "./function-model";

export type VectorsLab = "angles" | "relationships" | "projection" | "solids";

function project(x: number, y: number, z: number): [number, number] {
  return [x + .45 * z, y + .35 * z];
}

export const vectorsLabs: Record<VectorsLab, FunctionModel> = {
  angles: {
    title: "Compare the vector angle with the smaller line angle",
    context: "Change the first component of b = (k, 2) and compare with a = (1, 0).",
    parameter: "Component k", min: -4, max: 4, initial: -2,
    calculate(k) {
      const angle = Math.atan2(2, k) * 180 / Math.PI;
      return { readings: [["Scalar product", k], ["Vector angle (degrees)", angle],
        ["Smaller line angle (degrees)", Math.min(angle, 180 - angle)]],
        plot: { bounds: [-5, 5, -1, 4], curves: [], trail: [[1, 0], [0, 0], [k, 2]] } };
    },
  },
  relationships: {
    title: "Distinguish an intersection from a crossing in projection",
    context: "The lines (t, 0, 0) and (0, s, h) appear to cross in the diagram. Check their z-coordinates before claiming an intersection.",
    parameter: "Height h", min: -3, max: 3, initial: 2,
    calculate(h) {
      return { readings: [["Second line z-coordinate", h], ["Relationship", h === 0 ? "Intersect at the origin" : "Skew"]],
        plot: { bounds: [-4, 4, -4, 4], axes: ["u", "v"], curves: [() => 0], vertical: project(0, 0, h)[0] } };
    },
  },
  projection: {
    title: "Find the perpendicular foot in three coordinates",
    context: "Move P = (2, y, 2) and measure its distance to the x-axis. The projected connector joins P to its foot H.",
    parameter: "Y-coordinate of P", min: -4, max: 4, initial: 3,
    calculate(y) {
      return { readings: [["Foot H", "(2, 0, 0)"], ["Dot product with the line direction", 0], ["Distance", Math.hypot(y, 2)]],
        plot: { bounds: [-1, 5, -4, 5], axes: ["u", "v"], curves: [() => 0], trail: [project(2, 0, 0), project(2, y, 2)] } };
    },
  },
  solids: {
    title: "Relate a cuboid’s base diagonal to its space diagonal",
    context: "The base has sides 3 and 4. Vary the height h and compare the projected base and space diagonals.",
    parameter: "Height h", min: 1, max: 6, initial: 2,
    calculate(h) {
      return { readings: [["Base diagonal", 5], ["Space diagonal", Math.hypot(5, h)],
        ["Angle above the base (degrees)", Math.atan2(h, 5) * 180 / Math.PI]],
        plot: { bounds: [-1, 7, -1, 7], axes: ["u", "v"], curves: [],
          trail: [project(0, 0, 0), project(3, 0, 0), project(3, 4, 0), project(0, 4, 0), project(0, 0, 0),
            project(3, 4, 0), project(3, 4, h), project(0, 0, 0)] } };
    },
  },
};
