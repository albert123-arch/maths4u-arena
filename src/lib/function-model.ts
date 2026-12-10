export type Curve = (x: number) => number;
export type FunctionPlot = {
  bounds: [number, number, number, number];
  curves: Curve[];
  axes?: [string, string];
  vertical?: number;
  trail?: [number, number][];
  solid?: boolean;
};
export type FunctionModel = {
  title: string;
  context: string;
  parameter: string;
  min: number;
  max: number;
  initial: number;
  calculate: (value: number) => { readings: [string, number | string][]; plot: FunctionPlot };
};
