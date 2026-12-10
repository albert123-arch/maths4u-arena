"use client";

import { furtherCalculusLabs, type FurtherCalculusLab } from "@/lib/p3-further-calculus-model";
import FunctionExplorer from "./function-explorer";

export default function FurtherCalculusExplorer({ lab }: { lab: FurtherCalculusLab }) {
  return <FunctionExplorer model={furtherCalculusLabs[lab]} modelId={"p3-further-calculus-" + lab} />;
}
