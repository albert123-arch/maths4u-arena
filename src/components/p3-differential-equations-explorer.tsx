"use client";

import { differentialEquationsLabs, type DifferentialEquationsLab } from "@/lib/p3-differential-equations-model";
import FunctionExplorer from "./function-explorer";

export default function DifferentialEquationsExplorer({ lab }: { lab: DifferentialEquationsLab }) {
  return <FunctionExplorer model={differentialEquationsLabs[lab]} modelId={"p3-differential-equations-" + lab} />;
}
