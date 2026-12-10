"use client";

import { furtherAlgebraLabs, type FurtherAlgebraLab } from "@/lib/p3-further-algebra-model";
import FunctionExplorer from "./function-explorer";

export default function FurtherAlgebraExplorer({ lab }: { lab: FurtherAlgebraLab }) {
  return <FunctionExplorer model={furtherAlgebraLabs[lab]} modelId={"p3-algebra-extensions-" + lab} />;
}
