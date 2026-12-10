"use client";

import { trigonometryLabs, type TrigonometryLab } from "@/lib/p3-trigonometry-model";
import FunctionExplorer from "./function-explorer";

export default function TrigonometryExplorer({ lab }: { lab: TrigonometryLab }) {
  return <FunctionExplorer model={trigonometryLabs[lab]} modelId={"p3-trigonometry-" + lab} />;
}
