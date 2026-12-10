"use client";

import { integrationLabs, type IntegrationLab } from "@/lib/p3-integration-model";
import FunctionExplorer from "./function-explorer";

export default function IntegrationExplorer({ lab }: { lab: IntegrationLab }) {
  return <FunctionExplorer model={integrationLabs[lab]} modelId={"p3-integration-" + lab} />;
}
