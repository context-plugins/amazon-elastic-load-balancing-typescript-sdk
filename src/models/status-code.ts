import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The HTTP redirect code. The redirect is either permanent (HTTP 301) or temporary (HTTP 302). */
export const StatusCode = {
  Http301: "HTTP_301",
  Http302: "HTTP_302",
} as const;
export type StatusCode = (typeof StatusCode)[keyof typeof StatusCode] | (string & {});

export const statusCodeSchema: EnumSchema<StatusCode> = s.enumOf<StatusCode>(StatusCode);
