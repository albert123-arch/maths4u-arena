"use client";

import { numericalMethodsLabs, type NumericalMethodsLab } from "@/lib/p3-numerical-methods-model";
import FunctionExplorer from "./function-explorer";

export default function NumericalMethodsExplorer({ lab }: { lab: NumericalMethodsLab }) {
  return <FunctionExplorer model={numericalMethodsLabs[lab]} modelId={"p3-numerical-methods-" + lab} />;
}
