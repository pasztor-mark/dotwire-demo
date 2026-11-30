import "server-only";
import { randomUUID } from "node:crypto";
import { processSingleton } from "./globalState";

const instance = processSingleton("instance", () => randomUUID().slice(0, 8));

export function usage(event: string, fields: Record<string, string>): void {
  console.log(JSON.stringify({ usage: event, instance, ...fields }));
}
