"use client";

import { logarithmLabs, type LogarithmLab } from "@/lib/p3-logarithm-model";
import FunctionExplorer from "./function-explorer";

export default function LogarithmExplorer({ lab }: { lab: LogarithmLab }) {
  return <FunctionExplorer model={logarithmLabs[lab]} modelId={"p3-logarithms-" + lab} />;
}
