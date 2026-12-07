import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * The state code. The initial state of the load balancer is provisioning. After the load balancer
 * is fully set up and ready to route traffic, its state is active. If load balancer is routing
 * traffic but does not have the resources it needs to scale, its state isactive_impaired. If the
 * load balancer could not be set up, its state is failed.
 */
export const Code = {
  Active: "active",
  Provisioning: "provisioning",
  ActiveImpaired: "active_impaired",
  Failed: "failed",
} as const;
export type Code = (typeof Code)[keyof typeof Code] | (string & {});

export const codeSchema: EnumSchema<Code> = s.enumOf<Code>(Code);
