import { detailedMachineText } from "../../data/machinePages";
import { createMachineTextResponse } from "../../lib/machine/response";

export const prerender = true;

export function GET() {
  return createMachineTextResponse(detailedMachineText, "/detailed");
}
