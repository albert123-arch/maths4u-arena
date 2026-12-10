"use client";

import { differentiationLabs, type DifferentiationLab } from "@/lib/p3-differentiation-model";
import FunctionExplorer from "./function-explorer";

export default function DifferentiationExplorer({ lab }: { lab: DifferentiationLab }) {
  return <FunctionExplorer model={differentiationLabs[lab]} modelId={"p3-differentiation-" + lab} />;
}
