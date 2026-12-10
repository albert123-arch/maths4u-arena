"use client";

import { complexNumbersLabs, type ComplexNumbersLab } from "@/lib/p3-complex-numbers-model";
import FunctionExplorer from "./function-explorer";

export default function ComplexNumbersExplorer({ lab }: { lab: ComplexNumbersLab }) {
  return <FunctionExplorer model={complexNumbersLabs[lab]} modelId={"p3-complex-numbers-" + lab} />;
}
