// Existing topic IDs remain the single entry point for both lesson formats.
export const measurementTitles = {
  metric: "Metric lengths and masses",
  units: "Area, volume and capacity units",
  flat: "Perimeter and area of straight-sided shapes",
  edges: "Perimeters of triangles and quadrilaterals",
  circles: "Circles and familiar sectors",
  sectors: "Major and minor arcs and sectors",
  prisms: "Cuboids, prisms and cylinders",
  "prism-surface": "Surface area from prism nets",
  spheres: "Spheres and hemispheres",
  notch: "Compound shapes and missing regions",
  solids: "Compound solids and exposed surfaces",
  frustum: "Frustums by similarity and subtraction",
} as const;

export type MeasurementTopic = keyof typeof measurementTitles;
export type Experiment = MeasurementTopic | "pyramid";
export const measurementBase = "igcse-0580-mensuration-";

export function measurementTopic(id: string) {
  const key = id.slice(measurementBase.length);
  if (id.startsWith(measurementBase) && Object.hasOwn(measurementTitles,key)) return key as MeasurementTopic;
}

export function measurementTier(topic: MeasurementTopic) {
  return topic === "sectors" || topic === "frustum" ? "Extended" : "Core & Extended";
}

export const measureSteps = [
  ["recall","What do you already know?",0,5],
  ["predict","Make a prediction",5,13],
  ["test","Test your prediction",13,25],
  ["method","Follow the method",25,35],
  ["try","Take over the calculation",35,45],
  ["apply","Solve it independently",45,55],
  ["exit","Check your reasoning",55,60],
] as const;

export type MeasureField = "recall" | "first" | "second" | "apply" | "exit";
export type MeasurementText = {
  title:string;
  outcome:string;
  recall:string;
  reminder:string;
  prediction:string;
  choices:[string,string];
  test:string;
  explain:string;
  example:string;
  working:[string,string][];
  rule:string;
  guided:string;
  hint:string;
  first:string;
  second:string;
  apply:string;
  exit:string;
  mistake:string;
};
