"use client";

import { vectorsLabs, type VectorsLab } from "@/lib/p3-vectors-model";
import FunctionExplorer from "./function-explorer";

export default function VectorsExplorer({ lab }: { lab: VectorsLab }) {
  return <FunctionExplorer model={vectorsLabs[lab]} modelId={"p3-vectors-" + lab} />;
}
