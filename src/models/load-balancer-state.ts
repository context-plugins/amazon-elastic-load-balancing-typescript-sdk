import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSchema, type Code } from "./code.js";

export type LoadBalancerState = {
  /**
   * The state code. The initial state of the load balancer is provisioning. After the load balancer
   * is fully set up and ready to route traffic, its state is active. If load balancer is routing
   * traffic but does not have the resources it needs to scale, its state isactive_impaired. If the
   * load balancer could not be set up, its state is failed.
   */
  code?: Code;
  /** A description of the state. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const loadBalancerStateSchema: Schema<LoadBalancerState> = s.object<LoadBalancerState>(
  {
    code: s.optional(s.lazy(() => codeSchema)),
    reason: s.optional(s.string()),
    _keysMap: {
      code: "Code",
      reason: "Reason",
    },
  },
  { additionalProperties: s.json() },
);
